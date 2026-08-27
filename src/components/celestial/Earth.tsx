import { useRef } from "react";
import { type ThreeEvent, useFrame } from "@react-three/fiber";
import {
  AdditiveBlending,
  BackSide,
  MathUtils,
  type Group,
  type Vector3Tuple,
} from "three";
import { setCanvasCursor } from "@/lib/three/pointer";
import { useEarthDayTexture } from "@/lib/three/textures";

interface EarthProps {
  position?: Vector3Tuple;
  radius?: number;
  rotationSpeed?: number;
  pointerRotationEnabled?: boolean;
  showAtmosphere?: boolean;
  onClick?: () => void;
}

interface DragState {
  active: boolean;
  pointerId: number;
  startX: number;
  startY: number;
  lastX: number;
  lastY: number;
  moved: boolean;
}

interface PointerCaptureTarget extends EventTarget {
  hasPointerCapture(pointerId: number): boolean;
  releasePointerCapture(pointerId: number): void;
  setPointerCapture(pointerId: number): void;
}

const DRAG_THRESHOLD = 4;
const DRAG_SENSITIVITY = 0.008;

export function Earth({
  position = [0, 0, 0],
  radius = 0.6,
  rotationSpeed = 0.12,
  pointerRotationEnabled = true,
  showAtmosphere = false,
  onClick,
}: EarthProps) {
  const earthRef = useRef<Group>(null);
  const earthTexture = useEarthDayTexture();
  const drag = useRef<DragState>({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    moved: false,
  });
  useFrame((_, delta) => {
    if (earthRef.current && !drag.current.active) {
      earthRef.current.rotation.y += delta * rotationSpeed;
    }
  });

  const handlePointerDown = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    event.nativeEvent.preventDefault();

    drag.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastY: event.clientY,
      moved: false,
    };

    (event.target as PointerCaptureTarget).setPointerCapture(event.pointerId);
    setCanvasCursor(event, "grabbing");
  };

  const handlePointerMove = (event: ThreeEvent<PointerEvent>) => {
    if (!drag.current.active || drag.current.pointerId !== event.pointerId) {
      return;
    }

    event.stopPropagation();
    event.nativeEvent.preventDefault();

    const distance = Math.hypot(
      event.clientX - drag.current.startX,
      event.clientY - drag.current.startY,
    );

    if (distance >= DRAG_THRESHOLD) {
      drag.current.moved = true;
    }

    if (drag.current.moved && earthRef.current) {
      const deltaX = event.clientX - drag.current.lastX;
      const deltaY = event.clientY - drag.current.lastY;

      earthRef.current.rotation.y += deltaX * DRAG_SENSITIVITY;
      earthRef.current.rotation.x = MathUtils.clamp(
        earthRef.current.rotation.x + deltaY * DRAG_SENSITIVITY,
        -Math.PI / 2,
        Math.PI / 2,
      );
    }

    drag.current.lastX = event.clientX;
    drag.current.lastY = event.clientY;
  };

  const finishDrag = (event: ThreeEvent<PointerEvent>) => {
    if (drag.current.pointerId !== event.pointerId) {
      return;
    }

    event.stopPropagation();
    drag.current.active = false;
    setCanvasCursor(event, "default");

    const target = event.target as PointerCaptureTarget;
    if (target.hasPointerCapture(event.pointerId)) {
      target.releasePointerCapture(event.pointerId);
    }
  };

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();

    if (!drag.current.moved) {
      onClick?.();
    }

    drag.current.moved = false;
  };

  return (
    <group position={position} rotation={[0, 0, -0.409]}>
      <group ref={earthRef}>
        <mesh
          onClick={pointerRotationEnabled ? handleClick : undefined}
          onPointerCancel={pointerRotationEnabled ? finishDrag : undefined}
          onPointerDown={
            pointerRotationEnabled ? handlePointerDown : undefined
          }
          onLostPointerCapture={
            pointerRotationEnabled
              ? (event) => {
                  drag.current.active = false;
                  setCanvasCursor(event, "default");
                }
              : undefined
          }
          onPointerMove={pointerRotationEnabled ? handlePointerMove : undefined}
          onPointerOut={
            pointerRotationEnabled
              ? (event) => {
                  if (!drag.current.active) {
                    setCanvasCursor(event, "default");
                  }
                }
              : undefined
          }
          onPointerOver={
            pointerRotationEnabled
              ? (event) =>
                  setCanvasCursor(
                    event,
                    drag.current.active ? "grabbing" : "grab",
                  )
              : undefined
          }
          onPointerUp={pointerRotationEnabled ? finishDrag : undefined}
        >
          <sphereGeometry args={[radius, 48, 48]} />
          <meshStandardMaterial
            map={earthTexture}
            roughness={0.72}
            metalness={0}
          />
        </mesh>
      </group>
      {showAtmosphere ? (
        <mesh scale={1.035}>
          <sphereGeometry args={[radius, 40, 40]} />
          <meshBasicMaterial
            blending={AdditiveBlending}
            color="#79bfff"
            depthWrite={false}
            opacity={0.045}
            side={BackSide}
            transparent
          />
        </mesh>
      ) : null}
    </group>
  );
}
