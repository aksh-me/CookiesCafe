import type { Metadata } from "next";
import MaskLines from "@/components/motion/MaskLines";
import Reveal from "@/components/motion/Reveal";
import BiteMark from "@/components/ui/BiteMark";
import Accordion from "@/components/ui/Accordion";
import NewsletterForm from "@/components/site/NewsletterForm";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "The Crumbs Club",
  description:
    "Free cookie on signup, a birthday bake, and first taste of every seasonal menu. One email a month — that's the whole deal.",
};

const PERKS = [
  {
    title: "A free cookie, immediately",
    body: "Sign up, show the welcome email at the counter, choose your cookie. We recommend the one you haven't tried.",
  },
  {
    title: "The birthday bake",
    body: "A treat on your birthday, every year, no punch card to lose. We remember so you don't have to.",
  },
  {
    title: "First taste of the season",
    body: "Members hear about seasonal bakes before the chalkboard does — and get first crack at limited trays.",
  },
];

const FAQ = [
  {
    q: "Is this a points program?",
    a: "No points, no tiers, no math. In-store regulars get a paper punch card for a free tenth cookie — the Club is the email side: perks, first tastes, birthday treats.",
  },
  {
    q: "How often will you email me?",
    a: "Once a month, plus a birthday note. If we ever email you more than that, something extraordinary came out of the oven.",
  },
  {
    q: "Can I leave?",
    a: "One click, any time, no guilt trip. The unsubscribe link works and we won't take it personally. (We'll take it a little personally.)",
  },
];

export default function ClubPage() {
  return (
    <>
      {/* Header + signup */}
      <header className="bg-butter">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 pt-32 pb-20 md:px-10 lg:grid-cols-2 lg:gap-24 lg:pt-44 lg:pb-28">
          <div>
            <Reveal variant="fade">
              <p className="eyebrow mb-6 flex items-center gap-3 text-caramel-deep">
                <BiteMark className="h-3.5 w-3.5" />
                The Crumbs Club
              </p>
            </Reveal>
            <MaskLines
              as="h1"
              lines={["Membership has", "its crumbs."]}
              wonkLine={1}
              className="display text-5xl leading-[1.0] md:text-7xl"
            />
            <Reveal variant="fade" delay={300}>
              <p className="mt-8 max-w-md text-base leading-relaxed text-chocolate/80">
                One email a month. A free cookie today, a bake on your
                birthday, and first taste of everything seasonal. No points, no
                tiers, no app.
              </p>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <div className="rounded-3xl bg-cream/70 p-7 md:p-9">
              <h2 className="display mb-5 text-2xl">Join free</h2>
              <NewsletterForm withName />
            </div>
          </Reveal>
        </div>
      </header>

      {/* Perks */}
      <section className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
        <SectionHeading eyebrow="The perks" className="mb-14">
          Three good reasons.
        </SectionHeading>
        <div className="grid gap-8 lg:grid-cols-3">
          {PERKS.map((perk, i) => (
            <Reveal key={perk.title} delay={i * 110}>
              <div className="h-full rounded-3xl border border-chocolate/15 p-8">
                <p className="display text-4xl text-caramel">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="display mt-4 text-2xl">{perk.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cocoa">{perk.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-parchment">
        <div className="mx-auto max-w-3xl px-5 py-24 md:px-10 md:py-32">
          <SectionHeading eyebrow="Small print" className="mb-10">
            Fair questions.
          </SectionHeading>
          <Accordion items={FAQ} />
        </div>
      </section>
    </>
  );
}
