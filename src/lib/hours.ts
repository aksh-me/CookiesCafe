/**
 * Opening hours, indexed by JS getDay() (0 = Sunday). [open, close] in 24h.
 * Google lists 9 a.m.–5 p.m. (Thursday confirmed) — applied daily.
 * TODO: confirm per-day hours with the owner.
 */
const SCHEDULE: [number, number][] = [
  [9, 17], // Sun
  [9, 17], // Mon
  [9, 17], // Tue
  [9, 17], // Wed
  [9, 17], // Thu
  [9, 17], // Fri
  [9, 17], // Sat
];

export function formatHour(h: number): string {
  const period = h >= 12 ? "PM" : "AM";
  const hr = ((h + 11) % 12) + 1;
  return `${hr}:00 ${period}`;
}

export type OpenState = { open: boolean; label: string };

export function getOpenState(now: Date = new Date()): OpenState {
  const day = now.getDay();
  const [open, close] = SCHEDULE[day];
  const h = now.getHours() + now.getMinutes() / 60;

  if (h >= open && h < close) {
    return { open: true, label: `Open now · closes ${formatHour(close)}` };
  }
  if (h < open) {
    return { open: false, label: `Closed · opens ${formatHour(open)} today` };
  }
  const [nextOpen] = SCHEDULE[(day + 1) % 7];
  return { open: false, label: `Closed · opens ${formatHour(nextOpen)} tomorrow` };
}

export const HOURS_ROWS = [
  { days: "Every day", hours: "9:00 AM – 5:00 PM" },
] as const;

export type PickupSlot = { value: string; label: string };

/** 15-minute pickup slots: today from now+30min until close, else tomorrow morning. */
export function getPickupSlots(now: Date = new Date()): {
  day: "today" | "tomorrow";
  slots: PickupSlot[];
} {
  const fmt = (mins: number) => {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    const period = h >= 12 ? "PM" : "AM";
    const hr = ((h + 11) % 12) + 1;
    return `${hr}:${String(m).padStart(2, "0")} ${period}`;
  };

  const build = (fromMin: number, toMin: number): PickupSlot[] => {
    const slots: PickupSlot[] = [];
    for (let t = fromMin; t <= toMin; t += 15) {
      slots.push({ value: String(t), label: fmt(t) });
    }
    return slots;
  };

  const day = now.getDay();
  const [open, close] = SCHEDULE[day];
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const earliest = Math.max(Math.ceil((nowMin + 30) / 15) * 15, open * 60 + 30);
  const latest = close * 60 - 15;

  if (earliest <= latest) {
    return { day: "today", slots: build(earliest, latest) };
  }
  const [nextOpen] = SCHEDULE[(day + 1) % 7];
  return {
    day: "tomorrow",
    slots: build(nextOpen * 60 + 30, nextOpen * 60 + 210),
  };
}
