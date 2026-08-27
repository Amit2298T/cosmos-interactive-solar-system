import { Stars } from "@react-three/drei";
import { useThree } from "@react-three/fiber";

const STARFIELD_RADIUS = 16;
const STARFIELD_DEPTH = 8;

export function SpaceStarfield() {
  const compact = useThree((state) => state.size.width < 1024);

  return (
    <Stars
      radius={STARFIELD_RADIUS}
      depth={STARFIELD_DEPTH}
      count={compact ? 160 : 320}
      factor={1.25}
      saturation={0}
      fade
      speed={0}
    />
  );
}
