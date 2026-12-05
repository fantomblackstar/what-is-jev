import SlideRoutes from "./routes";
import usePresentation from "./usePresentation";
import Navigation from "../components/presentation/Navigation";

export default function App() {
  const presentation = usePresentation();
  return (
    <div className="flex min-h-svh items-center justify-center bg-[#e9e7e2]">
      <div
        data-testid="presentation-frame"
        className="mx-auto flex min-h-[min(100svh,1200px)] w-full max-w-[1920px] min-w-0 flex-col overflow-hidden font-sans shadow-[0_0_80px_-35px_#20263633]"
      >
        <SlideRoutes />
        <Navigation {...presentation} />
        <div className="h-1 bg-stone-200" aria-hidden="true">
          <div
            className="h-full bg-linear-to-r from-cobalt via-violet-400 to-teal-400 transition-[width] duration-300"
            style={{
              width: `${((presentation.index + 1) / presentation.totalSlides) * 100}%`,
            }}
          />
        </div>
        {presentation.fullscreenError && (
          <div
            role="status"
            className="fixed right-5 bottom-24 max-w-xs rounded-2xl bg-ink p-4 text-sm text-white"
          >
            {presentation.fullscreenError}
          </div>
        )}
      </div>
    </div>
  );
}
