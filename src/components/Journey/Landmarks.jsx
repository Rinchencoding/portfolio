import { useLayoutEffect, useMemo, useRef } from "react";
import PropTypes from "prop-types";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { LANDMARKS, groundHeight } from "./world";
import { journey } from "./journeyState";

const WHITE = "#d9d6cf";
const MAROON = "#3e1512";
const GOLD = "#d9a65a";

const at = (key, dy = 0) => {
  const [x, z] = LANDMARKS[key];
  return [x, groundHeight(x, z) + dy, z];
};

const UNLIT = new THREE.Color("#140d08");
const LIT = new THREE.Color("#ffb260").multiplyScalar(2.6);
const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// The dzong modelled in Blender (public/dzong.glb), recoloured for night.
// Its windows are dark until the walk reaches it, then light up floor by
// floor, bottom first, as you scroll into the Roots chapter.
export function Dzong() {
  const { scene } = useGLTF("/dzong.glb");
  const lightA = useRef();
  const lightB = useRef();
  const { model, windows } = useMemo(() => {
    const copy = scene.clone(true);
    const recolor = {
      Whitewash: "#cfcac0",
      Roof_Red: "#6e231b",
      Kemar_Maroon: "#3a1210",
      Stone: "#4a4a50",
      Dark_Wood: "#1a120c",
      Gold: GOLD,
    };
    const found = [];
    copy.traverse((o) => {
      if (!o.isMesh) return;
      const name = o.material?.name;
      if (name === "Window") {
        o.geometry.computeBoundingBox();
        const y = (o.geometry.boundingBox.min.y + o.geometry.boundingBox.max.y) / 2;
        o.material = new THREE.MeshBasicMaterial({ color: UNLIT.clone(), toneMapped: false });
        found.push({ mesh: o, y });
      } else if (recolor[name]) {
        o.material = o.material.clone();
        o.material.color.set(recolor[name]);
        o.material.roughness = name === "Gold" ? 0.35 : 0.95;
      }
    });
    const maxY = Math.max(...found.map((w) => w.y));
    let seed = 9;
    found.forEach((w) => {
      seed = (seed * 16807) % 2147483647;
      // lower floors first, with a little randomness within each floor
      w.at = 1.35 + (w.y / maxY) * 0.45 + (seed / 2147483647) * 0.18;
    });
    return { model: copy, windows: found };
  }, [scene]);

  useFrame(() => {
    const p = journey.progress;
    for (const w of windows) {
      const on = smooth(w.at, w.at + 0.12, p);
      w.mesh.material.color.lerpColors(UNLIT, LIT, on);
    }
    const all = smooth(1.35, 1.95, p);
    lightA.current.intensity = 700 * all;
    lightB.current.intensity = 600 * all;
  });

  return (
    <group position={at("dzong", -0.3)} rotation={[0, 0.45, 0]}>
      <primitive object={model} />
      <pointLight ref={lightA} position={[0, 6, 26]} color="#ffb260" intensity={0} distance={50} />
      <pointLight ref={lightB} position={[0, 30, 0]} color="#ffcf9a" intensity={0} distance={55} />
    </group>
  );
}

useGLTF.preload("/dzong.glb");

const FLAG_COLORS = ["#2f5a9e", "#e9e4d8", "#a8322b", "#3c7d4f", "#d1a23a"].map((c) => new THREE.Color(c));
const FLAG = new THREE.PlaneGeometry(0.55, 0.75).translate(0, -0.42, 0);

