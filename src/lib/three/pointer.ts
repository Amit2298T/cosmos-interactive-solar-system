import type { ThreeEvent } from "@react-three/fiber";

export type CanvasCursor = "default" | "grab" | "grabbing" | "pointer";

export function setCanvasCursor(
  event: ThreeEvent<PointerEvent>,
  cursor: CanvasCursor,
) {
  const target = event.nativeEvent.target;

  if (target instanceof HTMLElement) {
    target.style.cursor = cursor;
  }
}
