import { Suspense, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, ContactShadows } from "@react-three/drei";
import { AnimatePresence, motion } from "framer-motion";

const VIOLET = "#8245ec";
const CYAN = "#35c3ff";
const MAGENTA = "#ff7ad9";
const DARK = "#0b0a17";

const RobotHead = () => (
  <group position={[0, 1.05, 0]}>
    <mesh castShadow>
      <boxGeometry args={[0.72, 0.6, 0.62]} />
      <meshStandardMaterial color={DARK} metalness={0.6} roughness={0.3} />
    </mesh>

    {/* visor */}
    <mesh position={[0, 0.02, 0.32]}>
      <boxGeometry args={[0.56, 0.24, 0.05]} />
      <meshStandardMaterial
        color={CYAN}
        emissive={CYAN}
        emissiveIntensity={2.2}
        toneMapped={false}
      />
    </mesh>

    {/* antenna */}
    <mesh position={[0, 0.42, 0]}>
      <cylinderGeometry args={[0.02, 0.02, 0.3, 12]} />
      <meshStandardMaterial color="#3a3550" metalness={0.7} roughness={0.3} />
    </mesh>
    <mesh position={[0, 0.6, 0]}>
      <sphereGeometry args={[0.06, 16, 16]} />
      <meshStandardMaterial
        color={MAGENTA}
        emissive={MAGENTA}
        emissiveIntensity={2.5}
        toneMapped={false}
      />
    </mesh>

    {/* ear discs */}
    {[-1, 1].map((side) => (
      <mesh key={side} position={[0.4 * side, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.09, 0.09, 0.06, 20]} />
        <meshStandardMaterial color={VIOLET} metalness={0.5} roughness={0.4} />
      </mesh>
    ))}
  </group>
);

const RobotArm = ({ side = 1 }) => (
  <group position={[0.52 * side, 0.55, 0]}>
    <mesh rotation={[0, 0, side * 0.35]}>
      <capsuleGeometry args={[0.09, 0.5, 6, 12]} />
      <meshStandardMaterial color={DARK} metalness={0.6} roughness={0.35} />
    </mesh>
    <mesh position={[0.18 * side, -0.45, 0]}>
      <sphereGeometry args={[0.11, 16, 16]} />
      <meshStandardMaterial
        color={CYAN}
        emissive={CYAN}
        emissiveIntensity={1.4}
        toneMapped={false}
      />
    </mesh>
  </group>
);

RobotArm.propTypes = {
  side: PropTypes.oneOf([1, -1]),
};

const RobotBody = () => (
  <>
    <RobotHead />

    {/* torso */}
    <mesh position={[0, 0.35, 0]} castShadow>
      <capsuleGeometry args={[0.42, 0.55, 8, 16]} />
      <meshStandardMaterial color="#141227" metalness={0.55} roughness={0.35} />
    </mesh>

    {/* chest core */}
    <mesh position={[0, 0.4, 0.38]}>
      <circleGeometry args={[0.14, 32]} />
      <meshStandardMaterial
        color={VIOLET}
        emissive={VIOLET}
        emissiveIntensity={2}
        toneMapped={false}
      />
    </mesh>

    <RobotArm side={1} />
    <RobotArm side={-1} />

    {/* hover base */}
    <mesh position={[0, -0.32, 0]}>
      <cylinderGeometry args={[0.34, 0.26, 0.22, 24]} />
      <meshStandardMaterial color="#141227" metalness={0.6} roughness={0.3} />
    </mesh>
  </>
);

const HoverRing = () => {
  const ringRef = useRef();

  useFrame(({ clock }) => {
    if (!ringRef.current) return;
    const t = clock.getElapsedTime();
    ringRef.current.material.emissiveIntensity = 1.6 + Math.sin(t * 2) * 0.6;
    ringRef.current.rotation.z = t * 0.6;
  });

  return (
    <mesh ref={ringRef} position={[0, -0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.5, 0.02, 16, 64]} />
      <meshStandardMaterial
        color={CYAN}
        emissive={CYAN}
        emissiveIntensity={1.8}
        toneMapped={false}
      />
    </mesh>
  );
};

const Robot = () => {
  const group = useRef();

  useFrame(({ clock, pointer }) => {
    if (!group.current) return;
    const t = clock.getElapsedTime();
    group.current.rotation.y = Math.sin(t * 0.4) * 0.35 + pointer.x * 0.4;
    group.current.rotation.x = pointer.y * -0.1;
  });

  return (
    <Float speed={1.6} rotationIntensity={0.15} floatIntensity={0.5}>
      <group ref={group} scale={1.05} position={[0, -0.65, 0]}>
        <RobotBody />
        <HoverRing />
      </group>
    </Float>
  );
};

const RobotGreeting = ({ show }) => (
  <div
    className="pointer-events-none absolute -top-3 left-1/2 z-20 w-56 -translate-x-1/2 -translate-y-full sm:w-64"
    style={{ maxWidth: "calc(100vw - 2rem)" }}
  >
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="aurora-card font-mono relative rounded-2xl border border-white/15 bg-[#0f0e1f]/95 px-4 py-3 text-center text-xs leading-relaxed text-gray-200 shadow-glow-violet backdrop-blur-lg"
        >
          Hi! Welcome to Rinchen&apos;s journey 👋
          <br />
          Scroll down to explore beyond this section.
          <span className="absolute left-1/2 top-full h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 border-b border-r border-white/15 bg-[#0f0e1f]" />
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

RobotGreeting.propTypes = {
  show: PropTypes.bool.isRequired,
};

const RobotModel = () => {
  const [showGreeting, setShowGreeting] = useState(false);

  return (
    <div
      tabIndex={0}
      aria-label="Say hi to the robot"
      onMouseEnter={() => setShowGreeting(true)}
      onMouseLeave={() => setShowGreeting(false)}
      onFocus={() => setShowGreeting(true)}
      onBlur={() => setShowGreeting(false)}
      className="relative h-72 w-64 cursor-pointer sm:h-80 sm:w-80 md:h-[24rem] md:w-[24rem]"
    >
      <RobotGreeting show={showGreeting} />

      <Canvas
        shadows
        camera={{ position: [0, 0.2, 5], fov: 35 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[2, 3, 2]} intensity={40} color={VIOLET} />
        <pointLight position={[-2, 1, 2]} intensity={30} color={CYAN} />
        <directionalLight position={[0, 4, 3]} intensity={0.6} castShadow />

        <Suspense fallback={null}>
          <Robot />
          <ContactShadows
            position={[0, -0.85, 0]}
            opacity={0.5}
            scale={4}
            blur={2.4}
            far={2}
            color={VIOLET}
          />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 2.6}
          maxPolarAngle={Math.PI / 1.8}
          rotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
};

export default RobotModel;
