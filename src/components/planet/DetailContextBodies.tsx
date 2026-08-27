"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { type ThreeEvent, useThree } from "@react-three/fiber";
import {
  AdditiveBlending,
  DoubleSide,
  type Object3D,
} from "three";
import {
  getDetailContextBodyIds,
  getDetailContextSlots,
  type DetailContextBodyId,
  type DetailContextSlot,
} from "@/data/detailContext";
import { PLANETS } from "@/data/planets";
import { setCanvasCursor } from "@/lib/three/pointer";
import type { CelestialBody } from "@/types/celestial";

interface DetailContextBodiesProps {
  onInteractionChange?: (active: boolean) => void;
  selectedPlanet: CelestialBody;
  selectedRadius: number;
}

const CONTEXT_RADIUS_RATIO = {
  mercury: 0.24,
  venus: 0.32,
  earth: 0.34,
  mars: 0.27,
  jupiter: 0.5,
  saturn: 0.45,
  uranus: 0.38,
  neptune: 0.37,
} as const;

const IGNORE_RAYCAST: Object3D["raycast"] = () => {};

function resolveContextHref(bodyId: DetailContextBodyId) {
  if (bodyId === "sun") {
    return "/star/sun";
  }

  const planet = PLANETS.find((candidate) => candidate.id === bodyId);
  return planet ? `/planets/${planet.slug}` : null;
}

interface ContextBodyInteractionProps {
  bodyId: DetailContextBodyId;
  children: (hovered: boolean) => ReactNode;
  hitRadius: number;
  onInteractionChange?: (active: boolean) => void;
  slot: DetailContextSlot;
}

function ContextBodyInteraction({
  bodyId,
  children,
  hitRadius,
  onInteractionChange,
  slot,
}: ContextBodyInteractionProps) {
  const [hovered, setHovered] = useState(false);
  const router = useRouter();
  const href = resolveContextHref(bodyId);

  const stopControlInteraction = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    event.nativeEvent.stopImmediatePropagation();
    onInteractionChange?.(true);
  };

  return (
    <group
      position={slot.position}
      scale={hovered ? 1.08 : 1}
      onClick={(event) => {
        event.stopPropagation();
        event.nativeEvent.stopImmediatePropagation();

        if (href) {
          router.push(href);
        }
      }}
      onPointerDown={stopControlInteraction}
      onPointerOut={(event) => {
        event.stopPropagation();
        setHovered(false);
        setCanvasCursor(event, "default");
        onInteractionChange?.(false);
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
        setCanvasCursor(event, "pointer");
        onInteractionChange?.(true);
      }}
      onPointerUp={(event) => {
        event.stopPropagation();
        event.nativeEvent.stopImmediatePropagation();
        onInteractionChange?.(false);
      }}
    >
      {children(hovered)}
      <mesh>
        <sphereGeometry args={[hitRadius, 12, 12]} />
        <meshBasicMaterial
          colorWrite={false}
          depthWrite={false}
          opacity={0}
          transparent
        />
      </mesh>
    </group>
  );
}

function DistantSun({
  onInteractionChange,
  slot,
}: {
  onInteractionChange?: (active: boolean) => void;
  slot: DetailContextSlot;
}) {
  const radius = 0.42 * slot.scale;

  return (
    <ContextBodyInteraction
      bodyId="sun"
      hitRadius={radius * 1.3}
      onInteractionChange={onInteractionChange}
      slot={slot}
    >
      {(hovered) => (
        <>
          <mesh raycast={IGNORE_RAYCAST}>
            <sphereGeometry args={[radius, 24, 24]} />
            <meshBasicMaterial
              color="#f28a2c"
              opacity={hovered ? 0.82 : 0.72}
              transparent
            />
          </mesh>
          <mesh raycast={IGNORE_RAYCAST} scale={1.65}>
            <sphereGeometry args={[radius, 16, 16]} />
            <meshBasicMaterial
              blending={AdditiveBlending}
              color="#ff9d38"
              depthWrite={false}
              opacity={hovered ? 0.15 : 0.1}
              transparent
            />
          </mesh>
        </>
      )}
    </ContextBodyInteraction>
  );
}

function DistantPlanet({
  bodyId,
  onInteractionChange,
  slot,
}: {
  bodyId: Exclude<DetailContextBodyId, "sun">;
  onInteractionChange?: (active: boolean) => void;
  slot: DetailContextSlot;
}) {
  const planet = PLANETS.find((candidate) => candidate.id === bodyId);

  if (!planet) {
    return null;
  }

  const radius = CONTEXT_RADIUS_RATIO[bodyId] * slot.scale;
  const hasRings =
    "hasRings" in planet.visual && planet.visual.hasRings;

  return (
    <ContextBodyInteraction
      bodyId={bodyId}
      hitRadius={radius * (hasRings ? 2.1 : 1.35)}
      onInteractionChange={onInteractionChange}
      slot={slot}
    >
      {(hovered) => (
        <>
          <mesh raycast={IGNORE_RAYCAST}>
            <sphereGeometry args={[radius, 20, 20]} />
            <meshBasicMaterial
              color={planet.visual.colorFallback}
              depthWrite={false}
              opacity={hovered ? 0.68 : 0.56}
              transparent
            />
          </mesh>
          {hasRings ? (
            <mesh
              raycast={IGNORE_RAYCAST}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <ringGeometry args={[radius * 1.3, radius * 2.1, 32]} />
              <meshBasicMaterial
                color="#c7b58f"
                depthWrite={false}
                opacity={hovered ? 0.4 : 0.3}
                side={DoubleSide}
                transparent
              />
            </mesh>
          ) : null}
        </>
      )}
    </ContextBodyInteraction>
  );
}

export function DetailContextBodies({
  onInteractionChange,
  selectedPlanet,
  selectedRadius,
}: DetailContextBodiesProps) {
  const compact = useThree((state) => state.size.width < 640);
  const bodyIds = getDetailContextBodyIds(selectedPlanet.id);
  const slots = getDetailContextSlots(selectedPlanet.id, compact);

  return (
    <group scale={selectedRadius}>
      {bodyIds.map((bodyId, index) => {
        const slot = slots[index];

        if (!slot) {
          return null;
        }

        return bodyId === "sun" ? (
          <DistantSun
            key={bodyId}
            onInteractionChange={onInteractionChange}
            slot={slot}
          />
        ) : (
          <DistantPlanet
            bodyId={bodyId}
            key={bodyId}
            onInteractionChange={onInteractionChange}
            slot={slot}
          />
        );
      })}
    </group>
  );
}
