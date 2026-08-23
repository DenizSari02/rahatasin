"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  stagger?: boolean;
};

let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver() {
  if (sharedObserver) return sharedObserver;
  sharedObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        sharedObserver?.unobserve(entry.target);
      }
    },
    { threshold: 0.14, rootMargin: "0px 0px -6% 0px" },
  );
  return sharedObserver;
}

export function Reveal({ children, className = "", stagger = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-in");
      return;
    }

    const alreadyVisible = el.getBoundingClientRect().top < window.innerHeight * 0.88;
    if (alreadyVisible) {
      el.classList.add("is-in");
      return;
    }

    el.classList.add("reveal-ready");
    getSharedObserver().observe(el);
    return () => {
      sharedObserver?.unobserve(el);
    };
  }, []);

  return (
    <div ref={ref} className={`reveal ${stagger ? "reveal-stagger" : ""} ${className}`.trim()}>
      {children}
    </div>
  );
}
