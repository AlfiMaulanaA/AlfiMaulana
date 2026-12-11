"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls, OrthographicCamera } from "@react-three/drei";
import * as THREE from "three";
import { Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Lang } from "@/lib/portfolio-addons";

type AnchorRole = "ACTIVE" | "PASSIVE";

const ANCHORS: Array<{ id: string; role: AnchorRole; pos: [number, number, number] }> = [
  { id: "ANC-01", role: "ACTIVE", pos: [-4.6, 2.35, -3.6] },
  { id: "ANC-02", role: "ACTIVE", pos: [4.6, 2.35, -3.6] },
  { id: "ANC-03", role: "PASSIVE", pos: [-4.6, 2.35, 3.6] },
  { id: "ANC-04", role: "PASSIVE", pos: [4.6, 2.35, 3.6] },
];

const PATROL_WAYPOINTS: Array<[number, number]> = [
  [-2.4, 1.4],
  [2.5, 1.6],
  [2.6, -1.2],
  [-1.6, -1.2],
  [0.2, 0.5],
];

const CREDIT_LINES: Record<Lang, Array<{ title: string; body: string }>> = {
  en: [
    {
      title: "UWB INDOOR TRACKING (AP-TWR)",
      body: "Sub-meter real-time asset and personnel positioning inside industrial & data center floors.",
    },
    {
      title: "ACTIVE ANCHORS (ANC-01, ANC-02)",
      body: "Master initiator nodes transmitting UWB ranging polls & syncing clock timing across zones.",
    },
    {
      title: "PASSIVE ANCHORS (ANC-03, ANC-04)",
      body: "Listener/responder nodes capturing TDOA/TWR timestamps to triangulate exact (X, Z) coordinates.",
    },
    {
      title: "TAG-01 WEARABLE / ASSET NODE",
      body: "Low-power ESP32 + DW1000/DW3000 tag broadcasting telemetry at 10Hz to the tracking server.",
    },
    {
      title: "APPLICATIONS",
      body: "Data Center containment security, hospital asset tracking, and warehouse safety zones.",
    },
  ],
  id: [
    {
      title: "UWB INDOOR TRACKING (AP-TWR)",
      body: "Pelacakan posisi aset dan personel presisi sub-meter di dalam area industri & data center.",
    },
    {
      title: "ANCHOR AKTIF (ANC-01, ANC-02)",
      body: "Node master initiator yang memancarkan sinyal polling UWB dan sinkronisasi waktu antar zona.",
    },
    {
      title: "ANCHOR PASIF (ANC-03, ANC-04)",
      body: "Node responder/listener yang menangkap timestamp TDOA/TWR untuk triangulasi koordinat (X, Z).",
    },
    {
      title: "TAG-01 NODE ASET / PERSONEL",
      body: "Tag hemat daya ESP32 + DW1000/DW3000 yang mengirim telemetri posisi 10Hz ke server.",
    },
    {
      title: "IMPLEMENTASI NYATA",
      body: "Keamanan containment Data Center, pelacakan alat medis, dan zona keselamatan gudang.",
    },
  ],
};

