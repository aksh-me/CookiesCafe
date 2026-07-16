"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useCart } from "./CartContext";
import { findItem, formatPrice } from "@/lib/menu";
import Button from "@/components/ui/Button";

export default function CartDrawer() {
  const { lines, subtotal, isOpen, closeCart, setQty, remove } = useCart();
  const closeRef = useRef<HTMLButtonElement>(null);

  // Lock scroll + focus the dialog while open
  useEffect(() => {
    if (!isOpen) return;
    document.documentElement.style.overflow = "hidden";
    window.__lenis?.stop();
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.__lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, closeCart]);

  return (
    <>
      <div
        onClick={closeCart}
        aria-hidden
        className={`fixed inset-0 z-[130] bg-espresso/50 backdrop-blur-[2px] transition-opacity duration-400 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your order"
        className={`fixed top-0 right-0 z-[140] flex h-dvh w-full max-w-md flex-col bg-cream shadow-2xl transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between border-b border-chocolate/10 px-6 py-5">
          <h2 className="display text-2xl">Your order</h2>
          <button
            ref={closeRef}
            type="button"
            onClick={closeCart}
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-chocolate/20 text-lg transition-colors hover:bg-espresso hover:text-cream"
            aria-label="Close cart"
          >
            ×
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
            <p className="display text-2xl">Nothing in the bag yet.</p>
            <p className="max-w-xs text-sm text-cocoa">
              The Brown Butter Chunk would like a word.
            </p>
            <Button href="/menu" variant="ghost" onClick={closeCart}>
              Browse the menu
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-chocolate/10 overflow-y-auto px-6">
              {lines.map((line) => {
                const item = findItem(line.id);
                if (!item) return null;
                return (
                  <li key={line.id} className="flex items-center gap-4 py-4">
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display font-medium">{item.name}</p>
                      <p className="text-xs text-cocoa">{formatPrice(item.price)}</p>
                    </div>
                    <div className="flex items-center gap-2 rounded-full border border-chocolate/20 px-1">
                      <button
                        type="button"
                        onClick={() => setQty(line.id, line.qty - 1)}
                        className="grid h-8 w-7 cursor-pointer place-items-center text-sm"
                        aria-label={`Decrease ${item.name}`}
                      >
                        −
                      </button>
                      <span className="w-4 text-center text-sm tabular-nums">{line.qty}</span>
                      <button
                        type="button"
                        onClick={() => setQty(line.id, line.qty + 1)}
                        className="grid h-8 w-7 cursor-pointer place-items-center text-sm"
                        aria-label={`Increase ${item.name}`}
                      >
                        +
                      </button>
                    </div>
                    <p className="w-14 text-right text-sm tabular-nums">
                      {formatPrice(item.price * line.qty)}
                    </p>
                    <button
                      type="button"
                      onClick={() => remove(line.id)}
                      className="cursor-pointer text-cocoa/60 transition-colors hover:text-berry"
                      aria-label={`Remove ${item.name}`}
                    >
                      ×
                    </button>
                  </li>
                );
              })}
            </ul>
            <footer className="space-y-4 border-t border-chocolate/10 px-6 py-5">
              <div className="flex items-baseline justify-between">
                <span className="eyebrow text-chocolate/80">Subtotal</span>
                <span className="display text-2xl tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              <p className="text-xs text-cocoa">
                Pay at pickup — card checkout is coming soon.
              </p>
              <Link
                href="/order"
                onClick={closeCart}
                className="btn btn-primary w-full"
              >
                <span>Choose pickup time</span>
                <span className="btn-arrow" aria-hidden>
                  →
                </span>
              </Link>
            </footer>
          </>
        )}
      </aside>
    </>
  );
}
