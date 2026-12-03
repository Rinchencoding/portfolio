import { useLayoutEffect, useMemo, useRef } from "react";
import PropTypes from "prop-types";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { groundHeight, lampPositions, lightCluster, progressAtZ, treePositions } from "./world";
import { journey, mixPalette } from "./journeyState";

// Muted, desaturated ground so the scene reads as night, not as a toy.
const FLOOR = new THREE.Color("#1d2a24");
const SLOPE = new THREE.Color("#18221f");
const ROCK = new THREE.Color("#2b2f38");
const SNOW = new THREE.Color("#c3cbd8");

const seeded = (seed) => {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
};

// Soft round sprite texture, drawn once on a canvas.
function radialTexture(inner = "rgba(255,255,255,1)", outer = "rgba(255,255,255,0)") {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, inner);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function Terrain() {
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(900, 1300, 140, 200);
    g.rotateX(-Math.PI / 2);
    g.translate(30, 0, -330);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) pos.setY(i, groundHeight(pos.getX(i), pos.getZ(i)));
    const flat = g.toNonIndexed();
    const p = flat.attributes.position;
    const colors = new Float32Array(p.count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < p.count; i += 3) {
      const y = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3;
      if (y < 5) c.copy(FLOOR);
      else if (y < 50) c.lerpColors(FLOOR, SLOPE, (y - 5) / 45);
      else if (y < 100) c.lerpColors(SLOPE, ROCK, (y - 50) / 50);
      else c.lerpColors(ROCK, SNOW, Math.min(1, (y - 100) / 25));
      c.offsetHSL(0, 0, ((i * 7919) % 11) / 400 - 0.012);
      for (let k = 0; k < 3; k++) c.toArray(colors, (i + k) * 3);
    }
    flat.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    flat.computeVertexNormals();
    return flat;
  }, []);

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial vertexColors flatShading roughness={1} />
    </mesh>
  );
}

// Far mountain ranges as layered silhouettes; fog turns them into depth.
export function FarRanges() {
  const geometry = useMemo(() => {
    const rand = seeded(29);
    const positions = [];
    const layers = [
      { radius: 760, base: 140, amp: 170, steps: 90 },
      { radius: 980, base: 210, amp: 230, steps: 80 },
      { radius: 1250, base: 300, amp: 300, steps: 70 },
    ];
    for (const L of layers) {
      let prev = null;
      for (let i = 0; i <= L.steps; i++) {
        const a = (i / L.steps) * Math.PI * 2;
        const h = L.base + L.amp * (0.35 + 0.65 * rand()) * (i % 2 ? 0.7 : 1);
        const x = 30 + Math.cos(a) * L.radius;
        const z = -330 + Math.sin(a) * L.radius;
        const cur = [x, h, z];
        if (prev) {
          positions.push(prev[0], -60, prev[2], cur[0], -60, cur[2], cur[0], cur[1], cur[2]);
          positions.push(prev[0], -60, prev[2], cur[0], cur[1], cur[2], prev[0], prev[1], prev[2]);
        }
        prev = cur;
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    g.computeVertexNormals();
    return g;
  }, []);

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color="#20283a" flatShading roughness={1} side={THREE.DoubleSide} />
    </mesh>
  );
}

export function Trees({ count }) {
  const ref = useRef();
  const trees = useMemo(() => treePositions(count), [count]);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const c = new THREE.Color();
    trees.forEach(([x, y, z, s, r], i) => {
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), r * 6);
      m.compose(new THREE.Vector3(x, y + 4 * s, z), q, new THREE.Vector3(s * 0.8, s * 1.25, s * 0.8));
      ref.current.setMatrixAt(i, m);
      c.set("#0f1915").offsetHSL(0, 0, r * 0.03);
      ref.current.setColorAt(i, c);
    });
    ref.current.instanceMatrix.needsUpdate = true;
    ref.current.instanceColor.needsUpdate = true;
  }, [trees]);

  return (
    <instancedMesh ref={ref} args={[null, null, trees.length]}>
      <coneGeometry args={[1.5, 8, 5]} />
      <meshStandardMaterial flatShading roughness={1} />
    </instancedMesh>
  );
}

Trees.propTypes = { count: PropTypes.number.isRequired };

