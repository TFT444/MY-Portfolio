"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

export default function Counter({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const prefersReduced = useReducedMotion();
  // Initialise to the real value so the server-rendered HTML and no-JS crawlers
  // always contain the final number. The count-up is progressive enhancement only.
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(value);
      return;
    }
    if (!inView) return;
    setDisplay(0);
    const controls = animate(0, value, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, prefersReduced]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
      <span style={{ color: "var(--accent)" }}>{suffix}</span>
    </span>
  );
}
