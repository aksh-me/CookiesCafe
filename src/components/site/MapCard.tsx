import BiteMark from "@/components/ui/BiteMark";

/** Stylized neighborhood map — decorative stand-in for an embedded map. */
export default function MapCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative aspect-square overflow-hidden rounded-3xl border border-chocolate/15 bg-cream ${className}`}
    >
      <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden>
        <g stroke="#4a2f1f" strokeOpacity="0.14" strokeWidth="2" fill="none">
          <path d="M0 90 H400" />
          <path d="M0 210 H400" />
          <path d="M0 330 H400" />
          <path d="M110 0 V400" />
          <path d="M250 0 V400" />
          <path d="M330 0 Q 340 200 300 400" />
          <path d="M0 150 Q 200 130 400 170" strokeDasharray="5 7" />
        </g>
        <g stroke="#c4854a" strokeOpacity="0.35" strokeWidth="3" fill="none">
          <path d="M110 210 H250" />
        </g>
        <circle cx="180" cy="210" r="34" fill="#c4854a" fillOpacity="0.12">
          <animate attributeName="r" values="30;40;30" dur="3.5s" repeatCount="indefinite" />
        </circle>
      </svg>
      <div className="absolute top-1/2 left-[45%] -translate-x-1/2 -translate-y-1/2 text-caramel-deep">
        <BiteMark className="h-8 w-8" />
      </div>
      <span className="eyebrow absolute top-[56%] left-[45%] -translate-x-1/2 text-chocolate/70">
        110 Water St
      </span>
      <span className="eyebrow absolute bottom-4 left-5 text-chocolate/50">
        Water Street, downtown St. John&apos;s — by the harbour
      </span>
    </div>
  );
}
