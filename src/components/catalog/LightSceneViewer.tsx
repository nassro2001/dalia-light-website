"use client";

import Image from "next/image";
import { useState } from "react";
import { ZoomIn } from "lucide-react";
import type { ProductLights } from "@/lib/catalog/types";
import { cctHint, cctLabel, decorLabels, isSwitchable, type Cct, type Decor } from "@/lib/catalog/web-lights";

// Applique LED : la mise en scène suit la teinte choisie (3000K, 6000K…) et le décor (intérieur, extérieur).
// Toutes les images sont empilées et passent de l'une à l'autre en fondu ; au changement de teinte, un voile de
// la nouvelle couleur s'allume puis s'efface, comme une lampe qui change de lumière.

const glow: Record<Cct, string> = {
  3000: "rgba(255, 176, 84, 0.85)",
  4000: "rgba(255, 232, 196, 0.85)",
  4500: "rgba(250, 238, 220, 0.85)",
  6000: "rgba(206, 226, 255, 0.85)",
  6500: "rgba(200, 222, 255, 0.85)",
};

export function sceneFor(lights: ProductLights, index: number, decor: Decor | undefined): string | undefined {
  const option = lights.options[index];
  if (!option) return undefined;
  return (decor && lights.scenes[decor]?.[option.cct]) ?? option.image;
}

export function decorsOf(lights: ProductLights): Decor[] {
  return (Object.keys(decorLabels) as Decor[]).filter((d) => Object.values(lights.scenes[d] ?? {}).some(Boolean));
}

type Props = {
  name: string;
  lights: ProductLights;
  index: number;
  decor: Decor | undefined;
  onIndexChange: (index: number) => void;
  onDecorChange: (decor: Decor) => void;
  onZoom: () => void;
};

/** Interrupteur mural dessiné : la bascule s'enfonce, le voyant s'allume de la couleur de la lumière. */
function WallSwitch({ on, onToggle, label, glowColor }: { on: boolean; onToggle: () => void; label: string; glowColor?: string }) {
  return (
    <div>
      <p className="text-sm font-semibold">Interrupteur</p>
      <div className="mt-3 flex items-center gap-4">
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label={on ? "Éteindre l'applique" : "Allumer l'applique"}
          onClick={onToggle}
          className="wall-switch group relative flex size-16 cursor-pointer items-center justify-center rounded-lg border border-line-strong bg-[#f4f1ea] shadow-[0_2px_6px_rgba(0,0,0,0.35)] transition-transform active:scale-95"
        >
          <span
            data-on={on}
            className="wall-switch-rocker relative flex h-11 w-9 items-start justify-center rounded-md border border-black/10 bg-white pt-1.5 shadow-[inset_0_-3px_0_rgba(0,0,0,0.08)]"
          >
            <span
              aria-hidden="true"
              className="block size-1.5 rounded-full transition-all duration-300"
              style={{
                background: on ? (glowColor ?? "#ffb054") : "#c9c4b8",
                boxShadow: on ? `0 0 8px 2px ${glowColor ?? "#ffb054"}` : "none",
              }}
            />
          </span>
        </button>
        <span aria-live="polite" className="text-sm text-fg-2">
          {label}
        </span>
      </div>
    </div>
  );
}

/** Scène éteinte d'une applique 3 couleurs (interrupteur), pour ce décor. */
function offSceneFor(lights: ProductLights, decor: Decor | undefined): string | undefined {
  if (!lights.off) return undefined;
  return (decor && lights.off[decor]) ?? Object.values(lights.off)[0];
}

