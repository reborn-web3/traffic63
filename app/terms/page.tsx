import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  CONTACTS,
  CUSTOM_FROM,
  GROWTH_PRICES,
  LAUNCH_TERM,
  LEGAL,
  NOT_INCLUDED,
  PRICES,
  formatRub,
} from "@/lib/offer";

interface TermsSection {
  num: string;
  tag: string;
  title: string;
  paragraphs: string[];
}

const contractor = LEGAL.name
  ? `${LEGAL.name}${LEGAL.inn ? `, ИНН ${LEGAL.inn}` : ""}${LEGAL.ogrn ? `, ОГРН ${LEGAL.ogrn}` : ""}`
  : "агентство traffic63";

const sections: TermsSection[] = [
  {
    num: "01",
    tag: "ОБЩИЕ ПОЛОЖЕНИЯ",
    title: "Что это за документ",
    paragraphs: [
      `Этот документ — публичная оферта (ст. 437 ГК РФ): предложение ${contractor} (далее — Исполнитель) заключить договор на оказание услуг на условиях, описанных ниже. Заказчик — лицо, принявшее оферту.`,
      "Оферта принята (акцептована), когда Заказчик оплатил счёт Исполнителя полностью или частично (п. 3 ст. 438 ГК РФ). С этого момента договор считается заключённым. Заявка на сайте, звонок или переписка договором не являются: это повод обсудить задачу и выставить счёт.",
      "Если стороны подписали отдельный договор, действует он, а оферта применяется в части, которую он не регулирует.",
    ],
  },
  {
    num: "02",
    tag: "ПРЕДМЕТ",
    title: "Какие услуги мы оказываем",
    paragraphs: [
      "Запуск онлайн-присутствия бизнеса: сайт (лендинг, многостраничный сайт, интернет-магазин или сервис), оформление карточек в 2ГИС и Яндекс Картах, создание сообщества ВКонтакте или в Telegram, настройка рекламы в Яндекс Директе и VK Рекламе, подключение Яндекс Метрики.",
      "Ежемесячное ведение: домен, хостинг и техподдержка сайта, ответы на отзывы на картах, публикации в соцсетях, статьи в блог, ведение рекламы, правки и ежемесячный отчёт.",
      "Конкретный состав работ определяется выбранным тарифом, а для тарифа «Ультра» — сметой. Состав тарифов опубликован на странице «Цены» (traffic63.ru/prices) и действует на дату оплаты счёта.",
    ],
  },
  {
    num: "03",
    tag: "ТАРИФЫ И ОПЛАТА",
    title: "Сколько стоит и как платить",
    paragraphs: [
      `Тарифы: «Старт» — запуск ${formatRub(PRICES.launch)}, ведение ${formatRub(PRICES.monthly)} в месяц; «Про» — запуск ${formatRub(GROWTH_PRICES.launch)}, ведение ${formatRub(GROWTH_PRICES.monthly)} в месяц; «Ультра» — от ${formatRub(CUSTOM_FROM)}, точная стоимость и сроки фиксируются в смете до начала работ и в процессе не растут.`,
      "Запуск оплачивается до начала работ. Ведение оплачивается вперёд, в начале каждого календарного месяца. Оплата — безналичная, по счёту Исполнителя. По итогам работ Исполнитель предоставляет закрывающие документы.",
      `Не входят в стоимость тарифов и оплачиваются Заказчиком отдельно: ${NOT_INCLUDED.map((s) => s.charAt(0).toLowerCase() + s.slice(1)).join("; ")}.`,
      "Переход на другой тариф: ведение пересчитывается по новому тарифу со следующего месяца, стоимость дополнительных работ при переходе (доработка сайта, запуск рекламы) согласуется до их начала.",
    ],
  },
  {
    num: "04",
    tag: "ПОРЯДОК РАБОТ",
    title: "Как проходит работа",
    paragraphs: [
      `Заказчик передаёт материалы: фото, прайс, контакты и доступы к уже существующим карточкам и сообществам. Срок запуска — ${LAUNCH_TERM} с момента получения материалов. Модерация на площадках (2ГИС, Яндекс Карты, рекламные системы) может занять дополнительное время и от Исполнителя не зависит.`,
      "Тексты, структуру и оформление готовит Исполнитель. Заказчик гарантирует, что у него есть права на переданные материалы (фото, логотипы, тексты) и что сведения о его бизнесе достоверны.",
      "Результат запуска показывается Заказчику, правки вносятся в рамках согласованного состава работ. Если в течение 5 рабочих дней после сдачи Заказчик не прислал замечаний, работы считаются принятыми.",
      `Связь — по телефону, в Telegram (${CONTACTS.telegram}) и по почте ${CONTACTS.email}. Сообщения в этих каналах стороны признают официальной перепиской.`,
    ],
  },
  {
    num: "05",
    tag: "ПРАВА НА РЕЗУЛЬТАТ",
    title: "Чьё всё, что мы сделали",
    paragraphs: [
      "Карточки в 2ГИС и Яндекс Картах, сообщества в соцсетях и рекламные кабинеты с самого начала оформляются на Заказчика.",
      "Пока действует ведение, домен и хостинг сайта обслуживает Исполнитель. При прекращении ведения Исполнитель переносит домен на Заказчика и передаёт файлы сайта. Исключительные права на сайт, созданный для Заказчика, переходят к Заказчику после полной оплаты запуска.",
    ],
  },
  {
    num: "06",
    tag: "ДАННЫЕ КЛИЕНТОВ",
    title: "Персональные данные посетителей сайта Заказчика",
    paragraphs: [
      "Формы заявок на сайтах Заказчика работают через сервер Исполнителя и пересылают заявки на почту Заказчика. Оператором персональных данных посетителей является Заказчик, Исполнитель обрабатывает их по его поручению (ч. 3 ст. 6 152-ФЗ) и только для доставки заявок.",
      "Исполнитель не хранит заявки после доставки, использует серверы в России, соблюдает конфиденциальность и меры защиты по ст. 19 152-ФЗ. Политику конфиденциальности для сайта Заказчика Исполнитель помогает подготовить в рамках запуска.",
    ],
  },
  {
    num: "07",
    tag: "ОТВЕТСТВЕННОСТЬ",
    title: "Что мы гарантируем и что нет",
    paragraphs: [
      "Исполнитель гарантирует выполнение работ, входящих в тариф, в согласованные сроки, а также работу сайта и своевременные ответы на отзывы на время ведения.",
      "Количество заявок и продаж зависит от спроса, цен, конкуренции, рекламного бюджета и правил площадок, поэтому Исполнитель не гарантирует конкретного числа обращений или позиций в поиске и на картах. Исполнитель не отвечает за блокировки и решения модерации площадок, вызванные содержанием, которое предоставил Заказчик.",
      "Ответственность Исполнителя ограничена суммой, уплаченной Заказчиком за тот месяц или этап, в котором возникло нарушение. Стороны освобождаются от ответственности при обстоятельствах непреодолимой силы.",
    ],
  },
  {
    num: "08",
    tag: "СРОК И РАСТОРЖЕНИЕ",
    title: "Как прекратить работу",
    paragraphs: [
      "Минимального срока у ведения нет. Чтобы прекратить ведение, Заказчик предупреждает Исполнителя за один месяц — письмом на почту или сообщением в Telegram. Оплаченный месяц ведения доводится до конца, следующий не выставляется.",
      "Если Заказчик отказывается от запуска до его завершения, он оплачивает фактически выполненную часть работ, остаток предоплаты возвращается.",
      "При неоплате очередного месяца ведения Исполнитель вправе приостановить работы по ведению до оплаты.",
    ],
  },
  {
    num: "09",
    tag: "ИЗМЕНЕНИЯ",
    title: "Изменение условий",
    paragraphs: [
      `Исполнитель может изменить оферту, опубликовав новую редакцию на этой странице. Для уже оплаченного периода действуют условия на дату оплаты; новая цена ведения применяется не раньше следующего месяца после уведомления Заказчика. Текущая редакция — от ${LEGAL.edition}`,
      "Споры стороны решают переговорами, а если договориться не удалось — в суде по месту нахождения Исполнителя, если закон не устанавливает иное.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="relative min-h-screen bg-paper overflow-x-clip font-body">
      <Header />

      <main style={{ paddingTop: "140px", paddingBottom: "80px" }} className="relative z-10">
        <div className="container mx-auto px-5 md:px-10">
          
          {/* ── Page Header ── */}
          <div
            className="rise max-w-[1100px] text-left mb-16"
          >
            <h1 className="font-heading text-4xl sm:text-7xl lg:text-[90px] font-black leading-[0.95] text-ink-dark tracking-tighter uppercase select-none mb-12">
              Публичная <br />
              <span className="font-serif italic text-coral lowercase font-normal tracking-normal">оферта.</span>
            </h1>

            {/* Description Row (matching Privacy page) */}
            <div className="border-t border-line-blue pt-10 pb-6 text-left">
              <p className="font-body text-lg md:text-xl lg:text-[22px] text-pencil leading-relaxed font-medium max-w-[720px]">
                Условия, на которых мы запускаем и ведём сайт, карты, соцсети и рекламу: что входит в тарифы, как платить, кому принадлежит результат и как прекратить работу.
              </p>
            </div>
          </div>

          {/* ── Terms Content (Editorial layout) ── */}
          <div className="max-w-[900px] mx-auto mt-12 mb-20">
            {sections.map((section) => (
              <div 
                key={section.num}
                className="border-t border-line-blue py-10 md:py-12 flex flex-col md:flex-row gap-6 md:gap-12 reveal"
              >
                {/* Left meta block */}
                <div className="md:w-1/4 flex justify-between md:flex-col md:justify-start gap-4">
                  <span className="font-body text-xs font-black text-ink-dark select-none mt-1">
                    {section.num}
                  </span>
                  <span className="font-heading text-[10px] font-extrabold tracking-widest text-pencil select-none uppercase mt-1">
                    {section.tag}
                  </span>
                </div>

                {/* Right content block */}
                <div className="md:w-3/4 text-left">
                  <h2 className="font-heading text-xl md:text-2xl font-black text-ink-dark mb-5 uppercase tracking-tight">
                    {section.title}
                  </h2>
                  <div className="flex flex-col gap-4">
                    {section.paragraphs.map((p, i) => (
                      <p 
                        key={i} 
                        className="font-body text-sm md:text-base text-pencil leading-relaxed font-medium"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            {LEGAL.name && (
              <div className="border-t border-line-blue py-10 md:py-12 flex flex-col md:flex-row gap-6 md:gap-12 reveal">
                <div className="md:w-1/4">
                  <span className="font-heading text-[10px] font-extrabold tracking-widest text-pencil select-none uppercase mt-1">
                    РЕКВИЗИТЫ
                  </span>
                </div>
                <div className="md:w-3/4 text-left font-body text-sm md:text-base text-pencil leading-relaxed font-medium flex flex-col gap-1">
                  <p className="text-ink-dark font-bold">{LEGAL.name}</p>
                  {LEGAL.inn && <p>ИНН {LEGAL.inn}</p>}
                  {LEGAL.ogrn && <p>ОГРН {LEGAL.ogrn}</p>}
                  {LEGAL.address && <p>{LEGAL.address}</p>}
                  <p>{CONTACTS.email} · {CONTACTS.phone}</p>
                </div>
              </div>
            )}
            <div className="border-t border-line-blue"></div>
          </div>

          {/* ── Footer Contact CTA ── */}
          <div className="max-w-[720px] mx-auto text-center reveal border border-line-blue rounded-[32px] p-8 md:p-12 bg-paper-dark relative overflow-hidden">
            {/* SVG Grid background */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="terms-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--line-blue)" strokeWidth="0.8" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#terms-grid)" />
            </svg>

            <div className="relative z-10 flex flex-col items-center">
              <span className="font-heading text-[10px] font-extrabold tracking-widest text-coral uppercase mb-2 select-none">
                ✦ ЕСТЬ ВОПРОСЫ ПО ОФЕРТЕ?
              </span>
              <h3 className="font-heading font-extrabold text-xl md:text-2xl text-ink-dark mb-4">Нужен договор на бумаге?</h3>
              <p className="font-body text-sm text-pencil leading-relaxed mb-6 max-w-[500px]">
                Подпишем отдельный договор с ИП или ООО на этих условиях или уточним оплату — напишите на почту.
              </p>
              <a
                href={`mailto:${CONTACTS.email}`}
                className="font-heading text-xs font-black uppercase tracking-widest bg-coral hover:bg-coral-dark text-white py-4 px-8 rounded-full transition-all hover:shadow-md cursor-pointer select-none"
              >
                {CONTACTS.email}
              </a>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
