import SlideLayout from "../components/presentation/SlideLayout";
import { slides } from "../data/slides";
export default function Slide05DecisionTypes() {
  return (
    <SlideLayout slide={slides[4]} tone="peach">
      <div className="grid gap-5 md:grid-cols-3">
        <article className="overflow-hidden rounded-3xl border border-indigo-200 bg-[#e7ebff]">
          <div className="h-1.5 bg-cobalt" />
          <div className="p-5">
            <span className="text-[0.6875rem] font-semibold tracking-widest text-indigo-500 uppercase">
              Select an option
            </span>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-indigo-900">
              Choice
            </h2>
            <p className="mt-3 text-base text-indigo-900/65">
              One predefined answer.
            </p>
            <div className="mt-5 flex flex-col gap-2 text-sm">
              <span className="flex justify-between rounded-xl bg-cobalt px-4 py-3 font-medium text-white">
                Billing <span>✓</span>
              </span>
              <span className="rounded-xl bg-white/60 px-4 py-3 text-indigo-800/65">
                Technical
              </span>
              <span className="rounded-xl bg-white/60 px-4 py-3 text-indigo-800/65">
                Sales
              </span>
            </div>
          </div>
        </article>
        <article className="overflow-hidden rounded-3xl border border-violet-200 bg-[#f0e5fb]">
          <div className="h-1.5 bg-violet-500" />
          <div className="p-5">
            <span className="text-[0.6875rem] font-semibold tracking-widest text-violet-500 uppercase">
              Evaluate a scale
            </span>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-violet-900">
              Score
            </h2>
            <p className="mt-3 text-base text-violet-900/65">
              An ordered judgment.
            </p>
            <div
              className="mt-8 flex items-end gap-2"
              aria-label="Low, Medium, High severity"
            >
              <div className="h-10 flex-1 rounded-t-xl bg-violet-200" />
              <div className="h-20 flex-1 rounded-t-xl bg-violet-300" />
              <div className="h-32 flex-1 rounded-t-xl bg-violet-500" />
            </div>
            <div className="mt-3 flex justify-between text-xs text-violet-700">
              <span>Low</span>
              <span>Medium</span>
              <strong>High</strong>
            </div>
          </div>
        </article>
        <article className="overflow-hidden rounded-3xl border border-teal-200 bg-[#def1e9]">
          <div className="h-1.5 bg-teal" />
          <div className="p-5">
            <span className="text-[0.6875rem] font-semibold tracking-widest text-teal uppercase">
              Estimate a probability
            </span>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-teal-900">
              Noul
            </h2>
            <p className="mt-3 text-base text-teal-900/65">
              A yes/no probability.
            </p>
            <div className="mt-5 rounded-2xl bg-white/55 p-5">
              <p className="text-sm text-teal-800">Is this spam?</p>
              <strong className="mt-3 block text-6xl font-medium tracking-[-.06em] text-teal">
                0.94
              </strong>
              <div className="mt-4 h-2 rounded-full bg-teal-100">
                <div className="h-full w-[94%] rounded-full bg-teal" />
              </div>
            </div>
          </div>
        </article>
      </div>
      <p className="mt-5 text-lg font-medium text-stone-600">
        Typed answers and probabilities.{" "}
        <span className="text-cobalt">Ready for software.</span>
      </p>
    </SlideLayout>
  );
}
