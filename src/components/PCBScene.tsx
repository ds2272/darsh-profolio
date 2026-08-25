"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { useEffect, useState } from "react";
import { ChipModel } from "./ChipModel";

type Pointer = { x: number; y: number };

export function PCBScene() {
  const [pointer, setPointer] = useState<Pointer>({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const start = window.innerHeight * 0.65;
      const distance = window.innerHeight * 1.15;
      setScrollProgress(Math.min(1, Math.max(0, (window.scrollY - start) / distance)));
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  return <div className="pcb-scene" onPointerMove={(event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    setPointer({ x: ((event.clientX - bounds.left) / bounds.width - 0.5) * 2, y: ((event.clientY - bounds.top) / bounds.height - 0.5) * -2 });
  }} onPointerLeave={() => setPointer({ x: 0, y: 0 })}>
    <Canvas camera={{ position: [0, 4.8, 7.4], fov: 35
     }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={1.7} />
      <directionalLight position={[4, 6, 5]} intensity={2.4} color="#fff5df" castShadow />
      <directionalLight position={[-4, 3, -3]} intensity={1.1} color="#d5ddd2" />
      <pointLight position={[1, 2, 3]} intensity={0.45} color="#d6a84e" />
      <Suspense fallback={null}>
        <ChipModel pointer={pointer} scrollProgress={scrollProgress} scale={2.4} />
      </Suspense>
    </Canvas>
  </div>;
}