function DeskSet({
  position,
  rotationY = 0,
}: {
  position: [number, number, number];
  rotationY?: number;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.74, 0]}>
        <boxGeometry args={[1.8, 0.06, 0.85]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
      </mesh>
      {[
        [-0.82, 0.36, -0.34],
        [0.82, 0.36, -0.34],
        [-0.82, 0.36, 0.34],
        [0.82, 0.36, 0.34],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]}>
          <boxGeometry args={[0.06, 0.72, 0.06]} />
          <meshStandardMaterial color="#475569" metalness={0.5} roughness={0.4} />
        </mesh>
      ))}
      {[-0.36, 0.36].map((mx, i) => (
        <group key={i} position={[mx, 1.02, -0.24]} rotation={[0, i === 0 ? 0.12 : -0.12, 0]}>
          <mesh>
            <boxGeometry args={[0.58, 0.36, 0.03]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <boxGeometry args={[0.52, 0.3, 0.01]} />
            <meshStandardMaterial color="#1d4ed8" emissive="#3b82f6" emissiveIntensity={0.65} />
          </mesh>
          <mesh position={[0, -0.22, -0.02]}>
            <boxGeometry args={[0.06, 0.12, 0.06]} />
            <meshStandardMaterial color="#64748b" />
          </mesh>
        </group>
      ))}
      <group position={[0, 0, 0.65]}>
        <mesh position={[0, 0.44, 0]}>
          <boxGeometry args={[0.48, 0.06, 0.46]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
        <mesh position={[0, 0.72, 0.2]}>
          <boxGeometry args={[0.46, 0.5, 0.06]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.42, 8]} />
          <meshStandardMaterial color="#64748b" metalness={0.7} />
        </mesh>
        <mesh position={[0, 0.03, 0]}>
          <cylinderGeometry args={[0.26, 0.26, 0.04, 12]} />
          <meshStandardMaterial color="#475569" />
        </mesh>
      </group>
    </group>
  );
}

function ServerRack({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.0, 0]}>
        <boxGeometry args={[0.85, 2.0, 0.85]} />
        <meshStandardMaterial color="#18181b" metalness={0.5} roughness={0.35} />
      </mesh>
      {[0.45, 0.85, 1.25, 1.6].map((y, i) => (
        <mesh key={i} position={[0, y, 0.435]}>
          <boxGeometry args={[0.65, 0.08, 0.02]} />
          <meshStandardMaterial
            color={i === 0 ? "#10b981" : "#3b82f6"}
            emissive={i === 0 ? "#10b981" : "#3b82f6"}
            emissiveIntensity={1.4}
          />
        </mesh>
      ))}
    </group>
  );
}

function PottedPlant({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.24, 0.18, 0.44, 12]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.65, 0]}>
        <dodecahedronGeometry args={[0.34, 0]} />
        <meshStandardMaterial color="#10b981" roughness={0.8} />
      </mesh>
    </group>
  );
}

function AnchorNode({
  id,
  role,
  pos,
}: {
  id: string;
  role: AnchorRole;
  pos: [number, number, number];
}) {
  const isActive = role === "ACTIVE";
  const ledColor = isActive ? "#3b82f6" : "#f59e0b";

  return (
    <group position={pos}>
      <mesh position={[0, -1.15, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 2.3, 8]} />
        <meshStandardMaterial color="#64748b" />
      </mesh>
      <mesh>
        <boxGeometry args={[0.22, 0.26, 0.14]} />
        <meshStandardMaterial color="#09090b" />
      </mesh>
      <mesh position={[0, 0.17, 0]}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshStandardMaterial color={ledColor} emissive={ledColor} emissiveIntensity={2} />
      </mesh>
      <Html position={[0, 0.46, 0]} center>
        <div className="flex items-center gap-1 whitespace-nowrap rounded border border-zinc-700 bg-zinc-950/95 px-1.5 py-0.5 font-mono text-[9px] shadow">
          <span className="font-semibold text-white">{id}</span>
          <span
            className={`rounded px-1 py-0.2 font-bold ${
              isActive
                ? "bg-blue-500/20 text-blue-400"
                : "bg-amber-500/20 text-amber-400"
            }`}
          >
            {role}
          </span>
        </div>
      </Html>
    </group>
  );
}

