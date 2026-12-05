import SlideLayout from "../components/presentation/SlideLayout";
import Media from "../components/presentation/Media";
import { slides } from "../data/slides";

export default function Slide02Founder() {
  const slide = slides[1];
  return (
    <SlideLayout slide={slide} tone="violet">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[.14em] text-stone-500">
            Co-founder & CEO · TypeSafe AI
          </span>
          <h2 className="my-5 text-4xl font-semibold leading-tight tracking-[-.05em] lg:text-5xl">
            Diogo Almeida
          </h2>
          <p className="text-xl leading-relaxed text-stone-600">
            From OpenAI and Google Brain to a new approach to automation.
          </p>
          <ul className="my-5 space-y-3 text-base leading-relaxed text-stone-600 [&>li]:border-l-2 [&>li]:border-cobalt/30 [&>li]:pl-4 lg:text-lg">
            <li>
              Approximately <strong>4.5 years at OpenAI</strong>
            </li>
            <li>
              Co-author of <strong>InstructGPT</strong> and the{" "}
              <strong>GPT-4 Technical Report</strong>
            </li>
            <li>
              Contributed to RLHF research that helped make ChatGPT possible
            </li>
          </ul>
          <p className="text-xs leading-relaxed text-stone-500">
            Other co-founders: Sasha Sheng and Erik Gafni
          </p>
        </div>
        <Media
          slot="founder.png"
          title="Diogo Almeida"
          caption="Diogo Almeida"
          variant="portrait"
        />
      </div>
    </SlideLayout>
  );
}
