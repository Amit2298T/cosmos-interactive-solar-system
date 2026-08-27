import { DoubleSide } from "three";
import { useOptionalColorTexture } from "@/lib/three/textures";

interface SaturnRingsProps {
  planetRadius: number;
  texture?: string;
}

export function SaturnRings({
  planetRadius,
  texture: texturePath,
}: SaturnRingsProps) {
  const ringTexture = useOptionalColorTexture(texturePath);

  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <ringGeometry
        args={[planetRadius * 1.25, planetRadius * 2.2, 96]}
      />
      <meshStandardMaterial
        alphaMap={ringTexture ?? undefined}
        color={ringTexture ? "#ffffff" : "#d7c49b"}
        depthWrite={false}
        map={ringTexture ?? undefined}
        metalness={0}
        opacity={ringTexture ? 0.92 : 0.56}
        roughness={0.9}
        side={DoubleSide}
        transparent
      />
    </mesh>
  );
}
