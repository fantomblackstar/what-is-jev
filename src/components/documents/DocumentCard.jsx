export default function DocumentCard({ document, tick }) {
  return (
    <article
      key={tick}
      aria-label={`Example ${document.category.toLowerCase()}: ${document.title}`}
      style={{
        "--document-color": document.color,
        "--document-tint": document.tint,
      }}
      className="slide-enter mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-[0_12px_35px_-25px_#20263655]"
    >
      <div className="h-1.5 bg-(--document-color)" />
      <div className="px-5 py-4 lg:px-6">
        <div className="flex items-center justify-between gap-4">
          <span className="text-[.625rem] font-semibold tracking-[.14em] text-(--document-color) uppercase">
            {document.eyebrow}
          </span>
          <span className="font-mono text-[.625rem] text-stone-400">
            {document.reference}
          </span>
        </div>
        <h2 className="mt-3 text-2xl font-semibold tracking-[-.04em] text-ink">
          {document.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-stone-500">
          {document.description}
        </p>
        <dl className="my-3 space-y-2 border-y border-stone-100 py-3 text-xs">
          {document.fields.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4">
              <dt className="text-stone-400">{label}</dt>
              <dd className="text-right font-medium text-stone-600">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="space-y-2 text-xs text-stone-500">
          {document.lines.map(([label, value]) => (
            <div className="flex justify-between gap-4" key={label}>
              <span>{label}</span>
              <span className="text-right font-medium tabular-nums text-stone-600">
                {value}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between gap-4 rounded-xl bg-(--document-tint) px-4 py-3 text-(--document-color)">
          <span className="text-xs font-medium">{document.totalLabel}</span>
          <strong className="text-xl font-semibold tracking-tight tabular-nums">
            {document.total}
          </strong>
        </div>
        <p className="mt-3 text-[.625rem] leading-relaxed text-stone-400">
          {document.detail}
        </p>
      </div>
    </article>
  );
}
