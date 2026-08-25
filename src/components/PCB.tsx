"use client";

import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { useRef } from "react";
import type { Group } from "three";

const copper = "#7B9669";
const copperBright = "#BAC8B1";
const boardGreen = "#404E3B";
const dark = "#101414";
const silver = "#b9c0b8";

type PCBProps = {
  pointer: { x: number; y: number };
  scrollProgress: number;
};

function Box({ position, scale, color, metalness = 0.25, roughness = 0.42 }: { position: readonly [number, number, number]; scale: readonly [number, number, number]; color: string; metalness?: number; roughness?: number }) {
  return <mesh position={position} castShadow receiveShadow>
    <boxGeometry args={scale} />
    <meshStandardMaterial color={color} metalness={metalness} roughness={roughness} />
  </mesh>;
}

function Trace({ position, scale }: { position: readonly [number, number, number]; scale: readonly [number, number, number] }) {
  return <Box position={position} scale={scale} color={copper} metalness={0.75} roughness={0.28} />;
}

function SolderPoint({ position }: { position: [number, number, number] }) {
  return <mesh position={position} rotation={[Math.PI / 2, 0, 0]} castShadow>
    <cylinderGeometry args={[0.055, 0.055, 0.035, 12]} />
    <meshStandardMaterial color={silver} metalness={0.9} roughness={0.2} />
  </mesh>;
}

function MountingHole({ position }: { position: [number, number, number] }) {
  return <group position={position}>
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.19, 0.19, 0.035, 24]} />
      <meshStandardMaterial color={copperBright} metalness={0.9} roughness={0.2} />
    </mesh>
    <mesh position={[0, 0.025, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.11, 0.11, 0.045, 24]} />
      <meshStandardMaterial color="#0a1714" metalness={0.2} roughness={0.62} />
    </mesh>
  </group>;
}

