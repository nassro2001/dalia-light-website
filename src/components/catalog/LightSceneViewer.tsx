"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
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

// Écran tactile (pas de survol) : le détecteur se déclenche au défilement ou au toucher.
const noHover = () => window.matchMedia("(hover: none)");
const subscribeHover = (cb: () => void) => {
  const m = noHover();
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

const HEX = "50,4 90,27 90,73 50,96 10,73 10,27";

/**
 * Interrupteur géométrique : un hexagone qui pivote d'un cran à chaque clic, une onde hexagonale de la couleur de la
 * lumière qui s'élargit, et trois losanges dessous pour les trois teintes (celui de la teinte allumée brille).
 */
function WallSwitch({
  on,
  onToggle,
  label,
  colors,
  active,
}: {
  on: boolean;
  onToggle: () => void;
  label: string;
  colors: string[];
  active: number;
}) {
  const [clicks, setClicks] = useState(0);
  const color = colors[active] ?? "#ffb054";
  const press = () => {
    setClicks((n) => n + 1);
    onToggle();
  };

  return (
    <div>
      <p className="text-sm font-semibold">Interrupteur</p>
      <div className="mt-3 flex items-center gap-4">
        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            role="switch"
            aria-checked={on}
            aria-label={on ? "Éteindre l'applique" : "Allumer l'applique"}
            onClick={press}
            className="hex-switch relative size-[88px] cursor-pointer" data-on={on}
            style={{ "--hex": color } as React.CSSProperties}
          >
            {clicks > 0 && on && <span key={clicks} aria-hidden="true" className="hex-ripple pointer-events-none absolute inset-0" />}
            <svg viewBox="0 0 100 100" aria-hidden="true" className="hex-body relative size-full" style={{ transform: `rotate(${clicks * 60}deg)` }}>
              <defs>
                <radialGradient id="hex-core">
                  <stop offset="0%" stopColor="#fff" />
                  <stop offset="55%" stopColor={color} />
                  <stop offset="100%" stopColor={color} stopOpacity="0" />
                </radialGradient>
              </defs>
              <linearGradient id="hex-metal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#4a443b" />
                <stop offset="50%" stopColor="#2b2722" />
                <stop offset="100%" stopColor="#3a352e" />
              </linearGradient>
              <polygon points={HEX} fill="url(#hex-metal)" className="hex-plate" />
              <polygon points={HEX} transform="translate(50 50) scale(0.72) translate(-50 -50)" className="hex-inner" data-on={on} />
              <circle cx="50" cy="50" r="24" fill="url(#hex-core)" className="hex-core" data-on={on} />
            </svg>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="hex-icon pointer-events-none absolute left-1/2 top-1/2 size-6 -translate-x-1/2 -translate-y-1/2" data-on={on}>
              <path d="M12 3v8" />
              <path d="M7.05 6.4a7 7 0 1 0 9.9 0" />
            </svg>
          </button>
          <div className="flex gap-1.5" aria-hidden="true">
            {colors.map((c, i) => (
              <span
                key={i}
                className="block size-2 rotate-45 transition-all duration-500"
                style={{
                  background: on && i === active ? c : "transparent",
                  border: `1px solid ${c}`,
                  boxShadow: on && i === active ? `0 0 8px 2px ${c}` : "none",
                  opacity: on && i === active ? 1 : 0.45,
                }}
              />
            ))}
          </div>
        </div>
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
  // Globe à détecteur : il arrive éteint et s'allume au passage (souris sur la photo ; sur téléphone, quand la photo
  // arrive à l'écran ou qu'on la touche), puis s'éteint peu après. L'interrupteur le force allumé en continu.
  const sensor = Boolean(lights.sensor && lights.off);
  const hasSwitch = (isSwitchable(lights) && Boolean(lights.off)) || sensor;
  const [isOn, setIsOn] = useState(!hasSwitch);
  const [wasOn, setWasOn] = useState(false);
  const [detected, setDetected] = useState(false);
  const coarse = useSyncExternalStore(subscribeHover, () => noHover().matches, () => false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const frame = useRef<HTMLButtonElement>(null);
  const offScene = offSceneFor(lights, decor);
  const lit = isOn || detected;
  const current = lit || !offScene ? sceneFor(lights, index, decor) : offScene;

  const detect = (ms: number) => {
    clearTimeout(timer.current);
    setDetected(true);
    timer.current = setTimeout(() => setDetected(false), ms);
  };
  const leave = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setDetected(false), 1200);
  };

  useEffect(() => {
    if (!sensor) return;
    const el = frame.current;
    if (!coarse || !el) return () => clearTimeout(timer.current);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) detect(4000);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer.current);
    };
  }, [sensor, coarse]);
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
    if (sensor) {
      setIsOn(!isOn);
      if (isOn) setDetected(false);
      return;
    }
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
        ref={frame}
        onClick={() => (sensor && coarse && !lit ? detect(4000) : onZoom())}
        onPointerEnter={(e) => sensor && e.pointerType === "mouse" && detect(60000)}
        onPointerLeave={(e) => sensor && e.pointerType === "mouse" && leave()}
        className="group relative block aspect-square w-full cursor-zoom-in overflow-hidden bg-platre"
        aria-label={`Agrandir la photo de ${name}`}
      >
        {layers.map((src) => (
          <Image
            key={src}
            src={src}
            alt={
              src === current
                ? `${name}, ${lit ? (option ? cctLabel(option.cct) : "") : "éteinte"}${decor ? `, ${(lights.decorNames?.[decor] ?? decorLabels[decor]).toLowerCase()}` : ""}`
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
        {swap > 0 && option && isOn && !sensor && (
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
            on={lit}
            onToggle={toggle}
            label={
              sensor
                ? isOn
                  ? "Allumé en continu"
                  : lit
                    ? "Détecteur : allumé au passage"
                    : coarse
                      ? "Détecteur : touchez la photo pour passer devant"
                      : "Détecteur : passez la souris sur la photo"
                : isOn && option ? `Allumée, ${cctLabel(option.cct)} ${cctHint(option.cct)}`
                  : "Éteinte"
            }
            colors={lights.options.map((o) => glow[o.cct])}
            active={index}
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
                  {lights.decorNames?.[d] ?? decorLabels[d]}
                </button>
              ))}
            </div>
          </fieldset>
        )}
      </div>
    </div>
  );
}
