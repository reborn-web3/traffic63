"use client";

import { CountUp } from "@/components/ui/MotionFx";
import { Reveal } from "@/components/ui/Reveal";
import { TARIFFS } from "@/lib/offer";
import { goToForm } from "@/lib/prefill";

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

/**
 * Three tariffs: Старт → Про → Ультра. Shares the plan-card look
 * (`.steps__*`) with TwoSteps; `.tariffs__*` adds the two-price head and the
 * grouped lists. Data lives in lib/offer.ts.
 */
export const Tariffs = ({
  id = "tariffs",
  separator,
}: {
  id?: string;
  /** Thousands separator for the count-up prices (home page uses "."). */
  separator?: string;
}) => (
  <section id={id} className="steps tariffs relative w-full py-16 md:py-24 lg:py-28">
    <div className="container mx-auto px-5 md:px-10 max-w-7xl">
      <div className="flex flex-col items-center text-center mb-10 md:mb-14">
        <div className="steps__index" aria-hidden="true">
          <span>01</span>
          <i />
          <span>02</span>
          <i />
          <span>03</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-ink-dark leading-[1.1] mt-5">
          Тарифы под{" "}
          <span className="font-editorial italic text-coral font-medium">вашу задачу</span>
        </h2>
        <p className="font-body text-pencil text-base sm:text-[17px] leading-relaxed mt-4 max-w-xl">
          Цена запуска и ведения фиксированная. Минимального срока нет — ведение можно остановить в любой месяц.
        </p>
      </div>

      <div className="tariffs__grid">
        {TARIFFS.map((t, i) => (
          <Reveal key={t.id} className="steps__wrap" delay={i * 0.1}>
            <article className={`steps__card tariffs__card${t.accent ? " steps__card--accent" : ""}`}>
              <div className="tariffs__top">
                <div className="tariffs__name-row">
                  <h3 className="steps__name">{t.name}</h3>
                  {t.badge && <span className="tariffs__badge">{t.badge}</span>}
                </div>
                <p className="tariffs__tagline">{t.tagline}</p>
              </div>

              <div className="tariffs__prices">
                <div className="steps__price tariffs__price">
                  {t.launch.from && <span className="tariffs__from">от </span>}
                  <CountUp to={t.launch.price} separator={separator} />
                  <span className="tariffs__cur">₽</span>
                </div>
                <p className="steps__note">{t.launch.note}</p>
                <p className="tariffs__monthly">
                  {t.monthly.price ? (
                    <>
                      <strong>
                        + {t.monthly.price.toLocaleString("ru-RU").replace(/\s/g, separator ?? " ")}&nbsp;₽
                      </strong>{" "}
                      {t.monthly.note}
                    </>
                  ) : (
                    <strong>{t.monthly.note.charAt(0).toUpperCase() + t.monthly.note.slice(1)}</strong>
                  )}
                </p>
              </div>

              <div className="tariffs__lists">
                {t.includesPrev && <p className="tariffs__prev">{t.includesPrev}</p>}
                <p className="tariffs__group">Запуск</p>
                <ul className="steps__list">
                  {t.launchItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="tariffs__group">Каждый месяц</p>
                <ul className="steps__list">
                  {t.monthlyItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto">
                <button type="button" className="steps__btn" onClick={() => goToForm(t.formMessage)}>
                  {t.cta}
                  <span className="steps__btn-arrow"><Arrow /></span>
                </button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

    </div>
  </section>
);
