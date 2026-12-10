"use client";

import { useEffect, useState } from "react";
import { detroitMinutes, momentStates, type MomentState } from "@/lib/schedule";

type Item = { id: string; time: string; title: string; details: string | null };

// The day as a vertical timeline: times down the left, one line joining every
// moment. On the wedding day, past moments get a check and the current one is
// marked, updating every half minute.
export function Timeline({ items, live }: { items: Item[]; live: boolean }) {
  const [minutes, setMinutes] = useState<number | null>(null);
  useEffect(() => {
    if (!live) return;
    const tick = () => setMinutes(detroitMinutes());
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [live]);
  const states = minutes === null ? null : momentStates(items, minutes);

  return (
    <ol>
      {items.map((item, i) => {
        const state: MomentState = states?.get(item.id) ?? "later";
        const last = i === items.length - 1;
        return (
          <li key={item.id} className="grid grid-cols-[4.75rem_1.5rem_1fr] gap-x-2" aria-current={state === "now" ? "step" : undefined}>
            <p className={`pt-px text-right font-serif text-[1.2rem] italic leading-tight ${state === "past" ? "text-moss-soft" : "text-foxglove-dark"}`}>{item.time}</p>
            <div className="relative flex justify-center" aria-hidden="true">
              {!last && <span className={`absolute top-3 -bottom-1 w-px ${state === "past" ? "bg-fern" : "bg-lichen"}`} />}
              <Dot state={state} />
            </div>
            <div className={`pb-7 ${state === "past" ? "opacity-60" : ""}`}>
              {state === "now" && <p className="mb-0.5 text-xs font-semibold tracking-[0.14em] text-foxglove-dark uppercase">Happening now</p>}
              <p className="font-serif text-[1.45rem] leading-tight">{item.title}</p>
              {item.details && <p className="mt-1 text-[0.95rem] text-moss-soft">{item.details}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function Dot({ state }: { state: MomentState }) {
  if (state === "past")
    return (
      <span className="relative mt-1 grid h-4 w-4 place-items-center rounded-full bg-fern text-print">
        <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2.5 6.2 5 8.5l4.5-5" />
        </svg>
      </span>
    );
  if (state === "now")
    return (
      <span className="relative mt-1 grid h-4 w-4 place-items-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-foxglove opacity-60 motion-reduce:animate-none" />
        <span className="relative h-4 w-4 rounded-full border-[3px] border-print bg-foxglove-dark shadow-[0_0_0_1px_var(--color-foxglove-dark)]" />
      </span>
    );
  return <span className="relative mt-1.5 h-3 w-3 rounded-full border-2 border-sage bg-print" />;
}
