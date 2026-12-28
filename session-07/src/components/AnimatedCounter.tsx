"use client";

import { useInView, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// session 6
export default function AnimatedCounter({
  value,
  suffix,
  duration = 1.5,
}: {
  value: number;
  suffix: string;
  duration?: number;
}) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(spanRef, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    const incrementTime = (duration * 2000) / end;

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <motion.span
      className="text-3xl md:text-5xl font-bold text-primary"
      ref={spanRef}
    >
      {count}
      {suffix}
    </motion.span>
  );
}
// end of session 6
