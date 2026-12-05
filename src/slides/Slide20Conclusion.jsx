import SlideLayout from "../components/presentation/SlideLayout";
import { slides } from "../data/slides";

export default function Slide20Conclusion() {
  const slide = slides[19];
  return (
    <SlideLayout slide={slide} tone="blue">
      <>
        <div className="grid gap-6 md:grid-cols-3 [&>div]:rounded-3xl [&>div]:border [&>div]:border-white [&>div:nth-child(1)]:bg-indigo-100/80 [&>div:nth-child(2)]:bg-violet-100/80 [&>div:nth-child(3)]:bg-teal-100/80 [&>div]:p-6 [&_h2]:my-4 [&_h2]:text-xl [&_h2]:font-semibold [&_p]:text-base [&_p]:leading-relaxed [&_p]:text-stone-600">
          {[
            [
              "01",
              "Fast and efficient",
              "Independent benchmarks showed lower latency and cost than the tested general-purpose LLMs.",
            ],
            [
              "02",
              "Specialized, not universally smarter",
              "Strong at structured decisions; not always more accurate on complex tasks.",
            ],
            [
              "03",
              "Built for real applications",
              "Combine decision models, traditional LLMs, and deterministic code.",
            ],
          ].map(([n, t, d]) => (
            <div key={n}>
              <span className="text-xs font-semibold uppercase tracking-[.14em] text-stone-500">
                {n}
              </span>
              <h2>{t}</h2>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </>
    </SlideLayout>
  );
}