const lightsVertex = /* glsl */ `
  attribute float appear;
  uniform float uProgress;
  uniform float uTime;
  uniform float uSize;
  uniform float uScale;
  varying float vOn;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float on = smoothstep(appear, appear + 0.22, uProgress);
    // a short bright flare as each light catches, then a gentle flicker
    float flare = 1.0 + 1.2 * on * (1.0 - smoothstep(appear + 0.22, appear + 0.5, uProgress));
    float flicker = 0.88 + 0.12 * sin(uTime * 2.7 + position.x * 1.3 + position.z * 0.7);
    vOn = on * flicker * flare;
    gl_PointSize = uSize * on * flare * (uScale / -mv.z);
  }
`;

const lightsFragment = /* glsl */ `
  uniform sampler2D map;
  uniform vec3 color;
  varying float vOn;
  void main() {
    vec4 t = texture2D(map, gl_PointCoord);
    gl_FragColor = vec4(color * t.rgb * vOn, t.a * min(vOn, 1.0));
  }
`;

// Warm points of light: butter lamps along the path and windows in the
// village and the town. Each one switches on as the walk reaches it
// (and off again when you scroll back).
export function WarmLights() {
  const material = useRef();
  const { size, viewport } = useThree();
  const texture = useMemo(() => radialTexture("rgba(255,214,160,1)", "rgba(255,150,60,0)"), []);
  const { positions, appear } = useMemo(() => {
    const rand = seeded(61);
    const all = [
      // path lamps light up just ahead of the camera, in a wave down the valley
      ...lampPositions(7).map(([x, y, z]) => [x, y - 0.1, z, progressAtZ(z) - 0.75 + rand() * 0.08]),
      ...lightCluster([0, -6], 26, 70, 7).map(([x, y, z, r]) => [x, y, z, 0.45 + r * 0.45]),
      ...lightCluster([95, -130], 18, 30, 23).map(([x, y, z, r]) => [x, y, z, 2.3 + r * 0.6]),
      ...lightCluster([10, -285], 34, 300, 13).map(([x, y, z, r]) => [x, y, z, 4.35 + r * 0.6]),
      ...lightCluster([-60, -300], 22, 40, 17).map(([x, y, z, r]) => [x, y, z, 4.6 + r * 0.5]),
    ];
    const pos = new Float32Array(all.length * 3);
    const app = new Float32Array(all.length);
    all.forEach(([x, y, z, a], i) => {
      pos.set([x, y, z], i * 3);
      app[i] = a;
    });
    return { positions: pos, appear: app };
  }, []);
  const uniforms = useMemo(
    () => ({
      map: { value: texture },
      color: { value: new THREE.Color("#ffc27a") },
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uSize: { value: 1.7 },
      uScale: { value: 400 },
    }),
    [texture]
  );

  useFrame(({ clock }) => {
    uniforms.uProgress.value = journey.progress;
    uniforms.uTime.value = clock.getElapsedTime();
    uniforms.uScale.value = (size.height * viewport.dpr) / 2;
  });

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-appear" args={[appear, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={lightsVertex}
        fragmentShader={lightsFragment}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Low mist banks drifting through the valley.
export function Mist({ count = 34 }) {
  const group = useRef();
  const texture = useMemo(() => radialTexture("rgba(200,214,235,0.55)", "rgba(200,214,235,0)"), []);
  const banks = useMemo(() => {
    const rand = seeded(41);
    return Array.from({ length: count }, () => {
      const z = 60 - rand() * 560;
      const x = -60 + rand() * 160;
      return {
        x,
        z,
        y: groundHeight(x, z) + 6 + rand() * 14,
        w: 90 + rand() * 120,
        h: 22 + rand() * 18,
        speed: 0.6 + rand() * 1.2,
        o: 0.18 + rand() * 0.22,
      };
    });
  }, [count]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const dawn = mixPalette(journey.progress).dawn;
    group.current.children.forEach((s, i) => {
      const b = banks[i];
      s.position.x = b.x + Math.sin(t * 0.03 * b.speed + i) * 18;
      s.material.opacity = b.o * (1 - dawn * 0.4);
    });
  });

  return (
    <group ref={group}>
      {banks.map((b, i) => (
        <sprite key={i} position={[b.x, b.y, b.z]} scale={[b.w, b.h, 1]}>
          <spriteMaterial map={texture} transparent depthWrite={false} opacity={b.o} />
        </sprite>
      ))}
    </group>
  );
}

Mist.propTypes = { count: PropTypes.number };

