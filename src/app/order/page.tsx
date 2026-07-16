import type { Metadata } from "next";
import MaskLines from "@/components/motion/MaskLines";
import Reveal from "@/components/motion/Reveal";
import OpenNow from "@/components/site/OpenNow";
import OrderClient from "@/components/order/OrderClient";

export const metadata: Metadata = {
  title: "Order Online",
  description:
    "Order cookies, bakes, and coffee for pickup. Choose a time and we'll have it warm — pay at the counter.",
};

export default function OrderPage() {
  return (
    <>
      <header className="mx-auto max-w-[1440px] px-5 pt-32 pb-12 md:px-10 lg:pt-40">
        <Reveal variant="fade">
          <p className="eyebrow mb-6 text-caramel-deep">Order online</p>
        </Reveal>
        <MaskLines
          as="h1"
          lines={["Skip the line,", "not the warmth."]}
          wonkLine={1}
          className="display text-5xl leading-[1.0] md:text-7xl"
        />
        <Reveal variant="fade" delay={300}>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2 text-sm text-cocoa">
            <OpenNow />
            <span>Most orders ready in about 20 minutes.</span>
          </div>
        </Reveal>
      </header>
      <OrderClient />
    </>
  );
}
