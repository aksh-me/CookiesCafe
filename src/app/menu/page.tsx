import type { Metadata } from "next";
import MaskLines from "@/components/motion/MaskLines";
import Reveal from "@/components/motion/Reveal";
import MenuExplorer from "@/components/menu/MenuExplorer";
import OpenNow from "@/components/site/OpenNow";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Signature cookies, laminated bakes, single-origin espresso, and drinks for everyone else. Baked fresh in small trays all day.",
};

export default function MenuPage() {
  return (
    <>
      <header className="mx-auto max-w-[1440px] px-5 pt-32 pb-10 md:px-10 lg:pt-40 lg:pb-14">
        <Reveal variant="fade">
          <p className="eyebrow mb-6 text-caramel-deep">The menu</p>
        </Reveal>
        <MaskLines
          as="h1"
          lines={["Fresh out,", "all day long."]}
          wonkLine={0}
          className="display text-5xl leading-[1.0] md:text-7xl"
        />
        <Reveal variant="fade" delay={300}>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2 text-sm text-cocoa">
            <OpenNow />
            <span>Everything baked on site, in small trays, through the day.</span>
          </div>
        </Reveal>
      </header>
      <MenuExplorer />
    </>
  );
}
