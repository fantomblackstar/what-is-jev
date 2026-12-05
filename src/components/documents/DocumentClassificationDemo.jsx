import { useEffect, useState } from "react";
import DocumentCard from "./DocumentCard";
import { documentExamples, documentFrame } from "./documentExamples";

export default function DocumentClassificationDemo() {
  const [tick, setTick] = useState(0);
  const frame = documentFrame(tick);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let interval;
    const updatePlayback = () => {
      clearInterval(interval);
      if (!motion.matches) {
        interval = setInterval(() => {
          if (!document.hidden) setTick((value) => value + 1);
        }, 2000);
      }
    };
    updatePlayback();
    motion.addEventListener("change", updatePlayback);
    return () => {
      clearInterval(interval);
      motion.removeEventListener("change", updatePlayback);
    };
  }, []);

  return (
    <div className="rounded-3xl border border-white/90 bg-white/65 p-5 lg:px-6 lg:py-5">
      <div className="grid items-center gap-7 md:grid-cols-[1fr_1.15fr] lg:gap-10">
        <DocumentCard document={frame.document} tick={tick} />
        <div>
          <p className="text-[.625rem] font-semibold tracking-[.14em] text-cobalt uppercase">
            Interactive recreation · simulated decisions
          </p>
          <h2 className="mt-3 mb-4 text-2xl leading-tight font-semibold tracking-[-.04em] lg:text-3xl">
            One document.
            <br />
            The right workflow.
          </h2>
          <div
            role="group"
            aria-label="Document classification probabilities"
            className="space-y-2"
          >
            {documentExamples.map((example, index) => (
              <div
                key={example.category}
                style={{
                  "--category-color": example.color,
                  "--category-tint": example.tint,
                }}
                className={`group grid grid-cols-[5rem_1fr_3.5rem] items-center gap-3 rounded-xl px-3 py-2 transition-colors duration-300 hover:bg-(--category-tint) ${index === frame.index ? "bg-(--category-tint)" : "bg-transparent"}`}
              >
                <span
                  className={`text-base ${index === frame.index ? "font-semibold text-(--category-color)" : "text-stone-500"}`}
                >
                  {example.category}
                </span>
                <div className="h-2.5 overflow-hidden rounded-full bg-stone-200/70">
                  <div
                    className="h-full rounded-full bg-(--category-color) transition-[width] duration-300"
                    style={{ width: `${frame.probabilities[index]}%` }}
                  />
                </div>
                <strong
                  key={`${tick}-${index}`}
                  className={`origin-right text-right font-mono text-xl font-medium tabular-nums transition-[transform,color] duration-200 group-hover:scale-150 group-hover:text-(--category-color) ${index === frame.index ? "text-(--category-color)" : "text-stone-500"}`}
                >
                  {(frame.probabilities[index] / 100).toFixed(2)}
                </strong>
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-stone-500">
            Route to{" "}
            <strong
              style={{ color: frame.document.color }}
              className="font-semibold"
            >
              {frame.document.route}
            </strong>
          </p>
        </div>
      </div>
    </div>
  );
}
