import { useId } from "react";
import { barrierOpacity, CAR_Y, LANE_CENTERS } from "./drivingSimulation";

export default function RoadScene({ scene, paused }) {
  const id = useId().replaceAll(":", "");
  const flash = !paused && scene.time - scene.lastScan < 0.2;
  return (
    <figure
      className={`mx-auto w-full max-w-[14rem] rounded-2xl border-2 bg-[#f4f4f3] p-2 transition-[border-color,box-shadow] duration-150 ${flash ? "border-cobalt shadow-[0_0_0_4px_#4764d41a]" : "border-stone-200/70"}`}
      aria-label={`Road scene. Car choosing lane ${scene.lane + 1}. Obstacles scroll toward the car.`}
    >
      <svg
        viewBox="0 0 240 360"
        className="block w-full"
        role="img"
        aria-label={`Three-lane road, blue car, and striped construction barriers. Chosen lane ${scene.lane + 1}.`}
      >
        <defs>
          <pattern
            id={`barrier-${id}`}
            width="14"
            height="14"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(30)"
          >
            <rect width="14" height="14" fill="#f8c28b" />
            <rect width="7" height="14" fill="#756b60" />
          </pattern>
          <linearGradient id={`road-fade-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="white" stopOpacity=".9" />
            <stop offset=".12" stopColor="white" stopOpacity="0" />
            <stop offset=".88" stopColor="white" stopOpacity="0" />
            <stop offset="1" stopColor="white" stopOpacity=".9" />
          </linearGradient>
        </defs>
        <rect width="240" height="360" rx="12" fill="#f4f4f3" />
        <rect
          x={scene.lane * 80 + 3}
          y="45"
          width="74"
          height="290"
          rx="12"
          fill="#4764d4"
          opacity=".035"
        />
        <path d="M1 0V360M239 0V360" stroke="#d8d8d5" />
        {[80, 160].map((x) => (
          <path
            key={x}
            d={`M${x} -40V400`}
            stroke="#c7c8c6"
            strokeWidth="1.2"
            strokeDasharray="17 27"
            strokeDashoffset={-((scene.time * 52) % 44)}
          />
        ))}
        {LANE_CENTERS.map((x, i) => (
          <text
            key={x}
            x={x}
            y="27"
            textAnchor="middle"
            fontFamily="Inter,sans-serif"
            fontSize="12"
            fill="#8d8d89"
          >
            {i + 1}
          </text>
        ))}
        {scene.barriers.map((row) => (
          <g
            key={row.id}
            opacity={barrierOpacity(row.y)}
            transform={`translate(0 ${row.y})`}
          >
            {row.blocked.map((lane) => (
              <g
                key={lane}
                transform={`translate(${LANE_CENTERS[lane] - 26} 0)`}
              >
                <path d="M7 5V14M45 5V14" stroke="#8e8b84" strokeWidth="2" />
                <rect
                  x="0"
                  y="-7"
                  width="52"
                  height="14"
                  rx="1"
                  fill="#f7c391"
                  stroke="#e5a363"
                  strokeWidth="1.5"
                />
                <rect
                  x="3"
                  y="-5"
                  width="46"
                  height="10"
                  fill={`url(#barrier-${id})`}
                />
              </g>
            ))}
          </g>
        ))}
        <g transform={`translate(${scene.carX - 15} ${CAR_Y - 28})`}>
          <rect
            x="1"
            y="3"
            width="30"
            height="58"
            rx="10"
            fill="#1a3652"
            opacity=".1"
          />
          <rect
            width="30"
            height="58"
            rx="10"
            fill="#73a7ee"
            stroke="#5089d6"
            strokeWidth="1.4"
          />
          <path d="M5 13Q15 6 25 13V25H5Z" fill="#314b65" />
          <rect x="6" y="39" width="18" height="10" rx="3" fill="#38526c" />
          <path
            d="M4 7Q15 -1 26 7"
            fill="none"
            stroke="#a9cbfa"
            strokeWidth="2"
          />
          <path d="M3 28V38M27 28V38" stroke="#a9cbfa" strokeWidth="1.3" />
        </g>
        <rect
          width="240"
          height="360"
          rx="12"
          fill={`url(#road-fade-${id})`}
          pointerEvents="none"
        />
      </svg>
    </figure>
  );
}
