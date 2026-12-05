export default function DecisionNetwork() {
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/50 bg-[#222a43] px-4 py-4 shadow-[0_25px_70px_-40px_#333b70]">
      <div
        className="absolute -top-20 -right-20 size-64 rounded-full bg-indigo-400/10 blur-3xl"
        aria-hidden="true"
      />
      <p className="mb-2 px-4 text-xs font-medium tracking-[.2em] text-indigo-200/70 uppercase">
        From context to action
      </p>
      <svg
        className="relative h-[16.25rem] w-full lg:h-[20rem]"
        viewBox="0 0 580 340"
        role="img"
        aria-label="Shared input connects to the Jev model, then branches into Choice, Score, and Noul decisions"
      >
        <defs>
          <linearGradient id="network-core" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#7588ed" />
            <stop offset="1" stopColor="#a886dd" />
          </linearGradient>
        </defs>
        <g fill="none" strokeWidth="1.5">
          <path d="M118 170H220" stroke="#8fa4f8" />
          <path d="M318 170C375 170 345 70 405 70" stroke="#b8a0f2" />
          <path d="M318 170H405" stroke="#6fd5c1" />
          <path d="M318 170C375 170 345 270 405 270" stroke="#f2b09b" />
          <circle
            cx="270"
            cy="170"
            r="87"
            stroke="#818ba6"
            opacity=".22"
            strokeDasharray="4 8"
          />
          <circle cx="270" cy="170" r="105" stroke="#818ba6" opacity=".10" />
        </g>
        <rect
          x="14"
          y="138"
          width="105"
          height="64"
          rx="16"
          fill="#303c5b"
          stroke="#546487"
        />
        <text
          x="66"
          y="176"
          fill="#dbe2fb"
          textAnchor="middle"
          fontSize="20"
          fontFamily="Inter, sans-serif"
        >
          Input
        </text>
        <rect
          x="218"
          y="118"
          width="104"
          height="104"
          rx="30"
          fill="url(#network-core)"
        />
        <text
          x="268"
          y="184"
          fill="white"
          textAnchor="middle"
          fontSize="42"
          fontWeight="600"
          fontFamily="Inter, sans-serif"
          letterSpacing="-3"
        >
          Jev
        </text>
        {[
          ["Choice", "Billing", 70, "#c6acf8"],
          ["Score", "High", 170, "#7bd9c8"],
          ["Noul", "0.91", 270, "#efb59d"],
        ].map(([a, b, y, c]) => (
          <g key={a}>
            <rect
              x="405"
              y={y - 34}
              width="153"
              height="68"
              rx="16"
              fill={c}
              fillOpacity=".12"
              stroke={c}
              strokeOpacity=".35"
            />
            <text
              x="424"
              y={y - 6}
              fill={c}
              fontSize="18"
              fontFamily="Inter, sans-serif"
            >
              {a}
            </text>
            <text
              x="424"
              y={y + 20}
              fill="#f4f4fc"
              fontSize="29"
              fontWeight="500"
              fontFamily="Inter, sans-serif"
            >
              {b}
            </text>
          </g>
        ))}
        <g fill="#98a9ef">
          <circle cx="165" cy="170" r="4" />
          <circle cx="368" cy="170" r="4" />
        </g>
      </svg>
      <div className="mx-4 flex justify-between border-t border-white/10 pt-3 text-xs text-slate-400">
        <span>Shared input</span>
        <span>Parallel evaluation</span>
        <span>Typed output</span>
      </div>
    </div>
  );
}
