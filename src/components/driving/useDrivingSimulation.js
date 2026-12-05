import { useEffect, useRef, useState } from "react";
import {
  advanceDrivingState,
  chooseLane,
  createDrivingState,
} from "./drivingSimulation";

export default function useDrivingSimulation() {
  const engine = useRef(null);
  if (!engine.current) engine.current = createDrivingState();
  const [scene, setScene] = useState(engine.current);
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (paused) return;
    let frame,
      previous,
      published = 0;
    const animate = (timestamp) => {
      const dt =
        previous === undefined || document.hidden
          ? 0
          : Math.min((timestamp - previous) / 1000, 0.05);
      previous = timestamp;
      engine.current = advanceDrivingState(engine.current, dt);
      if (timestamp - published >= 1000 / 30) {
        setScene(engine.current);
        published = timestamp;
      }
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [paused]);

  const selectLane = (lane) => {
    engine.current = chooseLane(engine.current, lane);
    setScene(engine.current);
  };
  return {
    scene,
    paused,
    togglePaused: () => setPaused((value) => !value),
    selectLane,
  };
}
