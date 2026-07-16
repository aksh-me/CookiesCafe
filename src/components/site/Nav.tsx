"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BiteMark from "@/components/ui/BiteMark";
import { useCart } from "@/components/cart/CartContext";
import { SITE } from "@/lib/site";
import { HOURS_ROWS } from "@/lib/hours";

const LINKS = [
  { href: "/menu", label: "Menu" },
  { href: "/story", label: "Story" },
  { href: "/catering", label: "Catering" },
  { href: "/visit", label: "Visit" },
  { href: "/club", label: "Club" },
];

export default function Nav() {
  const pathname = usePathname();
  const { count, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation
  useEffect(() => setOpen(false), [pathname]);

  // Lock scroll while the overlay is open
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  // Home hero is dark; nav starts light-on-dark there until scrolled
  const onDark = pathname === "/" && !scrolled;
  const ink = open ? "text-cream" : onDark ? "text-cream" : "text-espresso";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[150] transition-all duration-500 ${
          scrolled && !open
            ? "border-b border-chocolate/10 bg-cream/85 py-3 backdrop-blur-md"
            : "bg-transparent py-5"
        } ${ink}`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 md:px-10">
          <Link
            href="/"
            className="flex items-center gap-2"
            aria-label={`${SITE.name} — home`}
          >
            <BiteMark className="h-5 w-5 text-caramel" />
            <span className="display text-xl leading-none md:text-[22px]">Cookies</span>
            <span className="eyebrow mt-1 hidden opacity-60 sm:inline">shop café</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`text-sm transition-opacity hover:opacity-100 ${
                  pathname === l.href ? "opacity-100" : "opacity-70"
                }`}
                aria-current={pathname === l.href ? "page" : undefined}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 md:gap-4">
            <button
              type="button"
              onClick={openCart}
              className="cursor-pointer text-sm tabular-nums opacity-80 transition-opacity hover:opacity-100"
              aria-label={`Open your order — ${count} item${count === 1 ? "" : "s"}`}
            >
              Bag ({count})
            </button>
            <Link
              href="/order"
              className="btn btn-primary hidden !min-h-0 !px-5 !py-2.5 sm:inline-flex"
            >
              <span>Order Online</span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative grid h-10 w-10 cursor-pointer place-items-center lg:hidden"
            >
              <span
                className={`absolute h-px w-6 bg-current transition-transform duration-300 ${
                  open ? "rotate-45" : "-translate-y-[4px]"
                }`}
              />
              <span
                className={`absolute h-px w-6 bg-current transition-transform duration-300 ${
                  open ? "-rotate-45" : "translate-y-[4px]"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[140] flex flex-col justify-between bg-espresso px-6 pt-28 pb-10 text-cream transition-opacity duration-400 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile" className="flex flex-col gap-2">
          {LINKS.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              tabIndex={open ? 0 : -1}
              className={`display py-2 text-5xl transition-all duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: open ? `${80 + i * 60}ms` : "0ms" }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/order"
            tabIndex={open ? 0 : -1}
            className={`display py-2 text-5xl text-caramel transition-all duration-500 ${
              open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
            style={{ transitionDelay: open ? `${80 + LINKS.length * 60}ms` : "0ms" }}
          >
            Order Online
          </Link>
        </nav>
        <div
          className={`space-y-1.5 text-sm text-cream/60 transition-opacity delay-300 duration-500 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        >
          <p>{SITE.address.full}</p>
          <p>
            {HOURS_ROWS[0].days} · {HOURS_ROWS[0].hours}
          </p>
          <p>{SITE.instagram}</p>
        </div>
      </div>
    </>
  );
}
