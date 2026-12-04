"use client";

import type { CSSProperties, PointerEvent, ReactNode } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "./MotionFx";

/**
 * "Делаем бизнес, который видно в интернете" — bento of the four launch deliverables.
 * Ported from /concept (LaunchBento) and restyled with the main landing's
 * tokens (paper / ink-blue / Geist + editorial italic).
 */

/* Real posts from the «Томатис Самара» VK community we run
   (originals from vk.com/tomatis.samara, 480px wide for 3x screens). */
const POSTS = [
  { src: "/images/cases/vk-tomatis-post-1.webp", width: 480, height: 579 },
  { src: "/images/cases/vk-tomatis-post-2.webp", width: 480, height: 579 },
  { src: "/images/cases/vk-tomatis-post-3.webp", width: 480, height: 579 },
];

const spotlight = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

const Tile = ({
  variant,
  index,
  reduce,
  children,
}: {
  variant: "site" | "maps" | "social" | "posts";
  index: number;
  reduce: boolean;
  children: ReactNode;
}) => (
  <motion.div
    className={`bento__tile bento__tile--${variant}`}
    initial={reduce ? false : { opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    transition={{ duration: 0.8, delay: reduce ? 0 : index * 0.08, ease: EASE }}
  >
    <div className="bento__card" onPointerMove={spotlight}>
      {children}
    </div>
  </motion.div>
);

const Head = ({ num, title, text }: { num: string; title: string; text: string }) => (
  <div className="bento__head">
    <span className="bento__num">{num}</span>
    <h3 className="bento__title">{title}</h3>
    <p className="bento__text">{text}</p>
  </div>
);

export const LaunchBento = () => {
  const reduce = !!useReducedMotion();

  return (
    <section id="services" className="bento relative w-full bg-paper py-16 md:py-24 lg:py-28">
      <div className="container mx-auto px-5 md:px-10 max-w-7xl">
        <div className="flex flex-col items-start mb-10 md:mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-ink-dark leading-[1.1]">
            Бизнес, который{" "}
            <span className="font-editorial italic text-coral font-medium whitespace-nowrap">видно в интернете</span>
          </h2>
          <p className="font-body text-pencil text-base sm:text-[17px] leading-relaxed mt-4 max-w-lg">
            Сайт, карты и соцсеть — основа каждого тарифа. В «Старте» всё это за 30&nbsp;000&nbsp;₽ разово.
          </p>
        </div>

        <div className="bento__grid">
          {/* 01 — Landing */}
          <Tile variant="site" index={0} reduce={reduce}>
            <Head
              num="01"
              title="Лендинг под вашу услугу"
              text="Одна страница, которая объясняет, сколько стоит и как записаться. Готова к рекламе с первого дня."
            />
            <div className="bento__site">
              <div className="bento__browser">
                <div className="bento__browser-bar">
                  <i /><i /><i />
                  <span>tomatis-samara.ru</span>
                </div>
                <Image
                  src="/images/cases/tomatis-hero.webp"
                  alt="Пример: сайт центра «Томатис Самара», сделанный traffic63"
                  width={1024}
                  height={550}
                  sizes="(max-width: 56rem) 90vw, 520px"
                />
              </div>
            </div>
          </Tile>

          {/* 02 — Maps */}
          <Tile variant="maps" index={1} reduce={reduce}>
            <div className="bento__maps" aria-hidden="true">
              <div className="bento__maps-search">
                <span>⌕</span> кофейня рядом
              </div>
              <span className="bento__pin bento__pin--1" />
              <span className="bento__pin bento__pin--2" />
              <span className="bento__pin bento__pin--3" />
              <span className="bento__pin bento__pin--you" />
              <div className="bento__maps-card">
                <strong>Ваш бизнес</strong>
                <small>★ 4,9 · открыто</small>
              </div>
            </div>
            <Head
              num="02"
              title="2ГИС и Яндекс Карты"
              text="Заполненные карточки: фото, цены, часы работы. Люди рядом находят вас, а не соседа."
            />
          </Tile>

          {/* 03 — Social */}
          <Tile variant="social" index={2} reduce={reduce}>
            <Head
              num="03"
              title="Сообщество ВКонтакте или Telegram"
              text="Обложка, меню, описание, кнопка записи — сообщество, в которое хочется вступить."
            />
            <div className="bento__social">
              <Image
                src="/images/cases/vk-tomatis-community.webp"
                alt="Пример: сообщество ВКонтакте «Томатис Самара», оформленное traffic63"
                width={1280}
                height={844}
                sizes="(max-width: 56rem) 90vw, 420px"
              />
              <span className="bento__bubble bento__bubble--1" aria-hidden="true">+1 подписчик</span>
              <span className="bento__bubble bento__bubble--2" aria-hidden="true">♥ 24</span>
              <span className="bento__bubble bento__bubble--3" aria-hidden="true">Новое сообщение</span>
            </div>
          </Tile>

          {/* 04 — Posts */}
          <Tile variant="posts" index={3} reduce={reduce}>
            <div className="bento__posts" aria-hidden="true">
              {POSTS.map((p, i) => (
                <div key={p.src} className="bento__post" style={{ "--i": i } as CSSProperties}>
                  <Image src={p.src} alt="" width={p.width} height={p.height} sizes="160px" />
                </div>
              ))}
            </div>
            <Head
              num="04"
              title="Первые посты и оформление"
              text="Стартовый контент, чтобы страница не выглядела пустой в день запуска. На примере — посты для «Томатис Самара»."
            />
          </Tile>
        </div>
      </div>
    </section>
  );
};
