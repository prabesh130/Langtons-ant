import { useEffect, useRef } from "react";

export const useAnimationLoop = (
  isRunning: boolean,
  speed: number,
  onTick: () => void
) => {
  const frameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const tickCallbackRef = useRef(onTick);

  // always keep latest callback in ref
  tickCallbackRef.current = onTick;

  useEffect(() => {
    if (!isRunning) {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
      return;
    }

    // steps per second based on speed (1-20)
    const stepsPerSecond = speed * 10;
    const msPerStep = 1000 / stepsPerSecond;

    const loop = (timestamp: number) => {
      if (timestamp - lastTimeRef.current >= msPerStep) {
        tickCallbackRef.current();
        lastTimeRef.current = timestamp;
      }
      frameRef.current = requestAnimationFrame(loop);
    };

    frameRef.current = requestAnimationFrame(loop);

    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
    };
  }, [isRunning, speed]);
};