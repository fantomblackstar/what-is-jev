export default function SystemOneDiagram() {
  return (
    <div className="mx-auto w-full max-w-[27.5rem] overflow-hidden rounded-[1.75rem] border border-indigo-300/20 bg-[#0c0c1d] p-3 shadow-[0_20px_70px_-40px_#6d44e4]">
      <svg
        className="w-full"
        viewBox="0 0 460 440"
        role="img"
        aria-label="Jev: input state flows into a decision with probability 0.94, branching to Choice with a checkmark, Score on a scale, and Noul yes or no."
      >
        <defs>
          <pattern
            id="system-one-grid"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M24 0H0V24"
              fill="none"
              stroke="#8581bb"
              strokeWidth=".5"
              opacity=".1"
            />
          </pattern>
          <linearGradient id="system-one-title">
            <stop stopColor="#fff" />
            <stop offset="1" stopColor="#b8a3f6" />
          </linearGradient>
          <linearGradient id="system-one-core" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#ad82ff" />
            <stop offset="1" stopColor="#5324d9" />
          </linearGradient>
          <filter
            id="system-one-glow"
            x="-80%"
            y="-80%"
            width="260%"
            height="260%"
          >
            <feGaussianBlur stdDeviation="11" />
          </filter>
        </defs>
        <rect width="460" height="440" fill="url(#system-one-grid)" />
        <g fill="none" stroke="#6040aa" strokeWidth="1" opacity=".5">
          <path d="M9 28V9H28M432 9H451V28M9 412V431H28M432 431H451V412" />
        </g>
        <text
          x="230"
          y="101"
          textAnchor="middle"
          fill="url(#system-one-title)"
          fontSize="70"
          fontWeight="750"
          letterSpacing="3"
          fontFamily="Inter, sans-serif"
        >
          JEV
        </text>
        <g fill="none" strokeWidth="2">
          <path d="M102 233H188" stroke="#b99aff" />
          <path d="M178 228L188 233L178 238" stroke="#b99aff" />
          <path d="M267 233C299 233 292 189 329 189" stroke="#42c5ff" />
          <path d="M267 233H329" stroke="#588cc7" />
          <path d="M267 233C299 233 292 277 329 277" stroke="#e4ad36" />
        </g>
        <rect
          x="18"
          y="200"
          width="84"
          height="68"
          rx="8"
          fill="#1b1b30"
          stroke="#51426f"
        />
        <text
          x="60"
          y="220"
          textAnchor="middle"
          fill="#cab8f7"
          fontSize="10"
          fontWeight="700"
          letterSpacing="2"
          fontFamily="Inter, sans-serif"
        >
          STATE
        </text>
        <g fill="#77748e">
          <rect x="30" y="232" width="58" height="4" rx="2" />
          <rect x="30" y="242" width="46" height="4" rx="2" />
          <rect x="30" y="252" width="52" height="4" rx="2" />
        </g>
        <path
          d="M228 188L267 210V255L228 278L189 255V210Z"
          fill="#8c4dff"
          filter="url(#system-one-glow)"
          opacity=".85"
        />
        <path
          d="M228 188L267 210V255L228 278L189 255V210Z"
          fill="url(#system-one-core)"
          stroke="#d2b0ff"
          strokeWidth="2"
        />
        <text
          x="228"
          y="231"
          textAnchor="middle"
          fill="white"
          fontSize="11"
          fontWeight="750"
          letterSpacing="2"
          fontFamily="Inter, sans-serif"
        >
          DECIDE
        </text>
        <text
          x="228"
          y="248"
          textAnchor="middle"
          fill="#e6d4ff"
          fontSize="13"
          fontFamily="monospace"
        >
          P = 0.94
        </text>
        <g
          fontFamily="Inter, sans-serif"
          fontSize="10"
          fontWeight="750"
          letterSpacing="1.5"
        >
          <rect
            x="329"
            y="175"
            width="111"
            height="28"
            rx="14"
            fill="#102f43"
            stroke="#49c8ff"
          />
          <text x="342" y="193" fill="#d6f3ff">
            CHOICE
          </text>
          <path
            d="M416 188L420 192L428 183"
            fill="none"
            stroke="#61dbff"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="329"
            y="219"
            width="111"
            height="28"
            rx="14"
            fill="#151d30"
            stroke="#436a9d"
          />
          <text x="342" y="237" fill="#b4c4e3">
            SCORE
          </text>
          <rect x="400" y="230" width="28" height="6" rx="3" fill="#243c58" />
          <rect x="400" y="230" width="18" height="6" rx="3" fill="#3ba8d2" />
          <rect
            x="329"
            y="263"
            width="111"
            height="28"
            rx="14"
            fill="#302616"
            stroke="#c58b29"
          />
          <text x="343" y="281" fill="#f3cc6e">
            NOUL
          </text>
          <text x="402" y="281" fill="#f3cc6e" fontSize="9">
            Y / N
          </text>
        </g>
        <text
          x="230"
          y="355"
          textAnchor="middle"
          fill="#928baa"
          fontSize="10"
          fontWeight="550"
          letterSpacing="2.5"
          fontFamily="Inter, sans-serif"
        >
          STATE → DECISION → ACTION
        </text>
      </svg>
    </div>
  );
}
