import { useState } from "react";
export default function Media({
  slot,
  title,
  caption,
  tall = false,
  variant = "default",
}) {
  const [failed, setFailed] = useState(false);
  return (
    <figure
      className={`relative min-w-0 overflow-hidden rounded-[1.75rem] border border-white/80 bg-linear-to-br from-[#d9dff8] via-[#e9e5f6] to-[#f3dece] ${variant === "portrait" ? "aspect-square w-full max-w-[24.375rem] justify-self-center lg:max-h-[24.375rem]" : variant === "wide" ? "aspect-[1602/980] w-full lg:max-h-[26.25rem]" : `${tall ? "aspect-[1.35]" : "aspect-[1.6]"} lg:max-h-[19.375rem]`}`}
    >
      {!failed ? (
        <img
          className="size-full object-contain"
          src={`${import.meta.env.BASE_URL}media/${slot}`}
          alt={title}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-7 text-center">
          <div
            className="absolute -right-12 -bottom-12 size-64 rounded-full border border-white/70"
            aria-hidden="true"
          />
          <div
            className="absolute -right-4 -bottom-4 size-48 rounded-full border border-white/70"
            aria-hidden="true"
          />
          <span
            className="relative mb-4 text-7xl font-semibold tracking-[-.08em] text-cobalt/35"
            aria-hidden="true"
          >
            {slot.includes("founder") ? "DA" : "Jev"}
          </span>
          <p className="relative text-base font-medium text-ink/75">{title}</p>
          <figcaption className="relative mt-2 text-xs text-stone-500">
            {caption || "Visual reserved for later"}
          </figcaption>
        </div>
      )}
    </figure>
  );
}
