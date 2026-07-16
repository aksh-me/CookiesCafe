/**
 * Real photography (Unsplash License — free for commercial use, no attribution
 * required), keyed by the shot-direction captions used across the site.
 * Swap any file in /public/photos to replace a shot everywhere it appears.
 */
export const SHOT_IMAGES: Record<string, string> = {
  "Shot 01 — the morning tray, steam": "/photos/cookies-tray.jpg",
  "Shot 02 — chunk, broken open, molten": "/photos/cookie-stack.jpg",
  "Shot 03 — caramel pull, overhead": "/photos/caramel-cookies.jpg",
  "Shot 04 — shortcake stack, window light": "/photos/strawberry-cookies.jpg",
  "Shot 05 — dialing in, 6:40 AM": "/photos/barista.jpg",
  "Shot 06 — market stall, first tray": "/photos/market.jpg",
  "Shot 07 — the old workbench, morning": "/photos/cafe-table.jpg",
  "Shot 08 — the community wall": "/photos/cafe-wall.jpg",
  "Shot 09 — the pass, mid-morning rush": "/photos/bakery-kitchen.jpg",
  "Shot 10 — the workbench table": "/photos/cafe-table.jpg",
  "Shot 11 — the pastry case, golden hour": "/photos/pastry-case.jpg",
  "Shot 12 — the bar in full swing": "/photos/barista.jpg",
  "Shot 13 — wedding dessert table": "/photos/dessert-table.jpg",
  "Shot 14 — morning spread, office": "/photos/breakfast-spread.jpg",
  "Shot 15 — the cookie tower": "/photos/cookie-tower.jpg",
  "Portrait — june at work": "/photos/portrait-june.jpg",
  "Portrait — marco at work": "/photos/portrait-marco.jpg",
  "Portrait — sana at work": "/photos/portrait-sana.jpg",
  "Portrait — theo at work": "/photos/portrait-theo.jpg",
};

/** Human alt text from a shot caption. */
export function shotAlt(shot: string): string {
  return shot
    .replace(/^Shot \d+ — /, "")
    .replace(/^Portrait — (\w+) at work$/, "$1 at work");
}
