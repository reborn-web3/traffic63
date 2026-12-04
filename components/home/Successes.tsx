"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { WORKS } from "@/lib/works";
import { EASE } from "./MotionFx";

/**
 * "Наши успехи" — a narrow strip of real cases right after the launch bento.
 * One card per client; it opens the case study, or the live site while
 * there is no write-up yet. Real projects only (see lib/works.ts).
 */

type Case = {
  key: string;
  client: string;
  title: string;
  /** A screenshot, or a big result figure in its place. */
  img?: { src: string; width: number; height: number };
  stat?: { value: string; label: string };
  href: string;
  external?: boolean;
  cta: string;
};

const work = (id: string) => WORKS.find((w) => w.id === id)!;

const CASES: Case[] = [
  {
    // Published case study (Sanity blog): VK ads for «Томатис Самара».
    key: "tomatis-vk-ads",
    client: "Томатис Самара · VK Реклама",
    title: "Каждая 1 000 ₽ рекламы вернула 30 000 ₽ выручки",
    stat: { value: "3000%", label: "ROI" },
    href: "/blog/3000-roi-effektivnaya-vk-reklama-or-reklamnyi-keis",
    cta: "Читать кейс",
  },
  {
    key: "tomatis",
    client: "Томатис Самара",
    title: "Сайт и сообщество ВКонтакте для центра",
    img: { src: "/images/cases/tomatis-hero.webp", width: 1024, height: 550 },
    href: work("tomatis-site").caseHref!,
    cta: "Читать кейс",
  },
  {
    key: "rtc",
    client: "РТС-Телеком",
    title: "Корпоративный сайт с каталогом",
    img: { src: "/images/cases/rtc-telecom.webp", width: 536, height: 288 },
    href: `https://${work("rtc-telecom").url}`,
    external: true,
    cta: "Смотреть сайт",
  },
];

export const Successes = () => {
  const reduce = !!useReducedMotion();

  return (
    <section id="successes" className="successes relative w-full bg-paper pb-16 md:pb-24">
      <div className="container mx-auto px-5 md:px-10 max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 mb-6 md:mb-8">
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-ink-dark leading-[1.1]">
            Наши <span className="font-editorial italic text-coral font-medium">успехи</span>
          </h2>
          <Link
            href="/works"
            className="font-body text-sm font-bold text-ink-blue hover:text-coral transition-colors"
          >
            Все работы →
          </Link>
        </div>

        <ul className="successes__list">
          {CASES.map((c, i) => {
            const body = (
              <>
                {c.img ? (
                  <span className="successes__thumb">
                    <Image src={c.img.src} alt="" width={c.img.width} height={c.img.height} sizes="160px" />
                  </span>
                ) : c.stat ? (
                  <span className="successes__thumb successes__thumb--stat">
                    <strong>{c.stat.value}</strong>
                    <small>{c.stat.label}</small>
                  </span>
                ) : null}
                <span className="successes__body">
                  <span className="successes__client">{c.client}</span>
                  <span className="successes__title">{c.title}</span>
                  <span className="successes__cta">
                    {c.cta} <span aria-hidden="true">{c.external ? "↗" : "→"}</span>
                  </span>
                </span>
              </>
            );
            return (
              <motion.li
                key={c.key}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.7, delay: reduce ? 0 : i * 0.08, ease: EASE }}
              >
                {c.external ? (
                  <a className="successes__card" href={c.href} target="_blank" rel="noopener noreferrer">
                    {body}
                  </a>
                ) : (
                  <Link className="successes__card" href={c.href}>
                    {body}
                  </Link>
                )}
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
