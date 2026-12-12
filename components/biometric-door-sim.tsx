"use client";

import React, { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls, OrthographicCamera } from "@react-three/drei";
import * as THREE from "three";
import { Pause, Play, RotateCcw, ScanFace } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Lang } from "@/lib/portfolio-addons";

type BioStage = "STANDBY" | "FACE_SCAN" | "PALM_SCAN" | "GRANTED";

const BIO_CREDITS: Record<Lang, Array<{ title: string; body: string }>> = {
  en: [
    {
      title: "WATCHPOINT (WP) SMART TRACKING",
      body: "Multi-camera Face Recognition & Smart Tracking platform with RetinaFace + ArcFace 512-d side-angle AI.",
    },
    {
      title: "STAGE 1 — MULTI-CAM & SIDE-ANGLE SCAN",
      body: "Detects and tracks targets across RTSP CCTV and USB cameras even at 70°-90° side angles.",
    },
    {
      title: "STAGE 2 — LOCKED & FOLLOW + MQTT/WEBHOOK",
      body: "Locks onto the matched person, logs floor/room movement, and dispatches Webhook/MQTT alerts.",
    },
    {
      title: "AUTOMATED DOOR & OUTPUT TRIGGER",
      body: "Custom Webhook/MQTT payload unlocks connected access doors or notifies security dashboards in real time.",
    },
  ],
  id: [
    {
      title: "WATCHPOINT (WP) SMART TRACKING",
      body: "Platform Face Recognition & Smart Tracking multi-kamera dengan AI RetinaFace + ArcFace 512-d sudut samping.",
    },
    {
      title: "TAHAP 1 — MULTI-CAM & SIDE-ANGLE SCAN",
      body: "Mendeteksi dan melacak target di kamera CCTV RTSP & USB bahkan pada sudut samping 70°-90°.",
    },
    {
      title: "TAHAP 2 — LOCKED & FOLLOW + MQTT/WEBHOOK",
      body: "Mengunci target, mencatat perpindahan lantai/ruangan, dan mengirim notifikasi Webhook/MQTT.",
    },
    {
      title: "AKSES PINTU & OUTPUT OTOMATIS",
      body: "Payload Webhook/MQTT kustom membuka pintu akses terhubung atau mengirim alert ke sistem keamanan.",
    },
  ],
};

