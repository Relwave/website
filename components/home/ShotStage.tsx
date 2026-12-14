"use client";

import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";
import {
  type Frame,
  R,
  type Region,
  SHOT_H,
  SHOT_W,
  SHOTS,
  type ShotName,
} from "./shots";

export type Fit = "cover" | "contain" | "smart";

const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function pad(r: Region, k: number): Region {
  const w = Math.min(SHOT_W, r.w * (1 + 2 * k));
  const h = Math.min(SHOT_H, r.h * (1 + 2 * k));
  const x = clamp(r.x - (w - r.w) / 2, 0, SHOT_W - w);
  const y = clamp(r.y - (h - r.h) / 2, 0, SHOT_H - h);
  return { x, y, w, h };
}

function computeCamera(
  W: number,
  H: number,
  region: Region,
  fit: Fit,
  clampEdges: boolean,
) {
  if (fit === "smart") region = pad(region, 0.05);
  const coverS = Math.max(W / SHOT_W, H / SHOT_H);
  const containS = Math.min(W / region.w, H / region.h);
  const S =
    fit === "contain"
      ? containS
      : fit === "cover"
        ? Math.max(W / region.w, H / region.h)
        : Math.max(coverS, containS);

  const cx = region.x + region.w / 2;
  const cy = region.y + region.h / 2;
  let X = W / 2 - cx * S;
  let Y = H / 2 - cy * S;

  if (clampEdges) {
    if (SHOT_W * S >= W) X = clamp(X, W - SHOT_W * S, 0);
    if (SHOT_H * S >= H) Y = clamp(Y, H - SHOT_H * S, 0);
  }

  return { X, Y, S };
}

function useSize<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      if (width > 0 && height > 0) setSize({ w: width, h: height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return [ref, size] as const;
}

function StageLayer({
  shot,
  focus,
  fit,
  size,
  duration,
  ease,
  eager,
  visible = true,
}: {
  shot: ShotName;
  focus: Region;
  fit: Fit;
  size: { w: number; h: number } | null;
  duration: number;
  ease: string;
  eager?: boolean;
  visible?: boolean;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!size || ready) return;
    const id = requestAnimationFrame(() =>
      requestAnimationFrame(() => setReady(true)),
    );
    return () => cancelAnimationFrame(id);
  }, [size, ready]);

  const entry = SHOTS[shot];
  const cam = size ? computeCamera(size.w, size.h, focus, fit, true) : null;
  const transitions = ["opacity 700ms ease"];
  if (ready && duration > 0) {
    transitions.push(`transform ${duration}ms ${ease}`);
  }

  return (
    <div
      className="absolute left-0 top-0 origin-top-left will-change-transform"
      style={
        {
          width: SHOT_W,
          height: SHOT_H,
          transform: cam
            ? `translate3d(${cam.X}px, ${cam.Y}px, 0) scale(${cam.S})`
            : undefined,
          opacity: cam && visible ? 1 : 0,
          transition: transitions.join(", "),
        } as CSSProperties
      }
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={entry.src}
        alt=""
        width={SHOT_W}
        height={SHOT_H}
        draggable={false}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="block h-full w-full max-w-none select-none"
      />
    </div>
  );
}

export function ShotStage({
  shot,
  focus = R.full,
  fit = "smart",
  duration = 1400,
  ease = EASE,
  eager,
  alt,
  className,
}: {
  shot: ShotName;
  focus?: Region;
  fit?: Fit;
  duration?: number;
  ease?: string;
  eager?: boolean;
  alt?: string;
  className?: string;
}) {
  const [ref, size] = useSize<HTMLDivElement>();

  return (
    <div
      ref={ref}
      role="img"
      aria-label={alt ?? SHOTS[shot].alt}
      className={cn("relative overflow-hidden bg-[#111113]", className)}
    >
      <StageLayer
        shot={shot}
        focus={focus}
        fit={fit}
        size={size}
        duration={duration}
        ease={ease}
        eager={eager}
      />
    </div>
  );
}

export function ShotReel({
  frames,
  index,
  fit = "smart",
  duration = 1400,
  ease = EASE,
  eager,
  className,
  children,
}: {
  frames: Frame[];
  index: number;
  fit?: Fit;
  duration?: number;
  ease?: string;
  eager?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  const [ref, size] = useSize<HTMLDivElement>();
  const activeIndex = index % frames.length;
  const current = frames[activeIndex];

  const shots = Array.from(new Set(frames.map((f) => f.shot)));

  const getFocus = (shot: ShotName): Region => {
    for (let offset = 0; offset < frames.length; offset++) {
      const f = frames[(activeIndex - offset + frames.length) % frames.length];
      if (f.shot === shot) return f.focus ?? R.full;
    }
    return R.full;
  };

  return (
    <div
      ref={ref}
      role="img"
      aria-label={current.label ?? SHOTS[current.shot].alt}
      className={cn("relative overflow-hidden bg-[#111113]", className)}
    >
      {shots.map((shot) => {
        const firstFrame = frames.find((f) => f.shot === shot);
        const active = shot === current.shot;
        const focus = getFocus(shot);
        return (
          <StageLayer
            key={shot}
            shot={shot}
            focus={focus}
            fit={(active ? current.fit : firstFrame?.fit) ?? fit}
            size={size}
            duration={duration}
            ease={ease}
            eager={eager}
            visible={active}
          />
        );
      })}
      {children}
    </div>
  );
}
