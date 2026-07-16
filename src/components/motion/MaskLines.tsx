"use client";

import { useEffect, useRef, type CSSProperties } from "react";

type Props = {
  lines: string[];
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  /** ms between each line's rise */
  step?: number;
  /** apply Fraunces wonk styling to the nth line (-1 = none) */
  wonkLine?: number;
};

/** Editorial masked line-by-line headline reveal. */
export default function MaskLines({
  lines,
  className,
  as: Tag = "h2",
  step = 110,
  wonkLine = -1,
}: Props) {
  const ref = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      // entries batch up under fast scrolling — any intersecting record counts
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add("is-inview");
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref as never} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="mask-line">
          <span
            style={{ "--line-delay": `${i * step}ms` } as CSSProperties}
            className={i === wonkLine ? "display-wonk" : undefined}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
