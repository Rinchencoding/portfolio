import * as THREE from "three";

// Scroll position as "chapter progress": 0 at the prologue, 1 at chapter 1,
// and so on. Written by the camera rig every frame and read by anything that
// changes along the journey. Plain object, so updates never re-render React.
export const journey = { progress: 0, target: 0 };

// Time of day keyed by progress: moonlit night → deep night → blue hour → sunrise.
const KEYS = [
  { at: 0, top: "#05070d", horizon: "#1a2333", fog: "#121a27", moon: "#9fb4d8", dawn: 0 },
  { at: 3, top: "#04060b", horizon: "#151d2b", fog: "#0e1520", moon: "#8ea6cf", dawn: 0 },
  { at: 5.6, top: "#0b1430", horizon: "#34405e", fog: "#222c44", moon: "#a7b7e0", dawn: 0.25 },
  { at: 7, top: "#1d2f5c", horizon: "#e9a37a", fog: "#8a6f78", moon: "#ffc796", dawn: 1 },
].map((k) => ({
  ...k,
  top: new THREE.Color(k.top),
  horizon: new THREE.Color(k.horizon),
  fog: new THREE.Color(k.fog),
  moon: new THREE.Color(k.moon),
}));

const out = {
  top: new THREE.Color(),
  horizon: new THREE.Color(),
  fog: new THREE.Color(),
  moon: new THREE.Color(),
  dawn: 0,
};

export function mixPalette(progress) {
  let i = 0;
  while (i < KEYS.length - 2 && progress > KEYS[i + 1].at) i++;
  const a = KEYS[i];
  const b = KEYS[i + 1];
  const t = Math.min(1, Math.max(0, (progress - a.at) / (b.at - a.at)));
  out.top.lerpColors(a.top, b.top, t);
  out.horizon.lerpColors(a.horizon, b.horizon, t);
  out.fog.lerpColors(a.fog, b.fog, t);
  out.moon.lerpColors(a.moon, b.moon, t);
  out.dawn = a.dawn + (b.dawn - a.dawn) * t;
  return out;
}
