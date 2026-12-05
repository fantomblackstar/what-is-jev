export const LANE_CENTERS = [40, 120, 200];
export const CAR_Y = 285;
const SPEED = 52;
const FADE_IN_DISTANCE = 50;

export function barrierOpacity(y) {
  return Math.max(0, Math.min(1, y / FADE_IN_DISTANCE, (360 - y) / 40));
}

const FREE_LANES = [2, 0, 1, 0, 2, 1];

function createBarrier(id, y) {
  const free = FREE_LANES[id % FREE_LANES.length];
  // Some scenes have two open lanes, allowing the audience to choose.
  const blocked =
    id % 3 === 1 ? [(free + 1) % 3] : [0, 1, 2].filter((lane) => lane !== free);
  return { id, y, blocked };
}

export function nearestBarrier(state) {
  return state.barriers.sort((a, b) => b.y - a.y)[0];
}

export function sampleScene(state, random = Math.random) {
  const blocked = nearestBarrier(state)?.blocked || [];
  const open = [0, 1, 2].filter((lane) => !blocked.includes(lane));
  const chosen = open.includes(state.preferredLane)
    ? state.preferredLane
    : open.includes(state.lane)
      ? state.lane
      : open[0];
  const confidence = 90 + Math.min(8, Math.max(0, Math.floor(random() * 9)));
  const alternatives = [0, 1, 2].filter((lane) => lane !== chosen);
  const weights = alternatives.map((lane) => (blocked.includes(lane) ? 1 : 4));
  const remaining = 100 - confidence;
  const first = Math.round(
    (remaining * weights[0]) / (weights[0] + weights[1]),
  );
  const probabilities = [0, 0, 0];
  probabilities[chosen] = confidence;
  probabilities[alternatives[0]] = first;
  probabilities[alternatives[1]] = remaining - first;
  return {
    ...state,
    lane: chosen,
    steerAfter:
      chosen !== state.lane
        ? state.time +
          Math.max(
            0,
            (FADE_IN_DISTANCE -
              (nearestBarrier(state)?.y ?? FADE_IN_DISTANCE)) /
              SPEED,
          ) +
          0.25
        : state.steerAfter,
    preferredLane: null,
    probabilities,
    sampledBlocked: blocked,
    samples: state.samples + 1,
    lastScan: state.time,
  };
}

export function createDrivingState() {
  return {
    time: 0,
    lane: 2,
    carX: 200,
    steerAfter: 0,
    preferredLane: null,
    probabilities: [2, 2, 96],
    sampledBlocked: [0, 1],
    barriers: [createBarrier(0, 105)],
    nextBarrier: 1,
    nextSample: 1,
    samples: 0,
    lastScan: -1,
  };
}

export function advanceDrivingState(state, dt, random = Math.random) {
  const time = state.time + dt;
  let next = {
    ...state,
    time,
    barriers: state.barriers
      .map((row) => ({ ...row, y: row.y + dt * SPEED }))
      .filter((row) => row.y < 395),
  };
  if (time >= next.nextSample) {
    // Replace a barrier row only after it has completely left the road.
    // Enter above the road and fade in as the row scrolls into view.
    // Steering waits for the fade-in to finish, then adds a reaction delay.
    if (next.barriers.length === 0) {
      next.barriers.push(createBarrier(next.nextBarrier, -30));
      next.nextBarrier++;
    }
    next = sampleScene(next, random);
    next.nextSample = Math.floor(time) + 1;
  }
  const target = LANE_CENTERS[next.lane];
  const distance = target - next.carX;
  if (time >= next.steerAfter) {
    next.carX += Math.sign(distance) * Math.min(Math.abs(distance), dt * 300);
  }
  return next;
}

export function canChooseLane(state, lane) {
  if (!Number.isInteger(lane) || lane < 0 || lane > 2) return false;
  const barrier = nearestBarrier(state);
  if (barrier?.blocked.includes(lane)) return false;
  // Leave enough distance to cross intermediate lanes before reaching a barrier.
  return lane === state.lane || !barrier || barrier.y < CAR_Y - 110;
}

export function chooseLane(state, lane, random = Math.random) {
  if (!canChooseLane(state, lane)) return state;
  return sampleScene({ ...state, preferredLane: lane }, random);
}
