"use client";

import React, { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { Lang } from "@/lib/portfolio-addons";

function DeskScene({ isDark }: { isDark: boolean }) {
  const leftHandRef = useRef<THREE.Group>(null);
  const rightHandRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const iotLedRef = useRef<THREE.MeshStandardMaterial>(null);
  const kbGlowRef = useRef<THREE.MeshStandardMaterial>(null);
  const fanRefs = useRef<Array<THREE.Group | null>>([]);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    fanRefs.current.forEach((fan) => {
      if (fan) fan.rotation.z += delta * 6;
    });
    if (leftHandRef.current) {
      leftHandRef.current.position.y = 0.78 + Math.sin(t * 10) * 0.015;
    }
    if (rightHandRef.current) {
      rightHandRef.current.position.y = 0.78 + Math.cos(t * 11) * 0.015;
    }
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 0.5) * 0.14;
    }
    if (iotLedRef.current) {
      iotLedRef.current.emissiveIntensity = Math.sin(t * 4) > 0 ? 2.2 : 0.4;
    }
    if (kbGlowRef.current) {
      const hue = (t * 0.08) % 1;
      kbGlowRef.current.emissive.setHSL(hue, 0.85, 0.55);
      kbGlowRef.current.color.setHSL(hue, 0.85, 0.55);
    }
  });

  const floorColor = isDark ? "#111113" : "#e4e4e7";
  const ringColor = isDark ? "#27272a" : "#cbd5e1";

  return (
    <>
      <ambientLight intensity={isDark ? 0.85 : 1.05} />
      <directionalLight position={[5, 8, 6]} intensity={1.15} />
      <pointLight position={[-0.12, 1.32, -0.18]} intensity={1.4} distance={2.8} color="#fde68a" />
      <pointLight position={[0.78, 1.0, 0.02]} intensity={0.8} distance={2.5} color="#38bdf8" />
      <pointLight position={[0.9, 1.4, 0.8]} intensity={0.6} distance={3} color="#f59e0b" />

      {/* Circular Round Ground Platform (no square floor/grid) */}
      <mesh position={[0, -0.02, 0.12]}>
        <cylinderGeometry args={[2.05, 2.1, 0.04, 64]} />
        <meshStandardMaterial color={floorColor} roughness={0.85} metalness={0.2} />
      </mesh>
      {/* Subtle Concentric Circular Rings */}
      {[1.15, 1.65, 2.02].map((r) => (
        <mesh key={r} position={[0, 0.003, 0.12]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[r - 0.015, r, 64]} />
          <meshBasicMaterial color={ringColor} transparent opacity={0.65} />
        </mesh>
      ))}

      {/* ─── BLACK RIGHT-SIDE L-SHAPED DESK (FLUSH JOIN & 2+2+1 LEGS) ─── */}
      <group>
        {/* Main Desk Top: x [-1.10..1.00], z [-0.68..0.18] */}
        <mesh position={[-0.05, 0.74, -0.25]}>
          <boxGeometry args={[2.1, 0.05, 0.86]} />
          <meshStandardMaterial color="#18181b" metalness={0.35} roughness={0.45} />
        </mesh>
        {/* Right-Side L Extension Wing: x [0.28..1.00], z [0.18..1.10] (flush right edge) */}
        <mesh position={[0.64, 0.74, 0.64]}>
          <boxGeometry args={[0.72, 0.05, 0.92]} />
          <meshStandardMaterial color="#18181b" metalness={0.35} roughness={0.45} />
        </mesh>
        {/* Subtle Desk Under-Glow Strip */}
        <mesh position={[-0.05, 0.71, -0.66]}>
          <boxGeometry args={[2.0, 0.018, 0.018]} />
          <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={1.6} />
        </mesh>

        {/* 2 Legs on Left Corners + Foot Bar */}
        <mesh position={[-1.02, 0.36, -0.6]}>
          <boxGeometry args={[0.065, 0.72, 0.065]} />
          <meshStandardMaterial color="#09090b" metalness={0.65} />
        </mesh>
        <mesh position={[-1.02, 0.36, 0.1]}>
          <boxGeometry args={[0.065, 0.72, 0.065]} />
          <meshStandardMaterial color="#09090b" metalness={0.65} />
        </mesh>
        <mesh position={[-1.02, 0.02, -0.25]}>
          <boxGeometry args={[0.1, 0.04, 0.82]} />
          <meshStandardMaterial color="#09090b" metalness={0.65} />
        </mesh>

        {/* 2 Legs on Right Corners + Foot Bar */}
        <mesh position={[0.92, 0.36, -0.6]}>
          <boxGeometry args={[0.065, 0.72, 0.065]} />
          <meshStandardMaterial color="#09090b" metalness={0.65} />
        </mesh>
        <mesh position={[0.92, 0.36, 0.1]}>
          <boxGeometry args={[0.065, 0.72, 0.065]} />
          <meshStandardMaterial color="#09090b" metalness={0.65} />
        </mesh>
        <mesh position={[0.92, 0.02, -0.25]}>
          <boxGeometry args={[0.1, 0.04, 0.82]} />
          <meshStandardMaterial color="#09090b" metalness={0.65} />
        </mesh>

        {/* 1 Leg on Right L-Wing End + Foot Bar */}
        <mesh position={[0.64, 0.36, 1.02]}>
          <boxGeometry args={[0.065, 0.72, 0.065]} />
          <meshStandardMaterial color="#09090b" metalness={0.65} />
        </mesh>
        <mesh position={[0.64, 0.02, 1.02]}>
          <boxGeometry args={[0.56, 0.04, 0.1]} />
          <meshStandardMaterial color="#09090b" metalness={0.65} />
        </mesh>

        {/* XL Desk Mat */}
        <mesh position={[-0.12, 0.77, -0.05]}>
          <boxGeometry args={[1.05, 0.008, 0.42]} />
          <meshStandardMaterial color="#09090b" roughness={0.9} />
        </mesh>

        {/* Glowing Mechanical Keyboard */}
        <group position={[-0.16, 0.785, 0.02]}>
          <mesh>
            <boxGeometry args={[0.42, 0.025, 0.15]} />
            <meshStandardMaterial color="#27272a" metalness={0.5} />
          </mesh>
          {/* RGB Underglow & Keycap Bed */}
          <mesh position={[0, 0.01, 0]}>
            <boxGeometry args={[0.4, 0.012, 0.13]} />
            <meshStandardMaterial
              ref={kbGlowRef}
              color="#38bdf8"
              emissive="#38bdf8"
              emissiveIntensity={1.6}
            />
          </mesh>
          {/* Keycap Rows */}
          {[-0.04, -0.012, 0.016, 0.044].map((kz, i) => (
            <mesh key={i} position={[0, 0.02, kz]}>
              <boxGeometry args={[0.38, 0.012, 0.02]} />
              <meshStandardMaterial color="#18181b" />
            </mesh>
          ))}
        </group>

        {/* Coiled Custom Aviator Keyboard Cable */}
        <mesh position={[-0.16, 0.778, -0.14]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.012, 0.012, 0.22, 10]} />
          <meshStandardMaterial color="#38bdf8" roughness={0.4} />
        </mesh>
        <mesh position={[-0.05, 0.776, -0.22]}>
          <cylinderGeometry args={[0.004, 0.004, 0.008, 8]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.8} />
        </mesh>

        {/* Wireless Mouse */}
        <mesh position={[0.2, 0.785, 0.02]}>
          <boxGeometry args={[0.07, 0.03, 0.11]} />
          <meshStandardMaterial color="#27272a" />
        </mesh>

        {/* Dual Monitor VESA Pole & Articulated Arms */}
        <mesh position={[-0.2, 0.96, -0.54]}>
          <cylinderGeometry args={[0.028, 0.032, 0.46, 10]} />
          <meshStandardMaterial color="#3f3f46" metalness={0.75} />
        </mesh>
        <mesh position={[-0.52, 1.12, -0.48]} rotation={[0, -0.25, 0]}>
          <boxGeometry args={[0.68, 0.028, 0.035]} />
          <meshStandardMaterial color="#27272a" metalness={0.7} />
        </mesh>
        <mesh position={[-0.14, 1.12, -0.5]}>
          <boxGeometry args={[0.16, 0.028, 0.09]} />
          <meshStandardMaterial color="#27272a" metalness={0.7} />
        </mesh>

        {/* WIDE PRIMARY MONITOR + LIGHTBAR + WEBCAM */}
        <group position={[-0.12, 1.12, -0.44]}>
          <mesh>
            <boxGeometry args={[1.08, 0.46, 0.03]} />
            <meshStandardMaterial color="#09090b" metalness={0.5} />
          </mesh>
          <mesh position={[0, 0, 0.018]}>
            <boxGeometry args={[1.03, 0.41, 0.01]} />
            <meshStandardMaterial color="#0f172a" emissive="#1d4ed8" emissiveIntensity={0.65} />
          </mesh>
          <mesh position={[-0.28, 0.08, 0.025]}>
            <boxGeometry args={[0.36, 0.14, 0.005]} />
            <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.8} />
          </mesh>
          <mesh position={[0.22, -0.04, 0.025]}>
            <boxGeometry args={[0.42, 0.18, 0.005]} />
            <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.7} />
          </mesh>

          {/* Monitor Lightbar */}
          <group position={[0, 0.245, 0.02]}>
            {/* Clamp */}
            <mesh position={[0, -0.01, -0.02]}>
              <boxGeometry args={[0.08, 0.03, 0.05]} />
              <meshStandardMaterial color="#27272a" metalness={0.6} />
            </mesh>
            {/* Cylindrical Lightbar Body */}
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.014, 0.014, 0.56, 12]} />
              <meshStandardMaterial color="#18181b" metalness={0.7} roughness={0.3} />
            </mesh>
            {/* Warm LED Diffuser Strip */}
            <mesh position={[0, -0.012, 0.006]}>
              <boxGeometry args={[0.52, 0.008, 0.012]} />
              <meshStandardMaterial color="#fef3c7" emissive="#fde68a" emissiveIntensity={2.5} />
            </mesh>
          </group>

          {/* Top-Mounted Webcam */}
          <group position={[0, 0.278, 0.022]}>
            <mesh>
              <boxGeometry args={[0.075, 0.028, 0.032]} />
              <meshStandardMaterial color="#18181b" metalness={0.5} />
            </mesh>
            {/* Lens Housing */}
            <mesh position={[0, 0, 0.018]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.011, 0.011, 0.01, 12]} />
              <meshStandardMaterial color="#09090b" metalness={0.8} />
            </mesh>
            {/* Active Green Status Dot */}
            <mesh position={[0.022, 0.006, 0.017]}>
              <sphereGeometry args={[0.003, 6, 6]} />
              <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={2.5} />
            </mesh>
          </group>
        </group>

        {/* PORTRAIT SECONDARY MONITOR (Left Side) */}
        <group position={[-0.86, 1.14, -0.34]} rotation={[0, 0.34, 0]}>
          <mesh>
            <boxGeometry args={[0.34, 0.58, 0.03]} />
            <meshStandardMaterial color="#09090b" metalness={0.5} />
          </mesh>
          <mesh position={[0, 0, 0.018]}>
            <boxGeometry args={[0.3, 0.53, 0.01]} />
            <meshStandardMaterial color="#09090b" emissive="#0284c7" emissiveIntensity={0.55} />
          </mesh>
          {/* Terminal / Code Lines */}
          {[0.16, 0.08, 0.0, -0.08, -0.16].map((cy, i) => (
            <mesh key={i} position={[-0.03, cy, 0.025]}>
              <boxGeometry args={[0.18 - (i % 2) * 0.05, 0.025, 0.005]} />
              <meshStandardMaterial
                color={i === 0 ? "#10b981" : "#38bdf8"}
                emissive={i === 0 ? "#10b981" : "#38bdf8"}
                emissiveIntensity={0.8}
              />
            </mesh>
          ))}
        </group>

        {/* Studio Speakers (Left & Right) */}
        {[-0.65, 0.45].map((sx, i) => (
          <group key={i} position={[sx, 0.86, -0.45]}>
            <mesh>
              <boxGeometry args={[0.14, 0.2, 0.14]} />
              <meshStandardMaterial color="#27272a" />
            </mesh>
            <mesh position={[0, 0.03, 0.072]}>
              <cylinderGeometry args={[0.035, 0.035, 0.01, 12]} />
              <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.5} />
            </mesh>
          </group>
        ))}

        {/* Headphone Stand + Headphones (Back Left) */}
        <group position={[-0.95, 0.77, 0.05]}>
          <mesh position={[0, 0.01, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.02, 12]} />
            <meshStandardMaterial color="#27272a" />
          </mesh>
          <mesh position={[0, 0.14, 0]}>
            <cylinderGeometry args={[0.01, 0.01, 0.26, 8]} />
            <meshStandardMaterial color="#52525b" metalness={0.7} />
          </mesh>
          <mesh position={[0, 0.27, 0]}>
            <boxGeometry args={[0.12, 0.025, 0.04]} />
            <meshStandardMaterial color="#18181b" />
          </mesh>
          <mesh position={[-0.06, 0.2, 0]}>
            <boxGeometry args={[0.03, 0.08, 0.07]} />
            <meshStandardMaterial color="#09090b" />
          </mesh>
          <mesh position={[0.06, 0.2, 0]}>
            <boxGeometry args={[0.03, 0.08, 0.07]} />
            <meshStandardMaterial color="#09090b" />
          </mesh>
        </group>

        {/* REALISTIC CUSTOM PC TOWER on Right L-Wing */}
        <group position={[0.8, 0.99, 0.02]}>
          {/* Main Matte Black Chassis */}
          <mesh>
            <boxGeometry args={[0.24, 0.46, 0.48]} />
            <meshStandardMaterial color="#18181b" metalness={0.55} roughness={0.35} />
          </mesh>
          {/* PSU Shroud (Bottom Inside) */}
          <mesh position={[-0.02, -0.17, 0]}>
            <boxGeometry args={[0.18, 0.1, 0.44]} />
            <meshStandardMaterial color="#09090b" />
          </mesh>
          {/* Motherboard Tray & PCB */}
          <mesh position={[0.05, 0.04, -0.02]}>
            <boxGeometry args={[0.02, 0.28, 0.26]} />
            <meshStandardMaterial color="#09090b" roughness={0.6} />
          </mesh>
          {/* AIO CPU Pump Block (Glowing Ring) */}
          <mesh position={[0.02, 0.07, -0.02]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.038, 0.038, 0.03, 16]} />
            <meshStandardMaterial color="#18181b" metalness={0.6} />
          </mesh>
          <mesh position={[0.004, 0.07, -0.02]} rotation={[0, -Math.PI / 2, 0]}>
            <ringGeometry args={[0.022, 0.032, 16]} />
            <meshBasicMaterial color="#38bdf8" />
          </mesh>
          {/* Dual AIO Braided Tubes */}
          <mesh position={[0.01, 0.14, 0.04]} rotation={[0.45, 0, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 0.16, 8]} />
            <meshStandardMaterial color="#27272a" />
          </mesh>
          <mesh position={[0.01, 0.14, 0.07]} rotation={[0.45, 0, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 0.16, 8]} />
            <meshStandardMaterial color="#27272a" />
          </mesh>
          {/* Top-Mounted 240mm Radiator */}
          <mesh position={[-0.01, 0.2, 0.02]}>
            <boxGeometry args={[0.14, 0.035, 0.28]} />
            <meshStandardMaterial color="#27272a" metalness={0.6} />
          </mesh>
          {/* Dual RGB RAM Sticks */}
          {[0.04, 0.06].map((rz, i) => (
            <mesh key={i} position={[0.025, 0.07, rz]}>
              <boxGeometry args={[0.022, 0.09, 0.008]} />
              <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={1.4} />
            </mesh>
          ))}
          {/* 3-Fan GPU with Glowing Side Bar */}
          <mesh position={[0.0, -0.04, 0.01]}>
            <boxGeometry args={[0.11, 0.042, 0.28]} />
            <meshStandardMaterial color="#27272a" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[-0.056, -0.04, 0.01]}>
            <boxGeometry args={[0.006, 0.012, 0.18]} />
            <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={1.8} />
          </mesh>
          {/* Front Mesh Panel + 3 Glowing Intake Fans */}
          <mesh position={[0, 0, 0.242]}>
            <boxGeometry args={[0.21, 0.42, 0.012]} />
            <meshStandardMaterial color="#09090b" wireframe />
          </mesh>
          {[-0.12, 0.0, 0.12].map((fy, idx) => (
            <group
              key={idx}
              ref={(el) => {
                fanRefs.current[idx] = el;
              }}
              position={[0, fy, 0.228]}
            >
              <mesh>
                <torusGeometry args={[0.05, 0.008, 8, 18]} />
                <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.8} />
              </mesh>
              <mesh>
                <boxGeometry args={[0.08, 0.014, 0.006]} />
                <meshStandardMaterial color="#3f3f46" />
              </mesh>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <boxGeometry args={[0.08, 0.014, 0.006]} />
                <meshStandardMaterial color="#3f3f46" />
              </mesh>
            </group>
          ))}
          {/* Tempered Glass Side Panel */}
          <mesh position={[-0.122, 0.01, 0]}>
            <boxGeometry args={[0.008, 0.42, 0.44]} />
            <meshStandardMaterial color="#93c5fd" transparent opacity={0.18} roughness={0.08} />
          </mesh>
        </group>

        {/* IoT ESP32 Dev Board & Coffee Mug on Right L-Wing */}
        <group position={[0.68, 0.775, 0.56]}>
          <mesh>
            <boxGeometry args={[0.16, 0.015, 0.12]} />
            <meshStandardMaterial color="#065f46" />
          </mesh>
          <mesh position={[0.04, 0.015, 0]}>
            <sphereGeometry args={[0.016, 8, 8]} />
            <meshStandardMaterial
              ref={iotLedRef}
              color="#10b981"
              emissive="#10b981"
              emissiveIntensity={2}
            />
          </mesh>
        </group>
        <group position={[0.48, 0.82, 0.74]}>
          <mesh>
            <cylinderGeometry args={[0.045, 0.04, 0.1, 12]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
        </group>

        {/* Desk Lamp */}
        <group position={[0.82, 0.77, -0.45]}>
          <mesh position={[0, 0.015, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.03, 12]} />
            <meshStandardMaterial color="#27272a" />
          </mesh>
          <mesh position={[0, 0.25, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 0.46, 8]} />
            <meshStandardMaterial color="#3f3f46" />
          </mesh>
          <mesh position={[-0.12, 0.46, 0.06]} rotation={[0, 0, 0.4]}>
            <boxGeometry args={[0.26, 0.03, 0.05]} />
            <meshStandardMaterial color="#f59e0b" emissive="#fbbf24" emissiveIntensity={1.2} />
          </mesh>
        </group>
      </group>

      {/* ─── ERGONOMIC CHAIR + SEATED ALFI 3D CHARACTER ─── */}
      <group position={[-0.14, 0, 0.56]} rotation={[0, Math.PI, 0]}>
        {/* Ergonomic Chair */}
        <mesh position={[0, 0.04, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.04, 12]} />
          <meshStandardMaterial color="#18181b" />
        </mesh>
        <mesh position={[0, 0.24, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.38, 8]} />
          <meshStandardMaterial color="#52525b" metalness={0.7} />
        </mesh>
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[0.5, 0.07, 0.48]} />
          <meshStandardMaterial color="#27272a" />
        </mesh>
        {/* High-back Ergonomic Backrest + Lumbar + Headrest */}
        <mesh position={[0, 0.86, -0.22]} rotation={[-0.1, 0, 0]}>
          <boxGeometry args={[0.46, 0.76, 0.07]} />
          <meshStandardMaterial color="#18181b" />
        </mesh>
        <mesh position={[0, 1.32, -0.25]}>
          <boxGeometry args={[0.26, 0.14, 0.06]} />
          <meshStandardMaterial color="#27272a" />
        </mesh>
        {/* Armrests */}
        {[-0.27, 0.27].map((ax, i) => (
          <mesh key={i} position={[ax, 0.62, 0.02]}>
            <boxGeometry args={[0.06, 0.04, 0.3]} />
            <meshStandardMaterial color="#3f3f46" />
          </mesh>
        ))}

        {/* Seated Character (Alfi) */}
        {/* Thighs (horizontal) & Lower Legs (vertical) */}
        {[-0.11, 0.11].map((lx, i) => (
          <group key={i} position={[lx, 0.51, 0.12]}>
            <mesh position={[0, 0, 0.12]} rotation={[Math.PI / 2, 0, 0]}>
              <boxGeometry args={[0.14, 0.34, 0.14]} />
              <meshStandardMaterial color="#1e293b" />
            </mesh>
            <mesh position={[0, -0.22, 0.26]}>
              <boxGeometry args={[0.14, 0.42, 0.14]} />
              <meshStandardMaterial color="#1e293b" />
            </mesh>
            <mesh position={[0, -0.45, 0.29]}>
              <boxGeometry args={[0.15, 0.08, 0.22]} />
              <meshStandardMaterial color="#09090b" />
            </mesh>
            <mesh position={[0, -0.49, 0.29]}>
              <boxGeometry args={[0.16, 0.025, 0.23]} />
              <meshStandardMaterial color="#f8fafc" />
            </mesh>
          </group>
        ))}

        {/* Torso (Tech Jacket) */}
        <group position={[0, 0.8, -0.02]} rotation={[0.08, 0, 0]}>
          <mesh>
            <boxGeometry args={[0.42, 0.54, 0.24]} />
            <meshStandardMaterial color="#0f172a" roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.1, 0.124]}>
            <boxGeometry args={[0.14, 0.32, 0.01]} />
            <meshStandardMaterial color="#2563eb" />
          </mesh>
          <mesh position={[0, 0.25, 0.08]}>
            <boxGeometry args={[0.2, 0.05, 0.12]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
          <mesh position={[-0.17, 0.25, 0]}>
            <boxGeometry args={[0.09, 0.04, 0.25]} />
            <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.35} />
          </mesh>
          <mesh position={[0.17, 0.25, 0]}>
            <boxGeometry args={[0.09, 0.04, 0.25]} />
            <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.35} />
          </mesh>
        </group>

        {/* Typing Arms & Hands */}
        <group ref={leftHandRef} position={[-0.24, 0.78, 0.26]}>
          <mesh position={[-0.02, 0.12, -0.14]} rotation={[1.05, 0, 0]}>
            <boxGeometry args={[0.12, 0.36, 0.12]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
          <mesh position={[0.04, 0.02, 0.12]}>
            <boxGeometry args={[0.1, 0.07, 0.11]} />
            <meshStandardMaterial color="#f5d0a9" />
          </mesh>
        </group>
        <group ref={rightHandRef} position={[0.24, 0.78, 0.26]}>
          <mesh position={[0.02, 0.12, -0.14]} rotation={[1.05, 0, 0]}>
            <boxGeometry args={[0.12, 0.36, 0.12]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
          <mesh position={[-0.04, 0.02, 0.12]}>
            <boxGeometry args={[0.1, 0.07, 0.11]} />
            <meshStandardMaterial color="#f5d0a9" />
          </mesh>
        </group>

        {/* Head with Clean Hair & Face */}
        <group ref={headRef} position={[0, 1.24, 0.02]}>
          <mesh>
            <boxGeometry args={[0.28, 0.28, 0.28]} />
            <meshStandardMaterial color="#f5d0a9" />
          </mesh>
          <mesh position={[0, 0.135, -0.005]}>
            <boxGeometry args={[0.3, 0.08, 0.3]} />
            <meshStandardMaterial color="#1c1917" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.02, -0.14]}>
            <boxGeometry args={[0.3, 0.22, 0.04]} />
            <meshStandardMaterial color="#1c1917" roughness={0.85} />
          </mesh>
          <mesh position={[-0.142, 0.05, -0.02]}>
            <boxGeometry args={[0.025, 0.14, 0.22]} />
            <meshStandardMaterial color="#1c1917" roughness={0.85} />
          </mesh>
          <mesh position={[0.142, 0.05, -0.02]}>
            <boxGeometry args={[0.025, 0.14, 0.22]} />
            <meshStandardMaterial color="#1c1917" roughness={0.85} />
          </mesh>
          <mesh position={[0.02, 0.105, 0.135]}>
            <boxGeometry args={[0.24, 0.045, 0.04]} />
            <meshStandardMaterial color="#1c1917" roughness={0.85} />
          </mesh>
          <mesh position={[-0.062, 0.02, 0.142]}>
            <boxGeometry args={[0.038, 0.038, 0.01]} />
            <meshStandardMaterial color="#09090b" />
          </mesh>
          <mesh position={[0.062, 0.02, 0.142]}>
            <boxGeometry args={[0.038, 0.038, 0.01]} />
            <meshStandardMaterial color="#09090b" />
          </mesh>
          <mesh position={[0, -0.07, 0.142]}>
            <boxGeometry args={[0.085, 0.022, 0.01]} />
            <meshStandardMaterial color="#9a3412" />
          </mesh>
        </group>
      </group>
    </>
  );
}

export function ErgonomicDesk3D({ lang }: { lang: Lang }) {
  const { theme } = useTheme();
  const [ready, setReady] = useState(false);
  const isDark = theme !== "light";

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setReady(true);
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <div className="relative h-[290px] w-full overflow-visible bg-transparent sm:h-[380px] lg:h-[460px] lg:pl-8">
      {ready && (
        <Canvas
          dpr={[1, 1.75]}
          gl={{ alpha: true, antialias: true }}
          style={{ background: "transparent" }}
          camera={{
            position: isMobile ? [4.1, 3.2, 4.3] : [3.8, 3.0, 4.0],
            fov: 42,
          }}
        >
          <DeskScene isDark={isDark} />
          <OrbitControls
            enableDamping
            dampingFactor={0.08}
            enableZoom={false}
            autoRotate
            autoRotateSpeed={0.65}
            target={isMobile ? [0, 0.72, 0.12] : [-0.35, 0.72, 0.12]}
            maxPolarAngle={Math.PI / 2 - 0.08}
          />
        </Canvas>
      )}
    </div>
  );
}
