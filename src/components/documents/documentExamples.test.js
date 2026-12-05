import test from "node:test";
import assert from "node:assert/strict";
import { documentExamples, documentFrame } from "./documentExamples.js";

test("cycles through exactly three document types", () => {
  assert.deepEqual(
    documentExamples.map((d) => d.category),
    ["Invoice", "Receipt", "Contract"],
  );
  for (let tick = 0; tick < 300; tick++) {
    const frame = documentFrame(tick);
    assert.equal(frame.document, documentExamples[tick % 3]);
    assert.equal(
      frame.probabilities.reduce((a, b) => a + b),
      100,
    );
    assert(
      frame.probabilities[frame.index] >= 90 &&
        frame.probabilities[frame.index] <= 98,
    );
    assert.equal(
      frame.index,
      frame.probabilities.indexOf(Math.max(...frame.probabilities)),
    );
  }
});

test("probabilities continue changing when a document appears again", () => {
  assert.notDeepEqual(
    documentFrame(0).probabilities,
    documentFrame(3).probabilities,
  );
});
