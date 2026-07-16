import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import MaskLines from "@/components/motion/MaskLines";
import Parallax from "@/components/motion/Parallax";
import Marquee from "@/components/motion/Marquee";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import BiteMark from "@/components/ui/BiteMark";
import SectionHeading from "@/components/ui/SectionHeading";
import OpenNow from "@/components/site/OpenNow";
import MapCard from "@/components/site/MapCard";
import NewsletterForm from "@/components/site/NewsletterForm";
import { findItem, formatPrice } from "@/lib/menu";
import { HOURS_ROWS } from "@/lib/hours";
import { SITE } from "@/lib/site";

const TICKER = [
  "Brown Butter Chunk",
  "Miso Caramel",
  "Cardamom Morning Bun",
  "Two origins on the bar",
  "Baked fresh daily",
  "Cookie & Milk Flight",
];

const SIGNATURES = ["brown-butter-chunk", "miso-caramel", "strawberry-short"] as const;

const SIGNATURE_SHOTS: Record<string, string> = {
  "brown-butter-chunk": "Shot 02 — chunk, broken open, molten",
  "miso-caramel": "Shot 03 — caramel pull, overhead",
  "strawberry-short": "Shot 04 — shortcake stack, window light",
};

export default function Home() {
  return (
    <>
      {/* ── 1 · Hero ─────────────────────────────── */}
      <section className="relative overflow-hidden bg-espresso text-cream">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 pt-32 pb-16 md:px-10 lg:h-svh lg:max-h-[1000px] lg:min-h-[640px] lg:grid-cols-[1.05fr_0.95fr] lg:pt-28 lg:pb-16">
          <div className="max-w-2xl self-end">
            <Reveal variant="fade">
              <p className="eyebrow mb-8 flex items-center gap-3 text-caramel">
                <BiteMark className="h-3.5 w-3.5" />
                Water Street · {SITE.address.city}
              </p>
            </Reveal>
            <MaskLines
              as="h1"
              lines={["Baked at dawn.", "Gone by dusk."]}
              wonkLine={1}
              className="display text-[15vw] leading-[0.98] sm:text-7xl lg:text-[5.2rem] xl:text-[6.2rem]"
            />
            <Reveal variant="fade" delay={350}>
              <p className="mt-8 max-w-md text-base leading-relaxed text-cream/70">
                Craft cookies in small trays, laminated pastries, and
                single-origin espresso — made all day, so nothing you order has
                been sitting around wondering about its life.
              </p>
            </Reveal>
            <Reveal variant="fade" delay={500}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Button href="/order" arrow>
                  Order Online
                </Button>
                <Button href="/menu" variant="ghost">
                  See the menu
                </Button>
              </div>
            </Reveal>
          </div>

          <div className="hero-wipe hidden self-stretch lg:block">
            <Parallax strength={40} className="h-full">
              <Photo
                flavor="chunk"
                shot="Shot 01 — the morning tray, steam"
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="h-full w-full rounded-3xl"
              />
            </Parallax>
          </div>
        </div>
      </section>

      {/* ── 2 · Ticker ───────────────────────────── */}
      <section aria-label="Today at the shop" className="border-y border-espresso/10 bg-butter py-4 text-espresso">
        <Marquee speed={46}>
          {TICKER.map((t) => (
            <span key={t} className="mx-7 flex items-center gap-7 font-display text-lg font-medium">
              {t}
              <BiteMark className="h-3 w-3 text-caramel-deep" />
            </span>
          ))}
        </Marquee>
      </section>

      {/* ── 3 · Signature bakes ──────────────────── */}
      <section className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-36">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 md:mb-20">
          <SectionHeading eyebrow="Signature bakes">
            The ones people
            <br />
            cross town for.
          </SectionHeading>
          <Reveal variant="fade" delay={150}>
            <Link
              href="/menu"
              className="group text-sm font-medium text-caramel-deep"
            >
              Explore the full menu{" "}
              <span className="inline-block transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </Reveal>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {SIGNATURES.map((id, i) => {
            const item = findItem(id)!;
            return (
              <Reveal
                key={id}
                delay={i * 110}
                className={i === 1 ? "lg:mt-14" : ""}
              >
                <Link href="/menu" className="group block">
                  <div className="lift overflow-hidden rounded-2xl">
                    <Photo
                      flavor={item.flavor}
                      shot={SIGNATURE_SHOTS[id]}
                      className="aspect-[4/5] w-full transition-transform duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-5 flex items-end">
                    <h3 className="font-display text-xl font-medium">{item.name}</h3>
                    <span className="leader" aria-hidden />
                    <span className="font-display text-lg tabular-nums">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                  <p className="mt-1.5 max-w-xs text-sm text-cocoa">{item.desc}</p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ── 4 · Craft story teaser ───────────────── */}
      <section className="bg-espresso text-cream">
        <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 py-24 md:px-10 md:py-36 lg:grid-cols-2 lg:gap-24">
          <Reveal variant="wipe">
            <Parallax strength={30}>
              <Photo
                flavor="espresso"
                shot="Shot 05 — dialing in, 6:40 AM"
                className="aspect-[4/5] w-full rounded-3xl"
              />
            </Parallax>
          </Reveal>
          <div>
            <Reveal>
              <p className="eyebrow mb-6 text-caramel">Our craft</p>
              <p className="display text-3xl leading-snug md:text-4xl">
                Small trays, browned butter, two origins on the bar. We bake all
                day — so the cookie you get was an idea twenty minutes ago.
              </p>
            </Reveal>
            <Reveal delay={150}>
              <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-cream/15 pt-8">
                {[
                  ["14", "trays a day"],
                  ["2", "origins on bar"],
                  [SITE.rating, "stars on Google"],
                ].map(([n, label]) => (
                  <div key={label}>
                    <dt className="sr-only">{label}</dt>
                    <dd className="display text-4xl text-caramel md:text-5xl">{n}</dd>
                    <dd className="mt-1 text-xs tracking-wide text-cream/60 uppercase">
                      {label}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={250}>
              <div className="mt-10">
                <Button href="/story" variant="light" arrow>
                  Our story
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── 5 · Visit band ───────────────────────── */}
      <section className="bg-parchment">
        <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Reveal>
              <p className="eyebrow mb-6 text-caramel-deep">Visit us</p>
              <h2 className="display text-4xl leading-[1.05] md:text-6xl">
                {SITE.address.street},
                <br />
                {SITE.address.city}.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <OpenNow className="mt-6 font-medium" />
              <ul className="mt-6 max-w-sm space-y-2 text-sm text-cocoa">
                {HOURS_ROWS.map((r) => (
                  <li key={r.days} className="flex justify-between border-b border-chocolate/10 pb-2">
                    <span>{r.days}</span>
                    <span className="tabular-nums">{r.hours}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={220}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button href={SITE.directionsUrl} arrow>
                  Get directions
                </Button>
                <Button href="/visit" variant="ghost">
                  Plan your visit
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Stylized neighborhood map */}
          <Reveal variant="fade" delay={150}>
            <MapCard />
          </Reveal>
        </div>
      </section>

      {/* ── 6 · Catering teaser ──────────────────── */}
      <section className="relative overflow-hidden bg-espresso text-cream">
        <div className="absolute inset-0">
          <Photo
            flavor="caramel"
            img="dessert-table"
            alt=""
            sizes="100vw"
            className="h-full w-full rounded-none opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/70 to-espresso/40" />
        </div>
        <div className="relative mx-auto max-w-3xl px-5 py-28 text-center md:py-40">
          <Reveal>
            <p className="eyebrow mb-6 text-caramel">Catering & events</p>
            <MaskLines
              as="h2"
              lines={["Bring the bakery", "to your table."]}
              className="display text-4xl leading-[1.05] md:text-6xl"
            />
          </Reveal>
          <Reveal variant="fade" delay={250}>
            <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-cream/70">
              Cookie boxes for the office, morning spreads for the crowd, full
              service for the day that matters. We travel well.
            </p>
            <div className="mt-9">
              <Button href="/catering" variant="light" arrow>
                Plan your event
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 7 · Crumbs Club ──────────────────────── */}
      <section className="bg-butter">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="eyebrow mb-6 text-caramel-deep">The Crumbs Club</p>
            <h2 className="display text-4xl leading-[1.05] md:text-5xl">
              First cookie&apos;s on us.
              <br />
              The rest is history.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-chocolate/80">
              One email a month: what&apos;s coming out of the oven, first taste of
              seasonal bakes, and a treat on your birthday. That&apos;s the whole
              deal.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <NewsletterForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
