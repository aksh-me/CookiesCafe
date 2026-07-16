"use client";

import { useEffect, useState } from "react";
import { getOpenState, type OpenState } from "@/lib/hours";

/** Live "Open now / Closed" badge — computed client-side to avoid stale SSR time. */
export default function OpenNow({ className = "" }: { className?: string }) {
  const [state, setState] = useState<OpenState | null>(null);

  useEffect(() => {
    const update = () => setState(getOpenState());
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={`inline-flex items-center gap-2.5 text-sm ${className}`}>
      <span className="relative flex h-2.5 w-2.5" aria-hidden>
        {state?.open && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-40" />
        )}
        <span
          className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
            state ? (state.open ? "bg-[#4e7a3a]" : "bg-berry") : "bg-cocoa/40"
          }`}
        />
      </span>
      {state ? state.label : "Checking hours…"}
    </span>
  );
}
