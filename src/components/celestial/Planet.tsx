import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import {
  AdditiveBlending,
  MathUtils,
  type Group,
  type Vector3Tuple,
} from "three";
import { SaturnRings } from "@/components/celestial/SaturnRings";
import { setCanvasCursor } from "@/lib/three/pointer";
import {
  isVerifiedColorTexture,
  useVerifiedColorTexture,
} from "@/lib/three/textures";
import type { CelestialBody } from "@/types/celestial";

interface PlanetProps {
  planet: CelestialBody;
  position?: Vector3Tuple;
  visualScale?: number;
  autoRotate?: boolean;
  rotationSpeed?: number;
  selected?: boolean;
  onHover?: (planet: CelestialBody | null) => void;
  onSelect?: (planet: CelestialBody) => void;
}

interface FallbackMaterial {
  roughness: number;
  emissive: string;
  emissiveIntensity: number;
}

const DEFAULT_FALLBACK_MATERIAL: FallbackMaterial = {
  roughness: 0.82,
  emissive: "#050609",
  emissiveIntensity: 0.01,
};
const CLICK_DRAG_THRESHOLD_PX = 4;

const FALLBACK_MATERIALS: Partial<Record<string, FallbackMaterial>> = {
  mercury: { roughness: 0.96, emissive: "#1a1816", emissiveIntensity: 0.02 },
  venus: { roughness: 0.9, emissive: "#24180e", emissiveIntensity: 0.025 },
  mars: { roughness: 0.94, emissive: "#24100a", emissiveIntensity: 0.02 },
  jupiter: { roughness: 0.72, emissive: "#241b15", emissiveIntensity: 0.025 },
  saturn: { roughness: 0.75, emissive: "#211c13", emissiveIntensity: 0.025 },
  uranus: { roughness: 0.64, emissive: "#102d33", emissiveIntensity: 0.045 },
  neptune: { roughness: 0.68, emissive: "#0b173c", emissiveIntensity: 0.05 },
};

function VerifiedPlanetMaterial({ path }: { path: string }) {
  const texture = useVerifiedColorTexture(path);

  return (
    <meshStandardMaterial
      color="#ffffff"
      map={texture}
      metalness={0}
      roughness={0.78}
    />
  );
}

export function Planet({
  planet,
  position = [0, 0, 0],
  visualScale = 1,
  autoRotate = true,
  rotationSpeed = planet.visual.rotationSpeed,
  selected = false,
  onHover,
  onSelect,
}: PlanetProps) {
  const planetRef = useRef<Group>(null);
  const [isHovered, setIsHovered] = useState(false);
  const texturePath = planet.visual.texture;
  const verifiedTexturePath = isVerifiedColorTexture(texturePath)
    ? texturePath
    : null;
  const fallbackMaterial =
    FALLBACK_MATERIALS[planet.id] ?? DEFAULT_FALLBACK_MATERIAL;
  const emphasisScale = selected ? 1.24 : isHovered ? 1.1 : 1;

  useFrame((_, delta) => {
    if (planetRef.current && autoRotate && rotationSpeed !== 0) {
      planetRef.current.rotation.y += delta * rotationSpeed;
    }
  });

  return (
    <group
      position={position}
      rotation={[0, 0, MathUtils.degToRad(-planet.visual.axialTiltDeg)]}
      scale={visualScale * emphasisScale}
    >
      <group ref={planetRef}>
        <mesh
          onClick={(event) => {
            event.stopPropagation();

            if (event.delta <= CLICK_DRAG_THRESHOLD_PX) {
              onSelect?.(planet);
            }
          }}
          onPointerOut={(event) => {
            setIsHovered(false);
            setCanvasCursor(event, "default");
            onHover?.(null);
          }}
          onPointerOver={(event) => {
            event.stopPropagation();
            setIsHovered(true);
            setCanvasCursor(event, "pointer");
            onHover?.(planet);
          }}
        >
          <sphereGeometry args={[planet.visual.radius, 40, 40]} />
          {verifiedTexturePath ? (
            <VerifiedPlanetMaterial path={verifiedTexturePath} />
          ) : (
            <meshStandardMaterial
              color={planet.visual.colorFallback}
              emissive={fallbackMaterial.emissive}
              emissiveIntensity={fallbackMaterial.emissiveIntensity}
              metalness={0}
              roughness={fallbackMaterial.roughness}
            />
          )}
        </mesh>
      </group>

      {planet.visual.hasRings ? (
        <SaturnRings
          planetRadius={planet.visual.radius}
          texture={planet.visual.ringTexture}
        />
      ) : null}

      <mesh scale={1.2} visible={selected}>
        <sphereGeometry args={[planet.visual.radius, 24, 24]} />
        <meshBasicMaterial
          blending={AdditiveBlending}
          color="#79cfff"
          depthWrite={false}
          opacity={0.2}
          transparent
        />
      </mesh>
    </group>
  );
}
