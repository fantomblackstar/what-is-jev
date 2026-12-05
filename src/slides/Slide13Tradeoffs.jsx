import SlideLayout from "../components/presentation/SlideLayout";
import { slides } from "../data/slides";

export default function Slide13Tradeoffs() {
  const slide = slides[12];
  return (
    <SlideLayout slide={slide} tone="violet">
      <>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-white/80 bg-indigo-100/70 p-6 shadow-[0_12px_45px_-25px_#33415540]">
            <span className="text-xs font-semibold uppercase tracking-[.14em] text-stone-500">
              Short-answer agreement
            </span>
            <div className="my-6 grid grid-cols-2 gap-5 [&_strong]:text-[clamp(2.375rem,4.2vw,3.75rem)] [&_strong]:font-medium [&_strong]:tracking-[-.06em] [&_strong>span]:text-2xl [&_p]:mt-2 [&_p]:text-sm [&_p]:text-stone-500 [&>div:first-child]:text-cobalt">
              <div>
                <strong>
                  95.5<span>%</span>
                </strong>
                <p>Jev</p>
              </div>
              <div>
                <strong>
                  94.3<span>%</span>
                </strong>
                <p>LLM judge</p>
              </div>
            </div>
            <div className="space-y-3 border-t border-stone-200 pt-4 text-sm [&>div]:grid [&>div]:grid-cols-3 [&>div]:gap-3 [&_strong]:text-cobalt">
              <div>
                <span>Cost / 1,000</span>
                <strong>$0.021</strong>
                <span>$0.114</span>
              </div>
              <div>
                <span>Median latency</span>
                <strong>171 ms</strong>
                <span>1,662 ms</span>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-white/80 bg-violet-100/70 p-6 shadow-[0_12px_45px_-25px_#33415540]">
            <span className="text-xs font-semibold uppercase tracking-[.14em] text-stone-500">
              Long-text factual consistency
            </span>
            <div className="my-6 grid grid-cols-2 gap-5 [&_strong]:text-[clamp(2.375rem,4.2vw,3.75rem)] [&_strong]:font-medium [&_strong]:tracking-[-.06em] [&_strong>span]:text-2xl [&_p]:mt-2 [&_p]:text-sm [&_p]:text-stone-500 [&>div:first-child]:text-cobalt">
              <div>
                <strong>0.47</strong>
                <p>Jev</p>
              </div>
              <div>
                <strong>0.72</strong>
                <p>LLM judge</p>
              </div>
            </div>
            <p className="border-t border-stone-200 pt-5 text-lg leading-relaxed text-stone-600">
              Traditional LLMs performed better on complex, long-text reasoning.
            </p>
          </div>
        </div>
        <p className="mt-7 text-xl font-medium tracking-tight text-stone-700 [&>span]:text-stone-500">
          Effective for closed questions. <span>Know the limits.</span>
        </p>
      </>
    </SlideLayout>
  );
}
