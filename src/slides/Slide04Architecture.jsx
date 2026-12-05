import SlideLayout from "../components/presentation/SlideLayout";
import { slides } from "../data/slides";
const stages = [
  [
    "01",
    "Input state + questions",
    "Customer message, context, allowed answers",
    "bg-blue-100 text-blue-800 border-blue-200",
  ],
  [
    "02",
    "System One Model",
    "Decision-focused architecture, rather than prose generation",
    "bg-violet-100 text-violet-800 border-violet-200",
  ],
  [
    "03",
    "Parallel sampler",
    "Evaluates predefined questions and probabilities from shared context",
    "bg-teal-100 text-teal-800 border-teal-200",
  ],
  [
    "04",
    "Application code",
    "Confidence thresholds, business rules, and actions",
    "bg-orange-100 text-orange-800 border-orange-200",
  ],
];
export default function Slide04Architecture() {
  return (
    <SlideLayout slide={slides[3]} tone="violet">
      <div className="mx-auto w-full max-w-3xl">
        <div className="relative space-y-3">
          <div
            className="absolute top-6 bottom-6 left-7 w-px bg-linear-to-b from-blue-300 via-teal-300 to-orange-300"
            aria-hidden="true"
          />
          {stages.map(([n, t, d, c]) => (
            <div className="relative flex items-center gap-4" key={n}>
              <span
                className={`grid size-14 shrink-0 place-items-center rounded-2xl border text-sm font-semibold ${c}`}
              >
                {n}
              </span>
              <div className="flex-1 rounded-2xl border border-white bg-white/65 px-5 py-3">
                <h2 className="text-lg font-semibold tracking-tight">{t}</h2>
                <p className="mt-1 text-sm leading-relaxed text-stone-500">
                  {d}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div>
          <p className="mt-5 text-sm leading-relaxed text-stone-600">
            <strong className="text-violet-700">RLCD</strong> — Reinforcement
            Learning for Calibrated Decisions — trains useful probability
            estimates.
          </p>
        </div>
      </div>
    </SlideLayout>
  );
}
