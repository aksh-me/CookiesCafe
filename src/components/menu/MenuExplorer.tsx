"use client";

import { useEffect, useRef, useState } from "react";
import {
  MENU,
  formatPrice,
  type DietTag,
  type MenuItem,
} from "@/lib/menu";
import Photo from "@/components/ui/Photo";
import Tag from "@/components/ui/Tag";
import AddButton from "@/components/cart/AddButton";
import Reveal from "@/components/motion/Reveal";
import { scrollToEl } from "@/components/motion/SmoothScroll";

const FILTERS: { value: DietTag | null; label: string }[] = [
  { value: null, label: "Everything" },
  { value: "V", label: "Vegan" },
  { value: "GF", label: "Gluten-free" },
  { value: "NF", label: "Nut-free" },
];

function ItemRow({ item }: { item: MenuItem }) {
  const [open, setOpen] = useState(false);
  const detailId = `detail-${item.id}`;

  return (
    <li className="border-b border-chocolate/10 py-5">
      <div className="flex items-start gap-4">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={detailId}
          className="group min-w-0 flex-1 cursor-pointer text-left"
        >
          <span className="flex items-end">
            <span className="font-display text-lg font-medium transition-colors group-hover:text-caramel-deep md:text-xl">
              {item.name}
            </span>
            <span className="leader" aria-hidden />
            <span className="font-display text-lg tabular-nums">
              {formatPrice(item.price)}
            </span>
          </span>
          <span className="mt-1.5 block pr-8 text-sm leading-relaxed text-cocoa">
            {item.desc}
          </span>
          <span className="mt-2 flex flex-wrap items-center gap-1.5">
            {item.popular && (
              <span className="inline-flex items-center rounded-full bg-berry px-2 py-0.5 text-[10px] font-medium tracking-[0.1em] text-cream uppercase">
                Popular
              </span>
            )}
            {item.tags?.map((t) => <Tag key={t} tag={t} />)}
            <span
              aria-hidden
              className={`ml-1 text-sm text-caramel-deep transition-transform duration-300 ${
                open ? "rotate-45" : ""
              }`}
            >
              +
            </span>
          </span>
        </button>
        <AddButton id={item.id} className="mt-1 shrink-0" />
      </div>

      <div id={detailId} className={`expand-grid ${open ? "is-open" : ""}`}>
        <div>
          <div className="mt-4 flex items-center gap-4 rounded-2xl bg-parchment p-4">
            <Photo
              flavor={item.flavor}
              img={item.img}
              alt=""
              sizes="80px"
              className="h-20 w-20 shrink-0 rounded-xl"
            />
            <p className="text-sm leading-relaxed text-chocolate/80">
              {item.note ??
                "Baked (or brewed) to order through the day. Ask at the counter what just came out."}
            </p>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function MenuExplorer() {
  const [filter, setFilter] = useState<DietTag | null>(null);
  const [active, setActive] = useState(MENU[0].id);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  // Scroll-synced category rail
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      // band reaches low enough that the first section registers at scroll top
      { rootMargin: "-30% 0px -45% 0px", threshold: 0 },
    );
    Object.values(sectionRefs.current).forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [filter]);

  const visible = MENU.map((cat) => ({
    ...cat,
    items: filter ? cat.items.filter((i) => i.tags?.includes(filter)) : cat.items,
  })).filter((cat) => cat.items.length > 0);

  const jump = (id: string) => {
    const el = sectionRefs.current[id];
    if (el) scrollToEl(el, -120);
  };

  return (
    <div className="mx-auto max-w-[1440px] px-5 md:px-10">
      {/* Dietary filters */}
      <div
        role="group"
        aria-label="Dietary filters"
        className="flex flex-wrap gap-2 border-b border-chocolate/10 pb-6"
      >
        {FILTERS.map((f) => (
          <button
            key={f.label}
            type="button"
            onClick={() => setFilter(f.value)}
            aria-pressed={filter === f.value}
            className={`min-h-9 cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-colors duration-300 ${
              filter === f.value
                ? "border-espresso bg-espresso text-cream"
                : "border-chocolate/25 text-chocolate hover:border-espresso"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Mobile category rail */}
      <div className="no-scrollbar sticky top-[57px] z-40 -mx-5 mt-2 flex gap-1.5 overflow-x-auto border-b border-chocolate/10 bg-cream/90 px-5 py-3 backdrop-blur-md md:-mx-10 md:px-10 lg:hidden">
        {visible.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => jump(cat.id)}
            className={`shrink-0 cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
              active === cat.id ? "bg-espresso text-cream" : "text-chocolate"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="flex gap-16 pt-10 pb-24 lg:pt-14">
        {/* Desktop category rail */}
        <aside className="hidden w-52 shrink-0 lg:block">
          <nav aria-label="Menu categories" className="sticky top-32">
            <ul className="space-y-1">
              {visible.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => jump(cat.id)}
                    className={`group flex w-full cursor-pointer items-center gap-3 py-2 text-left text-sm transition-all duration-300 ${
                      active === cat.id
                        ? "font-medium text-espresso"
                        : "text-cocoa hover:text-espresso"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`h-px bg-caramel-deep transition-all duration-400 ${
                        active === cat.id ? "w-8" : "w-3 opacity-40 group-hover:w-6"
                      }`}
                    />
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Sections */}
        <div className="min-w-0 max-w-3xl flex-1">
          {visible.map((cat, ci) => (
            <section
              key={cat.id}
              id={cat.id}
              ref={(el) => {
                sectionRefs.current[cat.id] = el;
              }}
              aria-labelledby={`${cat.id}-heading`}
              className={ci === 0 ? "" : "mt-20"}
            >
              <Reveal>
                <h2
                  id={`${cat.id}-heading`}
                  className="display text-3xl md:text-4xl"
                >
                  {cat.label}
                </h2>
                <p className="mt-2 max-w-xl text-sm text-cocoa">{cat.blurb}</p>
              </Reveal>
              <ul className="mt-6">
                {cat.items.map((item) => (
                  <ItemRow key={item.id} item={item} />
                ))}
              </ul>
            </section>
          ))}

          {visible.length === 0 && (
            <p className="py-20 text-center text-cocoa">
              Nothing matches that filter today — the bakers have taken it
              personally.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
