import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer, RoundedBox } from "@react-three/drei";
import { MathUtils } from "three";

const INK = "#0b1324";
const EMBER = "#d4af6a";

// Normalised pointer position (-1..1), tracked on the window so the model
// keeps following the cursor anywhere on the page, not just over the canvas.
const usePointer = () => {
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return pointer;
};

const Handle = ({ z }) => (
  <mesh position={[0, 1.02, z]} rotation={[0, 0, 0]}>
    <torusGeometry args={[0.42, 0.035, 16, 48, Math.PI]} />
    <meshStandardMaterial color={INK} roughness={0.35} metalness={0.4} />
  </mesh>
);

// Procedural shopping bag: body, two handles, ember label with an "N" mark.
const Bag = () => (
  <group>
    <RoundedBox args={[1.7, 2.1, 0.85]} radius={0.07} smoothness={6}>
      <meshPhysicalMaterial
        color={INK}
        roughness={0.38}
        metalness={0.25}
        clearcoat={0.6}
        clearcoatRoughness={0.3}
        envMapIntensity={1.1}
      />
    </RoundedBox>
    <Handle z={0.2} />
    <Handle z={-0.2} />

    {/* label */}
    <mesh position={[0, -0.1, 0.432]}>
      <planeGeometry args={[0.8, 0.8]} />
      <meshStandardMaterial color={EMBER} roughness={0.5} />
    </mesh>
    {/* "N" mark */}
    <group position={[0, -0.1, 0.44]}>
      <mesh position={[-0.2, 0, 0]}>
        <boxGeometry args={[0.07, 0.42, 0.01]} />
        <meshStandardMaterial color="#0b1324" />
      </mesh>
      <mesh position={[0.2, 0, 0]}>
        <boxGeometry args={[0.07, 0.42, 0.01]} />
        <meshStandardMaterial color="#0b1324" />
      </mesh>
      <mesh rotation={[0, 0, -0.78]}>
        <boxGeometry args={[0.07, 0.58, 0.01]} />
        <meshStandardMaterial color="#0b1324" />
      </mesh>
    </group>
  </group>
);

const Parcel = ({ position, size, color, speed }) => (
  <Float speed={speed} rotationIntensity={0.8} floatIntensity={0.8}>
    <RoundedBox position={position} args={size} radius={0.04} smoothness={4}>
      <meshStandardMaterial color={color} roughness={0.45} metalness={0.1} />
    </RoundedBox>
  </Float>
);

const Rig = ({ children }) => {
  const group = useRef();
  const pointer = usePointer();

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    // Critically-damped follow: smooth, frame-rate independent, no jitter.
    const targetY = pointer.current.x * 0.7 + Math.sin(t * 0.5) * 0.08;
    const targetX = -pointer.current.y * 0.35;
    g.rotation.y = MathUtils.damp(g.rotation.y, targetY, 3.5, delta);
    g.rotation.x = MathUtils.damp(g.rotation.x, targetX, 3.5, delta);
    g.position.x = MathUtils.damp(g.position.x, pointer.current.x * 0.25, 3, delta);
    g.position.y = MathUtils.damp(g.position.y, pointer.current.y * 0.15, 3, delta);
  });

  return <group ref={group}>{children}</group>;
};

const HeroScene = () => (
  <Canvas
    dpr={[1, 1.75]}
    camera={{ position: [0, 0.2, 5.6], fov: 35 }}
    gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
  >
    {/* Procedural studio lighting: no HDR download needed */}
    <Environment resolution={64} frames={1}>
      <Lightformer form="rect" intensity={3} position={[0, 4, 3]} scale={[8, 3, 1]} />
      <Lightformer form="rect" intensity={2} color="#fff1d6" position={[-5, 1, 2]} scale={[3, 5, 1]} />
      <Lightformer form="rect" intensity={1.5} color={EMBER} position={[5, -1, 1]} scale={[2, 5, 1]} />
    </Environment>
    <ambientLight intensity={0.35} />

    <Rig>
      <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.5}>
        <Bag />
      </Float>
      <Parcel position={[-1.7, -0.7, 0.6]} size={[0.5, 0.4, 0.5]} color="#f2efe8" speed={1.6} />
      <Parcel position={[1.65, 0.6, 0.3]} size={[0.38, 0.38, 0.38]} color={EMBER} speed={1.9} />
      <Parcel position={[1.4, -1.1, 0.5]} size={[0.3, 0.22, 0.3]} color="#1c2a4a" speed={1.4} />
    </Rig>

    <ContactShadows position={[0, -1.6, 0]} opacity={0.35} scale={7} blur={2.6} far={3} frames={1} />
  </Canvas>
);

export default HeroScene;