export function LightSceneViewer({ name, lights, index, decor, onIndexChange, onDecorChange, onZoom }: Props) {
  const [swap, setSwap] = useState(0);
  // Applique 3 couleurs : comme en vrai, elle arrive éteinte ; chaque allumage passe à la teinte suivante.
  const hasSwitch = isSwitchable(lights) && Boolean(lights.off);
  const [isOn, setIsOn] = useState(!hasSwitch);
  const [wasOn, setWasOn] = useState(false);
  const offScene = offSceneFor(lights, decor);
  const current = isOn || !offScene ? sceneFor(lights, index, decor) : offScene;
  const decors = decorsOf(lights);
  const option = lights.options[index];

  // Toutes les vues possibles, chargées d'avance pour que le fondu soit immédiat.
  const layers = [
    ...new Set([
      ...lights.options.flatMap((_, i) => (decors.length ? decors.map((d) => sceneFor(lights, i, d)) : [sceneFor(lights, i, undefined)])),
      ...Object.values(lights.off ?? {}),
    ]),
  ].filter((src): src is string => Boolean(src));

  const chooseLight = (i: number) => {
    if (i === index && isOn) return;
    onIndexChange(i);
    setIsOn(true);
    setWasOn(true);
    setSwap((n) => n + 1);
  };

  // L'interrupteur : allumé → éteint ; éteint → allumé, dans la teinte suivante (la première au tout premier allumage).
  const toggle = () => {
    if (isOn) {
      setIsOn(false);
      return;
    }
    const next = wasOn ? (index + 1) % lights.options.length : index;
    onIndexChange(next);
    setIsOn(true);
    setWasOn(true);
    setSwap((n) => n + 1);
  };

  return (
    <div>
      <button
        type="button"
        onClick={onZoom}
        className="group relative block aspect-square w-full cursor-zoom-in overflow-hidden bg-platre"
        aria-label={`Agrandir la photo de ${name}`}
      >
        {layers.map((src) => (
          <Image
            key={src}
            src={src}
            alt={
              src === current
                ? `${name}, ${isOn ? (option ? cctLabel(option.cct) : "") : "éteinte"}${decor ? `, ${decorLabels[decor].toLowerCase()}` : ""}`
                : ""
            }
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            preload={src === current}
            className={`object-cover transition-opacity duration-700 ease-out motion-reduce:transition-none ${
              src === current ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        {swap > 0 && option && isOn && (
          <span key={swap} aria-hidden="true" className="light-swap pointer-events-none absolute inset-0" style={{ "--swap": glow[option.cct] } as React.CSSProperties} />
        )}
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 inline-flex size-11 items-center justify-center rounded-pill bg-nuit/60 text-fg backdrop-blur transition-opacity group-hover:opacity-100 md:opacity-70"
        >
          <ZoomIn className="size-5" strokeWidth={1.5} />
        </span>
      </button>

      <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:gap-10">
        {hasSwitch && (
          <WallSwitch
            on={isOn}
            onToggle={toggle}
            label={isOn && option ? `Allumée, ${cctLabel(option.cct)} ${cctHint(option.cct)}` : "Éteinte"}
            glowColor={option ? glow[option.cct] : undefined}
          />
        )}
        {lights.options.length > 1 && (
          <fieldset>
            <legend className="text-sm font-semibold">Éclairage</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {lights.options.map((o, i) => (
                <button
                  key={`${o.reference}-${o.cct}`}
                  type="button"
                  aria-pressed={i === index && isOn}
                  onClick={() => chooseLight(i)}
                  className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-pill border px-4 text-sm transition-colors ${
                    i === index && isOn ? "border-flamme text-fg" : "border-line-strong text-fg-2 hover:text-fg"
                  }`}
                >
                  <span aria-hidden="true" className="size-3 rounded-full" style={{ background: glow[o.cct], boxShadow: `0 0 10px ${glow[o.cct]}` }} />
                  {cctLabel(o.cct)}
                  <span className="text-fg-2">{cctHint(o.cct)}</span>
                </button>
              ))}
            </div>
            {isSwitchable(lights) && (
              <p className="mt-2 text-sm text-fg-2">
                Un seul article : la couleur change à chaque fois qu&apos;on éteint et rallume l&apos;interrupteur.
              </p>
            )}
          </fieldset>
        )}

        {decors.length > 1 && (
          <fieldset>
            <legend className="text-sm font-semibold">Décor</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {decors.map((d) => (
                <button
                  key={d}
                  type="button"
                  aria-pressed={d === decor}
                  onClick={() => onDecorChange(d)}
                  className={`inline-flex min-h-11 cursor-pointer items-center rounded-pill border px-4 text-sm transition-colors ${
                    d === decor ? "border-flamme text-fg" : "border-line-strong text-fg-2 hover:text-fg"
                  }`}
                >
                  {decorLabels[d]}
                </button>
              ))}
            </div>
          </fieldset>
        )}
      </div>
    </div>
  );
}