function BlockyWalker({
  playing,
  targetPoint,
  onClearTarget,
  onPosUpdate,
}: {
  playing: boolean;
  targetPoint: [number, number] | null;
  onClearTarget: () => void;
  onPosUpdate: (x: number, z: number) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);

  const posRef = useRef(new THREE.Vector2(-2.4, 1.4));
  const wpIdxRef = useRef(1);
  const lastReportRef = useRef(0);

  const beamGeometries = useMemo(() => {
    return ANCHORS.map((anc) => {
      return new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(...anc.pos),
        new THREE.Vector3(-2.4, 0.95, 1.4),
      ]);
    });
  }, []);

  const beamMaterials = useMemo(
    () =>
      ANCHORS.map(
        (anc) =>
          new THREE.LineBasicMaterial({
            color: anc.role === "ACTIVE" ? "#3b82f6" : "#f59e0b",
            transparent: true,
            opacity: 0.55,
          }),
      ),
    [],
  );

  const beamLines = useMemo(
    () => beamGeometries.map((geo, i) => new THREE.Line(geo, beamMaterials[i])),
    [beamGeometries, beamMaterials],
  );

  useFrame(({ clock }, delta) => {
    if (!groupRef.current) return;

    const cur = posRef.current;
    const goal = targetPoint
      ? new THREE.Vector2(targetPoint[0], targetPoint[1])
      : new THREE.Vector2(...PATROL_WAYPOINTS[wpIdxRef.current]);

    const diff = goal.clone().sub(cur);
    const dist = diff.length();

    let isMoving = false;
    if (playing && dist > 0.08) {
      isMoving = true;
      const step = Math.min(dist, delta * 1.65);
      diff.normalize();
      cur.add(diff.multiplyScalar(step));

      const targetYaw = Math.atan2(diff.x, diff.y);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetYaw,
        Math.min(1, delta * 8),
      );
    } else if (playing && dist <= 0.08) {
      if (targetPoint) {
        onClearTarget();
      } else {
        wpIdxRef.current = (wpIdxRef.current + 1) % PATROL_WAYPOINTS.length;
      }
    }

    groupRef.current.position.set(cur.x, 0, cur.y);

    beamGeometries.forEach((geo) => {
      const attr = geo.getAttribute("position") as THREE.BufferAttribute;
      attr.setXYZ(1, cur.x, 0.95, cur.y);
      attr.needsUpdate = true;
    });

    const swing = isMoving ? Math.sin(clock.getElapsedTime() * 9) * 0.55 : 0;
    if (leftArmRef.current) leftArmRef.current.rotation.x = swing;
    if (rightArmRef.current) rightArmRef.current.rotation.x = -swing;
    if (leftLegRef.current) leftLegRef.current.rotation.x = -swing;
    if (rightLegRef.current) rightLegRef.current.rotation.x = swing;

    const now = clock.getElapsedTime();
    if (now - lastReportRef.current > 0.15) {
      lastReportRef.current = now;
      onPosUpdate(Number(cur.x.toFixed(2)), Number(cur.y.toFixed(2)));
    }
  });

  return (
    <>
      {beamLines.map((lineObj, idx) => (
        <primitive key={ANCHORS[idx].id} object={lineObj} />
      ))}

      <group ref={groupRef} position={[-2.4, 0, 1.4]}>
        {/* UWB Floor Status Ring */}
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.36, 0.48, 24]} />
          <meshBasicMaterial color="#10b981" transparent opacity={0.9} />
        </mesh>

        {/* Left Leg + Sneaker */}
        <group ref={leftLegRef} position={[-0.1, 0.62, 0]}>
          <mesh position={[0, -0.26, 0]}>
            <boxGeometry args={[0.15, 0.5, 0.16]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
          {/* Shoe upper */}
          <mesh position={[0, -0.54, 0.03]}>
            <boxGeometry args={[0.16, 0.09, 0.24]} />
            <meshStandardMaterial color="#09090b" />
          </mesh>
          {/* White sole */}
          <mesh position={[0, -0.59, 0.03]}>
            <boxGeometry args={[0.17, 0.03, 0.25]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
        </group>

        {/* Right Leg + Sneaker */}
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
          <mesh position={[0, 0.1, 0.128]}>
            <boxGeometry args={[0.14, 0.34, 0.01]} />
            <meshStandardMaterial color="#2563eb" />
          </mesh>
          <mesh position={[0, 0.26, 0.09]}>
            <boxGeometry args={[0.2, 0.055, 0.12]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
          <mesh position={[-0.17, 0.26, 0]}>
            <boxGeometry args={[0.09, 0.04, 0.26]} />
            <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.35} />
          </mesh>
          <mesh position={[0.17, 0.26, 0]}>
            <boxGeometry args={[0.09, 0.04, 0.26]} />
            <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.35} />
          </mesh>
          <mesh position={[0, -0.24, 0]}>
            <boxGeometry args={[0.43, 0.06, 0.26]} />
            <meshStandardMaterial color="#3f3f46" metalness={0.6} />
          </mesh>
          <mesh position={[0, -0.24, 0.132]}>
            <boxGeometry args={[0.09, 0.05, 0.015]} />
            <meshStandardMaterial color="#e4e4e7" metalness={0.85} />
          </mesh>
          <mesh position={[0.12, 0.09, 0.132]}>
            <boxGeometry args={[0.09, 0.11, 0.015]} />
            <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.75} />
          </mesh>
        </group>

        {/* Left Arm + Hand */}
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

        {/* Right Arm + Hand */}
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

        {/* Head with Clean Hair & Face (+Z Front) */}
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

        {/* UWB Tag Badge */}
        <Html position={[0, 1.88, 0]} center>
          <div className="whitespace-nowrap rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white shadow">
            TAG-01
          </div>
        </Html>
      </group>
    </>
  );
}

