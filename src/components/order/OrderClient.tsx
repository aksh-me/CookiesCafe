"use client";

import { useEffect, useState } from "react";
import { MENU, findItem, formatPrice } from "@/lib/menu";
import { getPickupSlots, type PickupSlot } from "@/lib/hours";
import { useCart } from "@/components/cart/CartContext";
import AddButton from "@/components/cart/AddButton";
import Button from "@/components/ui/Button";
import { TextField, SelectField, TextAreaField } from "@/components/ui/Field";
import Reveal from "@/components/motion/Reveal";
import { SITE } from "@/lib/site";

type Confirmation = {
  code: string;
  slotLabel: string;
  day: string;
  name: string;
};

export default function OrderClient() {
  const { lines, subtotal, setQty, clear } = useCart();
  const [slots, setSlots] = useState<PickupSlot[]>([]);
  const [slotDay, setSlotDay] = useState<"today" | "tomorrow">("today");
  const [slot, setSlot] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<Confirmation | null>(null);

  // Pickup slots are time-dependent — compute client-side only
  useEffect(() => {
    const { day, slots } = getPickupSlots();
    setSlotDay(day);
    setSlots(slots);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (lines.length === 0) errs.cart = "Add something to your order first.";
    if (!slot) errs.slot = "Pick a time — we'll have it warm.";
    if (!name.trim()) errs.name = "We need a name to call out.";
    if (!/^[\d\s()+-]{7,}$/.test(phone))
      errs.phone = "A phone number, in case a tray runs late.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const slotLabel = slots.find((s) => s.value === slot)?.label ?? slot;
    const code = `CSC-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    setConfirmed({ code, slotLabel, day: slotDay, name: name.trim() });
    clear();
  };

  if (confirmed) {
    return (
      <div className="mx-auto max-w-xl px-5 pb-28 md:px-10">
        <div className="rounded-3xl border border-chocolate/15 bg-parchment p-8 text-center md:p-12">
          <p className="display text-5xl" aria-hidden>
            🍪
          </p>
          <h2 className="display mt-4 text-3xl md:text-4xl">
            Order in, {confirmed.name}.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-cocoa">
            We&apos;ll have it ready <strong>{confirmed.day}</strong> at{" "}
            <strong>{confirmed.slotLabel}</strong> at {SITE.address.full}. Give
            the counter your order code:
          </p>
          <p className="display mt-5 rounded-2xl bg-cream py-4 text-3xl tracking-wide tabular-nums">
            {confirmed.code}
          </p>
          <p className="mt-5 text-xs text-cocoa">
            Pay when you pick up — card, cash, or exact change if you want to
            impress us. Questions? {SITE.phone}.
          </p>
          <div className="mt-8">
            <Button href="/menu" variant="ghost">
              Back to the menu
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-[1440px] gap-14 px-5 pb-28 md:px-10 lg:grid-cols-[1fr_420px] lg:gap-20">
      {/* Quick-add menu */}
      <div className="min-w-0">
        {MENU.map((cat) => (
          <section key={cat.id} aria-labelledby={`order-${cat.id}`} className="mb-12">
            <Reveal>
              <h2 id={`order-${cat.id}`} className="display mb-4 text-2xl md:text-3xl">
                {cat.label}
              </h2>
            </Reveal>
            <ul className="divide-y divide-chocolate/10 border-y border-chocolate/10">
              {cat.items.map((item) => (
                <li key={item.id} className="flex items-center gap-4 py-3.5">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display font-medium">{item.name}</p>
                    <p className="truncate text-xs text-cocoa">{item.desc}</p>
                  </div>
                  <span className="text-sm tabular-nums">{formatPrice(item.price)}</span>
                  <AddButton id={item.id} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {/* Sticky order summary + pickup details */}
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <form
          onSubmit={submit}
          noValidate
          className="rounded-3xl border border-chocolate/15 bg-parchment p-6 md:p-8"
        >
          <h2 className="display text-2xl">Your pickup order</h2>

          {lines.length === 0 ? (
            <p className="mt-4 text-sm text-cocoa">
              Your bag is empty — add something from the menu on the left.
            </p>
          ) : (
            <ul className="mt-5 divide-y divide-chocolate/10">
              {lines.map((line) => {
                const item = findItem(line.id);
                if (!item) return null;
                return (
                  <li key={line.id} className="flex items-center gap-3 py-3">
                    <p className="min-w-0 flex-1 truncate text-sm font-medium">
                      {item.name}
                    </p>
                    <div className="flex items-center gap-1.5 rounded-full border border-chocolate/20 px-1">
                      <button
                        type="button"
                        onClick={() => setQty(line.id, line.qty - 1)}
                        className="grid h-7 w-6 cursor-pointer place-items-center text-sm"
                        aria-label={`Decrease ${item.name}`}
                      >
                        −
                      </button>
                      <span className="w-4 text-center text-sm tabular-nums">
                        {line.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQty(line.id, line.qty + 1)}
                        className="grid h-7 w-6 cursor-pointer place-items-center text-sm"
                        aria-label={`Increase ${item.name}`}
                      >
                        +
                      </button>
                    </div>
                    <span className="w-14 text-right text-sm tabular-nums">
                      {formatPrice(item.price * line.qty)}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
          {errors.cart && (
            <p className="mt-2 text-xs text-berry" role="alert">
              {errors.cart}
            </p>
          )}

          <div className="mt-4 flex items-baseline justify-between border-t border-chocolate/15 pt-4">
            <span className="eyebrow text-chocolate/80">Subtotal</span>
            <span className="display text-2xl tabular-nums">{formatPrice(subtotal)}</span>
          </div>

          <div className="mt-6 space-y-4">
            <SelectField
              id="pickup-slot"
              label={`Pickup time (${slotDay})`}
              value={slot}
              onChange={(e) => setSlot(e.target.value)}
              error={errors.slot}
            >
              <option value="">Choose a time…</option>
              {slots.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </SelectField>
            <TextField
              id="pickup-name"
              label="Name for the order"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              error={errors.name}
            />
            <TextField
              id="pickup-phone"
              label="Phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              autoComplete="tel"
              error={errors.phone}
            />
            <TextAreaField
              id="pickup-notes"
              label="Notes (optional)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              placeholder="Allergies, extra napkins, cookie for the dog…"
            />
          </div>

          <Button type="submit" className="mt-6 w-full" arrow>
            Place pickup order
          </Button>
          <p className="mt-3 text-center text-xs text-cocoa">
            Pay at pickup. Card checkout is on its way.
          </p>
        </form>
      </aside>
    </div>
  );
}
