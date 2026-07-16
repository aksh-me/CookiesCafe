import type { Metadata } from "next";
import MaskLines from "@/components/motion/MaskLines";
import Reveal from "@/components/motion/Reveal";
import Photo from "@/components/ui/Photo";
import Button from "@/components/ui/Button";
import MapCard from "@/components/site/MapCard";
import OpenNow from "@/components/site/OpenNow";
import { HOURS_ROWS } from "@/lib/hours";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit",
  description: `Find us at ${SITE.address.full}. Hours, parking, and what to expect — step-free entrance, kids' corner, dogs on the patio.`,
};

export default function VisitPage() {
  return (
    <>
      {/* Header */}
      <header className="mx-auto max-w-[1440px] px-5 pt-32 pb-14 md:px-10 lg:pt-40">
        <Reveal variant="fade">
          <p className="eyebrow mb-6 text-caramel-deep">Visit</p>
        </Reveal>
        <MaskLines
          as="h1"
          lines={["Come say hi.", "Stay a while."]}
          wonkLine={1}
          className="display text-5xl leading-[1.0] md:text-7xl"
        />
        <Reveal variant="fade" delay={300}>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
            <p className="display text-xl md:text-2xl">{SITE.address.full}</p>
            <OpenNow className="font-medium" />
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href={SITE.directionsUrl} arrow>
              Get directions
            </Button>
            <Button href={SITE.phoneHref} variant="ghost">
              {SITE.phone}
            </Button>
          </div>
        </Reveal>
      </header>

      {/* Hours + map */}
      <section className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 pb-24 md:px-10 lg:grid-cols-2 lg:gap-24">
        <Reveal>
          <h2 className="display mb-6 text-3xl md:text-4xl">Hours</h2>
          <ul className="max-w-md space-y-3 text-sm text-cocoa">
            {HOURS_ROWS.map((r) => (
              <li
                key={r.days}
                className="flex justify-between border-b border-chocolate/10 pb-3"
              >
                <span className="font-medium text-espresso">{r.days}</span>
                <span className="tabular-nums">{r.hours}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-cocoa">
            Fresh trays land roughly every 40 minutes until an hour before
            close. The last batch of the day is famously lucky.
          </p>
        </Reveal>
        <Reveal variant="fade" delay={150}>
          <MapCard />
        </Reveal>
      </section>

      {/* Getting here */}
      <section className="bg-parchment">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
          <Reveal>
            <h2 className="display mb-12 text-3xl md:text-4xl">Getting here</h2>
          </Reveal>
          <div className="grid gap-10 md:grid-cols-3">
            {[
              [
                "By car",
                "Metered street parking along Water Street and nearby downtown lots. Give yourself five extra minutes around lunch — the harbourfront fills up.",
              ],
              [
                "By transit",
                "Metrobus routes run along Water and Duckworth — hop off downtown and we're a short walk, on the harbour side of the street.",
              ],
              [
                "By bike",
                "Downtown racks are steps away, so you can keep an eye on your ride while it keeps an eye on your croissant.",
              ],
            ].map(([title, body], i) => (
              <Reveal key={title} delay={i * 100}>
                <h3 className="eyebrow mb-3 text-caramel-deep">{title}</h3>
                <p className="max-w-sm text-sm leading-relaxed text-cocoa">{body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The space */}
      <section className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
        <Reveal>
          <h2 className="display mb-4 text-3xl md:text-4xl">The space</h2>
          <p className="mb-12 max-w-xl text-sm leading-relaxed text-cocoa">
            One big room, warm and loud in the best way. The workbench table by
            the window seats twelve strangers who usually leave as neighbors.
          </p>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          <Reveal variant="wipe">
            <Photo
              flavor="cream"
              shot="Shot 10 — the workbench table"
              className="aspect-[4/5] w-full rounded-2xl"
            />
          </Reveal>
          <Reveal variant="wipe" delay={120} className="md:mt-10">
            <Photo
              flavor="caramel"
              shot="Shot 11 — the pastry case, golden hour"
              className="aspect-[4/5] w-full rounded-2xl"
            />
          </Reveal>
          <Reveal variant="wipe" delay={240}>
            <Photo
              flavor="espresso"
              shot="Shot 12 — the bar in full swing"
              className="aspect-[4/5] w-full rounded-2xl"
            />
          </Reveal>
        </div>
        <Reveal delay={200}>
          <ul className="mt-12 flex flex-wrap gap-x-10 gap-y-3 border-t border-chocolate/10 pt-8 text-sm text-cocoa">
            <li>♿ Step-free entrance & accessible restroom</li>
            <li>🧸 Kids&apos; corner with the good crayons</li>
            <li>🐕 Dogs welcome on the patio</li>
            <li>📶 Fast wifi, no password drama</li>
          </ul>
        </Reveal>
      </section>

      {/* Contact strip */}
      <section className="bg-espresso text-cream">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-12 gap-y-6 px-5 py-16 md:px-10 md:py-20">
          <Reveal className="mr-auto">
            <p className="eyebrow mb-3 text-caramel">Everything else</p>
            <p className="display max-w-lg text-2xl md:text-3xl">
              Questions, lost scarves, compliments for the bakers?
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="space-y-2 text-sm">
              <p>
                <a href={`mailto:${SITE.email}`} className="text-caramel hover:opacity-80">
                  {SITE.email}
                </a>
              </p>
              <p>
                <a href={SITE.phoneHref} className="hover:text-caramel">
                  {SITE.phone}
                </a>
              </p>
              <p className="text-cream/60">
                Catering inquiry?{" "}
                <a href="/catering" className="text-caramel hover:opacity-80">
                  This way →
                </a>
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
