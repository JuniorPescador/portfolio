"use client";

import { useEffect, useState } from "react";
import { motion, READY_EVENT } from "./store";

/** true once the preloader has finished */
export function useReady() {
  const [ready, setReady] = useState(motion.ready);
  useEffect(() => {
    if (motion.ready) {
      setReady(true);
      return;
    }
    const on = () => setReady(true);
    window.addEventListener(READY_EVENT, on);
    return () => window.removeEventListener(READY_EVENT, on);
  }, []);
  return ready;
}
