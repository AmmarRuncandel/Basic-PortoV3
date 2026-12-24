"use client";

import { Shuffle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { getTheme, onThemeChange } from "@/lib/theme";
import type { IslandScene, RouteStats } from "./island-scene";

export function IslandMap() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<IslandScene | null>(null);
  const [stats, setStats] = useState<RouteStats | null>(null);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    let cancelled = false;
    let inView = true;
    const stopTheme = onThemeChange(() => scene.current?.setTheme(getTheme() === "dark"));
    const sync = () => scene.current?.setActive(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });

    // Three.js dimuat terpisah supaya teks tampil lebih dulu.
    import("./island-scene")
      .then(({ createIslandScene }) => {
        if (cancelled) return;
        scene.current = createIslandScene(element, {
          reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
          dark: getTheme() === "dark",
          onRoute: setStats,
        });
        element.dataset.ready = "true";
        observer.observe(element);
        document.addEventListener("visibilitychange", sync);
        sync();
      })
      .catch(() => {
        // Tanpa WebGL, hero tetap utuh sebagai teks di atas warna laut.
      });

    return () => {
      cancelled = true;
      stopTheme();
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvas}
        className="absolute inset-0 size-full cursor-crosshair mask-b-from-82% mask-b-to-100% opacity-0 transition-opacity duration-700 data-ready:opacity-100"
        role="img"
        aria-label="Peta 3D pulau berbentuk huruf A dengan rute yang dicari oleh algoritma A*"
      />
      {stats && (
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-2xl bg-paper p-3 pl-5 text-sm sm:left-auto sm:w-110 lg:bottom-6 lg:right-10">
          <p className="max-w-72 leading-snug">
            Klik pulau untuk memilih tujuan. A* memeriksa{" "}
            <span className="tabular-nums">
              {stats.visited} dari {stats.total}
            </span>{" "}
            titik untuk rute ini.
          </p>
          <button type="button" onClick={() => scene.current?.randomGoal()} className="btn btn-quiet shrink-0">
            <Shuffle className="icon" aria-hidden="true" />
            Acak tujuan
          </button>
        </div>
      )}
    </>
  );
}
