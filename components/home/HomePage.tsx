"use client";

import { EngineScroller } from "./EngineScroller";
import { Hero } from "./Hero";
import { SECTIONS, ShowcaseSection } from "./ShowcaseSection";

export function HomePage() {
  return (
    <div className="flex flex-col gap-28 pb-16 sm:gap-36">
      <Hero />
      <EngineScroller />
      {SECTIONS.map((group, idx) => (
        <ShowcaseSection key={group.id} group={group} reversed={idx % 2 === 1} />
      ))}
    </div>
  );
}
