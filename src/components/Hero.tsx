import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import logoModel from "@/assets/DevTir_3D_Logo.glb";

function Logo() {
  const { scene } = useGLTF(logoModel);
  const groupRef = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  const { offset, normalizedScale } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);
    return {
      offset: center.negate(),
      normalizedScale: maxDim > 0 ? 1 / maxDim : 1,
    };
  }, [scene]);

  const desiredSize = Math.min(viewport.width, viewport.height) * 0.45;
  const finalScale = normalizedScale * desiredSize;

  useFrame((state) => {
    if (!groupRef.current) return;

    const { x, y } = state.pointer;
    const maxTilt = 0.25;
    targetRotation.current.y = x * maxTilt;
    targetRotation.current.x = -y * maxTilt;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotation.current.y,
      0.05
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotation.current.x,
      0.05
    );
  });

  return (
    <group ref={groupRef} scale={[finalScale, finalScale, finalScale]}>
      <primitive object={scene} position={[offset.x, offset.y, offset.z]} />
    </group>
  );
}

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      id="hero-section"
      ref={containerRef}
      className="relative w-full h-svh min-h-[400px] overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #e8175d 0%, #a31050 25%, #4a1942 50%, #1a1a4e 75%, #0a0e27 100%)",
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        style={{ position: "absolute", inset: 0 }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <directionalLight position={[-3, 2, 4]} intensity={0.5} color="#e8175d" />
        <Suspense fallback={null}>
          <Logo />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Hero;
