"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight, CheckCircle2, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GITHUB_URL, useLatestRelease } from "@/hooks/use-latest-release";
import { useScrollProgress } from "./hooks";
import { Fade, MediaFrame } from "./primitives";
import { ShotStage } from "./ShotStage";
import { lerpRegion, R } from "./shots";
import GithubOriginalIcon from "react-devicons/github/original";

export function Hero() {
  const { version, downloadUrl } = useLatestRelease();
  const stageRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(stageRef, "through");



  const k = Math.min(1, Math.max(0, (progress - 0.05) / 0.6));
  const eased = 1 - (1 - k) ** 3;
  const focus = lerpRegion(R.heroStart, R.full, eased);

  return (
    <section className="relative pt-28 sm:pt-36">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px]"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 0%, rgba(56, 189, 248, 0.1), transparent 70%)",
        }}
      />

      <div className="section-shell flex flex-col gap-12 sm:gap-16">
        <Fade>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1 text-xs text-muted-foreground">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            <span>100% Free &amp; MIT Open Source · Local-First</span>
            {version && (
              <span className="rounded-full border border-border bg-secondary px-2 py-0.5 font-mono text-[11px] text-foreground">
                {version}
              </span>
            )}
          </div>
        </Fade>

        <Fade delay={60}>
          <h1
            className="select-none font-display text-[clamp(3.75rem,13vw,10.5rem)] font-bold leading-[0.86] tracking-[-0.04em] text-foreground transition-opacity duration-300"
            style={{
              opacity: Math.max(0.28, 1 - Math.max(0, progress - 0.12) * 1.35),
            }}
          >
            RELWAVE
          </h1>
        </Fade>

        <Fade delay={140} className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div
            className="flex flex-col gap-5 transition-opacity duration-300 lg:col-span-6"
            style={{
              opacity: Math.max(0.32, 1 - Math.max(0, progress - 0.14) * 1.25),
            }}
          >
            <p className="text-2xl font-light tracking-tight text-foreground sm:text-3xl">
              Your database deserves a calmer workflow.
            </p>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Built for software and data engineers: explore schemas, run SQL
              and MongoDB queries, diff changes against Git, inspect execution
              plans, and monitor live telemetry from one native desktop app.
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <Button
                asChild
                size="lg"
                className="h-11 rounded-md px-5 font-medium"
                data-umami-event="hero-download-button"
              >
                <Link href={downloadUrl}>
                  <Download className="h-4 w-4" />
                  Download for Windows
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-11 rounded-md px-5 font-medium"
                data-umami-event="hero-github-button"
              >
                <Link
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GithubOriginalIcon size="1.25em" color="currentColor" />
                  Star us on GitHub
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 border-t border-border pt-6 lg:col-span-6 lg:border-t-0 lg:pt-0">
            {[
              ["8", "SQL & NoSQL engines"],
              ["MIT", "Free & open source"],
              ["Local", "AES-256 encrypted keys"],
            ].map(([value, label]) => (
              <div key={label} className="border-l border-border pl-4">
                <div className="font-display text-2xl font-semibold text-foreground">
                  {value}
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </Fade>

        <div ref={stageRef}>
          <Fade delay={240}>
            <MediaFrame>
              <ShotStage
                shot="dashboard"
                focus={focus}
                duration={0}
                eager
                className="aspect-[32/17] w-full"
              />
            </MediaFrame>
          </Fade>
        </div>
      </div>
    </section>
  );
}
