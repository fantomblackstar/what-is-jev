import test from "node:test";
import assert from "node:assert/strict";
import {
  advanceDrivingState,
  barrierOpacity,
  CAR_Y,
  chooseLane,
  createDrivingState,
  LANE_CENTERS,
  sampleScene,
} from "./drivingSimulation.js";

test("confidence stays in range and probabilities total 1.00", () => {
  for (let confidence = 90; confidence <= 98; confidence++) {
    const state = sampleScene(
      createDrivingState(),
      () => (confidence - 90) / 9 + 0.001,
    );
    assert.equal(state.probabilities[state.lane], confidence);
    assert.equal(
      state.probabilities.reduce((a, b) => a + b),
      100,
    );
  }
});

test("open alternatives score higher than blocked alternatives", () => {
  const state = sampleScene(
    {
      ...createDrivingState(),
      lane: 2,
      barriers: [{ id: 1, y: 100, blocked: [1] }],
    },
    () => 0,
  );
  assert(state.probabilities[0] > state.probabilities[1]);
  assert.equal(chooseLane(state, 1), state);
  assert.equal(chooseLane(state, 0, () => 0.5).lane, 0);
});

test("three minutes of automatic driving remain collision-free and sample every second", () => {
  let state = createDrivingState();
  const visited = new Set();
  for (let frame = 0; frame < 180 * 60; frame++) {
    state = advanceDrivingState(state, 1 / 60, () => 0.5);
    visited.add(state.lane);
    assert.equal(
      state.probabilities.reduce((a, b) => a + b),
      100,
    );
    for (const row of state.barriers)
      for (const lane of row.blocked) {
        const overlapsY = Math.abs(row.y - CAR_Y) < 35;
        const overlapsX = Math.abs(LANE_CENTERS[lane] - state.carX) < 41;
        assert(
          !(overlapsX && overlapsY),
          `Collision at time ${state.time}, lane ${lane}`,
        );
      }
  }
  assert.equal(visited.size, 3);
  assert(state.samples >= 179 && state.samples <= 180);
  assert(state.barriers.length < 5);
});

test("repeated manual steering cannot cross a nearby barrier", () => {
  let state = createDrivingState();
  for (let frame = 0; frame < 180 * 60; frame++) {
    if (frame % 12 === 0)
      state = chooseLane(state, Math.floor(frame / 12) % 3, () => 0.5);
    state = advanceDrivingState(state, 1 / 60, () => 0.5);
    for (const row of state.barriers)
      for (const lane of row.blocked) {
        assert(
          !(
            Math.abs(row.y - CAR_Y) < 35 &&
            Math.abs(LANE_CENTERS[lane] - state.carX) < 41
          ),
        );
      }
  }
});

test("only one barrier row is visible and the chosen lane stays completely clear", () => {
  let state = createDrivingState();
  for (let frame = 0; frame < 180 * 60; frame++) {
    state = advanceDrivingState(state, 1 / 60, () => 0.5);
    assert(state.barriers.length <= 1);
    const counts = [0, 0, 0];
    for (const row of state.barriers) {
      for (const lane of row.blocked) counts[lane]++;
    }
    assert(counts.every((count) => count <= 1));
    assert(counts.some((count) => count === 0));
    assert.equal(counts[state.lane], 0);
  }
});

test("new barriers fade in before the car begins changing lanes", () => {
  const initial = {
    ...createDrivingState(),
    time: 0.9,
    barriers: [],
    nextBarrier: 2,
  };
  let state = advanceDrivingState(initial, 0.1, () => 0.5);
  assert.equal(state.barriers[0].y, -30);
  assert.equal(barrierOpacity(state.barriers[0].y), 0);
  assert.equal(state.carX, initial.carX);
  for (let frame = 0; frame < 100; frame++) {
    state = advanceDrivingState(state, 1 / 60, () => 0.5);
    assert.equal(state.carX, initial.carX);
  }
  for (let frame = 0; frame < 15; frame++)
    state = advanceDrivingState(state, 1 / 60, () => 0.5);
  assert(state.carX < initial.carX);
  assert.equal(barrierOpacity(state.barriers[0].y), 1);
});

test("barriers fade smoothly at both road edges", () => {
  assert.equal(barrierOpacity(-30), 0);
  assert.equal(barrierOpacity(0), 0);
  assert.equal(barrierOpacity(25), 0.5);
  assert.equal(barrierOpacity(50), 1);
  assert.equal(barrierOpacity(300), 1);
  assert.equal(barrierOpacity(340), 0.5);
  assert.equal(barrierOpacity(360), 0);
});
