import Image from "next/image";
import type { Flavor } from "@/lib/menu";
import { SHOT_IMAGES, shotAlt } from "@/lib/photos";

type Props = {
  flavor?: Flavor;
  /** photography-direction caption — resolves to a real photo via SHOT_IMAGES */
  shot?: string;
  /** explicit image basename from /public/photos (e.g. "croissant") */
  img?: string;
  /** override alt text; defaults to a cleaned-up shot caption */
  alt?: string;
  /** eager-load — set on above-the-fold imagery (e.g. the hero) */
  priority?: boolean;
  className?: string;
  sizes?: string;
};

const FLAVORS: Record<
  Flavor,
  { bg: string; glow: string; disc: string; light?: boolean }
> = {
  chunk: { bg: "linear-gradient(160deg,#8a5a2e,#c4854a)", glow: "#f3d9a4", disc: "#5f3c1c" },
  cocoa: { bg: "linear-gradient(160deg,#3a2417,#54341f)", glow: "#c4854a", disc: "#241207" },
  caramel: { bg: "linear-gradient(160deg,#a96b31,#cf9354)", glow: "#f3d9a4", disc: "#7c4c1e" },
  cream: { bg: "linear-gradient(160deg,#f2e7d0,#e5d3ac)", glow: "#ffffff", disc: "#d9c294", light: true },
  espresso: { bg: "linear-gradient(160deg,#1a100b,#3a2417)", glow: "#c4854a", disc: "#0e0703" },
  matcha: { bg: "linear-gradient(160deg,#5d6b44,#7d8b5c)", glow: "#e8e6c8", disc: "#46532f" },
  berry: { bg: "linear-gradient(160deg,#6f2d37,#8e3b46)", glow: "#f3d9a4", disc: "#54202a" },
  citrus: { bg: "linear-gradient(160deg,#d9a441,#e8c06a)", glow: "#fdf3d7", disc: "#b07f27", light: true },
};

/**
 * Site imagery. Renders a real photo when one is mapped (via `shot`) or named
 * (via `img`); otherwise falls back to the art-directed gradient placeholder.
 */
export default function Photo({
  flavor = "chunk",
  shot,
  img,
  alt,
  priority = false,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: Props) {
  const src = img ? `/photos/${img}.jpg` : shot ? SHOT_IMAGES[shot] : undefined;
  const f = FLAVORS[flavor];

  if (src) {
    return (
      <div
        className={`relative overflow-hidden ${className}`}
        // flavor gradient doubles as the loading placeholder — no blank voids
        style={{ background: f.bg }}
      >
        <Image
          src={src}
          alt={alt ?? (shot ? shotAlt(shot) : "")}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
        {/* subtle warm grade for tonal cohesion across mixed photography */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-espresso/15 to-transparent mix-blend-multiply"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: f.bg }}
      role={shot ? "img" : undefined}
      aria-label={shot}
    >
      {/* soft window light */}
      <div
        className="absolute -top-1/4 -left-1/4 h-3/4 w-3/4 rounded-full opacity-35"
        style={{ background: `radial-gradient(circle, ${f.glow}, transparent 70%)` }}
      />
      {/* subject silhouette */}
      <div
        className="absolute -right-[12%] -bottom-[18%] aspect-square w-[62%] rounded-full opacity-70"
        style={{ background: f.disc }}
      />
      {/* plate ring */}
      <svg className="absolute inset-0 h-full w-full" aria-hidden>
        <circle
          cx="72%"
          cy="78%"
          r="38%"
          fill="none"
          stroke={f.light ? "#00000022" : "#faf4ea2e"}
          strokeWidth="1"
        />
      </svg>
      {shot && (
        <span
          className={`eyebrow absolute bottom-3 left-4 ${
            f.light ? "text-espresso/50" : "text-cream/60"
          }`}
        >
          {shot}
        </span>
      )}
    </div>
  );
}
