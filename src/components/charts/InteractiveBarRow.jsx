export default function InteractiveBarRow({
  label,
  value,
  display,
  max,
  color,
  tint,
  compact = false,
}) {
  return (
    <div
      tabIndex={0}
      role="group"
      aria-label={`${label}: ${display}`}
      style={{ "--bar-color": color, "--bar-tint": tint }}
      className={`group -mx-2 grid items-center gap-x-4 gap-y-2 rounded-xl px-2 py-2 transition-colors duration-200 hover:bg-(--bar-tint) focus-visible:bg-(--bar-tint) ${compact ? "grid-cols-[1fr_7rem]" : "grid-cols-[1fr_6rem] lg:grid-cols-[10.625rem_1fr_6rem]"}`}
    >
      <span className="text-sm font-medium text-(--bar-color)">{label}</span>
      <div
        className={`col-start-1 row-start-2 ${compact ? "h-2 rounded-full bg-stone-200/75" : "h-7 bg-[repeating-linear-gradient(to_right,#b9b6c133_0px,#b9b6c133_1px,transparent_1px,transparent_25%)] lg:col-start-2 lg:row-start-auto"}`}
      >
        <div
          className={`h-full bg-(--bar-color) ${compact ? "rounded-full" : "rounded-r-md"}`}
          style={{ width: `${(value / max) * 100}%` }}
        />
      </div>
      <strong
        className={`col-start-2 row-start-2 block origin-right justify-self-end text-right text-base font-medium text-stone-600 tabular-nums transition-[transform,color] duration-200 group-hover:scale-150 group-hover:text-(--bar-color) group-focus-visible:scale-150 group-focus-visible:text-(--bar-color) ${compact ? "" : "lg:col-start-3 lg:row-start-auto"}`}
      >
        {display}
      </strong>
    </div>
  );
}