export function UwbIsometricSim({ lang }: { lang: Lang }) {
  const { theme } = useTheme();
  const isDark = theme !== "light";
  const [playing, setPlaying] = useState(true);
  const [targetPoint, setTargetPoint] = useState<[number, number] | null>(null);
  const [coords, setCoords] = useState<{ x: number; z: number }>({ x: -2.4, z: 1.4 });
  const [resetKey, setResetKey] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const bgHex = isDark ? "#000000" : "#f4f4f5";
  const floorHex = isDark ? "#09090b" : "#ffffff";
  const gridHex = isDark ? "#27272a" : "#e4e4e7";
  const wallNorthHex = isDark ? "#18181b" : "#e4e4e7";
  const wallWestHex = isDark ? "#27272a" : "#d4d4d8";

  const distances = useMemo(
    () =>
      ANCHORS.map((a) => {
        const d = Math.hypot(coords.x - a.pos[0], coords.z - a.pos[2]);
        return { id: a.id, role: a.role, dist: d.toFixed(2) };
      }),
    [coords],
  );

  const credits = CREDIT_LINES[lang];

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-4 py-3 pr-12 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
              UWB AP-TWR 3D
            </Badge>
            <span className="text-sm font-semibold text-zinc-950 dark:text-white">
              {lang === "en"
                ? "Isometric Indoor Tracking Simulation"
                : "Simulasi 3D Isometric Indoor Tracking"}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
            {lang === "en"
              ? "Click anywhere on the floor to move the character, or let auto-patrol run."
              : "Klik di lantai ruangan untuk menggerakkan karakter, atau biarkan patroli otomatis."}
          </p>
        </div>

        <div className="flex items-center gap-2">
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
              setTargetPoint(null);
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
            position={[12, 11, 12]}
            zoom={isMobile ? 22 : 36}
            near={-50}
            far={100}
          />

          <color attach="background" args={[bgHex]} />
          <ambientLight intensity={isDark ? 0.85 : 1.05} />
          <directionalLight position={[10, 16, 12]} intensity={1.15} />

          {/* Flat Floor (clickable) */}
          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              const x = THREE.MathUtils.clamp(e.point.x, -4.3, 4.3);
              const z = THREE.MathUtils.clamp(e.point.z, -3.3, 3.3);
              setTargetPoint([x, z]);
              setPlaying(true);
            }}
          >
            <planeGeometry args={[10, 8]} />
            <meshStandardMaterial color={floorHex} roughness={0.85} />
          </mesh>
          <gridHelper args={[10, 10, gridHex, gridHex]} position={[0, 0.005, 0]} />

          {/* L-shaped Corner Walls (Wall Siku-Siku) */}
          <mesh position={[0, 1.25, -4.05]}>
            <boxGeometry args={[10.2, 2.5, 0.12]} />
            <meshStandardMaterial color={wallNorthHex} roughness={0.7} />
          </mesh>
          <mesh position={[-5.05, 1.25, 0]}>
            <boxGeometry args={[0.12, 2.5, 8.2]} />
            <meshStandardMaterial color={wallWestHex} roughness={0.7} />
          </mesh>

          {/* 4 Corner UWB Anchors (Active & Passive) */}
          {ANCHORS.map((anc) => (
            <AnchorNode key={anc.id} id={anc.id} role={anc.role} pos={anc.pos} />
          ))}

          {/* Office Furniture & DCIM Rack */}
          <DeskSet position={[-2.6, 0, -2.5]} rotationY={0} />
          <DeskSet position={[1.4, 0, -2.5]} rotationY={0} />
          <ServerRack position={[4.1, 0, -3.1]} />
          <PottedPlant position={[-4.2, 0, 2.9]} />

          {/* Animated Blocky Character with Face, Hair, Front Shirt & Shoes */}
          <BlockyWalker
            playing={playing}
            targetPoint={targetPoint}
            onClearTarget={() => setTargetPoint(null)}
            onPosUpdate={(x, z) => setCoords({ x, z })}
          />

          <OrbitControls
            makeDefault
            target={[0, 0.6, 0]}
            enableDamping
            dampingFactor={0.08}
            minZoom={24}
            maxZoom={75}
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
          <div className="uwb-credits-track space-y-5">
            {[...credits, ...credits].map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="font-mono text-[10px] font-bold tracking-wider text-emerald-600 dark:text-emerald-400">
                  {item.title}
                </div>
                <p className="text-[11px] leading-relaxed opacity-85">{item.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Anchor Role Legend (Top Right) */}
        <div
          className={`pointer-events-none absolute right-3 top-3 flex flex-col gap-1 rounded-lg border px-2.5 py-2 font-mono text-[10px] ${
            isDark
              ? "border-zinc-800 bg-black/80 text-zinc-200"
              : "border-zinc-200 bg-white/90 text-zinc-800"
          }`}
        >
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            <span className="font-semibold text-blue-600 dark:text-blue-400">ACTIVE</span>
            <span className="opacity-75">
              {lang === "en" ? "Master / Poll" : "Master / Pemancar"}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            <span className="font-semibold text-amber-600 dark:text-amber-400">PASSIVE</span>
            <span className="opacity-75">
              {lang === "en" ? "Responder / Listen" : "Responder / Penerima"}
            </span>
          </div>
        </div>

        {/* Live Telemetry Overlay */}
        <div
          className={`pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 font-mono text-[11px] ${
            isDark
              ? "border-zinc-800 bg-black/85 text-zinc-200"
              : "border-zinc-200 bg-white/90 text-zinc-900"
          }`}
        >
          <div>
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">TAG-01</span> · X:{" "}
            {coords.x}m · Z: {coords.z}m
          </div>
          <div className="flex flex-wrap gap-3 text-zinc-500 dark:text-zinc-400">
            {distances.map((d) => (
              <span key={d.id}>
                {d.id} ({d.role === "ACTIVE" ? "ACT" : "PAS"}):{" "}
                <span
                  className={`font-semibold ${
                    d.role === "ACTIVE"
                      ? "text-blue-600 dark:text-blue-400"
                      : "text-amber-600 dark:text-amber-400"
                  }`}
                >
                  {d.dist}m
                </span>
              </span>
            ))}
          </div>
        </div>

        <style jsx>{`
          @keyframes uwb-credits-down {
            0% {
              transform: translateY(-50%);
            }
            100% {
              transform: translateY(0%);
            }
          }
          .uwb-credits-track {
            animation: uwb-credits-down 22s linear infinite;
          }
        `}</style>
      </div>
    </div>
  );
}
