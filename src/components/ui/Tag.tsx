import { TAG_LABELS, type DietTag } from "@/lib/menu";

export default function Tag({ tag }: { tag: DietTag }) {
  return (
    <span
      className="inline-flex items-center rounded-full border border-cocoa/30 px-2 py-0.5 text-[10px] font-medium tracking-[0.1em] text-cocoa uppercase"
      title={TAG_LABELS[tag]}
    >
      {TAG_LABELS[tag]}
    </span>
  );
}
