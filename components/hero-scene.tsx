"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { HeroFallback } from "./hero-fallback";

const HeroSceneCanvas = dynamic(() => import("./hero-scene-canvas"), {
  ssr: false,
});

/**
 * The single 3D moment of the site.
 *
 * - Never part of the LCP: the hero copy is plain server HTML; this client
 *   island mounts its WebGL chunk only after the first idle slot.
 * - Falls back to a static vector poster when WebGL is unavailable, when the
 *   visitor prefers reduced motion, saves data, or has very little memory.
 * - The canvas fades in over the poster once the first frame is drawn.
 */
export function HeroScene() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const probe = document.createElement("canvas");
    const hasWebgl = Boolean(
      probe.getContext("webgl2") || probe.getContext("webgl"),
    );
    const navigatorWithHints = navigator as Navigator & {
      connection?: { saveData?: boolean };
      deviceMemory?: number;
    };
    const saveData = navigatorWithHints.connection?.saveData === true;
    const lowMemory =
      typeof navigatorWithHints.deviceMemory === "number" &&
      navigatorWithHints.deviceMemory < 2;

    if (reduce.matches || !hasWebgl || saveData || lowMemory) {
      return;
    }

    let cancelled = false;
    let timer = 0;
    let started = false;
    const cleanups: Array<() => void> = [];

    const start = () => {
      if (cancelled || started) return;
      started = true;
      cleanups.forEach((fn) => fn());
      cleanups.length = 0;
      setEnabled(true);
    };

    const schedule = () => {
      // The WebGL chunk is heavy on mobile CPUs: never make it compete with
      // first paint or hydration. It mounts on the first engagement signal,
      // or after a quiet reading pause, so the static poster covers the wait.
      const events = ["pointermove", "pointerdown", "touchstart", "keydown", "wheel", "scroll"];
      for (const type of events) {
        const listener = () => start();
        window.addEventListener(type, listener, { once: true, passive: true });
        cleanups.push(() => window.removeEventListener(type, listener));
      }
      timer = window.setTimeout(start, 10000);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          schedule();
        }
      },
      { rootMargin: "160px" },
    );
    observer.observe(host);

    return () => {
      cancelled = true;
      observer.disconnect();
      window.clearTimeout(timer);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  const handleFirstFrame = useCallback(() => setReady(true), []);

  return (
    <div ref={hostRef} className="absolute inset-0" aria-hidden="true">
      <div className="absolute inset-0">
        <HeroFallback />
      </div>
      {enabled && (
        <div
          className={`scene-layer absolute inset-0 ${ready ? "scene-ready" : ""}`}
        >
          <HeroSceneCanvas onFirstFrame={handleFirstFrame} />
        </div>
      )}
    </div>
  );
}
