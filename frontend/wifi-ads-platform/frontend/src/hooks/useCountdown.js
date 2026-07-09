"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counts down from `seconds` and calls onComplete once it hits zero.
 * Pass `running=false` to pause.
 */
export function useCountdown(seconds, { onComplete, running = true } = {}) {
  const [remaining, setRemaining] = useState(seconds);
  const completedRef = useRef(false);

  useEffect(() => {
    setRemaining(seconds);
    completedRef.current = false;
  }, [seconds]);

  useEffect(() => {
    if (!running) return undefined;
    if (remaining <= 0) {
      if (!completedRef.current) {
        completedRef.current = true;
        onComplete?.();
      }
      return undefined;
    }
    const timer = setTimeout(() => setRemaining((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [remaining, running, onComplete]);

  return { remaining, isDone: remaining <= 0 };
}
