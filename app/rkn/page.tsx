"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ContactForm } from "@/components/sections/ContactForm";

export default function RknPage() {
  return (
    <div className="relative min-h-screen bg-paper overflow-x-clip pt-24 md:pt-32 font-body">
      <Header />

      <main className="container mx-auto px-5 md:px-10 py-14 md:py-20 max-w-4xl flex flex-col items-center justify-center text-center">
        <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-ink-dark mb-6 tracking-tight">
          Регистрация в{" "}
          <span className="font-editorial italic text-coral font-medium">РКН</span>
        </h1>

        <div className="font-body text-base md:text-lg text-pencil leading-relaxed mb-10 max-w-2xl text-center flex flex-col gap-4">
          <p>
            По закону № 152-ФЗ «О персональных данных» любой сайт или лендинг с формой заявки обязан быть зарегистрирован в реестре операторов Роскомнадзора.
          </p>
          <p className="font-semibold text-ink-dark text-lg">
            При заказе разработки сайта в traffic63 мы помогаем подготовить документы и оформить заявку.
          </p>
          <p>
            Подготовим политику конфиденциальности, настроим уведомление об обработке данных на сайте и подскажем порядок подачи уведомления в РКН.
          </p>
        </div>

        <div className="w-full max-w-2xl bg-paper-dark/70 dark:bg-paper-dark p-7 md:p-10 rounded-[28px] border border-line-blue shadow-sm">
          <h2 className="font-heading text-2xl font-extrabold text-ink-dark mb-6 text-center">
            Обсудить проект
          </h2>
          <ContactForm defaultMessage="Здравствуйте! Хочу обсудить разработку сайта и помощь с документами для РКН." />
        </div>
      </main>

      <Footer />
    </div>
  );
}
