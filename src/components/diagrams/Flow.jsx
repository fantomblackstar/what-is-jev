import { Fragment } from "react";
const colors = [
  "bg-blue-100 text-blue-800 border-blue-200",
  "bg-violet-100 text-violet-800 border-violet-200",
  "bg-teal-100 text-teal-800 border-teal-200",
  "bg-orange-100 text-orange-800 border-orange-200",
];
export default function Flow({ steps, muted = false }) {
  return (
    <div className="mt-3 flex items-stretch gap-2 lg:gap-3">
      {steps.map((step, i) => (
        <Fragment key={step}>
          <div
            className={`flex min-w-0 flex-1 items-center justify-center rounded-2xl border px-2 py-5 text-center text-sm font-medium lg:px-4 lg:text-lg ${muted ? "border-stone-200 bg-white/60 text-stone-500" : colors[i % colors.length]}`}
          >
            {step}
          </div>
          {i < steps.length - 1 && (
            <span
              className="self-center text-lg text-stone-400"
              aria-hidden="true"
            >
              →
            </span>
          )}
        </Fragment>
      ))}
    </div>
  );
}
