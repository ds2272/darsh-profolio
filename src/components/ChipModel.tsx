"use client";

import { ThreeEvent, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import { Box3, Group, MathUtils, Vector3 } from "three";

type ChipModelProps = {
  pointer?: { x: number; y: number };
  scrollProgress?: number;
  scale?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
};

export function ChipModel({
  pointer = { x: 0, y: 0 },
  scrollProgress = 0,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}: ChipModelProps) {
  const { scene } = useGLTF("/models/computer_components.glb");
  const groupRef = useRef<Group>(null);
  const modelRef = useRef<Group>(null);
  const dragRef = useRef({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (!modelRef.current) return;
    const bounds = new Box3().setFromObject(modelRef.current);
    const center = bounds.getCenter(new Vector3());
    const size = bounds.getSize(new Vector3());
    const largestDimension = Math.max(size.x, size.y, size.z) || 1;

    modelRef.current.position.sub(center);
    modelRef.current.scale.setScalar(2.2 / largestDimension);
  }, [scene]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * (Math.PI * 2 / 20);
  });

  const startDrag = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    dragRef.current = { x: event.clientX, y: event.clientY };
    (event.target as HTMLElement | null)?.setPointerCapture(event.pointerId);
    setIsDragging(true);
  };

  const moveDrag = (event: ThreeEvent<PointerEvent>) => {
    if (!isDragging || !groupRef.current) return;
    event.stopPropagation();
    const dx = event.clientX - dragRef.current.x;
    const dy = event.clientY - dragRef.current.y;
    groupRef.current.rotation.y += dx * 0.012;
    groupRef.current.rotation.x += dy * 0.012;
    dragRef.current = { x: event.clientX, y: event.clientY };
  };

  const endDrag = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    (event.target as HTMLElement | null)?.releasePointerCapture(event.pointerId);
    setIsDragging(false);
  };

  return <group ref={groupRef} position={position} rotation={[MathUtils.degToRad(15), rotation[1], rotation[2]]} scale={scale} onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag}>
    <group ref={modelRef} rotation={[0, 0, Math.PI / 2]}>
      <primitive object={scene} />
    </group>
  </group>;
}

useGLTF.preload("/models/computer_components.glb");
