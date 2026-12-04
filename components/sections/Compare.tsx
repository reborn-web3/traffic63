import { COMPARE } from "@/lib/offer";
import { Section, SectionHead } from "@/components/ui/SectionHead";

/** "Why is this a good deal" — the price next to the real alternatives. */
export const Compare = () => {
  const last = COMPARE.columns.length - 1;
  return (
    <Section id="compare" tone="tint">
      <SectionHead
        title="Дешевле, чем"
        accent="один сотрудник"
        lead="Сравните с тем, как это обычно устроено у малого бизнеса."
      />
      {/* Phones: one card per question, our answer first — a scrolled table would hide our column */}
      <ul className="md:hidden flex flex-col gap-3">
        {COMPARE.rows.map((row) => (
          <li key={row.label} className="rounded-[20px] border border-line-blue bg-paper p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-pencil">{row.label}</p>
            <p className="mt-2 flex items-center gap-2 font-heading text-lg font-extrabold text-ink-blue">
              <span className="grid place-items-center w-5 h-5 rounded-full bg-ink-blue text-white text-[11px]" aria-hidden="true">✓</span>
              <span className="sr-only">{COMPARE.columns[last]}: </span>
              {row.values[last]}
            </p>
            <dl className="mt-3 pt-3 border-t border-line-blue/70 grid grid-cols-2 gap-3 text-sm">
              {COMPARE.columns.slice(0, last).map((col, i) => (
                <div key={col}>
                  <dt className="text-xs text-pencil">{col}</dt>
                  <dd className="text-ink-dark/80 mt-0.5">{row.values[i]}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>

      <div className="hidden md:block">
        <table className="w-full min-w-[640px] border-separate border-spacing-0 text-left text-sm md:text-[15px]">
          <caption className="sr-only">Сравнение: штатный маркетолог, фрилансеры и traffic63</caption>
          <thead>
            <tr>
              <th scope="col" className="p-4" />
              {COMPARE.columns.map((col, i) => (
                <th
                  key={col}
                  scope="col"
                  className={`p-4 font-heading font-extrabold ${
                    i === last ? "rounded-t-2xl bg-ink-blue text-white" : "text-ink-dark"
                  }`}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARE.rows.map((row, r) => (
              <tr key={row.label}>
                <th scope="row" className="p-4 font-body font-semibold text-pencil border-t border-line-blue/70">
                  {row.label}
                </th>
                {row.values.map((v, i) => (
                  <td
                    key={i}
                    className={`p-4 border-t ${
                      i === last
                        ? `bg-ink-blue/[0.07] border-ink-blue/20 font-bold text-ink-dark ${
                            r === COMPARE.rows.length - 1 ? "rounded-b-2xl" : ""
                          }`
                        : "border-line-blue/70 text-ink-dark/80"
                    }`}
                  >
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs text-pencil">Стоимость сотрудника и фрилансеров — средняя оценка по рынку.</p>
    </Section>
  );
};
