"use client";

import { createElement, useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

export default function Reveal({
  children,
  delay = 0,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: ElementType;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    obs.observe(el);

    // Safety net: never leave content hidden if the observer misses
    const fallback = window.setTimeout(() => setShown(true), 1600);

    return () => {
      obs.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return createElement(
    as,
    {
      ref,
      className: `reveal ${shown ? "in" : ""} ${className}`,
      style: { transitionDelay: shown ? `${delay}ms` : "0ms" },
    },
    children
  );
}
