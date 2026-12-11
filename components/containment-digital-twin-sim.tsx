"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls, OrthographicCamera } from "@react-three/drei";
import * as THREE from "three";
import { AlertTriangle, KeyRound, Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Lang } from "@/lib/portfolio-addons";

type AccessState = "STANDBY" | "VERIFYING" | "GRANTED" | "EMERGENCY";

// Exact scale: 1 unit = 1 meter -> Rack 600mm (Z) x 2000mm (Y) x 1200mm (X)
const RACK_W = 0.6;
const RACK_H = 2.0;
const RACK_D = 1.2;
const AISLE_HALF_W = 0.62; // 1.24m aisle (~2x 600mm rack width)
const RACK_CENTER_X = AISLE_HALF_W + RACK_D / 2; // 1.22
const RACK_Z_POSITIONS = [-1.525, -0.915, -0.305, 0.305, 0.915, 1.525]; // 6 racks/side @ 0.61m pitch
const FRONT_Z = 1.88;
const BACK_Z = -1.88;

const CONTAINMENT_CREDITS: Record<Lang, Array<{ title: string; body: string }>> = {
  en: [
    {
      title: "CONTAINMENT V2.0 DIGITAL TWIN",
      body: "600×2000×1200mm server rack rows with 1200mm (2× rack width) motorized framed doors.",
    },
    {
      title: "RAISED FLOOR AIRFLOW",
      body: "Perforated raised-floor tiles deliver chilled supply air upward into the sealed cold aisle.",
    },
    {
      title: "BODY-MOUNTED ACCESS CONTROL",
      body: "RFID reader on the front containment frame unlocks the door and seals it tight once inside.",
    },
    {
      title: "EMERGENCY FAILSAFE",
      body: "Top-left body buzzer strobes red, doors auto-open, and ceiling panels drop down.",
    },
  ],
  id: [
    {
      title: "DIGITAL TWIN CONTAINMENT V2.0",
      body: "Rak server 600×2000×1200mm dengan pintu berbingkai selebar 1200mm (2× lebar rak).",
    },
    {
      title: "AIRFLOW RAISED FLOOR",
      body: "Lantai berlubang (perforated raised floor) mengalirkan udara dingin ke dalam cold aisle.",
    },
    {
      title: "ACCESS CONTROL DI BODY",
      body: "Reader RFID menempel di body depan containment; pintu tertutup rapat saat personel di dalam.",
    },
    {
      title: "FAILSAFE KONDISI EMERGENCY",
      body: "Buzzer di body kiri atas menyala, pintu terbuka otomatis, dan panel ceiling turun.",
    },
  ],
};

