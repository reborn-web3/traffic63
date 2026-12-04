"use client";

import Link from "next/link";
import { CountUp } from "@/components/ui/MotionFx";
import { Reveal } from "@/components/ui/Reveal";
import { PLANS } from "@/lib/offer";
import { goToForm } from "@/lib/prefill";

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

export const TwoSteps = ({ id = "steps" }: { id?: string }) => {
  return (
    <section id={id} className="steps relative w-full py-16 md:py-24 lg:py-28">
      <div className="container mx-auto px-5 md:px-10 max-w-6xl">
        <div className="flex flex-col items-center text-center mb-10 md:mb-14">
          <div className="steps__index" aria-hidden="true">
            <span>01</span>
            <i />
            <span>02</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-ink-dark leading-[1.1] mt-5">
            Два простых{" "}
            <span className="font-editorial italic text-coral font-medium">шага</span>
          </h2>
          <p className="font-body text-pencil text-base sm:text-[17px] leading-relaxed mt-4 max-w-md">
            Тариф «Старт»: запуск под ключ и ведение по фиксированной цене.
          </p>
        </div>

        <div className="steps__grid">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.name} className="steps__wrap" delay={i * 0.12}>
              <div className={`steps__card${plan.accent ? " steps__card--accent" : ""}`}>
                <span className="steps__step">{plan.step}</span>
                <h3 className="steps__name">{plan.name}</h3>
                <div>
                  <div className="steps__price">
                    <CountUp to={plan.price} />&nbsp;₽
                  </div>
                  <p className="steps__note">{plan.note}</p>
                </div>
                <ul className="steps__list">
                  {plan.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="mt-auto">
                  <button type="button" className="steps__btn" onClick={() => goToForm(plan.formMessage)}>
                    {plan.cta}
                    <span className="steps__btn-arrow"><Arrow /></span>
                  </button>
                </div>
              </div>
              {i === 0 && (
                <span className="steps__connector" aria-hidden="true">
                  <Arrow />
                </span>
              )}
            </Reveal>
          ))}
        </div>

        <p className="tariffs__foot">
          Нужны реклама, большой сайт или интернет-магазин?{" "}
          <Link href="/prices" className="tariffs__foot-link">
            Все тарифы →
          </Link>
        </p>
      </div>
    </section>
  );
};
