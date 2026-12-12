"use client";

import React, { FormEvent, useEffect, useId, useRef, useState } from "react";
import { PREFILL_EVENT } from "@/lib/prefill";
import { submitLead, type LeadInput, type LeadResult } from "@/lib/lead";
import { captchaKey, getCaptchaToken } from "@/lib/captcha";

interface ContactFormProps {
  defaultMessage?: string;
  /** One row: name + contact + button, no message field (a prefilled note is still sent). */
  compact?: boolean;
}

const isValidContact = (raw: string): boolean => {
  const val = raw.trim();
  if (val.length < 3) return false;
  const digits = val.replace(/\D/g, "");
  if (digits.length >= 6) return true;
  if (val.startsWith("@") && val.length >= 4) return true;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) return true;
  if (/^(https?:\/\/)?(t\.me|vk\.com|vk\.ru)\/\S+$/i.test(val)) return true;
  return false;
};

/** RU phone in a form the lead function normalizes (+7XXXXXXXXXX). */
const isRuPhone = (val: string): boolean => {
  if (!/^[\d\s()+\-.]*$/.test(val)) return false;
  const digits = val.replace(/\D/g, "");
  return digits.length === 10 || (digits.length === 11 && (digits[0] === "7" || digits[0] === "8"));
};

/** Splits the single «phone or Telegram» field into the lead contract fields. */
const contactFields = (raw: string): Pick<LeadInput, "phone" | "email" | "contact"> => {
  const val = raw.trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) return { email: val };
  if (isRuPhone(val)) return { phone: val };
  return { contact: val };
};

const SUBMIT_ERRORS: Partial<Record<Extract<LeadResult, { ok: false }>["error"], string>> = {
  validation: "Проверьте телефон или контакт — похоже, в нём опечатка.",
  rate_limit: "Слишком много попыток. Подождите минуту и отправьте ещё раз.",
  captcha: "Не удалось подтвердить, что вы не робот. Попробуйте отправить ещё раз.",
};
const CAPTCHA_CLOSED = "Чтобы отправить заявку, пройдите короткую проверку.";
const FALLBACK_ERROR =
  "Не получилось отправить заявку. Позвоните нам: +7 919 803-72-32 или напишите в Telegram @manager_traffic63.";

