import { useLayoutEffect, useRef } from "react";
import { DoubleSide, type RingGeometry } from "three";
import { useOptionalColorTexture } from "@/lib/three/textures";

interface SaturnRingsProps {
  planetRadius: number;
  texture?: string;
}

export function SaturnRings({
  planetRadius,
  texture: texturePath,
}: SaturnRingsProps) {
  const geometryRef = useRef<RingGeometry>(null);
  const ringTexture = useOptionalColorTexture(texturePath);
  const innerRadius = planetRadius * 1.25;
  const outerRadius = planetRadius * 2.2;

  useLayoutEffect(() => {
    const geometry = geometryRef.current;

    if (!geometry) {
      return;
    }

    const positions = geometry.attributes.position;
    const uvs = geometry.attributes.uv;

    for (let index = 0; index < positions.count; index += 1) {
      const radius = Math.hypot(positions.getX(index), positions.getY(index));
      const radialPosition = (radius - innerRadius) / (outerRadius - innerRadius);

      // The source image represents the full ring diameter. Sample its right
      // half from Saturn's center outward and wrap that strip around the ring.
      uvs.setXY(index, 0.5 + radialPosition * 0.5, 0.5);
    }

    uvs.needsUpdate = true;
  }, [innerRadius, outerRadius]);

  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <ringGeometry
        ref={geometryRef}
        args={[innerRadius, outerRadius, 96]}
      />
      <meshStandardMaterial
        alphaTest={ringTexture ? 0.03 : 0}
        color={ringTexture ? "#ffffff" : "#d7c49b"}
        depthWrite={false}
        map={ringTexture ?? undefined}
        metalness={0}
        opacity={ringTexture ? 0.86 : 0.56}
        roughness={0.9}
        side={DoubleSide}
        transparent
      />
    </mesh>
  );
}
