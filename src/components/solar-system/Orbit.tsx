import { useMemo } from "react";
import { Line } from "@react-three/drei";
import type { Object3D, Vector3Tuple } from "three";

interface OrbitProps {
  radius: number;
  center?: Vector3Tuple;
  opacity?: number;
  segments?: number;
  lineWidth?: number;
  interactive?: boolean;
}

const IGNORE_RAYCAST: Object3D["raycast"] = () => {};

export function Orbit({
  radius,
  center = [0, 0, 0],
  opacity = 0.16,
  segments = 96,
  lineWidth = 0.55,
  interactive = true,
}: OrbitProps) {
  const points = useMemo(
    () =>
      Array.from({ length: segments + 1 }, (_, index) => {
        const angle = (index / segments) * Math.PI * 2;
        return [
          Math.cos(angle) * radius,
          0,
          Math.sin(angle) * radius,
        ] as Vector3Tuple;
      }),
    [radius, segments],
  );

  return (
    <Line
      color="#7793aa"
      depthWrite={false}
      lineWidth={lineWidth}
      opacity={opacity}
      points={points}
      position={center}
      raycast={interactive ? undefined : IGNORE_RAYCAST}
      transparent
    />
  );
}
