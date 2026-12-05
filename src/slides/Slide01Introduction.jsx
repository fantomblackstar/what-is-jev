import SlideLayout from "../components/presentation/SlideLayout";
import SystemOneDiagram from "../components/diagrams/SystemOneDiagram";
import { slides } from "../data/slides";
export default function Slide01Introduction() {
  return (
    <SlideLayout slide={slides[0]} tone="blue">
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <div className="w-fit max-w-full bg-linear-to-r from-cobalt via-violet-600 to-teal bg-clip-text text-[clamp(1.375rem,5.9vw,3.25rem)] leading-tight font-extrabold tracking-[-.045em] whitespace-nowrap text-transparent lg:text-[clamp(1.75rem,3.05vw,3.25rem)]">
            SYSTEM ONE MODEL
          </div>
          <p className="mt-5 max-w-xl text-xl leading-relaxed text-stone-600">
            A new class of frontier models built for fast, structured decisions
            that software can use directly.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-[0.6875rem] font-medium">
            <span className="rounded-full bg-indigo-100 px-3 py-2 text-indigo-700">
              System One Models
            </span>
            <span className="rounded-full bg-violet-100 px-3 py-2 text-violet-700">
              TypeSafe AI
            </span>
            <span className="rounded-full bg-teal-100 px-3 py-2 text-teal-800">
              September 15, 2026
            </span>
          </div>
          <p className="mt-5 text-xs leading-relaxed text-stone-500">
            Inspired by fast, intuitive System 1 thinking.
            <br />
            TypeSafe AI’s first public System One Model.
          </p>
        </div>
        <SystemOneDiagram />
      </div>
    </SlideLayout>
  );
}
