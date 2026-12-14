"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useScrollProgress } from "./hooks";
import { Fade, Label, MediaFrame } from "./primitives";
import { ShotReel } from "./ShotStage";
import { type Frame, R } from "./shots";

export type StepItem = {
  label: string;
  frame: Frame;
};

export type GroupSectionData = {
  id: string;
  anchor: string;
  label: string;
  title: string;
  stepId: string;
  stepTitle: string;
  body: string;
  items: StepItem[];
};

export const SECTIONS: GroupSectionData[] = [
  {
    id: "01",
    anchor: "workspace",
    label: "Workspace",
    title: "Query SQL, MQL, and large tables without switching tools.",
    stepId: "1.1",
    stepTitle: "Focused query & data inspection",
    body: "Write SQL or mongosh queries in multi-tab workspaces, inspect large result sets, browse table data, and check Index Health in one place.",
    items: [
      {
        label: "SQL workspace & multi-line query editor",
        frame: { shot: "sqlQuery", focus: R.workspaceEditor },
      },
      {
        label: "Large result sets & fast data grid",
        frame: { shot: "sqlData", focus: R.workspaceGrid },
      },
      {
        label: "Table viewer & row inspection",
        frame: { shot: "tableViewer", focus: R.workspacePanel },
      },
      {
        label: "Index Health & diagnostics",
        frame: { shot: "indexHealth", focus: R.workspacePanel },
      },
    ],
  },
  {
    id: "02",
    anchor: "schema",
    label: "Schema & Git",
    title: "Model relationships and version schema changes like code.",
    stepId: "2.1",
    stepTitle: "Visual ER diagrams & Git history",
    body: "Sort tables across three layouts, draw transparent tldraw notes directly over your ER diagram, diff live schemas against Git refs, and inspect commits in a minimal dropright sidebar.",
    items: [
      {
        label: "Interactive ER diagrams (PK, FK, IDX)",
        frame: { shot: "erDiagram", focus: R.diagramCenter },
      },
      {
        label: "Full schema layout & PNG/SVG export",
        frame: { shot: "erDiagram", focus: R.full },
      },
      {
        label: "Git branch status & minimal history dropright",
        frame: { shot: "gitStatus", focus: R.workspacePanel },
      },
    ],
  },
  {
    id: "03",
    anchor: "monitoring",
    label: "MongoDB & Ops",
    title: "MongoDB pipelines, AI charts, and live telemetry with zero noise.",
    stepId: "3.1",
    stepTitle: "MongoDB, AI charts & live metrics",
    body: "Build aggregation pipelines, map collection relationships, run MongoDB migrations, generate AI-recommended charts, and monitor live WebSocket telemetry.",
    items: [
      {
        label: "MongoDB aggregation pipeline builder",
        frame: { shot: "aggregationBuilder", focus: R.workspacePanel },
      },
      {
        label: "Collection relationships & schema links",
        frame: { shot: "mongoRelationships", focus: R.workspacePanel },
      },
      {
        label: "MongoDB migrations & schema runs",
        frame: { shot: "mongoMigrations", focus: R.workspacePanel },
      },
      {
        label: "AI-recommended charts & visualizations",
        frame: { shot: "chart", focus: R.chartCenter },
      },
      {
        label: "Live WebSocket telemetry & active queries",
        frame: { shot: "monitoring", focus: R.workspacePanel },
      },
    ],
  },
];

export function ShowcaseSection({
  group,
  reversed = false,
}: {
  group: GroupSectionData;
  reversed?: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(trackRef, "sticky");
  const [manualIndex, setManualIndex] = useState<number | null>(null);
  const frames = group.items.map((item) => item.frame);

  const count = group.items.length;
  const scrollIndex = Math.min(count - 1, Math.floor(progress * count));
  const index = manualIndex ?? scrollIndex;

  const handleStepClick = (i: number) => {
    const el = trackRef.current;
    if (el && window.innerWidth >= 1024) {
      setManualIndex(null);
      const rect = el.getBoundingClientRect();
      const docTop = window.scrollY + rect.top;
      const maxScroll = Math.max(1, el.offsetHeight - window.innerHeight);
      const targetProgress = (i + 0.35) / count;
      window.scrollTo({
        top: docTop + maxScroll * targetProgress,
        behavior: "smooth",
      });
      return;
    }
    setManualIndex(i);
  };

  return (
    <section
      id={group.anchor}
      className="section-shell flex scroll-mt-24 flex-col gap-12 sm:gap-16"
    >
      <Fade>
        <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-start sm:justify-between">
          <h2 className="max-w-2xl text-3xl font-light tracking-tight text-foreground sm:text-4xl">
            {group.title}
          </h2>
          <div className="flex shrink-0 gap-10">
            <Label>{group.label}</Label>
            <Label>{group.id}</Label>
          </div>
        </div>
      </Fade>

      <div ref={trackRef} className="relative">
        <div className="lg:min-h-[340vh]">
          <div className="grid items-center gap-10 lg:sticky lg:top-24 lg:grid-cols-12 lg:gap-14">
            <Fade
              className={cn(
                "flex flex-col gap-8 lg:col-span-4",
                reversed && "lg:order-2",
              )}
            >
              <div className="flex flex-col gap-3">
                <Label>{group.stepId}</Label>
                <h3 className="text-2xl font-light tracking-tight text-foreground sm:text-3xl">
                  {group.stepTitle}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {group.body}
                </p>
              </div>

              <ul className="flex flex-col border-t border-border">
                {group.items.map((item, i) => {
                  const stepFill = Math.min(
                    100,
                    Math.max(0, (progress * count - i) * 100),
                  );
                  const stepDist = Math.abs(progress * count - (i + 0.5));
                  const stepOpacity =
                    i === index ? 1 : Math.max(0.32, 0.78 - stepDist * 0.2);
                  return (
                    <li key={item.label} className="border-b border-border">
                      <button
                        type="button"
                        onClick={() => handleStepClick(i)}
                        className={cn(
                          "relative flex w-full cursor-pointer items-center justify-between py-3.5 text-left text-sm transition-[color,opacity] duration-300",
                          i === index
                            ? "font-medium text-foreground"
                            : "text-muted-foreground hover:text-foreground",
                        )}
                        style={{ opacity: stepOpacity }}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-[10px] text-muted-foreground">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {i === index && (
                          <span
                            className="absolute -bottom-px left-0 hidden h-px bg-foreground/70 transition-[width] duration-150 lg:block"
                            style={{ width: `${Math.max(12, stepFill)}%` }}
                          />
                        )}
                        {i === index && (
                          <span className="absolute -bottom-px left-0 h-px w-full bg-foreground/60 lg:hidden" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </Fade>

            <Fade
              delay={120}
              className={cn("lg:col-span-8", reversed && "lg:order-1")}
            >
              <MediaFrame>
                <ShotReel
                  frames={frames}
                  index={index}
                  duration={1600}
                  className="aspect-[32/17] w-full"
                />
              </MediaFrame>
            </Fade>
          </div>
        </div>
      </div>
    </section>
  );
}