function DetailedRackUnit({
  position,
  index,
  emergency,
}: {
  position: [number, number, number];
  index: number;
  emergency: boolean;
}) {
  const faceSign = position[0] < 0 ? 1 : -1;
  return (
    <group position={position}>
      {/* 1200mm (X) x 2000mm (Y) x 600mm (Z) Cabinet with Steel Trim */}
      <mesh position={[0, RACK_H / 2, 0]}>
        <boxGeometry args={[RACK_D, RACK_H, RACK_W]} />
        <meshStandardMaterial color="#27272a" metalness={0.6} roughness={0.35} />
      </mesh>
      {/* Top Cable Tray & Busway Duct */}
      <mesh position={[0, RACK_H + 0.04, 0]}>
        <boxGeometry args={[RACK_D + 0.02, 0.07, RACK_W - 0.01]} />
        <meshStandardMaterial color="#3f3f46" metalness={0.7} roughness={0.28} />
      </mesh>
      <mesh position={[faceSign * 0.25, RACK_H + 0.09, 0]}>
        <boxGeometry args={[0.18, 0.04, RACK_W]} />
        <meshStandardMaterial color="#0284c7" metalness={0.4} roughness={0.4} />
      </mesh>
      {/* Inner Aisle Perforated Mesh Door Frame */}
      <mesh position={[faceSign * (RACK_D / 2 + 0.008), RACK_H / 2, 0]}>
        <boxGeometry args={[0.016, RACK_H - 0.1, RACK_W - 0.05]} />
        <meshStandardMaterial color="#09090b" roughness={0.7} />
      </mesh>
      {/* Steel Vertical Frame Accent */}
      <mesh position={[faceSign * (RACK_D / 2 + 0.014), RACK_H / 2, -RACK_W / 2 + 0.03]}>
        <boxGeometry args={[0.018, RACK_H - 0.08, 0.03]} />
        <meshStandardMaterial color="#71717a" metalness={0.8} />
      </mesh>
      <mesh position={[faceSign * (RACK_D / 2 + 0.014), RACK_H / 2, RACK_W / 2 - 0.03]}>
        <boxGeometry args={[0.018, RACK_H - 0.08, 0.03]} />
        <meshStandardMaterial color="#71717a" metalness={0.8} />
      </mesh>
      {/* Server Blades + LEDs */}
      {[0.3, 0.6, 0.9, 1.2, 1.5, 1.78].map((y, i) => (
        <group key={i} position={[faceSign * (RACK_D / 2 + 0.018), y, 0]}>
          <mesh>
            <boxGeometry args={[0.012, 0.13, RACK_W - 0.14]} />
            <meshStandardMaterial color="#27272a" />
          </mesh>
          <mesh position={[faceSign * 0.008, 0, -0.14]}>
            <boxGeometry args={[0.01, 0.035, 0.1]} />
            <meshStandardMaterial
              color={emergency ? "#ef4444" : (index + i) % 3 === 0 ? "#10b981" : "#3b82f6"}
              emissive={emergency ? "#ef4444" : (index + i) % 3 === 0 ? "#10b981" : "#3b82f6"}
              emissiveIntensity={emergency ? 1.8 : 1.2}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function FramedSlidingDoor({
  side,
  doorRef,
}: {
  side: "left" | "right";
  doorRef: React.RefObject<THREE.Group>;
}) {
  // Total door opening = 1.20m (2x 600mm rack width) -> each leaf = 0.60m wide
  const leafW = 0.6;
  const initX = side === "left" ? -0.305 : 0.305;
  return (
    <group ref={doorRef} position={[initX, 1.0, FRONT_Z]}>
      <mesh>
        <boxGeometry args={[leafW - 0.02, 1.92, 0.025]} />
        <meshStandardMaterial color="#38bdf8" transparent opacity={0.35} roughness={0.15} />
      </mesh>
      <mesh position={[0, 0.97, 0]}>
        <boxGeometry args={[leafW + 0.02, 0.05, 0.05]} />
        <meshStandardMaterial color="#3f3f46" metalness={0.6} />
      </mesh>
      <mesh position={[0, -0.97, 0]}>
        <boxGeometry args={[leafW + 0.02, 0.05, 0.05]} />
        <meshStandardMaterial color="#3f3f46" metalness={0.6} />
      </mesh>
      <mesh position={[-leafW / 2, 0, 0]}>
        <boxGeometry args={[0.05, 1.98, 0.05]} />
        <meshStandardMaterial color="#3f3f46" metalness={0.6} />
      </mesh>
      <mesh position={[leafW / 2, 0, 0]}>
        <boxGeometry args={[0.05, 1.98, 0.05]} />
        <meshStandardMaterial color="#3f3f46" metalness={0.6} />
      </mesh>
      <mesh position={[side === "left" ? 0.22 : -0.22, 0, 0.04]}>
        <boxGeometry args={[0.025, 0.32, 0.025]} />
        <meshStandardMaterial color="#e4e4e7" metalness={0.8} />
      </mesh>
    </group>
  );
}

function FramedCeilingPanel({
  zPos,
  panelRef,
}: {
  zPos: number;
  panelRef: (el: THREE.Group | null) => void;
}) {
  return (
    <group ref={panelRef} position={[0, 2.05, zPos]}>
      <mesh>
        <boxGeometry args={[1.22, 0.025, 0.88]} />
        <meshStandardMaterial color="#38bdf8" transparent opacity={0.28} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0, -0.45]}>
        <boxGeometry args={[1.28, 0.05, 0.04]} />
        <meshStandardMaterial color="#3f3f46" metalness={0.6} />
      </mesh>
      <mesh position={[0, 0, 0.45]}>
        <boxGeometry args={[1.28, 0.05, 0.04]} />
        <meshStandardMaterial color="#3f3f46" metalness={0.6} />
      </mesh>
      <mesh position={[-0.62, 0, 0]}>
        <boxGeometry args={[0.05, 0.05, 0.92]} />
        <meshStandardMaterial color="#3f3f46" metalness={0.6} />
      </mesh>
      <mesh position={[0.62, 0, 0]}>
        <boxGeometry args={[0.05, 0.05, 0.92]} />
        <meshStandardMaterial color="#3f3f46" metalness={0.6} />
      </mesh>
    </group>
  );
}

function RaisedFloorAirflow({ emergency }: { emergency: boolean }) {
  const streaksRef = useRef<Array<THREE.Mesh | null>>([]);
  const seeds = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        x: ((i % 3) - 1) * 0.34,
        z: -1.4 + Math.floor(i / 3) * 0.56,
        phase: (i * 0.37) % 1,
      })),
    [],
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    streaksRef.current.forEach((mesh, i) => {
      if (!mesh) return;
      const p = (t * 0.55 + seeds[i].phase) % 1;
      mesh.position.y = 0.08 + p * 1.45;
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.sin(p * Math.PI) * 0.65;
    });
  });

  return (
    <group>
      {/* Perforated Raised Floor Tiles along Cold Aisle */}
      {[-1.5, -0.9, -0.3, 0.3, 0.9, 1.5].map((tz) => (
        <group key={tz} position={[0, 0.012, tz]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.18, 0.56]} />
            <meshStandardMaterial
              color={emergency ? "#7f1d1d" : "#0ea5e9"}
              transparent
              opacity={0.22}
            />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
            <planeGeometry args={[0.92, 0.38]} />
            <meshBasicMaterial
              color={emergency ? "#ef4444" : "#38bdf8"}
              wireframe
              transparent
              opacity={0.45}
            />
          </mesh>
        </group>
      ))}

      {/* Rising Airflow Ribbons from Raised Floor */}
      {seeds.map((s, i) => (
        <mesh
          key={i}
          ref={(el) => {
            streaksRef.current[i] = el;
          }}
          position={[s.x, 0.2, s.z]}
        >
          <boxGeometry args={[0.025, 0.26, 0.025]} />
          <meshBasicMaterial
            color={emergency ? "#f87171" : "#38bdf8"}
            transparent
            opacity={0.5}
          />
        </mesh>
      ))}
    </group>
  );
}

