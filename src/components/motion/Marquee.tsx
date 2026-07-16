import type { CSSProperties, ReactNode } from "react";

type Props = {
  children: ReactNode;
  speed?: number;
  className?: string;
};

/** Infinite horizontal ticker. Content is duplicated once for a seamless loop. */
export default function Marquee({ children, speed = 42, className }: Props) {
  return (
    <div
      className={`marquee ${className ?? ""}`}
      style={{ "--marquee-speed": `${speed}s` } as CSSProperties}
    >
      <div className="marquee-track">
        <div className="flex items-center" aria-hidden={false}>
          {children}
        </div>
        <div className="flex items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
