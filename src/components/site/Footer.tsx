import Link from "next/link";
import BiteMark from "@/components/ui/BiteMark";
import OpenNow from "@/components/site/OpenNow";
import { SITE } from "@/lib/site";
import { HOURS_ROWS } from "@/lib/hours";

const EXPLORE = [
  { href: "/menu", label: "Menu" },
  { href: "/order", label: "Order Online" },
  { href: "/story", label: "Our Story" },
  { href: "/catering", label: "Catering & Events" },
  { href: "/visit", label: "Visit" },
  { href: "/club", label: "The Crumbs Club" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-espresso text-cream">
      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <p className="flex items-center gap-2">
              <BiteMark className="h-5 w-5 text-caramel" />
              <span className="display text-xl">Cookies</span>
              <span className="eyebrow mt-1 opacity-60">shop café</span>
            </p>
            <p className="max-w-xs text-sm leading-relaxed text-cream/60">
              Craft cookies and serious coffee, baked in small trays all day on
              Water Street in downtown {SITE.address.city}.
            </p>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm text-caramel transition-opacity hover:opacity-80"
            >
              {SITE.instagram}
            </a>
          </div>

          <nav aria-label="Footer">
            <h3 className="eyebrow mb-5 text-caramel">Explore</h3>
            <ul className="space-y-2.5">
              {EXPLORE.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-cream/75 transition-colors hover:text-cream"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="eyebrow mb-5 text-caramel">Hours</h3>
            <ul className="space-y-2.5 text-sm text-cream/75">
              {HOURS_ROWS.map((r) => (
                <li key={r.days} className="flex justify-between gap-6">
                  <span>{r.days}</span>
                  <span className="tabular-nums">{r.hours}</span>
                </li>
              ))}
            </ul>
            <OpenNow className="mt-5 text-cream/85" />
          </div>

          <div>
            <h3 className="eyebrow mb-5 text-caramel">Find us</h3>
            <address className="space-y-2.5 text-sm text-cream/75 not-italic">
              <p>{SITE.address.full}</p>
              <p>
                <a href={SITE.phoneHref} className="transition-colors hover:text-cream">
                  {SITE.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="transition-colors hover:text-cream"
                >
                  {SITE.email}
                </a>
              </p>
              <p>
                <a
                  href={SITE.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-caramel transition-opacity hover:opacity-80"
                >
                  Get directions →
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-cream/10 pt-8 text-xs text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. Baked with intent.
          </p>
          <p>Fresh trays all day · No raisins were harmed</p>
        </div>
      </div>

      {/* Oversized editorial sign-off */}
      <div aria-hidden className="pointer-events-none select-none">
        <p className="display -mb-[5vw] text-center text-[20vw] leading-[0.78] text-cream/[0.06]">
          Cookies
        </p>
      </div>
    </footer>
  );
}