function ContainmentScene({
  playing,
  emergency,
  manualTrigger,
  onTelemetry,
}: {
  playing: boolean;
  emergency: boolean;
  manualTrigger: number;
  onTelemetry: (data: {
    access: AccessState;
    doorOpen: boolean;
    ceilingDropped: boolean;
    tempC: string;
    powerKw: string;
    pue: string;
  }) => void;
}) {
  const charRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);
  const readerLedRef = useRef<THREE.MeshStandardMaterial>(null);
  const buzzerLedRef = useRef<THREE.MeshStandardMaterial>(null);
  const ceilingRefs = useRef<Array<THREE.Group | null>>([]);

  const cycleRef = useRef(0);
  const lastUiRef = useRef(0);
  const lastManualRef = useRef(0);
  const [badgeText, setBadgeText] = useState<AccessState>("STANDBY");

  useFrame(({ clock }, delta) => {
    if (manualTrigger !== lastManualRef.current) {
      lastManualRef.current = manualTrigger;
      cycleRef.current = 1.6;
    }

    if (playing) {
      cycleRef.current = (cycleRef.current + delta) % 15;
    }

    const t = cycleRef.current;
    // Timeline (15s loop):
    // 0.0 - 1.5s: walk to body-mounted reader outside (z=3.7 -> 2.55)
    // 1.5 - 2.6s: pause at reader -> VERIFYING then GRANTED
    // 2.6 - 5.2s: doors open (0.62m slide), walk inside aisle (z=2.55 -> -0.5)
    // 5.2 - 8.8s: inside containment -> doors CLOSE COMPLETELY (doorTarget = 0)!
    // 8.8 - 10.0s: approach door from inside to exit, doors open
    // 10.0 - 13.0s: walk out (z=-0.5 -> 3.7)
    // 13.0 - 15.0s: standby outside, doors closed

    let z = 3.7;
    let yaw = Math.PI;
    let isMoving = false;
    let doorTarget = 0;
    let access: AccessState = "STANDBY";

    if (emergency) {
      z = 3.8;
      yaw = 0;
      access = "EMERGENCY";
      doorTarget = 0.62;
    } else if (t < 1.5) {
      z = THREE.MathUtils.lerp(3.7, 2.55, t / 1.5);
      yaw = Math.PI;
      isMoving = playing;
    } else if (t < 2.6) {
      z = 2.55;
      yaw = Math.PI;
      access = t < 2.1 ? "VERIFYING" : "GRANTED";
      doorTarget = t >= 2.1 ? 0.62 : 0;
    } else if (t < 5.2) {
      z = THREE.MathUtils.lerp(2.55, -0.5, (t - 2.6) / 2.6);
      yaw = Math.PI;
      isMoving = playing;
      access = "GRANTED";
      doorTarget = 0.62;
    } else if (t < 8.8) {
      // Completely inside containment -> door MUST close tight!
      z = -0.5;
      yaw = Math.PI * 0.75;
      access = "STANDBY";
      doorTarget = 0;
    } else if (t < 10.0) {
      z = THREE.MathUtils.lerp(-0.5, 1.1, (t - 8.8) / 1.2);
      yaw = 0;
      isMoving = playing;
      access = "GRANTED";
      doorTarget = 0.62;
    } else if (t < 13.0) {
      z = THREE.MathUtils.lerp(1.1, 3.7, (t - 10.0) / 3.0);
      yaw = 0;
      isMoving = playing;
      access = "GRANTED";
      doorTarget = t < 12.0 ? 0.62 : 0;
    }

    if (charRef.current) {
      charRef.current.position.z = THREE.MathUtils.lerp(
        charRef.current.position.z,
        z,
        Math.min(1, delta * 6),
      );
      charRef.current.rotation.y = THREE.MathUtils.lerp(
        charRef.current.rotation.y,
        yaw,
        Math.min(1, delta * 8),
      );
    }

    if (leftDoorRef.current && rightDoorRef.current) {
      const nextOffset = THREE.MathUtils.lerp(
        Math.abs(leftDoorRef.current.position.x) - 0.305,
        doorTarget,
        Math.min(1, delta * 6.5),
      );
      leftDoorRef.current.position.x = -(0.305 + nextOffset);
      rightDoorRef.current.position.x = 0.305 + nextOffset;
    }

    const targetCeilY = emergency ? 1.52 : 2.05;
    const targetCeilRot = emergency ? 0.65 : 0;
    ceilingRefs.current.forEach((panel, idx) => {
      if (!panel) return;
      panel.position.y = THREE.MathUtils.lerp(panel.position.y, targetCeilY, Math.min(1, delta * 4.5));
      panel.rotation.x = THREE.MathUtils.lerp(
        panel.rotation.x,
        idx % 2 === 0 ? targetCeilRot : -targetCeilRot,
        Math.min(1, delta * 4.5),
      );
    });

    if (readerLedRef.current) {
      const colorHex =
        access === "GRANTED"
          ? "#10b981"
          : access === "VERIFYING"
            ? "#f59e0b"
            : "#ef4444";
      readerLedRef.current.color.set(colorHex);
      readerLedRef.current.emissive.set(colorHex);
    }

    const now = clock.getElapsedTime();
    if (buzzerLedRef.current) {
      const strobe = emergency && Math.sin(now * 16) > 0;
      buzzerLedRef.current.emissiveIntensity = strobe ? 3.5 : emergency ? 0.5 : 0.15;
      buzzerLedRef.current.color.set(emergency ? "#ef4444" : "#52525b");
      buzzerLedRef.current.emissive.set(emergency ? "#ef4444" : "#27272a");
    }

    const swing = isMoving ? Math.sin(now * 9) * 0.55 : 0;
    if (leftArmRef.current) leftArmRef.current.rotation.x = swing;
    if (rightArmRef.current) rightArmRef.current.rotation.x = -swing;
    if (leftLegRef.current) leftLegRef.current.rotation.x = -swing;
    if (rightLegRef.current) rightLegRef.current.rotation.x = swing;

    if (now - lastUiRef.current > 0.18) {
      lastUiRef.current = now;
      setBadgeText(access);
      onTelemetry({
        access,
        doorOpen: doorTarget > 0.15,
        ceilingDropped: emergency,
        tempC: emergency
          ? (31.4 + Math.sin(now * 2) * 0.5).toFixed(1)
          : (20.8 + Math.sin(now * 0.7) * 0.4 + (doorTarget > 0.15 ? 0.5 : 0)).toFixed(1),
        powerKw: (18.4 + Math.cos(now * 0.5) * 0.8).toFixed(2),
        pue: emergency ? "1.54" : (1.24 + Math.sin(now * 0.4) * 0.03).toFixed(2),
      });
    }
  });

  return (
    <>
      {/* Raised-Floor Plenum Base Cutaway (shows sub-floor depth) */}
      <mesh position={[0, -0.09, 0]}>
        <boxGeometry args={[4.2, 0.16, 4.4]} />
        <meshStandardMaterial color="#18181b" metalness={0.5} roughness={0.5} />
      </mesh>
      {/* Cold-Aisle Internal Illumination & LED Light Strips */}
      <pointLight
        position={[0, 1.85, 0]}
        intensity={emergency ? 2.4 : 1.8}
        distance={5.5}
        color={emergency ? "#ef4444" : "#38bdf8"}
      />
      <mesh position={[-0.56, 1.98, 0]}>
        <boxGeometry args={[0.03, 0.03, 3.6]} />
        <meshStandardMaterial
          color={emergency ? "#ef4444" : "#38bdf8"}
          emissive={emergency ? "#ef4444" : "#38bdf8"}
          emissiveIntensity={2.0}
        />
      </mesh>
      <mesh position={[0.56, 1.98, 0]}>
        <boxGeometry args={[0.03, 0.03, 3.6]} />
        <meshStandardMaterial
          color={emergency ? "#ef4444" : "#38bdf8"}
          emissive={emergency ? "#ef4444" : "#38bdf8"}
          emissiveIntensity={2.0}
        />
      </mesh>

      {/* Perforated Raised Floor + Rising Airflow */}
      <RaisedFloorAirflow emergency={emergency} />

      {/* 6 Tightly Packed 600x2000x1200mm Server Racks per Side */}
      {RACK_Z_POSITIONS.map((rz, idx) => (
        <React.Fragment key={rz}>
          <DetailedRackUnit position={[-RACK_CENTER_X, 0, rz]} index={idx} emergency={emergency} />
          <DetailedRackUnit position={[RACK_CENTER_X, 0, rz]} index={idx + 6} emergency={emergency} />
        </React.Fragment>
      ))}

      {/* Back Structural Wall */}
      <mesh position={[0, 1.02, BACK_Z]}>
        <boxGeometry args={[3.68, 2.04, 0.08]} />
        <meshStandardMaterial color="#27272a" metalness={0.4} />
      </mesh>

      {/* Framed Modular Cold-Aisle Ceiling Panels (4 panels spanning 1.24m x 3.68m) */}
      {[-1.35, -0.45, 0.45, 1.35].map((cz, i) => (
        <FramedCeilingPanel
          key={cz}
          zPos={cz}
          panelRef={(el) => {
            ceilingRefs.current[i] = el;
          }}
        />
      ))}

      {/* Neat Front Entrance Structural Frame & Top Fascia */}
      <mesh position={[-1.23, 1.02, FRONT_Z]}>
        <boxGeometry args={[1.22, 2.04, 0.1]} />
        <meshStandardMaterial color="#27272a" metalness={0.5} />
      </mesh>
      <mesh position={[1.23, 1.02, FRONT_Z]}>
        <boxGeometry args={[1.22, 2.04, 0.1]} />
        <meshStandardMaterial color="#27272a" metalness={0.5} />
      </mesh>
      {/* Top Fascia Header */}
      <mesh position={[0, 2.12, FRONT_Z]}>
        <boxGeometry args={[3.68, 0.24, 0.12]} />
        <meshStandardMaterial color="#18181b" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Bottom Door Track */}
      <mesh position={[0, 0.02, FRONT_Z]}>
        <boxGeometry args={[1.28, 0.04, 0.08]} />
        <meshStandardMaterial color="#52525b" metalness={0.7} />
      </mesh>

      {/* Framed 1200mm (2x rack width) Sliding Glass Doors */}
      <FramedSlidingDoor side="left" doorRef={leftDoorRef} />
      <FramedSlidingDoor side="right" doorRef={rightDoorRef} />

      {/* Top-Left LED Buzzer Mounted Directly ON Containment Front Upper-Left Body */}
      <group position={[-1.56, 2.1, FRONT_Z + 0.09]}>
        <mesh>
          <boxGeometry args={[0.16, 0.14, 0.06]} />
          <meshStandardMaterial color="#27272a" />
        </mesh>
        <mesh position={[0, 0, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.055, 0.06, 0.08, 12]} />
          <meshStandardMaterial
            ref={buzzerLedRef}
            color="#52525b"
            emissive="#ef4444"
            emissiveIntensity={0.2}
          />
        </mesh>
        <Html position={[0, 0.22, 0]} center>
          <div
            className={`whitespace-nowrap rounded px-1.5 py-0.5 font-mono text-[9px] font-bold shadow ${
              emergency
                ? "bg-red-600 text-white"
                : "border border-zinc-700 bg-zinc-950/90 text-zinc-400"
            }`}
          >
            {emergency ? "BUZZER ON!" : "BUZZER"}
          </div>
        </Html>
      </group>

      {/* Access Control Terminal Mounted Directly ON Containment Front Body */}
      <group position={[0.84, 1.24, FRONT_Z + 0.075]}>
        {/* Outer Bevel Housing */}
        <mesh>
          <boxGeometry args={[0.2, 0.32, 0.05]} />
          <meshStandardMaterial color="#27272a" metalness={0.6} roughness={0.3} />
        </mesh>
        {/* Inner Faceplate */}
        <mesh position={[0, 0, 0.026]}>
          <boxGeometry args={[0.17, 0.29, 0.01]} />
          <meshStandardMaterial color="#09090b" />
        </mesh>
        {/* Top Status LED Bar */}
        <mesh position={[0, 0.125, 0.032]}>
          <boxGeometry args={[0.14, 0.025, 0.01]} />
          <meshStandardMaterial ref={readerLedRef} color="#ef4444" emissive="#ef4444" emissiveIntensity={2} />
        </mesh>
        {/* Glowing OLED Display */}
        <mesh position={[0, 0.055, 0.032]}>
          <boxGeometry args={[0.13, 0.08, 0.01]} />
          <meshStandardMaterial color="#0284c7" emissive="#38bdf8" emissiveIntensity={0.85} />
        </mesh>
        {/* RFID Tap Zone Pad */}
        <mesh position={[0, -0.055, 0.032]}>
          <boxGeometry args={[0.11, 0.09, 0.01]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        <mesh position={[0, -0.055, 0.038]}>
          <ringGeometry args={[0.022, 0.032, 16]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>
        <Html position={[0, 0.36, 0]} center>
          <div
            className={`whitespace-nowrap rounded border px-1.5 py-0.5 font-mono text-[9px] font-semibold shadow ${
              badgeText === "EMERGENCY"
                ? "border-red-500 bg-red-600 text-white"
                : "border-zinc-700 bg-zinc-950/95 text-white"
            }`}
          >
            ACCESS: {badgeText}
          </div>
        </Html>
      </group>

      {/* Animated 3D Engineer Character */}
      <group ref={charRef} position={[0, 0, 3.7]}>
        <group ref={leftLegRef} position={[-0.1, 0.62, 0]}>
          <mesh position={[0, -0.26, 0]}>
            <boxGeometry args={[0.15, 0.5, 0.16]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
          <mesh position={[0, -0.54, 0.03]}>
            <boxGeometry args={[0.16, 0.09, 0.24]} />
            <meshStandardMaterial color="#09090b" />
          </mesh>
          <mesh position={[0, -0.59, 0.03]}>
            <boxGeometry args={[0.17, 0.03, 0.25]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
        </group>

        <group ref={rightLegRef} position={[0.1, 0.62, 0]}>
          <mesh position={[0, -0.26, 0]}>
            <boxGeometry args={[0.15, 0.5, 0.16]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
          <mesh position={[0, -0.54, 0.03]}>
            <boxGeometry args={[0.16, 0.09, 0.24]} />
            <meshStandardMaterial color="#09090b" />
          </mesh>
          <mesh position={[0, -0.59, 0.03]}>
            <boxGeometry args={[0.17, 0.03, 0.25]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
        </group>

        {/* Tech Jacket / Vest + Collar + Utility Belt */}
        <group position={[0, 0.92, 0]}>
          <mesh>
            <boxGeometry args={[0.42, 0.56, 0.25]} />
            <meshStandardMaterial color="#0f172a" roughness={0.55} />
          </mesh>
          {/* Inner Shirt V-Neck & Collar */}
          <mesh position={[0, 0.1, 0.128]}>
            <boxGeometry args={[0.14, 0.34, 0.01]} />
            <meshStandardMaterial color="#2563eb" />
          </mesh>
          <mesh position={[0, 0.26, 0.09]}>
            <boxGeometry args={[0.2, 0.055, 0.12]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
          {/* Shoulder Tech Trim */}
          <mesh position={[-0.17, 0.26, 0]}>
            <boxGeometry args={[0.09, 0.04, 0.26]} />
            <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.35} />
          </mesh>
          <mesh position={[0.17, 0.26, 0]}>
            <boxGeometry args={[0.09, 0.04, 0.26]} />
            <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.35} />
          </mesh>
          {/* Utility Belt */}
          <mesh position={[0, -0.24, 0]}>
            <boxGeometry args={[0.43, 0.06, 0.26]} />
            <meshStandardMaterial color="#3f3f46" metalness={0.6} />
          </mesh>
          <mesh position={[0, -0.24, 0.132]}>
            <boxGeometry args={[0.09, 0.05, 0.015]} />
            <meshStandardMaterial color="#e4e4e7" metalness={0.85} />
          </mesh>
          {/* Chest ID / UWB Tag */}
          <mesh position={[0.12, 0.09, 0.132]}>
            <boxGeometry args={[0.09, 0.11, 0.015]} />
            <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.75} />
          </mesh>
        </group>

        <group ref={leftArmRef} position={[-0.29, 1.14, 0]}>
          <mesh position={[0, -0.2, 0]}>
            <boxGeometry args={[0.13, 0.4, 0.15]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
          <mesh position={[0, -0.43, 0]}>
            <boxGeometry args={[0.11, 0.09, 0.12]} />
            <meshStandardMaterial color="#f5d0a9" />
          </mesh>
        </group>

        <group ref={rightArmRef} position={[0.29, 1.14, 0]}>
          <mesh position={[0, -0.2, 0]}>
            <boxGeometry args={[0.13, 0.4, 0.15]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
          <mesh position={[0, -0.43, 0]}>
            <boxGeometry args={[0.11, 0.09, 0.12]} />
            <meshStandardMaterial color="#f5d0a9" />
          </mesh>
        </group>

        {/* Head with Clean Hair & Face */}
        <group position={[0, 1.38, 0]}>
          {/* Face / Skin */}
          <mesh>
            <boxGeometry args={[0.28, 0.28, 0.28]} />
            <meshStandardMaterial color="#f5d0a9" />
          </mesh>
          {/* Hair Crown */}
          <mesh position={[0, 0.135, -0.005]}>
            <boxGeometry args={[0.3, 0.08, 0.3]} />
            <meshStandardMaterial color="#1c1917" roughness={0.85} />
          </mesh>
          {/* Hair Back */}
          <mesh position={[0, 0.02, -0.14]}>
            <boxGeometry args={[0.3, 0.22, 0.04]} />
            <meshStandardMaterial color="#1c1917" roughness={0.85} />
          </mesh>
          {/* Neat Side Hair / Temples */}
          <mesh position={[-0.142, 0.05, -0.02]}>
            <boxGeometry args={[0.025, 0.14, 0.22]} />
            <meshStandardMaterial color="#1c1917" roughness={0.85} />
          </mesh>
          <mesh position={[0.142, 0.05, -0.02]}>
            <boxGeometry args={[0.025, 0.14, 0.22]} />
            <meshStandardMaterial color="#1c1917" roughness={0.85} />
          </mesh>
          {/* Front Swept Bangs */}
          <mesh position={[0.02, 0.105, 0.135]}>
            <boxGeometry args={[0.24, 0.045, 0.04]} />
            <meshStandardMaterial color="#1c1917" roughness={0.85} />
          </mesh>
          {/* Eyes */}
          <mesh position={[-0.062, 0.02, 0.142]}>
            <boxGeometry args={[0.038, 0.038, 0.01]} />
            <meshStandardMaterial color="#09090b" />
          </mesh>
          <mesh position={[0.062, 0.02, 0.142]}>
            <boxGeometry args={[0.038, 0.038, 0.01]} />
            <meshStandardMaterial color="#09090b" />
          </mesh>
          {/* Mouth */}
          <mesh position={[0, -0.07, 0.142]}>
            <boxGeometry args={[0.085, 0.022, 0.01]} />
            <meshStandardMaterial color="#9a3412" />
          </mesh>
        </group>
      </group>
    </>
  );
}

export function ContainmentDigitalTwinSim({ lang }: { lang: Lang }) {
  const { theme } = useTheme();
  const isDark = theme !== "light";
  const [playing, setPlaying] = useState(true);
  const [emergency, setEmergency] = useState(false);
  const [manualTrigger, setManualTrigger] = useState(0);
  const [resetKey, setResetKey] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  const [telemetry, setTelemetry] = useState({
    access: "STANDBY" as AccessState,
    doorOpen: false,
    ceilingDropped: false,
    tempC: "20.8",
    powerKw: "18.40",
    pue: "1.24",
  });

  const bgHex = isDark ? "#000000" : "#f4f4f5";
  const floorHex = isDark ? "#09090b" : "#ffffff";
  const gridHex = isDark ? "#27272a" : "#e4e4e7";
  const credits = CONTAINMENT_CREDITS[lang];

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-4 py-3 pr-12 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="font-mono text-[11px] text-blue-600 dark:text-blue-400">
              DCIM 3D TWIN
            </Badge>
            <span className="text-sm font-semibold text-zinc-950 dark:text-white">
              {lang === "en"
                ? "Smart Containment & Access Control Digital Twin"
                : "Digital Twin 3D Containment & Access Control"}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
            {lang === "en"
              ? "600×2000×1200mm racks, 1200mm framed door, raised-floor airflow, and emergency interlock."
              : "Rak 600×2000×1200mm, pintu berbingkai 1200mm, airflow raised floor, dan interlock emergency."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            variant={emergency ? "destructive" : "outline"}
            onClick={() => setEmergency((e) => !e)}
            className="h-8 gap-1.5 text-xs"
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            {emergency
              ? lang === "en"
                ? "Clear Emergency"
                : "Normalisasi"
              : lang === "en"
                ? "Emergency"
                : "Emergency"}
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setEmergency(false);
              setManualTrigger((v) => v + 1);
              setPlaying(true);
            }}
            className="h-8 gap-1.5 text-xs"
          >
            <KeyRound className="h-3.5 w-3.5" />
            {lang === "en" ? "Tap Access" : "Tap Akses"}
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setPlaying((p) => !p)}
            className="h-8 gap-1.5 text-xs"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? (lang === "en" ? "Pause" : "Jeda") : lang === "en" ? "Resume" : "Lanjut"}
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setEmergency(false);
              setResetKey((k) => k + 1);
              setPlaying(true);
            }}
            className="h-8 gap-1.5 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </Button>
        </div>
      </div>

      <div
        className={`relative h-[440px] w-full overflow-hidden sm:h-[500px] ${
          isDark ? "bg-black" : "bg-zinc-100"
        }`}
      >
        <Canvas key={resetKey} dpr={[1, 1.75]}>
          <OrthographicCamera
            makeDefault
            position={[11, 9.5, 11]}
            zoom={isMobile ? 28 : 42}
            near={-50}
            far={100}
          />

          <color attach="background" args={[bgHex]} />
          <ambientLight intensity={isDark ? 0.85 : 1.05} />
          <directionalLight position={[10, 16, 12]} intensity={1.15} />

          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
            <planeGeometry args={[12, 12]} />
            <meshStandardMaterial color={floorHex} roughness={0.85} />
          </mesh>
          <gridHelper args={[12, 12, gridHex, gridHex]} position={[0, 0.005, 0]} />

          <ContainmentScene
            playing={playing}
            emergency={emergency}
            manualTrigger={manualTrigger}
            onTelemetry={setTelemetry}
          />

          <OrbitControls
            makeDefault
            target={[0, 0.9, 0.4]}
            enableDamping
            dampingFactor={0.08}
            minZoom={28}
            maxZoom={85}
            maxPolarAngle={Math.PI / 2 - 0.1}
          />
        </Canvas>

        {/* Left Scrolling Credits Overlay */}
        <div
          className={`pointer-events-none absolute bottom-14 left-3 top-3 hidden w-60 overflow-hidden rounded-lg border p-3 sm:block ${
            isDark
              ? "border-zinc-800 bg-black/75 text-zinc-200"
              : "border-zinc-200 bg-white/85 text-zinc-800"
          }`}
        >
          <div className="ct-credits-track space-y-5">
            {[...credits, ...credits].map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="font-mono text-[10px] font-bold tracking-wider text-blue-600 dark:text-blue-400">
                  {item.title}
                </div>
                <p className="text-[11px] leading-relaxed opacity-85">{item.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Live Telemetry Overlay */}
        <div
          className={`pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 font-mono text-[11px] ${
            emergency
              ? "border-red-500/60 bg-red-950/90 text-red-100"
              : isDark
                ? "border-zinc-800 bg-black/85 text-zinc-200"
                : "border-zinc-200 bg-white/90 text-zinc-900"
          }`}
        >
          <div className="flex flex-wrap gap-3">
            <span>
              STATUS:{" "}
              <span
                className={`font-semibold ${
                  telemetry.access === "GRANTED"
                    ? "text-emerald-500"
                    : telemetry.access === "VERIFYING"
                      ? "text-amber-500"
                      : "text-red-500"
                }`}
              >
                {telemetry.access}
              </span>
            </span>
            <span>
              DOOR: <span className="font-semibold">{telemetry.doorOpen ? "OPEN" : "LOCKED"}</span>
            </span>
            <span>
              CEILING:{" "}
              <span className="font-semibold">
                {telemetry.ceilingDropped ? "DROPPED" : "SEALED"}
              </span>
            </span>
          </div>
          <div className="flex flex-wrap gap-3 opacity-90">
            <span>
              TEMP: <span className={emergency ? "text-red-300" : "text-blue-500"}>{telemetry.tempC}°C</span>
            </span>
            <span>
              LOAD: <span className="text-emerald-500">{telemetry.powerKw} kW</span>
            </span>
            <span>PUE: {telemetry.pue}</span>
          </div>
        </div>

        <style jsx>{`
          @keyframes ct-credits-down {
            0% {
              transform: translateY(-50%);
            }
            100% {
              transform: translateY(0%);
            }
          }
          .ct-credits-track {
            animation: ct-credits-down 20s linear infinite;
          }
        `}</style>
      </div>
    </div>
  );
}