function SmallIC({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return <group position={position}>
    <Box position={[0, 0.16, 0]} scale={[0.58 * scale, 0.22, 0.36 * scale]} color="#151d1b" metalness={0.5} roughness={0.28} />
    {Array.from({ length: 4 }, (_, index) => <group key={index}>
      <Box position={[(index - 1.5) * 0.12 * scale, 0.16, -0.24 * scale]} scale={[0.045 * scale, 0.045, 0.16 * scale]} color={silver} metalness={0.9} roughness={0.2} />
      <Box position={[(index - 1.5) * 0.12 * scale, 0.16, 0.24 * scale]} scale={[0.045 * scale, 0.045, 0.16 * scale]} color={silver} metalness={0.9} roughness={0.2} />
    </group>)}
  </group>;
}

function Silkscreen({ position, scale }: { position: [number, number, number]; scale: [number, number, number] }) {
  return <Box position={position} scale={scale} color="#bac8b1" metalness={0.05} roughness={0.7} />;
}

function Processor() {
  const pins = Array.from({ length: 8 }, (_, index) => index);
  return <group position={[0, 0.25, 0]}>
    <Box position={[0, 0, 0]} scale={[1.22, 0.2, 1.08]} color={dark} metalness={0.55} roughness={0.26} />
    <Box position={[0, 0.105, 0]} scale={[0.82, 0.018, 0.72]} color="#26302c" metalness={0.3} roughness={0.3} />
    {pins.map((index) => {
      const offset = (index - 3.5) * 0.12;
      return <group key={index}>
        <Box position={[offset, 0.12, -0.61]} scale={[0.055, 0.045, 0.22]} color={copperBright} metalness={0.8} roughness={0.2} />
        <Box position={[offset, 0.12, 0.61]} scale={[0.055, 0.045, 0.22]} color={copperBright} metalness={0.8} roughness={0.2} />
        <Box position={[-0.71, 0.12, offset]} scale={[0.22, 0.045, 0.055]} color={copperBright} metalness={0.8} roughness={0.2} />
        <Box position={[0.71, 0.12, offset]} scale={[0.22, 0.045, 0.055]} color={copperBright} metalness={0.8} roughness={0.2} />
      </group>;
    })}
  </group>;
}

function Capacitor({ position, height = 0.28 }: { position: [number, number, number]; height?: number }) {
  return <group position={position}>
    <mesh castShadow>
      <cylinderGeometry args={[0.13, 0.13, height, 16]} />
      <meshStandardMaterial color="#25312e" metalness={0.65} roughness={0.3} />
    </mesh>
    <mesh position={[0, height / 2 + 0.012, 0]}>
      <cylinderGeometry args={[0.1, 0.1, 0.025, 16]} />
      <meshStandardMaterial color={silver} metalness={0.9} roughness={0.2} />
    </mesh>
  </group>;
}

function Resistor({ position, rotation = 0 }: { position: [number, number, number]; rotation?: number }) {
  return <group position={position} rotation={[0, rotation, 0]}>
    <Box position={[0, 0.12, 0]} scale={[0.34, 0.17, 0.15]} color="#b6a67e" metalness={0.15} roughness={0.5} />
    <Box position={[-0.22, 0.12, 0]} scale={[0.13, 0.045, 0.045]} color={copperBright} metalness={0.8} roughness={0.25} />
    <Box position={[0.22, 0.12, 0]} scale={[0.13, 0.045, 0.045]} color={copperBright} metalness={0.8} roughness={0.25} />
  </group>;
}

function Connector({ position, rotation = 0 }: { position: [number, number, number]; rotation?: number }) {
  return <group position={position} rotation={[0, rotation, 0]}>
    <Box position={[0, 0.2, 0]} scale={[0.7, 0.38, 0.42]} color="#202725" metalness={0.5} roughness={0.35} />
    {Array.from({ length: 5 }, (_, index) => <mesh key={index} position={[(index - 2) * 0.115, 0.41, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.04, 0.04, 0.06, 10]} />
      <meshStandardMaterial color={silver} metalness={0.95} roughness={0.16} />
    </mesh>)}
  </group>;
}

export function PCB({ pointer, scrollProgress }: PCBProps) {
  const groupRef = useRef<Group>(null);
  const elapsedRef = useRef(0);

useFrame((_, delta) => {
  if (!groupRef.current) return;

  elapsedRef.current += delta;

  // Hold the PCB perfectly straight at first
  if (elapsedRef.current < 1.2) {
    groupRef.current.rotation.x = Math.PI / 2;
    groupRef.current.rotation.y = 0;
    groupRef.current.rotation.z = 0;

    groupRef.current.position.y = 0;
    groupRef.current.position.z = 0;

    return;
  }

  // After 1.2 seconds, allow mouse/scroll movement
  const targetX =
    Math.PI / 2 +
    pointer.y * 0.16 +
    scrollProgress * 0.15;

  const targetZ = pointer.x * 0.12;

  groupRef.current.rotation.x +=
    (targetX - groupRef.current.rotation.x) *
    Math.min(1, delta * 3.2);

  groupRef.current.rotation.z +=
    (targetZ - groupRef.current.rotation.z) *
    Math.min(1, delta * 3.2);

  // Begin rotating only AFTER the initial straight-on pause
  groupRef.current.rotation.y +=
    delta * (Math.PI * 2 / 10);

  groupRef.current.position.y +=
    ((scrollProgress * 0.7) - groupRef.current.position.y) *
    Math.min(1, delta * 2.6);

  groupRef.current.position.z +=
    ((scrollProgress * -0.45) - groupRef.current.position.z) *
    Math.min(1, delta * 2.6);
});

  const traces = [
    [[-2.25, 0.13, -1.35], [2.1, 0.025, 0.035]], [[-2.35, 0.135, -0.98], [1.35, 0.025, 0.035]],
    [[1.95, 0.14, -1.5], [0.025, 0.025, 2.4]], [[-1.8, 0.14, 1.45], [2.3, 0.025, 0.035]],
    [[-2.5, 0.14, 0.35], [0.025, 0.025, 1.55]], [[1.25, 0.145, 1.55], [1.65, 0.025, 0.035]],
    [[-1.15, 0.15, -1.55], [0.025, 0.025, 1.6]], [[0.65, 0.145, -1.65], [1.9, 0.025, 0.035]],
    [[-2.0, 0.145, -0.2], [0.75, 0.025, 0.035]], [[-1.62, 0.145, 0.18], [0.025, 0.025, 0.9]],
    [[0.95, 0.145, 0.35], [0.8, 0.025, 0.035]], [[1.35, 0.145, 0.35], [0.025, 0.025, 0.5]],
  ] as const;

  return <group
    ref={groupRef}
    scale={0.92}
    rotation={[Math.PI / 2, 0, 0]}
  >

    <RoundedBox args={[5.8, 0.22, 4.1]} radius={0.08} smoothness={4} position={[0, 0, 0]} castShadow receiveShadow>
      <meshStandardMaterial color={boardGreen} metalness={0.15} roughness={0.48} />
    </RoundedBox>
    <Box position={[0, 0.12, 0]} scale={[5.55, 0.025, 3.85]} color="#174238" metalness={0.2} roughness={0.42} />
    {traces.map(([position, scale], index) => <Trace key={index} position={position} scale={scale} />)}
    <Box position={[0, 0.14, -1.88]} scale={[4.9, 0.018, 0.025]} color={copperBright} metalness={0.7} roughness={0.25} />
    <Box position={[0, 0.14, 1.88]} scale={[4.9, 0.018, 0.025]} color={copperBright} metalness={0.7} roughness={0.25} />
    <Processor />
    <SmallIC position={[-1.65, 0, 0.15]} scale={0.9} /><SmallIC position={[1.65, 0, -0.1]} scale={0.78} />
    <Capacitor position={[-1.65, 0.18, -0.55]} /><Capacitor position={[-1.95, 0.18, -0.55]} height={0.22} />
    <Capacitor position={[1.7, 0.18, 0.9]} /><Capacitor position={[2.05, 0.18, 0.9]} height={0.22} />
    <Resistor position={[-1.55, 0, 0.62]} rotation={Math.PI / 2} /><Resistor position={[1.42, 0, -0.72]} />
    <Resistor position={[1.9, 0, -0.72]} /><Resistor position={[-0.85, 0, 1.4]} rotation={Math.PI / 2} />
    <Connector position={[-2.18, 0, 1.25]} rotation={Math.PI / 2} /><Connector position={[2.18, 0, -1.25]} rotation={-Math.PI / 2} />
    <MountingHole position={[-2.45, 0.16, -1.55]} /><MountingHole position={[2.45, 0.16, -1.55]} />
    <MountingHole position={[-2.45, 0.16, 1.55]} /><MountingHole position={[2.45, 0.16, 1.55]} />
    <Silkscreen position={[-1.45, 0.155, -1.2]} scale={[0.55, 0.012, 0.018]} /><Silkscreen position={[-1.72, 0.155, -1.2]} scale={[0.018, 0.012, 0.38]} />
    <Silkscreen position={[1.35, 0.155, 1.25]} scale={[0.48, 0.012, 0.018]} /><Silkscreen position={[1.12, 0.155, 1.25]} scale={[0.018, 0.012, 0.3]} />
    {Array.from({ length: 22 }, (_, index) => <SolderPoint key={index} position={[(index % 11 - 5) * 0.45, 0.17, index < 11 ? -1.78 : 1.78]} />)}
    {Array.from({ length: 8 }, (_, index) => <SolderPoint key={`side-${index}`} position={[index < 4 ? -2.55 : 2.55, 0.17, (index % 4 - 1.5) * 0.72]} />)}
  </group>;
}
