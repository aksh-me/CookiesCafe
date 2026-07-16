import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "light" | "ghost";
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
};

export default function Button({
  children,
  href,
  variant = "primary",
  arrow = false,
  className = "",
  onClick,
  type = "button",
  disabled,
}: Props) {
  const cls = `btn btn-${variant} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {arrow && (
        <span className="btn-arrow" aria-hidden>
          →
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={cls} onClick={onClick}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} className={`${cls} disabled:cursor-not-allowed disabled:opacity-50`} onClick={onClick} disabled={disabled}>
      {inner}
    </button>
  );
}
