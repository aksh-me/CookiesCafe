import type { ReactNode } from "react";
import Reveal from "@/components/motion/Reveal";

type Props = {
  eyebrow: string;
  children: ReactNode;
  dark?: boolean;
  className?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  children,
  dark = false,
  className = "",
  align = "left",
}: Props) {
  return (
    <Reveal
      as="header"
      className={`${align === "center" ? "text-center" : ""} ${className}`}
    >
      <p className={`eyebrow mb-5 ${dark ? "text-caramel" : "text-caramel-deep"}`}>
        {eyebrow}
      </p>
      <h2 className="display text-4xl leading-[1.05] text-balance md:text-5xl lg:text-6xl">
        {children}
      </h2>
    </Reveal>
  );
}
