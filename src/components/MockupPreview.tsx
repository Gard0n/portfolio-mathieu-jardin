"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type View = "desktop" | "mobile";

type FrameProps = {
  src: string;
  title: string;
  /** Largeur simulée de l'écran, en pixels. */
  width: number;
  /** Hauteur simulée de l'écran, en pixels. */
  height: number;
  className?: string;
};

/** Affiche une page à sa vraie largeur d'écran, réduite à la place disponible. */
function Frame({ src, title, width, height, className }: FrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setScale(el.clientWidth / width));
    observer.observe(el);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div className={cn("overflow-hidden border-structure bg-white", className)}>
      <div ref={ref} className="relative overflow-hidden" style={{ aspectRatio: `${width} / ${height}` }}>
        <iframe
          src={src}
          title={title}
          className="absolute left-0 top-0 origin-top-left border-0"
          style={{ width, height, transform: `scale(${scale})` }}
        />
      </div>
    </div>
  );
}

const views: { id: View; label: string }[] = [
  { id: "desktop", label: "Ordinateur" },
  { id: "mobile", label: "Téléphone" }
];

export function MockupPreview({ src, name }: { src: string; name: string }) {
  const [view, setView] = useState<View>("mobile");

  // Le téléphone d'abord sur petit écran, l'ordinateur d'abord sinon.
  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) setView("desktop");
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Format de la maquette" className="flex gap-1 rounded-full border border-border bg-surface p-1">
          {views.map((v) => (
            <button
              key={v.id}
              type="button"
              aria-pressed={view === v.id}
              onClick={() => setView(v.id)}
              className={cn(
                "min-h-11 rounded-full px-5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                view === v.id ? "bg-structure text-bg" : "text-text hover:text-structure"
              )}
            >
              {v.label}
            </button>
          ))}
        </div>
        <a
          href={src}
          target="_blank"
          rel="noopener"
          className="py-2 text-sm font-semibold text-structure underline decoration-accent underline-offset-4"
        >
          Ouvrir en plein écran ↗
        </a>
      </div>
      {view === "desktop" ? (
        <Frame
          key="desktop"
          src={src}
          title={`Maquette ${name}, format ordinateur`}
          width={1280}
          height={800}
          className="rounded-[20px_20px_20px_6px] border-[6px] border-t-[18px]"
        />
      ) : (
        <Frame
          key="mobile"
          src={src}
          title={`Maquette ${name}, format téléphone`}
          width={390}
          height={760}
          className="mx-auto w-full max-w-[390px] rounded-[38px] border-[9px]"
        />
      )}
    </div>
  );
}
