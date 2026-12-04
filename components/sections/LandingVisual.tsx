import Link from "next/link";
import { ServiceVisual } from "./ServiceVisuals";
import type { LandingData } from "@/lib/landing";

const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div
    className={`rounded-[22px] border border-line-blue/90 bg-paper shadow-[0_20px_50px_-15px_rgba(15,23,42,0.14)] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.6)] ${className}`}
  >
    {children}
  </div>
);

/** Stylised map search: the visitor's business wins the "near me" query. */
const MapsMock = ({ query, name }: { query: string; name: string }) => (
  <Card className="relative w-full max-w-[460px] aspect-[5/4] overflow-hidden">
    <div className="map-mock absolute inset-0" aria-hidden="true" />
    <div className="absolute left-[8%] right-[8%] top-[8%] flex items-center gap-2 rounded-xl border border-line-blue bg-paper px-4 py-3 text-sm text-pencil shadow-sm">
      <span aria-hidden="true">⌕</span> {query}
    </div>
    {[
      ["22%", "48%"],
      ["70%", "40%"],
      ["78%", "70%"],
    ].map(([l, t]) => (
      <span
        key={l + t}
        className="absolute w-3.5 h-3.5 rounded-full bg-pencil/30 border-2 border-paper"
        style={{ left: l, top: t }}
        aria-hidden="true"
      />
    ))}
    <span
      className="absolute left-[44%] top-[52%] w-6 h-6 rounded-full bg-coral border-4 border-paper shadow-lg ring-8 ring-coral/15"
      aria-hidden="true"
    />
    <div className="absolute left-[8%] right-[8%] bottom-[8%] rounded-2xl border border-line-blue bg-paper p-4 shadow-md">
      <div className="flex items-center justify-between">
        <strong className="font-heading text-base text-ink-dark">{name}</strong>
        <span className="text-xs font-bold text-emerald-600">открыто</span>
      </div>
      <div className="mt-1 text-sm text-pencil">★ 4,9 · фото · цены · ответы на отзывы</div>
      <div className="mt-3 flex gap-2">
        <span className="rounded-lg bg-ink-blue px-3 py-1.5 text-xs font-bold text-white">Позвонить</span>
        <span className="rounded-lg border border-line-blue px-3 py-1.5 text-xs font-bold text-ink-dark">Маршрут</span>
        <span className="rounded-lg border border-line-blue px-3 py-1.5 text-xs font-bold text-ink-dark">Сайт</span>
      </div>
    </div>
  </Card>
);

/** Example of the monthly report the support plan produces. */
const SupportMock = () => (
  <Card className="w-full max-w-[440px] p-6 md:p-7">
    <div className="flex items-center justify-between mb-5">
      <span className="font-heading text-lg font-extrabold text-ink-dark">Отчёт за месяц</span>
      <span className="rounded-full bg-paper-dark px-2.5 py-1 text-[11px] font-bold text-pencil">пример</span>
    </div>
    <ul className="flex flex-col gap-3">
      {[
        ["Сайт", "работает, домен продлён"],
        ["Карты", "все отзывы с ответами"],
        ["Соцсеть", "посты вышли по плану"],
        ["Правки", "новые цены на сайте и в карточках"],
      ].map(([k, v]) => (
        <li key={k} className="flex items-start gap-3 rounded-xl border border-line-blue/80 bg-paper-dark/40 px-4 py-3">
          <svg className="w-4 h-4 mt-0.5 shrink-0 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          <span className="text-sm">
            <strong className="text-ink-dark">{k}:</strong> <span className="text-pencil">{v}</span>
          </span>
        </li>
      ))}
    </ul>
  </Card>
);

/** Ads: a search-ad snippet (illustration) plus the real ROI case. */
const AdsMock = () => (
  <div className="relative w-full max-w-[460px] flex flex-col gap-4">
    <div aria-hidden="true">
    <Card className="p-5 md:p-6">
      <div className="flex items-center gap-2 rounded-xl border border-line-blue bg-paper px-4 py-2.5 text-sm text-pencil">
        <span>⌕</span> логопед для ребёнка самара
      </div>
      <div className="mt-4 flex flex-col gap-1">
        <span className="text-xs text-pencil">
          <strong className="text-ink-dark">Реклама</strong> · ваш-сайт.ru
        </span>
        <span className="font-heading text-[17px] font-extrabold text-ink-blue leading-snug">
          Логопед для ребёнка в Самаре — запись онлайн
        </span>
        <span className="text-sm text-pencil leading-relaxed">
          Пройдите экспресс-тест из 5 вопросов и узнайте, какая помощь нужна вашему ребёнку.
        </span>
      </div>
      <div className="mt-4 flex gap-2">
        <span className="rounded-lg bg-paper-dark px-3 py-1.5 text-xs font-bold text-ink-dark">Яндекс Директ</span>
        <span className="rounded-lg bg-paper-dark px-3 py-1.5 text-xs font-bold text-ink-dark">VK Реклама</span>
      </div>
    </Card>
    </div>
    <Link
      href="/blog/3000-roi-effektivnaya-vk-reklama-or-reklamnyi-keis"
      className="group ml-auto -mt-8 mr-[-4%] w-[78%] flex items-center gap-4 rounded-[22px] p-4 pr-5 text-white bg-gradient-to-br from-[#1e3a8a] to-[#2563eb] shadow-[0_20px_50px_-15px_rgba(37,99,235,0.55)] transition-transform hover:-translate-y-1"
    >
      <span className="ads-roi font-black italic leading-none">3000%</span>
      <span className="flex flex-col text-sm leading-snug">
        <strong>ROI во VK Рекламе</strong>
        <span className="text-white/75 whitespace-nowrap">кейс «Томатис Самара» →</span>
      </span>
    </Link>
  </div>
);

/** Niche: the map card plus example posts for that business type. */
const NicheMock = ({
  query,
  name,
  posts,
}: {
  query: string;
  name: string;
  posts: { tag: string; text: string }[];
}) => (
  <div className="relative w-full max-w-[480px]">
    <MapsMock query={query} name={name} />
    <div className="relative -mt-10 ml-auto mr-[-4%] w-[72%] flex flex-col gap-2.5" aria-hidden="true">
      {posts.map((p, i) => (
        <Card key={p.tag} className={`px-4 py-3 ${i === 1 ? "-translate-x-6" : ""}`}>
          <span className="block text-[11px] font-bold uppercase tracking-wider text-coral">{p.tag}</span>
          <span className="block text-sm font-semibold text-ink-dark mt-0.5">{p.text}</span>
        </Card>
      ))}
    </div>
  </div>
);

export const LandingVisual = ({ visual }: { visual: LandingData["visual"] }) => {
  switch (visual.kind) {
    case "web":
      return <ServiceVisual slug="web-development" />;
    case "smm":
      return <ServiceVisual slug="smm" />;
    case "maps":
      return <MapsMock query={visual.query} name={visual.name} />;
    case "support":
      return <SupportMock />;
    case "ads":
      return <AdsMock />;
    case "niche":
      return <NicheMock query={visual.query} name={visual.name} posts={visual.posts} />;
  }
};
