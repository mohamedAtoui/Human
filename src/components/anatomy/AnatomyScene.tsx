"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, ContactShadows, Html } from "@react-three/drei";
import { Suspense, useEffect } from "react";
import { HumanModel } from "./HumanModel";
import { useAnatomyStore } from "@/store/anatomyStore";
import { STRUCTURES_BY_ID } from "@/data/structures";
import { useLocale, useTranslations } from "next-intl";
import { Vector3 } from "three";
import type { AppLocale } from "@/i18n/routing";

function HoveredLabel() {
  const hoveredId = useAnatomyStore((s) => s.hoveredId);
  const locale = useLocale() as AppLocale;
  if (!hoveredId) return null;
  const s = STRUCTURES_BY_ID[hoveredId];
  if (!s) return null;
  return (
    <Html
      position={[s.position[0], s.position[1] + (s.scale[1] / 2) + 0.15, s.position[2]]}
      center
      wrapperClass="pointer-events-none"
      style={{ pointerEvents: "none" }}
    >
      <div className="pointer-events-none rounded-md bg-slate-900/90 px-2.5 py-1 text-xs font-medium text-white shadow-lg backdrop-blur">
        {s.name[locale]}
      </div>
    </Html>
  );
}

function Loader() {
  const t = useTranslations("atlas");
  return (
    <Html center>
      <div className="flex items-center gap-2 rounded-full bg-slate-900/80 px-4 py-2 text-sm text-white shadow-xl backdrop-blur">
        <span className="h-3 w-3 animate-pulse rounded-full bg-primary" />
        {t("loading")}
      </div>
    </Html>
  );
}

function CameraActions() {
  const request = useAnatomyStore((state) => state.viewRequest);
  const camera = useThree((state) => state.camera);
  const controls = useThree((state) => state.controls) as unknown as { target: Vector3; update: () => void } | null;
  useEffect(() => {
    if (!controls || request.sequence === 0) return;
    const offset = camera.position.clone().sub(controls.target);
    if (request.action === "reset") {
      controls.target.set(0, 0.6, 0);
      camera.position.set(0, 0.8, 10.5);
    } else {
      if (request.action === "left" || request.action === "right") {
        offset.applyAxisAngle(new Vector3(0, 1, 0), request.action === "left" ? -0.25 : 0.25);
      } else {
        const length = Math.min(14, Math.max(2, offset.length() * (request.action === "in" ? 0.8 : 1.25)));
        offset.setLength(length);
      }
      camera.position.copy(controls.target).add(offset);
    }
    controls.update();
  }, [request, camera, controls]);
  return null;
}

export function AnatomyScene() {
  const t = useTranslations("atlas");
  return (
    <Canvas
      shadows
      fallback={<p role="status">{t("viewerUnavailable")}</p>}
      camera={{ position: [0, 0.8, 10.5], fov: 35, near: 0.1, far: 100 }}
      dpr={[1, 2]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      className="touch-none"
    >
      <color attach="background" args={["#f5f7fa"]} />
      <fog attach="fog" args={["#f5f7fa", 8, 18]} />

      <ambientLight intensity={0.5} />
      <directionalLight
        position={[4, 6, 4]}
        intensity={1.1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <directionalLight position={[-4, 3, -2]} intensity={0.35} />

      <Suspense fallback={<Loader />}>
        <HumanModel />
        <HoveredLabel />
      </Suspense>

      <ContactShadows
        position={[0, -2.3, 0]}
        opacity={0.45}
        scale={10}
        blur={2.5}
        far={6}
      />

      <CameraActions />
      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.08}
        minDistance={2}
        maxDistance={14}
        target={[0, 0.6, 0]}
      />
    </Canvas>
  );
}