export const ContactForm = ({ defaultMessage, compact = false }: ContactFormProps) => {
  const uid = useId();
  const nameId = `${uid}-name`;
  const nameErrId = `${uid}-name-err`;
  const contactId = `${uid}-contact`;
  const contactErrId = `${uid}-contact-err`;
  const messageId = `${uid}-message`;
  const consentId = `${uid}-consent`;
  const consentErrId = `${uid}-consent-err`;

  const nameRef = useRef<HTMLInputElement>(null);
  /** When the form was rendered: the lead function drops submissions faster than 3 s (bots). */
  const renderedAt = useRef(0);
  useEffect(() => {
    renderedAt.current = Date.now();
  }, []);
  const contactRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const captchaRef = useRef<HTMLDivElement>(null);

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState(defaultMessage || "");
  const [consent, setConsent] = useState(false);
  const [prevDefault, setPrevDefault] = useState(defaultMessage);

  if (defaultMessage !== prevDefault) {
    setPrevDefault(defaultMessage);
    if (defaultMessage) {
      setMessage(defaultMessage);
    }
  }

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail) setMessage(detail);
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  const [nameDirty, setNameDirty] = useState(false);
  const [contactDirty, setContactDirty] = useState(false);

  const [nameError, setNameError] = useState<string | null>(null);
  const [contactError, setContactError] = useState<string | null>(null);
  const [consentError, setConsentError] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validateNameValue = (val: string): string | null => {
    if (!val.trim()) return "Подскажите, как к вам обращаться";
    return null;
  };

  const validateContactValue = (val: string): string | null => {
    if (!val.trim()) return "Оставьте телефон или Telegram для связи";
    if (!isValidContact(val)) {
      return "Укажите номер телефона, @username в Telegram или email";
    }
    return null;
  };

  const handleNameChange = (val: string) => {
    setName(val);
    setNameDirty(true);
    if (nameError && !validateNameValue(val)) {
      setNameError(null);
    }
  };

  const handleNameBlur = () => {
    if (!nameDirty) return;
    setNameError(validateNameValue(name));
  };

  const handleContactChange = (val: string) => {
    setContact(val);
    setContactDirty(true);
    if (contactError && !validateContactValue(val)) {
      setContactError(null);
    }
  };

  const handleContactBlur = () => {
    if (!contactDirty) return;
    setContactError(validateContactValue(contact));
  };

  const handleFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Ловушку проверяет функция lead: отвечает «успехом», но заявку не отправляет.
    const honeypot = Boolean(
      (e.currentTarget.elements.namedItem("botcheck") as HTMLInputElement | null)?.checked,
    );

    setNameDirty(true);
    setContactDirty(true);

    const nErr = validateNameValue(name);
    const cErr = validateContactValue(contact);
    const pErr = consent ? null : "Подтвердите согласие с политикой конфиденциальности";
    setNameError(nErr);
    setContactError(cErr);
    setConsentError(pErr);

    if (nErr) {
      nameRef.current?.focus();
      return;
    }
    if (cErr) {
      contactRef.current?.focus();
      return;
    }
    if (pErr) {
      consentRef.current?.focus();
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      let captcha = "";
      if (!honeypot && captchaRef.current) {
        const check = await getCaptchaToken(captchaRef.current);
        if (!check.ok) {
          setSubmitError(check.reason === "closed" ? CAPTCHA_CLOSED : FALLBACK_ERROR);
          return;
        }
        captcha = check.token;
      }

      const result = await submitLead({
        form: "contact",
        name: name.trim(),
        ...contactFields(contact),
        message: message.trim(),
        consent,
        captcha,
        website: honeypot ? "1" : "",
        ts: renderedAt.current || Date.now(),
      });

      if (result.ok) {
        setName("");
        setContact("");
        setMessage("");
        setConsent(false);
        setNameDirty(false);
        setContactDirty(false);
        setNameError(null);
        setContactError(null);
        setConsentError(null);
        setIsSuccess(true);

        setTimeout(() => {
          setIsSuccess(false);
        }, 7000);
      } else {
        setSubmitError(SUBMIT_ERRORS[result.error] ?? FALLBACK_ERROR);
      }
    } catch (error) {
      console.error("lead submit error:", error);
      setSubmitError(FALLBACK_ERROR);
    } finally {
      setIsSubmitting(false);
    }
  };

  const submitButton = (
    <button
      type="submit"
      disabled={isSubmitting}
      className={`inline-flex items-center justify-center gap-2.5 min-h-[48px] ${compact ? "w-full sm:w-auto rounded-2xl" : "rounded-xl"} px-8 py-3.5 bg-ink-blue hover:bg-coral-dark text-white font-body text-sm font-bold shadow-md shadow-ink-blue/20 hover:shadow-lg hover:shadow-ink-blue/30 hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-65 disabled:pointer-events-none transition-all duration-200 cursor-pointer`}
    >
      {isSubmitting ? (
        <>
          <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" aria-hidden="true">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span>Отправляем...</span>
        </>
      ) : (
        <>
          <span>Обсудить проект</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </>
      )}
    </button>
  );

  const labelClass = compact
    ? "visually-hidden"
    : "font-body text-xs font-bold text-ink-dark mb-1.5";

  return (
    <form
      onSubmit={handleFormSubmit}
      noValidate
      className={`w-full text-left ${compact ? "space-y-4" : "space-y-5"}`}
    >
      {/* Honeypot Spam Protection hidden from assistive tech */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        aria-hidden="true"
        className="visually-hidden"
      />

      <div
        className={
          compact
            ? "grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-3 items-start"
            : "grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5"
        }
      >
        {/* Name */}
        <div className="flex flex-col items-start w-full">
          <label
            htmlFor={nameId}
            className={labelClass}
          >
            Ваше имя <span className="text-coral" aria-hidden="true">*</span>
          </label>
          <input
            ref={nameRef}
            type="text"
            id={nameId}
            name="name"
            autoComplete="name"
            enterKeyHint="next"
            placeholder={compact ? "Ваше имя" : "Например, Анна"}
            required
            value={name}
            aria-invalid={Boolean(nameError)}
            aria-describedby={nameError ? nameErrId : undefined}
            onChange={(e) => handleNameChange(e.target.value)}
            onBlur={handleNameBlur}
            className={`w-full min-h-[48px] rounded-2xl border bg-paper dark:bg-paper/70 px-4 py-3 text-base text-ink-dark placeholder:text-pencil/45 transition-colors duration-200 focus:outline-none ${
              nameError
                ? "border-rose-500 focus:border-rose-500"
                : "border-line-blue hover:border-pencil/40 focus:border-ink-blue"
            }`}
          />
          {nameError && (
            <span
              id={nameErrId}
              role="alert"
              className="text-xs text-rose-600 dark:text-rose-400 font-medium mt-1.5"
            >
              {nameError}
            </span>
          )}
        </div>

        {/* Phone or Telegram */}
        <div className="flex flex-col items-start w-full">
          <label
            htmlFor={contactId}
            className={labelClass}
          >
            Телефон или Telegram <span className="text-coral" aria-hidden="true">*</span>
          </label>
          <input
            ref={contactRef}
            type="text"
            id={contactId}
            name="phone_or_telegram"
            autoComplete="tel"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            placeholder={compact ? "Телефон или @telegram" : "+7 (999) 000-00-00 или @username"}
            required
            value={contact}
            aria-invalid={Boolean(contactError)}
            aria-describedby={contactError ? contactErrId : undefined}
            onChange={(e) => handleContactChange(e.target.value)}
            onBlur={handleContactBlur}
            className={`w-full min-h-[48px] rounded-2xl border bg-paper dark:bg-paper/70 px-4 py-3 text-base text-ink-dark placeholder:text-pencil/45 transition-colors duration-200 focus:outline-none ${
              contactError
                ? "border-rose-500 focus:border-rose-500"
                : "border-line-blue hover:border-pencil/40 focus:border-ink-blue"
            }`}
          />
          {contactError && (
            <span
              id={contactErrId}
              role="alert"
              className="text-xs text-rose-600 dark:text-rose-400 font-medium mt-1.5"
            >
              {contactError}
            </span>
          )}
        </div>

        {compact && submitButton}
      </div>

      {/* Optional Project Note */}
      {!compact && (
        <div className="flex flex-col items-start w-full">
          <label
            htmlFor={messageId}
            className="font-body text-xs font-bold text-ink-dark mb-1.5"
          >
            Коротко о задаче <span className="text-pencil/65 font-normal">(необязательно)</span>
          </label>
          <textarea
            id={messageId}
            name="message"
            rows={3}
            placeholder="Например: нужен лендинг и реклама в Яндекс Директе для стоматологии"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full min-h-[96px] rounded-2xl border border-line-blue bg-paper dark:bg-paper/70 px-4 py-3 text-base text-ink-dark placeholder:text-pencil/45 hover:border-pencil/40 focus:border-ink-blue focus:outline-none transition-colors duration-200 resize-y"
          />
        </div>
      )}

      {/* Live submission feedback */}
      {isSuccess && (
        <div
          role="status"
          aria-live="polite"
          className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-sm font-medium text-center"
        >
          Заявка отправлена! Мы напишем или перезвоним вам в ближайшее рабочее время.
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          aria-live="polite"
          className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 text-sm font-medium text-center"
        >
          {submitError}
        </div>
      )}

      <div
        className={
          compact
            ? "flex justify-center text-center"
            : "pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        }
      >
        {!compact && submitButton}

        <div className={`flex flex-col ${compact ? "items-center" : "items-start"}`}>
          <div className="flex items-start gap-2.5">
            <input
              ref={consentRef}
              id={consentId}
              name="consent"
              type="checkbox"
              required
              checked={consent}
              aria-invalid={Boolean(consentError)}
              aria-describedby={consentError ? consentErrId : undefined}
              onChange={(e) => {
                const checked = e.target.checked;
                setConsent(checked);
                if (checked) setConsentError(null);
              }}
              className={`mt-0.5 h-4 w-4 shrink-0 rounded border accent-ink-blue cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-blue ${
                consentError ? "border-rose-500 ring-2 ring-rose-500/30" : "border-line-blue"
              }`}
            />
            <label
              htmlFor={consentId}
              className="text-xs text-pencil/80 leading-snug cursor-pointer select-none text-left"
            >
              Я согласен с{" "}
              <a href="/privacy" className="underline hover:text-ink-dark">
                политикой конфиденциальности
              </a>
            </label>
          </div>
          {consentError && (
            <span
              id={consentErrId}
              role="alert"
              className="text-xs text-rose-600 dark:text-rose-400 font-medium mt-1.5"
            >
              {consentError}
            </span>
          )}
        </div>
      </div>

      {captchaKey() && (
        <>
          <div ref={captchaRef} />
          {/* SmartCaptcha обязывает сообщать о себе, если её значок скрыт (hideShield) */}
          <p className={`text-[11px] leading-snug text-pencil/60 ${compact ? "text-center" : "text-left"}`}>
            Форма защищена Yandex SmartCaptcha.{" "}
            <a
              href="https://yandex.ru/legal/smartcaptcha_notice/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-ink-dark"
            >
              Условия обработки данных
            </a>
          </p>
        </>
      )}
    </form>
  );
};
