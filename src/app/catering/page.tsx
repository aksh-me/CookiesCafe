import type { Metadata } from "next";
import MaskLines from "@/components/motion/MaskLines";
import Reveal from "@/components/motion/Reveal";
import Photo from "@/components/ui/Photo";
import SectionHeading from "@/components/ui/SectionHeading";
import Accordion from "@/components/ui/Accordion";
import CateringForm from "@/components/catering/CateringForm";

export const metadata: Metadata = {
  title: "Catering & Events",
  description:
    "Cookie boxes, morning spreads, and full-service dessert tables for offices, weddings, and everything between. We reply within one business day.",
};

const TIERS = [
  {
    name: "The Cookie Box",
    from: "from $36",
    unit: "two dozen, mixed",
    body: "Our signatures, boxed and beribboned. The easiest standing ovation an office has ever earned.",
    flavor: "chunk",
    img: "cookies-tray",
  },
  {
    name: "The Morning Spread",
    from: "from $9 / person",
    unit: "10-person minimum",
    body: "Croissants, morning buns, fruit, and batch coffee with cups, napkins, and zero setup on your end.",
    flavor: "cream",
    img: "croissant",
  },
  {
    name: "Full Service",
    from: "custom",
    unit: "weddings & big days",
    body: "A dessert table designed with you — seasonal bakes, a cookie tower if you're brave, staff on site.",
    flavor: "berry",
    img: "strawberry-cookies",
  },
] as const;

const FAQ = [
  {
    q: "How much notice do you need?",
    a: "72 hours for boxes and spreads; two to three weeks for full-service events. In a pinch, call us — the ovens occasionally perform miracles.",
  },
  {
    q: "Do you deliver?",
    a: "Yes, within about 15 minutes of the shop for boxes and spreads. Full-service events travel further — tell us where and we'll figure it out.",
  },
  {
    q: "Can you handle dietary requirements?",
    a: "Vegan and gluten-free options are part of every menu we propose, baked with separated equipment. Severe-allergy questions get a straight answer, not a shrug.",
  },
  {
    q: "How does payment work?",
    a: "No deposits until the menu is agreed. Boxes and spreads are invoiced on delivery; full-service events are 50% on confirmation, the rest after.",
  },
];

export default function CateringPage() {
  return (
    <>
      {/* Header */}
      <header className="mx-auto max-w-[1440px] px-5 pt-32 pb-16 md:px-10 lg:pt-40">
        <Reveal variant="fade">
          <p className="eyebrow mb-6 text-caramel-deep">Catering & events</p>
        </Reveal>
        <MaskLines
          as="h1"
          lines={["Your event,", "our ovens."]}
          wonkLine={1}
          className="display text-5xl leading-[1.0] md:text-7xl"
        />
        <Reveal variant="fade" delay={300}>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-cocoa">
            Three hundred weddings, office Tuesdays, and bake sales in, we've
            learned the rule: dessert is the part people remember. Tell us the
            occasion and we&apos;ll bring the part people remember.
          </p>
        </Reveal>
      </header>

      {/* Tiers */}
      <section className="mx-auto max-w-[1440px] px-5 pb-24 md:px-10">
        <div className="grid gap-8 lg:grid-cols-3">
          {TIERS.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 110}>
              <div className="lift h-full rounded-3xl border border-chocolate/15 bg-cream">
                <Photo
                  flavor={tier.flavor}
                  img={tier.img}
                  alt=""
                  className="aspect-[16/9] w-full rounded-t-3xl"
                />
                <div className="p-7">
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="display text-2xl">{tier.name}</h2>
                    <p className="font-display text-lg text-caramel-deep">{tier.from}</p>
                  </div>
                  <p className="eyebrow mt-1 text-cocoa">{tier.unit}</p>
                  <p className="mt-4 text-sm leading-relaxed text-cocoa">{tier.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-espresso text-cream">
        <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
          <SectionHeading eyebrow="How it works" dark className="mb-14">
            Three steps,
            <br />
            zero stress.
          </SectionHeading>
          <ol className="grid gap-10 md:grid-cols-3">
            {[
              ["01", "Tell us the occasion", "The form below takes two minutes. Date, headcount, vibe — rough answers welcome."],
              ["02", "We propose a menu", "Within one business day: a menu, a price, and honest advice on quantities. No upselling, we promise."],
              ["03", "We bake and deliver", "Everything arrives fresh, arranged, and on time. You take the credit — that's part of the service."],
            ].map(([n, title, body], i) => (
              <Reveal as="li" key={n} delay={i * 120}>
                <p className="display text-5xl text-caramel">{n}</p>
                <h3 className="display mt-4 text-2xl">{title}</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/65">{body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Gallery band */}
      <section aria-label="Past events" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10">
        <div className="grid gap-6 md:grid-cols-3">
          <Reveal variant="wipe">
            <Photo
              flavor="caramel"
              shot="Shot 13 — wedding dessert table"
              className="aspect-[4/5] w-full rounded-2xl"
            />
          </Reveal>
          <Reveal variant="wipe" delay={120} className="md:mt-10">
            <Photo
              flavor="cream"
              shot="Shot 14 — morning spread, office"
              className="aspect-[4/5] w-full rounded-2xl"
            />
          </Reveal>
          <Reveal variant="wipe" delay={240}>
            <Photo
              flavor="berry"
              shot="Shot 15 — the cookie tower"
              className="aspect-[4/5] w-full rounded-2xl"
            />
          </Reveal>
        </div>
      </section>

      {/* FAQ + form */}
      <section className="bg-parchment" id="inquire">
        <div className="mx-auto grid max-w-[1440px] gap-16 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div>
            <SectionHeading eyebrow="Questions, answered" className="mb-10">
              The fine print,
              <br />
              minus the fine.
            </SectionHeading>
            <Accordion items={FAQ} />
          </div>
          <Reveal delay={150}>
            <h2 className="display mb-8 text-3xl md:text-4xl">Request a quote</h2>
            <CateringForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
