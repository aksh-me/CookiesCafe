import type { Metadata } from "next";
import MaskLines from "@/components/motion/MaskLines";
import Reveal from "@/components/motion/Reveal";
import Parallax from "@/components/motion/Parallax";
import Photo from "@/components/ui/Photo";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { SITE } from "@/lib/site";
import type { Flavor } from "@/lib/menu";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "From one tray at the Saturday market to the corner of Water Street — how Cookies Shop Cafe became St. John's dessert café.",
};

const TIMELINE: {
  year: string;
  title: string;
  body: string;
  flavor: Flavor;
  shot: string;
}[] = [
  {
    year: "01",
    title: "One tray and a folding table",
    body: "The Brown Butter Chunk debuts at the Saturday market. Forty cookies, gone in an hour, and a theory confirmed: people can tell when butter has been browned with intent.",
    flavor: "chunk",
    shot: "Shot 06 — market stall, first tray",
  },
  {
    year: "02",
    title: "The corner on Water Street",
    body: "A former hardware store becomes a bakery with a two-group espresso bar. We kept the workbench — it's the big table by the window where the laptops and the toddlers negotiate territory.",
    flavor: "espresso",
    shot: "Shot 07 — the old workbench, morning",
  },
  {
    year: "03",
    title: "The second oven",
    body: "Demand outgrew the first oven, so we added its twin — and the community wall next to it: kids' drawings, race bibs, one very good crossword. Bring something worthy and we'll pin it.",
    flavor: "caramel",
    shot: "Shot 08 — the community wall",
  },
  {
    year: "Today",
    title: "Fourteen trays and counting",
    body: "Fresh trays land every 40 minutes, two single origins rotate on the bar, and the seasonal menu changes when the market does. Same theory as day one, bigger table.",
    flavor: "berry",
    shot: "Shot 09 — the pass, mid-morning rush",
  },
];

const TEAM: { name: string; role: string; line: string; flavor: Flavor }[] = [
  {
    name: "June Okafor",
    role: "Founder & head baker",
    line: "Browns the butter. Names the cookies. Wins the arguments.",
    flavor: "chunk",
  },
  {
    name: "Marco Reyes",
    role: "Espresso lead",
    line: "Dials in twice a day and will absolutely tell you why.",
    flavor: "espresso",
  },
  {
    name: "Sana Iqbal",
    role: "Pastry",
    line: "Laminates at 5 AM. The croissant's crunch is her signature.",
    flavor: "cream",
  },
  {
    name: "Theo Park",
    role: "Front of house",
    line: "Knows the regulars' orders and the dogs' names. In that order.",
    flavor: "matcha",
  },
];

export default function StoryPage() {
  return (
    <>
      {/* Header */}
      <header className="mx-auto max-w-[1440px] px-5 pt-32 pb-16 md:px-10 lg:pt-40">
        <Reveal variant="fade">
          <p className="eyebrow mb-6 text-caramel-deep">Our story</p>
        </Reveal>
        <MaskLines
          as="h1"
          lines={["It started with", "a better cookie."]}
          wonkLine={1}
          className="display max-w-4xl text-5xl leading-[1.0] md:text-7xl"
        />
        <Reveal variant="fade" delay={300}>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-cocoa">
            Not a rebrand of a cookie. Not a cookie “concept.” Just the
            realization that a cookie made carefully, eaten warm, minutes from
            the oven, is a different food entirely — and that {SITE.address.city}{" "}
            deserved a room built around that fact.
          </p>
        </Reveal>
      </header>

      {/* Timeline */}
      <section aria-label="Timeline" className="mx-auto max-w-[1440px] space-y-20 px-5 pb-24 md:space-y-28 md:px-10">
        {TIMELINE.map((t, i) => (
          <div
            key={t.year}
            className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-20 ${
              i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
            }`}
          >
            <Reveal variant="wipe">
              <Parallax strength={26}>
                <Photo
                  flavor={t.flavor}
                  shot={t.shot}
                  className="aspect-[4/3] w-full rounded-3xl"
                />
              </Parallax>
            </Reveal>
            <Reveal delay={120}>
              <p className="display text-6xl text-caramel md:text-7xl">{t.year}</p>
              <h2 className="display mt-4 text-3xl md:text-4xl">{t.title}</h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-cocoa">
                {t.body}
              </p>
            </Reveal>
          </div>
        ))}
      </section>

      {/* Team */}
      <section className="bg-parchment">
        <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
          <SectionHeading eyebrow="The bakers & the bar" className="mb-14">
            The people behind
            <br />
            the pass.
          </SectionHeading>
          <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((person, i) => (
              <Reveal as="li" key={person.name} delay={i * 100}>
                <Photo
                  flavor={person.flavor}
                  shot={`Portrait — ${person.name.split(" ")[0].toLowerCase()} at work`}
                  className="aspect-[3/4] w-full rounded-2xl"
                />
                <h3 className="mt-4 font-display text-lg font-medium">{person.name}</h3>
                <p className="eyebrow mt-1 text-caramel-deep">{person.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-cocoa">{person.line}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Sourcing */}
      <section className="bg-espresso text-cream">
        <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
          <SectionHeading eyebrow="Sourcing" dark className="mb-14">
            Good ingredients,
            <br />
            named out loud.
          </SectionHeading>
          <div className="grid gap-8 lg:grid-cols-3">
            <Reveal className="rounded-3xl border border-cream/15 p-8">
              <p className="eyebrow text-caramel">On the bar · washed</p>
              <h3 className="display mt-3 text-2xl">Huila, Colombia</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/65">
                Dark chocolate, red fruit, a long caramel finish. The espresso
                that anchors the flat whites.
              </p>
            </Reveal>
            <Reveal delay={120} className="rounded-3xl border border-cream/15 p-8">
              <p className="eyebrow text-caramel">On the bar · natural</p>
              <h3 className="display mt-3 text-2xl">Sidama, Ethiopia</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/65">
                Florals and citrus, dangerously drinkable as filter. Rotates
                with the harvest.
              </p>
            </Reveal>
            <Reveal delay={240} className="rounded-3xl border border-cream/15 p-8">
              <p className="eyebrow text-caramel">In the dough</p>
              <h3 className="display mt-3 text-2xl">Close to home</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/65">
                Stone-milled flour from the valley, cultured butter, eggs from
                farms we can name. The miso in the caramel? Two towns over.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values + CTA */}
      <section className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-10 lg:grid-cols-3">
          {[
            ["Small trays only", "Nothing is baked ahead by the hundred. If it's on the rack, it was recently dough."],
            ["Everyone's café", "Laptop workers, stroller fleets, first dates, chess club. The room is built for all of it."],
            ["Neighborhood first", "Market produce, local suppliers, school fundraisers. We're a St. John's business on purpose."],
          ].map(([title, body], i) => (
            <Reveal key={title} delay={i * 100}>
              <h3 className="display text-2xl">{title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-cocoa">{body}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={200}>
          <div className="mt-16 flex flex-wrap items-center gap-4 border-t border-chocolate/10 pt-10">
            <p className="display mr-auto text-2xl md:text-3xl">
              The rest of the story is easier to taste.
            </p>
            <Button href="/visit" arrow>
              Visit us
            </Button>
            <Button href="/menu" variant="ghost">
              See the menu
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
