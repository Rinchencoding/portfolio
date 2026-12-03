import { Suspense, useMemo } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer, Noise, Vignette } from "@react-three/postprocessing";
import { CHAPTERS } from "./chapters";
import { journey } from "./journeyState";
import { groundHeight } from "./world";
import { FarRanges, Fireflies, Mist, SkyAndLight, StarField, Terrain, Trees, WarmLights } from "./Nature";
import { Chorten, Dzong, FlagRidge } from "./Landmarks";

const smootherstep = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const SHIFT = { left: -9, right: 9, center: 0, bottom: 0 };

// Where the page is, as chapter progress. Each [data-journey-stop] element
// is a stop; progress is i when stop i is centred in the viewport. Between
// stops the camera eases, so it lingers on each landmark.
function readScrollProgress() {
  const stops = document.querySelectorAll("[data-journey-stop]");
  if (stops.length === 0) return 0;
  const mid = window.innerHeight / 2;
  const centers = Array.from(stops, (el) => {
    const r = el.getBoundingClientRect();
    return r.top + r.height / 2;
  });
  if (mid <= centers[0]) return 0;
  for (let i = 0; i < centers.length - 1; i++) {
    if (mid <= centers[i + 1]) {
      const t = (mid - centers[i]) / (centers[i + 1] - centers[i]);
      return i + smootherstep(t);
    }
  }
  return centers.length - 1;
}

function CameraRig() {
  const curves = useMemo(
    () => ({
      position: new THREE.CatmullRomCurve3(CHAPTERS.map((c) => new THREE.Vector3(...c.camera)), false, "centripetal"),
      target: new THREE.CatmullRomCurve3(CHAPTERS.map((c) => new THREE.Vector3(...c.target)), false, "centripetal"),
    }),
    []
  );
  const pos = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);
  const last = CHAPTERS.length - 1;

  useFrame(({ camera, clock, pointer, size }, delta) => {
    journey.target = readScrollProgress();
    const k = 1 - Math.exp(-Math.min(delta, 0.1) * 2.6);
    journey.progress += (journey.target - journey.progress) * k;

    const u = Math.min(1, Math.max(0, journey.progress / last));
    curves.position.getPoint(u, pos);
    curves.target.getPoint(u, look);

    const t = clock.getElapsedTime();
    pos.x += Math.sin(t * 0.13) * 0.9 + pointer.x * 1.2;
    pos.y += Math.sin(t * 0.11) * 0.5 + pointer.y * 0.6;
    pos.y = Math.max(pos.y, groundHeight(pos.x, pos.z) + 3);
    camera.position.copy(pos);
    camera.lookAt(look);

    // Shift the framing away from the side the text is on (desktop only).
    const i = Math.min(last, Math.max(0, journey.progress));
    const a = CHAPTERS[Math.floor(i)];
    const b = CHAPTERS[Math.min(last, Math.floor(i) + 1)];
    const f = i - Math.floor(i);
    const shift = size.width > 900 ? SHIFT[a.side] * (1 - f) + SHIFT[b.side] * f : 0;
    if (Math.abs(camera.filmOffset - shift) > 0.001) {
      camera.filmOffset = shift;
      camera.updateProjectionMatrix();
    }
  });

  return null;
}

export default function JourneyCanvas() {
  const small = typeof window !== "undefined" && window.innerWidth < 768;
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        dpr={[1, small ? 1.25 : 1.5]}
        camera={{ fov: 45, near: 0.5, far: 3000, position: CHAPTERS[0].camera }}
        gl={{ antialias: false, powerPreference: "high-performance", toneMapping: THREE.ACESFilmicToneMapping }}
      >
        <fogExp2 attach="fog" args={["#121a27", 0.0034]} />
        <CameraRig />
        <SkyAndLight />
        <StarField count={small ? 700 : 1400} />
        <FarRanges />
        <Terrain />
        <Trees count={small ? 300 : 600} />
        <WarmLights />
        <Mist count={small ? 20 : 34} />
        <Fireflies count={small ? 120 : 260} />
        <FlagRidge />
        <Chorten />
        <Suspense fallback={null}>
          <Dzong />
        </Suspense>
        <EffectComposer multisampling={small ? 0 : 4}>
          <Bloom mipmapBlur intensity={0.9} luminanceThreshold={0.75} luminanceSmoothing={0.2} />
          <Noise opacity={0.035} premultiply />
          <Vignette offset={0.25} darkness={0.75} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
