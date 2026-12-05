import SlideLayout from "../components/presentation/SlideLayout";
import Flow from "../components/diagrams/Flow";
import { slides } from "../data/slides";

export default function Slide03Workflows() {
  const slide = slides[2];
  return (
    <SlideLayout slide={slide} tone="teal">
      <>
        <div className="space-y-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[.14em] text-stone-500">
              Traditional LLM
            </span>
            <Flow
              muted
              steps={["Input", "Generate text", "Parse & validate", "Action"]}
            />
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-[.14em] text-stone-500 text-cobalt">
              Jev
            </span>
            <Flow steps={["Input", "Typed decisions", "Action"]} />
          </div>
        </div>
        <div className="mt-6 grid gap-5 border-t border-stone-200 pt-5 text-base leading-relaxed text-stone-600 md:grid-cols-2 [&_strong]:text-stone-800">
          <p>
            <strong>Structured by design.</strong>
            <br />
            Predefined choices. No free-form answers or text parsing.
          </p>
          <p>
            <strong>Valid format ≠ correct decision.</strong>
            <br />
            Jev can still choose the wrong answer, even with high confidence.
          </p>
        </div>
        <p className="text-xs leading-relaxed text-stone-500">
          General-purpose LLMs can also be constrained to structured outputs.
        </p>
      </>
    </SlideLayout>
  );
}