// A string of lungta prayer flags between two points, moving in the wind.
export function FlagString({ from, to, count = 14, sag = 1.4 }) {
  const ref = useRef();
  const layout = useMemo(() => {
    const a = new THREE.Vector3(...from);
    const b = new THREE.Vector3(...to);
    const yaw = -Math.atan2(b.z - a.z, b.x - a.x);
    const points = Array.from({ length: count }, (_, i) => {
      const t = (i + 0.5) / count;
      const p = a.clone().lerp(b, t);
      p.y -= sag * 4 * t * (1 - t);
      return p;
    });
    return { yaw, points };
  }, [from, to, count, sag]);

  useLayoutEffect(() => {
    layout.points.forEach((_, i) => ref.current.setColorAt(i, FLAG_COLORS[i % 5]));
    ref.current.instanceColor.needsUpdate = true;
  }, [layout]);

  const m = useMemo(() => new THREE.Matrix4(), []);
  const q = useMemo(() => new THREE.Quaternion(), []);
  const e = useMemo(() => new THREE.Euler(0, 0, 0, "YXZ"), []);
  const one = useMemo(() => new THREE.Vector3(1, 1, 1), []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    layout.points.forEach((p, i) => {
      e.set(Math.sin(t * 1.6 + i * 0.55) * 0.3 + Math.sin(t * 3.1 + i) * 0.08 + 0.25, layout.yaw, 0);
      q.setFromEuler(e);
      m.compose(p, q, one);
      ref.current.setMatrixAt(i, m);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[FLAG, null, count]}>
      <meshStandardMaterial side={THREE.DoubleSide} roughness={1} />
    </instancedMesh>
  );
}

FlagString.propTypes = {
  from: PropTypes.arrayOf(PropTypes.number).isRequired,
  to: PropTypes.arrayOf(PropTypes.number).isRequired,
  count: PropTypes.number,
  sag: PropTypes.number,
};

function Pole({ position, height }) {
  return (
    <mesh position={[position[0], position[1] + height / 2, position[2]]}>
      <cylinderGeometry args={[0.07, 0.09, height, 5]} />
      <meshStandardMaterial color="#8b8173" roughness={1} />
    </mesh>
  );
}

Pole.propTypes = {
  position: PropTypes.arrayOf(PropTypes.number).isRequired,
  height: PropTypes.number.isRequired,
};

// Hilltop of prayer flags: one string for each certificate, plus tall
// white dar flags standing on the ridge.
export function FlagRidge() {
  const [cx, cy, cz] = at("flags");
  const strings = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => {
        const ang = (i / 8) * Math.PI * 2 + 0.2;
        const bx = cx + Math.cos(ang) * 16;
        const bz = cz + Math.sin(ang) * 16;
        const by = groundHeight(bx, bz);
        return { pole: [bx, by, bz], from: [cx, cy + 8.5, cz], to: [bx, by + 2.6, bz] };
      }),
    [cx, cy, cz]
  );
  const dar = useMemo(
    () =>
      [-9, -5.5, -2, 4, 7.5].map((dx, i) => {
        const x = cx + dx;
        const z = cz + 9 + (i % 2) * 2.5;
        return [x, groundHeight(x, z), z];
      }),
    [cx, cz]
  );

  return (
    <group>
      <Pole position={[cx, cy, cz]} height={9} />
      {strings.map((s, i) => (
        <group key={i}>
          <Pole position={s.pole} height={2.6} />
          <FlagString from={s.from} to={s.to} count={16} sag={1.1} />
        </group>
      ))}
      {dar.map((p, i) => (
        <group key={`dar${i}`}>
          <Pole position={p} height={10} />
          <mesh position={[p[0], p[1] + 6.2, p[2] + 0.5]}>
            <boxGeometry args={[0.04, 6.5, 0.9]} />
            <meshStandardMaterial color="#9d988c" roughness={1} />
          </mesh>
        </group>
      ))}
      <pointLight position={[cx + 18, cy + 9, cz + 22]} color="#ffcf9a" intensity={700} distance={55} />
    </group>
  );
}

// Hilltop chorten facing the sunrise, with flags strung from its spire.
export function Chorten() {
  const [x, y, z] = at("chorten", -1);
  const spireTop = useMemo(() => [x, y + 13.5, z], [x, y, z]);
  const anchors = useMemo(
    () =>
      [0, 1, 2, 3, 4, 5, 6].map((i) => {
        const a = (i / 7) * Math.PI * 2 + 0.3;
        const ax = x + Math.cos(a) * 16;
        const az = z + Math.sin(a) * 16;
        return [ax, groundHeight(ax, az) + 1.2, az];
      }),
    [x, z]
  );
  const lamps = useRef([]);
  const lampLit = useMemo(() => new THREE.Color("#ffb260").multiplyScalar(4), []);
  useFrame(() => {
    lamps.current.forEach((m, i) => {
      if (m) m.color.lerpColors(UNLIT, lampLit, smooth(6.35 + i * 0.08, 6.5 + i * 0.08, journey.progress));
    });
  });
  const white = <meshStandardMaterial color={WHITE} flatShading roughness={0.9} />;

  return (
    <group>
      <group position={[x, y, z]}>
        <mesh position={[0, 1.25, 0]}>
          <boxGeometry args={[9, 2.5, 9]} />
          {white}
        </mesh>
        <mesh position={[0, 3.2, 0]}>
          <boxGeometry args={[7.4, 1.4, 7.4]} />
          {white}
        </mesh>
        <mesh position={[0, 4.05, 0]}>
          <boxGeometry args={[7.5, 0.3, 7.5]} />
          <meshStandardMaterial color={MAROON} roughness={1} />
        </mesh>
        <mesh position={[0, 4.2, 0]}>
          <sphereGeometry args={[3.3, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
          {white}
        </mesh>
        <mesh position={[0, 7.95, 0]}>
          <boxGeometry args={[1.8, 1.3, 1.8]} />
          {white}
        </mesh>
        <mesh position={[0, 10.7, 0]}>
          <coneGeometry args={[0.9, 4.2, 8]} />
          <meshStandardMaterial color={GOLD} metalness={0.85} roughness={0.3} flatShading />
        </mesh>
        <mesh position={[0, 13.2, 0]}>
          <icosahedronGeometry args={[0.35, 0]} />
          <meshStandardMaterial color={GOLD} metalness={0.85} roughness={0.3} flatShading />
        </mesh>
        {/* butter lamps on the chorten's steps */}
        {[-3, -1, 1, 3].map((dx, i) => (
          <mesh key={dx} position={[dx, 2.65, 4.6]}>
            <boxGeometry args={[0.3, 0.3, 0.3]} />
            <meshBasicMaterial
              ref={(m) => {
                lamps.current[i] = m;
              }}
              color={UNLIT}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>
      {anchors.map((a, i) => (
        <group key={i}>
          <Pole position={[a[0], a[1] - 1.2, a[2]]} height={1.2} />
          <FlagString from={spireTop} to={a} count={18} sag={1.3} />
        </group>
      ))}
    </group>
  );
}