// Fireflies around the camera's path.
export function Fireflies({ count = 260 }) {
  const ref = useRef();
  const texture = useMemo(() => radialTexture("rgba(255,214,150,1)", "rgba(255,180,90,0)"), []);
  const base = useMemo(() => {
    const rand = seeded(53);
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const x = -60 + rand() * 170;
      const z = 40 - rand() * 500;
      arr[i * 3] = x;
      arr[i * 3 + 1] = groundHeight(x, z) + 1 + rand() * 9;
      arr[i * 3 + 2] = z;
    }
    return arr;
  }, [count]);
  const positions = useMemo(() => base.slice(), [base]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const attr = ref.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
      attr.array[i * 3] = base[i * 3] + Math.sin(t * 0.4 + i) * 1.4;
      attr.array[i * 3 + 1] = base[i * 3 + 1] + Math.sin(t * 0.7 + i * 1.7) * 0.8;
    }
    attr.needsUpdate = true;
    ref.current.material.opacity = 0.9 * (1 - mixPalette(journey.progress).dawn);
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={texture}
        size={0.55}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  );
}

Fireflies.propTypes = { count: PropTypes.number };

const skyVertex = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const skyFragment = /* glsl */ `
  uniform vec3 top;
  uniform vec3 horizon;
  uniform vec3 sunDir;
  uniform float dawn;
  varying vec3 vDir;
  void main() {
    float h = clamp(vDir.y, 0.0, 1.0);
    vec3 col = mix(horizon, top, pow(h, 0.55));
    float sun = max(dot(normalize(vDir), normalize(sunDir)), 0.0);
    col += vec3(1.0, 0.62, 0.38) * pow(sun, 8.0) * 0.5 * dawn;
    col += vec3(1.0, 0.85, 0.6) * pow(sun, 1200.0) * 4.0 * dawn;
    gl_FragColor = vec4(col, 1.0);
  }
`;

// Sky dome, fog, moonlight and the sunrise all follow the scroll.
export function SkyAndLight() {
  const sky = useRef();
  const moon = useRef();
  const hemi = useRef();
  const moonSprite = useRef();
  const moonTex = useMemo(() => radialTexture("rgba(235,240,255,1)", "rgba(235,240,255,0)"), []);
  const uniforms = useMemo(
    () => ({
      top: { value: new THREE.Color() },
      horizon: { value: new THREE.Color() },
      sunDir: { value: new THREE.Vector3(0.08, 0.05, -1) },
      dawn: { value: 0 },
    }),
    []
  );

  useFrame(({ scene, camera }) => {
    const p = mixPalette(journey.progress);
    uniforms.top.value.copy(p.top);
    uniforms.horizon.value.copy(p.horizon);
    uniforms.dawn.value = p.dawn;
    scene.fog.color.copy(p.fog);
    scene.fog.density = 0.0034 - p.dawn * 0.0016;
    sky.current.position.copy(camera.position);
    moon.current.color.copy(p.moon);
    moon.current.intensity = 1.1 + p.dawn * 1.4;
    hemi.current.intensity = 0.35 + p.dawn * 0.6;
    moonSprite.current.position.set(camera.position.x - 260, camera.position.y + 330, camera.position.z - 700);
    moonSprite.current.material.opacity = 1 - p.dawn;
  });

  return (
    <>
      <mesh ref={sky} renderOrder={-1}>
        <sphereGeometry args={[1500, 32, 16]} />
        <shaderMaterial
          side={THREE.BackSide}
          depthWrite={false}
          fog={false}
          uniforms={uniforms}
          vertexShader={skyVertex}
          fragmentShader={skyFragment}
        />
      </mesh>
      <sprite ref={moonSprite} scale={[120, 120, 1]}>
        <spriteMaterial map={moonTex} transparent depthWrite={false} fog={false} toneMapped={false} />
      </sprite>
      <hemisphereLight ref={hemi} color="#8fa3c8" groundColor="#0b0f16" />
      <directionalLight ref={moon} position={[-200, 260, -500]} />
    </>
  );
}

export function StarField({ count = 1400 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const rand = seeded(3);
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(0.08 + rand() * 0.92);
      arr[i * 3] = 1300 * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = 1300 * Math.cos(phi);
      arr[i * 3 + 2] = 1300 * Math.sin(phi) * Math.sin(theta);
    }
    return arr;
  }, [count]);

  useFrame(({ camera }) => {
    ref.current.position.copy(camera.position);
    ref.current.material.opacity = 0.85 * (1 - mixPalette(journey.progress).dawn);
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#dfe6ff" size={1.4} sizeAttenuation={false} transparent fog={false} depthWrite={false} />
    </points>
  );
}

StarField.propTypes = { count: PropTypes.number };
