"use client";

import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ContactForm } from "@/components/sections/ContactForm";

export default function ContactsPage() {
  return (
    <div className="relative min-h-screen bg-paper overflow-x-clip font-body text-ink-dark">
      <Header />

      <main className="relative z-10 pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="container mx-auto px-5 md:px-10 max-w-6xl">
          {/* ── Header ── */}
          <div className="text-left mb-12 max-w-2xl">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] text-ink-dark tracking-tight mb-4">
              Контакты{" "}
              <span className="font-editorial italic text-coral font-medium">
                traffic63
              </span>
            </h1>
            <p className="font-body text-base sm:text-lg text-pencil leading-relaxed">
              Напишите в Telegram, ВКонтакте или оставьте контакты в форме — перезвоним в рабочее время, ответим на вопросы о запуске и ведении. Самара · работаем по всей России.
            </p>
          </div>

          {/* ── Main Contacts & Form Grid ── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Direct Messengers, Phone & Email */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {/* Telegram QR Card */}
              <a
                href="https://t.me/manager_traffic63"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden bg-paper-dark/60 dark:bg-paper-dark border border-line-blue hover:border-[#24A1DE]/60 rounded-[24px] p-5 transition-all duration-200 flex flex-col sm:flex-row items-center gap-5"
              >
                <div className="relative shrink-0 p-[2px] rounded-2xl bg-gradient-to-tr from-[#24A1DE] to-[#34b7f1]">
                  <div className="bg-white rounded-[14px] w-24 h-24 overflow-hidden relative">
                    <Image
                      src="/images/tg-qr.jpg"
                      alt="Telegram QR Code traffic63"
                      fill
                      sizes="96px"
                      className="object-cover object-top p-1.5"
                    />
                  </div>
                </div>

                <div className="flex-1 text-center sm:text-left min-w-0">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#24A1DE]/10 text-[#24A1DE] text-[11px] font-bold mb-1.5">
                    Telegram
                  </div>
                  <span className="block text-base sm:text-lg font-bold text-ink-dark group-hover:text-[#24A1DE] transition-colors leading-tight">
                    @manager_traffic63
                  </span>
                  <span className="block text-xs text-pencil mt-1">
                    Отвечаем быстрее всего
                  </span>
                </div>
              </a>

              {/* VKontakte QR Card */}
              <a
                href="https://vk.ru/traffic63.agency"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden bg-paper-dark/60 dark:bg-paper-dark border border-line-blue hover:border-[#0077FF]/60 rounded-[24px] p-5 transition-all duration-200 flex flex-col sm:flex-row items-center gap-5"
              >
                <div className="relative shrink-0 p-[2px] rounded-2xl bg-gradient-to-tr from-[#0077FF] to-[#00a2ff]">
                  <div className="bg-white rounded-[14px] w-24 h-24 overflow-hidden relative">
                    <Image
                      src="/images/vk-qr.png"
                      alt="VKontakte QR Code traffic63.agency"
                      fill
                      sizes="96px"
                      className="object-cover object-top p-1"
                    />
                  </div>
                </div>

                <div className="flex-1 text-center sm:text-left min-w-0">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0077FF]/10 text-[#0077FF] text-[11px] font-bold mb-1.5">
                    ВКонтакте
                  </div>
                  <span className="block text-base sm:text-lg font-bold text-ink-dark group-hover:text-[#0077FF] transition-colors leading-tight">
                    vk.ru/traffic63.agency
                  </span>
                  <span className="block text-xs text-pencil mt-1">
                    Наше сообщество
                  </span>
                </div>
              </a>

              {/* Phone & Email Split */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href="tel:+79198037232"
                  className="group bg-paper-dark/60 dark:bg-paper-dark border border-line-blue hover:border-coral/50 rounded-[20px] p-5 transition-colors flex items-center gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-ink-blue/10 text-ink-blue flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-semibold text-pencil">Телефон</span>
                    <span className="text-sm font-bold text-ink-dark group-hover:text-coral transition-colors truncate block">
                      +7 (919) 803-72-32
                    </span>
                  </div>
                </a>

                <a
                  href="mailto:traffic63.agency@mail.ru"
                  className="group bg-paper-dark/60 dark:bg-paper-dark border border-line-blue hover:border-coral/50 rounded-[20px] p-5 transition-colors flex items-center gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-ink-blue/10 text-ink-blue flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-semibold text-pencil">Почта</span>
                    <span className="text-sm font-bold text-ink-dark group-hover:text-coral transition-colors truncate block">
                      traffic63.agency@mail.ru
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Column: Lead Form Card */}
            <div className="lg:col-span-7 scroll-mt-28" id="contact">
              <div className="h-full bg-paper-dark/60 dark:bg-paper-dark border border-line-blue rounded-[28px] p-7 md:p-10 flex flex-col justify-between">
                <div>
                  <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-ink-dark tracking-tight mb-2">
                    Оставить заявку
                  </h2>
                  <p className="text-pencil text-base leading-relaxed mb-7">
                    Напишите пару слов о вашей задаче — мы перезвоним или напишем в Telegram и предложим решение.
                  </p>

                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
