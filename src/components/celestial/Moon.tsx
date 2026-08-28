import type { Object3D } from "three";
import { MOON_COLOR_TEXTURES } from "@/lib/three/texturePaths";
import { useVerifiedColorTexture } from "@/lib/three/textures";
import type { MoonData } from "@/types/moon";

interface MoonProps {
  moon: MoonData;
  visualScale?: number;
}

const IGNORE_RAYCAST: Object3D["raycast"] = () => {};

function TexturedMoonMaterial({
  roughness,
  texturePath,
}: {
  roughness: number;
  texturePath: string;
}) {
  const texture = useVerifiedColorTexture(texturePath);

  return (
    <meshStandardMaterial
      color="#ffffff"
      map={texture}
      metalness={0}
      roughness={roughness}
    />
  );
}

export function Moon({ moon, visualScale = 1 }: MoonProps) {
  const texturePath = moon.visual.textureKey
    ? MOON_COLOR_TEXTURES[moon.visual.textureKey]
    : null;

  return (
    <mesh raycast={IGNORE_RAYCAST} scale={visualScale}>
      <sphereGeometry args={[moon.visual.radius, 24, 24]} />
      {texturePath ? (
        <TexturedMoonMaterial
          roughness={moon.visual.roughness}
          texturePath={texturePath}
        />
      ) : (
        <meshStandardMaterial
          color={moon.visual.colorFallback}
          metalness={0}
          roughness={moon.visual.roughness}
        />
      )}
    </mesh>
  );
}
