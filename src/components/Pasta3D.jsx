import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";

function PastaMesh() {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh>
        <torusGeometry args={[1.2, 0.4, 32, 100]} />
       <meshStandardMaterial
  color="#f97316"
  roughness={0.2}
  metalness={0.4}
  emissive="#000000"
/>
      </mesh>
    </Float>
  );
}

export default function Pasta3D() {
  return (
    <div className="w-full h-[400px]">
     <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[2, 2, 2]} />
        <PastaMesh />
        <OrbitControls
  enableZoom={false}
  enablePan={false}
  rotateSpeed={0.6}
/>
      </Canvas>
    </div>
  );
}
