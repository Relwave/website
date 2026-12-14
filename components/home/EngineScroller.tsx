"use client";

import { databases } from "@/lib/databases";
import { Label } from "./primitives";

export function EngineScroller() {
  const items = [...databases, ...databases];

  return (
    <section className="border-y border-border py-8">
      <div className="section-shell flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-10">
        <Label className="shrink-0">7 supported engines</Label>
        <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="rw-marquee flex w-max items-center gap-10">
            {items.map((db, idx) => (
              <div
                key={`${db.name}-${idx}`}
                className="flex shrink-0 items-center gap-2.5 text-muted-foreground transition-colors hover:text-foreground"
              >
                <span className="h-6 w-6 shrink-0">{db.icon}</span>
                <span className="text-sm font-medium tracking-tight">
                  {db.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
