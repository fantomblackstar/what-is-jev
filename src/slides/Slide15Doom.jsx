import SlideLayout from "../components/presentation/SlideLayout";
import Media from "../components/presentation/Media";
import { slides } from "../data/slides";

export default function Slide15Doom() {
  const slide = slides[14];
  return (
    <SlideLayout slide={slide} tone="peach">
      <div className="grid items-center gap-8 lg:grid-cols-[1.45fr_1fr]">
        <Media
          slot="doom.png"
          title="Doom gameplay demo"
          caption="Jev Doom demonstration"
          variant="wide"
        />
        <div>
          <span className="text-xs font-semibold uppercase tracking-[.14em] text-stone-500">
            Real Jev demonstration
          </span>
          <div className="my-5 flex gap-10 [&>div]:flex [&>div]:flex-col [&_strong]:text-5xl [&_strong]:font-medium [&_strong]:tracking-tight [&_strong]:text-cobalt [&_span]:mt-2 [&_span]:text-xs [&_span]:text-stone-500">
            <div>
              <strong>~10</strong>
              <span>decisions / second</span>
            </div>
            <div>
              <strong>~$7</strong>
              <span>estimated API cost / hour</span>
            </div>
          </div>
          <ul className="my-5 space-y-3 text-base leading-relaxed text-stone-600 [&>li]:border-l-2 [&>li]:border-cobalt/30 [&>li]:pl-4 lg:text-lg">
            <li>
              Reads <strong>structured game state</strong>, not screenshots
            </li>
            <li>Evaluates enemy positions, health, ammunition, and goals</li>
            <li>
              Chooses moving, firing, and dodging in a continuous decision loop
            </li>
          </ul>
        </div>
      </div>
    </SlideLayout>
  );
}
