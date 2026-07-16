"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** max drift in px as the element crosses the viewport */
  strength?: number;
  className?: string;
};

/** Subtle transform-only parallax; inert under reduced motion. */
export default function Parallax({ children, strength = 32, className }: Props) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let active = false;

    const tick = () => {
      const r = outer.getBoundingClientRect();
      const progress = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
      inner.style.transform = `translate3d(0, ${(-progress * strength).toFixed(2)}px, 0)`;
      if (active) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (active) raf = requestAnimationFrame(tick);
    });
    io.observe(outer);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [strength]);

  return (
    <div ref={outerRef} className={className}>
      <div ref={innerRef} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
