import RoadScene from "./RoadScene";
import useDrivingSimulation from "./useDrivingSimulation";
import { canChooseLane, nearestBarrier } from "./drivingSimulation";

export default function DrivingDemo() {
  const { scene, paused, togglePaused, selectLane } = useDrivingSimulation();
  const blocked = nearestBarrier(scene)?.blocked || [];
  return (
    <div className="rounded-3xl border border-white/90 bg-white/70 p-5 lg:px-6 lg:py-5">
      <div className="grid items-center gap-7 md:grid-cols-[minmax(11rem,.8fr)_1.2fr] lg:gap-12">
        <RoadScene scene={scene} paused={paused} />
        <div>
          <p className="text-[.625rem] font-semibold tracking-[.14em] text-cobalt uppercase">
            Interactive recreation · simulated decisions
          </p>
          <h2 className="mt-3 mb-6 text-2xl leading-tight font-semibold tracking-[-.04em] lg:text-3xl">
            Which lane should
            <br />
            the car choose?
          </h2>
          <div
            className="space-y-3"
            role="group"
            aria-label="Lane probabilities. Select an open lane to steer."
          >
            {scene.probabilities.map((probability, lane) => (
              <button
                key={lane}
                disabled={!canChooseLane(scene, lane)}
                title={
                  blocked.includes(lane)
                    ? "Barrier in this lane"
                    : !canChooseLane(scene, lane)
                      ? "Wait until the barrier passes to change lanes"
                      : "Choose this lane"
                }
                onClick={() => selectLane(lane)}
                aria-pressed={scene.lane === lane}
                aria-label={`Lane ${lane + 1}, probability ${(probability / 100).toFixed(2)}${blocked.includes(lane) ? ", blocked" : ", choose lane"}`}
                className={`group grid w-full grid-cols-[4rem_1fr_3.5rem] items-center gap-4 rounded-xl px-3 py-3 text-left transition-colors hover:bg-indigo-50 focus-visible:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-100 ${scene.lane === lane ? "bg-indigo-50/70 text-cobalt" : "text-stone-500"}`}
              >
                <span
                  className={`text-base ${scene.lane === lane ? "font-semibold" : ""}`}
                >
                  Lane {lane + 1}
                </span>
                <span className="h-2.5 overflow-hidden rounded-full bg-stone-200/70">
                  <span
                    className={`block h-full rounded-full transition-[width,background-color] duration-300 ${scene.lane === lane ? "bg-cobalt" : "bg-stone-400"}`}
                    style={{ width: `${probability}%` }}
                  />
                </span>
                <strong
                  className={`origin-right text-right font-mono text-xl font-medium tabular-nums transition-[transform,color] duration-200 group-hover:scale-150 group-focus-visible:scale-150 ${scene.lane === lane ? "text-cobalt" : ""}`}
                >
                  {(probability / 100).toFixed(2)}
                </strong>
              </button>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              onClick={togglePaused}
              className="rounded-full border border-indigo-200 bg-white px-4 py-2 text-xs font-medium text-cobalt hover:bg-indigo-50"
            >
              {paused ? "Resume demo" : "Pause demo"}
            </button>
            <span className="text-xs text-stone-500">
              Select an open lane to steer.
            </span>
          </div>
          <p className="mt-4 text-sm text-stone-500">
            Decision:{" "}
            <strong className="font-semibold text-cobalt">
              Lane {scene.lane + 1}
            </strong>{" "}
            · probability{" "}
            <strong className="font-medium tabular-nums text-cobalt">
              {(scene.probabilities[scene.lane] / 100).toFixed(2)}
            </strong>
          </p>
        </div>
      </div>
    </div>
  );
}
