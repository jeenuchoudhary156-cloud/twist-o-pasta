import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";

function SoftSphere() {
  const ref = useRef();

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.0006;
    }
  });

  return (
    <mesh ref={ref} position={[0, 0, -3]}>
      <sphereGeometry args={[7, 48, 48]} />
      <meshStandardMaterial
        color="#ffffff"
        wireframe
        opacity={0.08}
        transparent
      />
    </mesh>
  );
}

export default function Background3D() {
  return (
    <div className="fixed inset-0 -z-20 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 10] }}>
        <ambientLight intensity={0.6} />
        <SoftSphere />
      </Canvas>
    </div>
  );
}
