type QA = { q: string; a: string };

/** Native details/summary FAQ — keyboard and screen-reader friendly by default. */
export default function Accordion({ items }: { items: QA[] }) {
  return (
    <div className="divide-y divide-chocolate/15 border-y border-chocolate/15">
      {items.map(({ q, a }) => (
        <details key={q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-medium [&::-webkit-details-marker]:hidden">
            {q}
            <span
              aria-hidden
              className="text-caramel-deep transition-transform duration-300 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-cocoa">{a}</p>
        </details>
      ))}
    </div>
  );
}
