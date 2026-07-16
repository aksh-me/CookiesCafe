"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "./CartContext";

type Props = { id: string; className?: string };

export default function AddButton({ id, className = "" }: Props) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <button
      type="button"
      onClick={() => {
        add(id);
        setAdded(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setAdded(false), 1400);
      }}
      className={`inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition-all duration-300 ${
        added
          ? "border-caramel-deep bg-caramel-deep text-cream"
          : "border-chocolate/25 text-chocolate hover:border-espresso hover:bg-espresso hover:text-cream"
      } ${className}`}
      aria-live="polite"
    >
      {added ? "Added ✓" : "Add +"}
    </button>
  );
}
