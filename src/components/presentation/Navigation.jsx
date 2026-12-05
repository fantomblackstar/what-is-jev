export default function Navigation({
  index,
  totalSlides,
  go,
  fullscreen,
  toggleFullscreen,
}) {
  return (
    <footer className="grid h-16 shrink-0 grid-cols-[1fr_auto] items-center md:grid-cols-[1fr_auto_1fr] gap-4 border-t border-stone-200/70 bg-canvas px-[5%] print:hidden">
      <div className="flex items-center gap-5 md:col-start-2">
        <button
          className="grid size-9 place-items-center rounded-full border border-stone-300 text-xl transition hover:bg-indigo-100"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          aria-label="Previous slide"
        >
          ‹
        </button>
        <span
          className="flex gap-3 text-xs text-stone-400 tabular-nums"
          aria-live="polite"
        >
          <strong className="font-semibold text-ink">
            {String(index + 1).padStart(2, "0")}
          </strong>
          <span>/</span>
          {totalSlides}
        </span>
        <button
          className="grid size-9 place-items-center rounded-full bg-cobalt text-xl text-white transition hover:bg-indigo-700"
          onClick={() => go(index + 1)}
          disabled={index === totalSlides - 1}
          aria-label="Next slide"
        >
          ›
        </button>
      </div>
      <button
        className="text-right text-xs font-medium text-cobalt"
        onClick={toggleFullscreen}
        aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"}
        title="Fullscreen (F)"
      >
        {fullscreen ? "Exit fullscreen" : "Present"}{" "}
        <span className="ml-3 text-lg" aria-hidden="true">
          ⛶
        </span>
      </button>
    </footer>
  );
}
