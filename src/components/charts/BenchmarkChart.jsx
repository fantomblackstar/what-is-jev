import InteractiveBarRow from "./InteractiveBarRow";
import { getModelColor } from "../../data/modelColors";

const summaryTheme = {
  panel: "border-indigo-200 bg-indigo-100/70",
  accent: "text-indigo-700",
  line: "border-indigo-300/50",
};

export default function BenchmarkChart({ slide }) {
  const theme = summaryTheme;
  return (
    <div className="grid items-center gap-7 lg:grid-cols-[2.7fr_1fr]">
      <div
        className="rounded-3xl border border-white/90 bg-white/65 p-5 lg:py-7 lg:pr-5 lg:pl-7"
        role="group"
        aria-label={`${slide.metric}. ${slide.rows.map((r) => `${r[0]}: ${r[2]}`).join("; ")}`}
      >
        <h2 className="text-lg font-semibold tracking-tight lg:text-xl">
          {slide.metric}
        </h2>
        <p className="mt-1 mb-6 text-xs text-stone-500">{slide.unit}</p>
        <div className="space-y-1">
          {slide.rows.map(([label, value, display]) => (
            <InteractiveBarRow
              key={label}
              label={label}
              value={value}
              display={display}
              max={slide.max}
              {...getModelColor(label)}
            />
          ))}
        </div>
        <div className="mt-4 grid grid-cols-[1fr_6rem] gap-4 lg:grid-cols-[10.625rem_1fr_6rem]">
          <div className="flex justify-between border-t border-stone-200 pt-2 text-[0.625rem] text-stone-400 lg:col-start-2">
            {slide.ticks.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
      </div>
      <aside
        className={`relative overflow-hidden rounded-3xl border p-6 lg:py-9 ${theme.panel}`}
      >
        <div
          className={`absolute -right-14 -top-14 size-44 rounded-full border ${theme.line}`}
          aria-hidden="true"
        />
        <span
          className={`relative text-[0.625rem] font-medium tracking-[.16em] uppercase ${theme.accent}`}
        >
          In this benchmark
        </span>
        <strong
          className={`relative my-4 block text-[clamp(2.625rem,4.3vw,4.125rem)] leading-none font-medium tracking-[-.06em] ${theme.accent}`}
        >
          {slide.stat}
        </strong>
        <p className="relative text-base leading-relaxed text-stone-600">
          {slide.takeaway}
        </p>
        <div className="mt-7 flex gap-1" aria-hidden="true">
          {[
            "bg-indigo-400",
            "bg-violet-400",
            "bg-teal-400",
            "bg-orange-300",
          ].map((c) => (
            <span key={c} className={`h-1 w-8 rounded-full ${c}`} />
          ))}
        </div>
      </aside>
    </div>
  );
}