function BiometricDoorScene({
  playing,
  manualTrigger,
  onTelemetry,
}: {
  playing: boolean;
  manualTrigger: number;
  onTelemetry: (data: {
    stage: BioStage;
    doorOpen: boolean;
    faceScore: string;
    palmScore: string;
  }) => void;
}) {
  const charRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const doorLeafRef = useRef<THREE.Group>(null);
  const statusBarRef = useRef<THREE.MeshStandardMaterial>(null);
  const ledLeftRef = useRef<THREE.MeshStandardMaterial>(null);
  const ledRightRef = useRef<THREE.MeshStandardMaterial>(null);
  const ledTopRef = useRef<THREE.MeshStandardMaterial>(null);
  const faceLedRef = useRef<THREE.MeshStandardMaterial>(null);
  const palmLedRef = useRef<THREE.MeshStandardMaterial>(null);

  const cycleRef = useRef(0);
  const lastUiRef = useRef(0);
  const lastManualRef = useRef(0);
  const [stageLabel, setStageLabel] = useState<BioStage>("STANDBY");

  useFrame(({ clock }, delta) => {
    if (manualTrigger !== lastManualRef.current) {
      lastManualRef.current = manualTrigger;
      cycleRef.current = 1.4;
    }

    if (playing) {
      cycleRef.current = (cycleRef.current + delta) % 15;
    }

    const t = cycleRef.current;
    // Timeline (15s loop):
    // 0.0 - 1.4s: walk from outside z=2.8 to biometric terminal z=0.85
    // 1.4 - 2.8s: FACE_SCAN (character looks at terminal)
    // 2.8 - 4.2s: PALM_SCAN (right arm raises to scan palm!)
    // 4.2 - 7.0s: GRANTED -> door slides open, character walks inside (z=0.85 -> -1.9)
    // 7.0 - 9.2s: inside, door closes & locks completely
    // 9.2 - 12.6s: exit from inside (z=-1.9 -> +2.8), door opens then closes
    // 12.6 - 15.0s: standby outside

    let z = 2.8;
    let yaw = Math.PI;
    let isMoving = false;
    let raiseRightArm = false;
    let doorTarget = 0; // 0 = closed, 1.15 = open
    let stage: BioStage = "STANDBY";

    if (t < 1.4) {
      z = THREE.MathUtils.lerp(2.8, 0.85, t / 1.4);
      yaw = Math.PI;
      isMoving = playing;
    } else if (t < 2.8) {
      z = 0.85;
      yaw = Math.PI * 0.85;
      stage = "FACE_SCAN";
    } else if (t < 4.2) {
      z = 0.85;
      yaw = Math.PI * 0.85;
      stage = "PALM_SCAN";
      raiseRightArm = true;
    } else if (t < 7.0) {
      z = THREE.MathUtils.lerp(0.85, -1.9, (t - 4.2) / 2.8);
      yaw = Math.PI;
      isMoving = playing;
      stage = "GRANTED";
      doorTarget = 1.15;
    } else if (t < 9.2) {
      z = -1.9;
      yaw = 0;
      stage = "STANDBY";
      doorTarget = 0;
    } else if (t < 12.6) {
      z = THREE.MathUtils.lerp(-1.9, 2.8, (t - 9.2) / 3.4);
      yaw = 0;
      isMoving = playing;
      stage = "GRANTED";
      doorTarget = t < 11.7 ? 1.15 : 0;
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

    if (doorLeafRef.current) {
      doorLeafRef.current.position.x = THREE.MathUtils.lerp(
        doorLeafRef.current.position.x,
        doorTarget,
        Math.min(1, delta * 6.5),
      );
    }

    const now = clock.getElapsedTime();
    const swing = isMoving ? Math.sin(now * 9) * 0.55 : 0;
    if (leftArmRef.current) leftArmRef.current.rotation.x = swing;
    if (rightArmRef.current) {
      rightArmRef.current.rotation.x = THREE.MathUtils.lerp(
        rightArmRef.current.rotation.x,
        raiseRightArm ? -1.25 : -swing,
        Math.min(1, delta * 10),
      );
    }
    if (leftLegRef.current) leftLegRef.current.rotation.x = -swing;
    if (rightLegRef.current) rightLegRef.current.rotation.x = swing;

    const ledColor =
      stage === "GRANTED"
        ? "#10b981"
        : stage === "PALM_SCAN"
          ? "#f59e0b"
          : stage === "FACE_SCAN"
            ? "#38bdf8"
            : "#ef4444";

    [statusBarRef.current, ledLeftRef.current, ledRightRef.current, ledTopRef.current].forEach(
      (mat) => {
        if (!mat) return;
        mat.color.set(ledColor);
        mat.emissive.set(ledColor);
      },
    );

    if (faceLedRef.current) {
      faceLedRef.current.emissiveIntensity = stage === "FACE_SCAN" ? 2.5 : 0.4;
    }
    if (palmLedRef.current) {
      palmLedRef.current.emissiveIntensity = stage === "PALM_SCAN" ? 2.8 : 0.35;
    }

    if (now - lastUiRef.current > 0.16) {
      lastUiRef.current = now;
      setStageLabel(stage);
      onTelemetry({
        stage,
        doorOpen: doorTarget > 0.2,
        faceScore: stage === "STANDBY" ? "--" : "98.6%",
        palmScore: stage === "PALM_SCAN" || stage === "GRANTED" ? "99.2%" : "--",
      });
    }
  });

  return (
    <>
      {/* White Security Partition Wall (Left, Right & Top Header) */}
      <mesh position={[-1.85, 1.2, 0]}>
        <boxGeometry args={[2.5, 2.4, 0.16]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.6} />
      </mesh>
      <mesh position={[1.85, 1.2, 0]}>
        <boxGeometry args={[2.5, 2.4, 0.16]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.6} />
      </mesh>
      {/* Top Door Lintel / White Header */}
      <mesh position={[0, 2.22, 0]}>
        <boxGeometry args={[1.24, 0.36, 0.18]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.5} />
      </mesh>
      {/* Subtle Wall Light */}
      <pointLight position={[0, 1.8, 1.2]} intensity={0.9} distance={5} color="#ffffff" />

      {/* Perimeter LED Lamp Surrounding the Door (Top, Left, Right) */}
      <mesh position={[0, 2.04, 0.095]}>
        <boxGeometry args={[1.28, 0.045, 0.03]} />
        <meshStandardMaterial
          ref={ledTopRef}
          color="#ef4444"
          emissive="#ef4444"
          emissiveIntensity={2.2}
        />
      </mesh>
      <mesh position={[-0.62, 1.03, 0.095]}>
        <boxGeometry args={[0.045, 2.02, 0.03]} />
        <meshStandardMaterial
          ref={ledLeftRef}
          color="#ef4444"
          emissive="#ef4444"
          emissiveIntensity={2.2}
        />
      </mesh>
      <mesh position={[0.62, 1.03, 0.095]}>
        <boxGeometry args={[0.045, 2.02, 0.03]} />
        <meshStandardMaterial
          ref={ledRightRef}
          color="#ef4444"
          emissive="#ef4444"
          emissiveIntensity={2.2}
        />
      </mesh>
      {/* Overhead Status Light Bar */}
      <mesh position={[0, 2.24, 0.1]}>
        <boxGeometry args={[0.85, 0.05, 0.02]} />
        <meshStandardMaterial
          ref={statusBarRef}
          color="#ef4444"
          emissive="#ef4444"
          emissiveIntensity={2.0}
        />
      </mesh>
      {/* Door Floor Threshold */}
      <mesh position={[0, 0.02, 0]}>
        <boxGeometry args={[1.24, 0.04, 0.16]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.5} />
      </mesh>

      {/* White-Framed Glass Security Door */}
      <group ref={doorLeafRef} position={[0, 1.02, 0]}>
        {/* Translucent Glass Door Panel */}
        <mesh>
          <boxGeometry args={[1.14, 1.94, 0.025]} />
          <meshStandardMaterial color="#e0f2fe" transparent opacity={0.38} roughness={0.1} metalness={0.1} />
        </mesh>
        {/* White Perimeter Frame Trim */}
        <mesh position={[0, 0.99, 0]}>
          <boxGeometry args={[1.2, 0.055, 0.06]} />
          <meshStandardMaterial color="#ffffff" roughness={0.35} />
        </mesh>
        <mesh position={[0, -0.99, 0]}>
          <boxGeometry args={[1.2, 0.055, 0.06]} />
          <meshStandardMaterial color="#ffffff" roughness={0.35} />
        </mesh>
        <mesh position={[-0.58, 0, 0]}>
          <boxGeometry args={[0.055, 2.02, 0.06]} />
          <meshStandardMaterial color="#ffffff" roughness={0.35} />
        </mesh>
        <mesh position={[0.58, 0, 0]}>
          <boxGeometry args={[0.055, 2.02, 0.06]} />
          <meshStandardMaterial color="#ffffff" roughness={0.35} />
        </mesh>
        {/* Brushed Steel Handle */}
        <mesh position={[-0.42, 0, 0.04]}>
          <boxGeometry args={[0.03, 0.34, 0.03]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* Dual-Factor Biometric Terminal (Face Camera + Palm Vein Pad) on Wall */}
      <group position={[0.92, 1.24, 0.12]}>
        {/* Outer Metal Chassis */}
        <mesh>
          <boxGeometry args={[0.26, 0.48, 0.07]} />
          <meshStandardMaterial color="#27272a" metalness={0.65} roughness={0.3} />
        </mesh>
        {/* Face Recognition Camera & Display (Upper Half) */}
        <mesh position={[0, 0.11, 0.04]}>
          <boxGeometry args={[0.2, 0.16, 0.01]} />
          <meshStandardMaterial
            ref={faceLedRef}
            color="#0284c7"
            emissive="#38bdf8"
            emissiveIntensity={0.4}
          />
        </mesh>
        {/* Palm Vein IR Scanner Pad (Lower Half) */}
        <mesh position={[0, -0.11, 0.042]}>
          <boxGeometry args={[0.18, 0.16, 0.015]} />
          <meshStandardMaterial
            ref={palmLedRef}
            color="#065f46"
            emissive="#10b981"
            emissiveIntensity={0.35}
          />
        </mesh>
        <Html position={[0, 0.44, 0]} center>
          <div
            className={`whitespace-nowrap rounded border px-1.5 py-0.5 font-mono text-[9px] font-semibold shadow ${
              stageLabel === "GRANTED"
                ? "border-emerald-500 bg-emerald-600 text-white"
                : stageLabel === "PALM_SCAN"
                  ? "border-amber-500 bg-amber-600 text-white"
                  : stageLabel === "FACE_SCAN"
                    ? "border-sky-500 bg-sky-600 text-white"
                    : "border-zinc-700 bg-zinc-950/95 text-white"
            }`}
          >
            {stageLabel === "FACE_SCAN"
              ? "RETINAFACE: TRACKING..."
              : stageLabel === "PALM_SCAN"
                ? "ARCFACE 512-d: MATCH"
                : stageLabel === "GRANTED"
                  ? "MQTT TRIGGER -> UNLOCKED"
                  : "WP: STANDBY"}
          </div>
        </Html>
      </group>

      {/* Animated 3D Engineer Character */}
      <group ref={charRef} position={[0, 0, 2.8]}>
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

        <group position={[0, 1.38, 0]}>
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

export function BiometricDoorSim({ lang }: { lang: Lang }) {
  const { theme } = useTheme();
  const isDark = theme !== "light";
  const [playing, setPlaying] = useState(true);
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
    stage: "STANDBY" as BioStage,
    doorOpen: false,
    faceScore: "--",
    palmScore: "--",
  });

  const bgHex = isDark ? "#000000" : "#f4f4f5";
  const floorHex = isDark ? "#09090b" : "#ffffff";
  const gridHex = isDark ? "#27272a" : "#e4e4e7";
  const credits = BIO_CREDITS[lang];

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-4 py-3 pr-12 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="font-mono text-[11px] text-red-600 dark:text-red-400">
              WATCHPOINT 3D
            </Badge>
            <span className="text-sm font-semibold text-zinc-950 dark:text-white">
              {lang === "en"
                ? "WatchPoint Smart Tracking & Output Trigger Simulation"
                : "Simulasi Smart Tracking & Output Trigger WatchPoint"}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
            {lang === "en"
              ? "RetinaFace + ArcFace 512-d face tracking dispatching MQTT/Webhook door access."
              : "Pelacakan wajah RetinaFace + ArcFace 512-d yang memicu akses pintu via MQTT/Webhook."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setManualTrigger((v) => v + 1);
              setPlaying(true);
            }}
            className="h-8 gap-1.5 text-xs"
          >
            <ScanFace className="h-3.5 w-3.5" />
            {lang === "en" ? "Track & Trigger" : "Lacak & Trigger"}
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
            position={[9.5, 8.5, 10.5]}
            zoom={isMobile ? 30 : 46}
            near={-50}
            far={100}
          />

          <color attach="background" args={[bgHex]} />
          <ambientLight intensity={isDark ? 0.85 : 1.05} />
          <directionalLight position={[10, 16, 12]} intensity={1.15} />

          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
            <planeGeometry args={[10, 10]} />
            <meshStandardMaterial color={floorHex} roughness={0.85} />
          </mesh>
          <gridHelper args={[10, 10, gridHex, gridHex]} position={[0, 0.005, 0]} />

          <BiometricDoorScene
            playing={playing}
            manualTrigger={manualTrigger}
            onTelemetry={setTelemetry}
          />

          <OrbitControls
            makeDefault
            target={[0, 0.9, 0.3]}
            enableDamping
            dampingFactor={0.08}
            minZoom={30}
            maxZoom={90}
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
          <div className="bio-credits-track space-y-5">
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

        {/* Live Telemetry Overlay */}
        <div
          className={`pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 font-mono text-[11px] ${
            isDark
              ? "border-zinc-800 bg-black/85 text-zinc-200"
              : "border-zinc-200 bg-white/90 text-zinc-900"
          }`}
        >
          <div className="flex flex-wrap gap-3">
            <span>
              STAGE:{" "}
              <span
                className={`font-semibold ${
                  telemetry.stage === "GRANTED"
                    ? "text-emerald-500"
                    : telemetry.stage === "PALM_SCAN"
                      ? "text-amber-500"
                      : telemetry.stage === "FACE_SCAN"
                        ? "text-sky-500"
                        : "text-red-500"
                }`}
              >
                {telemetry.stage === "FACE_SCAN"
                  ? "TRACKING"
                  : telemetry.stage === "PALM_SCAN"
                    ? "MATCHED (512-d)"
                    : telemetry.stage}
              </span>
            </span>
            <span>
              DOOR: <span className="font-semibold">{telemetry.doorOpen ? "OPEN" : "LOCKED"}</span>
            </span>
          </div>
          <div className="flex flex-wrap gap-3 text-zinc-500 dark:text-zinc-400">
            <span>
              ARCFACE: <span className="text-sky-500">{telemetry.faceScore}</span>
            </span>
            <span>
              MQTT OUTPUT:{" "}
              <span className="text-emerald-500">
                {telemetry.stage === "GRANTED" ? "DISPATCHED" : telemetry.palmScore}
              </span>
            </span>
          </div>
        </div>

        <style jsx>{`
          @keyframes bio-credits-down {
            0% {
              transform: translateY(-50%);
            }
            100% {
              transform: translateY(0%);
            }
          }
          .bio-credits-track {
            animation: bio-credits-down 20s linear infinite;
          }
        `}</style>
      </div>
    </div>
  );
}
