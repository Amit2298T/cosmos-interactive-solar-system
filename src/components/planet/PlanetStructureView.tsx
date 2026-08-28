import { useEffect, useMemo } from "react";
import {
  BufferGeometry,
  DoubleSide,
  Float32BufferAttribute,
  FrontSide,
  type Side,
} from "three";
import type {
  PlanetStructureData,
  PlanetStructureLayer,
} from "@/types/planetStructure";

interface PlanetStructureViewProps {
  radius: number;
  structure: PlanetStructureData;
}

const CUT_START_AZIMUTH = (Math.PI * 3) / 4;
const RETAINED_AZIMUTH = (Math.PI * 3) / 2;
const CUT_END_AZIMUTH = CUT_START_AZIMUTH + RETAINED_AZIMUTH;

function LayerMaterial({
  layer,
  side = FrontSide,
}: {
  layer: PlanetStructureLayer;
  side?: Side;
}) {
  const opacity = layer.opacity ?? 1;

  return (
    <meshStandardMaterial
      color={layer.color}
      depthWrite={opacity === 1}
      emissive={layer.emissive ?? "#000000"}
      emissiveIntensity={layer.emissiveIntensity ?? 0}
      metalness={layer.metalness ?? 0}
      opacity={opacity}
      roughness={layer.roughness}
      side={side}
      transparent={opacity < 1}
    />
  );
}

function createRadialSectionGeometry(
  innerRadius: number,
  outerRadius: number,
  azimuth: number,
  segments = 48,
) {
  const positions: number[] = [];
  const indices: number[] = [];

  for (let index = 0; index <= segments; index += 1) {
    const polarAngle = (index / segments) * Math.PI;
    const sinPolar = Math.sin(polarAngle);
    const cosPolar = Math.cos(polarAngle);
    const cosAzimuth = Math.cos(azimuth);
    const sinAzimuth = Math.sin(azimuth);

    for (const radialDistance of [outerRadius, innerRadius]) {
      positions.push(
        -radialDistance * cosAzimuth * sinPolar,
        radialDistance * cosPolar,
        radialDistance * sinAzimuth * sinPolar,
      );
    }
  }

  for (let index = 0; index < segments; index += 1) {
    const outer = index * 2;
    const inner = outer + 1;
    const nextOuter = outer + 2;
    const nextInner = outer + 3;

    indices.push(outer, nextOuter, inner, nextOuter, nextInner, inner);
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();

  return geometry;
}

function CutawayShellLayer({
  innerRadius,
  layer,
  outerRadius,
}: {
  innerRadius: number;
  layer: PlanetStructureLayer;
  outerRadius: number;
}) {
  const sphericalSurfaceArgs = useMemo(
    () =>
      [
        outerRadius,
        64,
        40,
        CUT_START_AZIMUTH,
        RETAINED_AZIMUTH,
        0,
        Math.PI,
      ] as const,
    [outerRadius],
  );
  const startFaceGeometry = useMemo(
    () =>
      createRadialSectionGeometry(
        innerRadius,
        outerRadius,
        CUT_START_AZIMUTH,
      ),
    [innerRadius, outerRadius],
  );
  const endFaceGeometry = useMemo(
    () =>
      createRadialSectionGeometry(
        innerRadius,
        outerRadius,
        CUT_END_AZIMUTH,
      ),
    [innerRadius, outerRadius],
  );

  useEffect(
    () => () => {
      startFaceGeometry.dispose();
      endFaceGeometry.dispose();
    },
    [endFaceGeometry, startFaceGeometry],
  );

  return (
    <group>
      <mesh>
        <sphereGeometry args={sphericalSurfaceArgs} />
        <LayerMaterial layer={layer} />
      </mesh>
      <mesh geometry={startFaceGeometry}>
        <LayerMaterial layer={layer} side={DoubleSide} />
      </mesh>
      <mesh geometry={endFaceGeometry}>
        <LayerMaterial layer={layer} side={DoubleSide} />
      </mesh>
    </group>
  );
}

function VolumetricCore({
  layer,
  radius,
}: {
  layer: PlanetStructureLayer;
  radius: number;
}) {
  const geometryArgs = useMemo(
    () => [radius, 48, 32] as const,
    [radius],
  );

  return (
    <mesh>
      <sphereGeometry args={geometryArgs} />
      <LayerMaterial layer={layer} />
    </mesh>
  );
}

export function PlanetStructureView({
  radius,
  structure,
}: PlanetStructureViewProps) {
  const coreLayer = structure.layers.at(-1);

  if (!coreLayer) {
    return null;
  }

  return (
    <group rotation={[0, -0.08, 0]}>
      {structure.layers.slice(0, -1).map((layer, index) => {
        const nextLayer = structure.layers[index + 1];

        if (!nextLayer) {
          return null;
        }

        return (
          <CutawayShellLayer
            innerRadius={radius * nextLayer.relativeRadius}
            key={layer.id}
            layer={layer}
            outerRadius={radius * layer.relativeRadius}
          />
        );
      })}

      <VolumetricCore
        layer={coreLayer}
        radius={radius * coreLayer.relativeRadius}
      />
    </group>
  );
}
