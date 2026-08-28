import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  AdditiveBlending,
  type Group,
  type ShaderMaterial,
  type Vector3Tuple,
} from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface SunProps {
  position?: Vector3Tuple;
  radius?: number;
  rotationSpeed?: number;
  lightIntensity?: number;
}

const SUN_VERTEX_SHADER = /* glsl */ `
  varying vec3 vObjectPosition;
  varying vec3 vViewNormal;
  varying vec3 vViewDirection;

  void main() {
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);

    vObjectPosition = normalize(position);
    vViewNormal = normalize(normalMatrix * normal);
    vViewDirection = normalize(-viewPosition.xyz);

    gl_Position = projectionMatrix * viewPosition;
  }
`;

const SUN_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uHighDetail;

  varying vec3 vObjectPosition;
  varying vec3 vViewNormal;
  varying vec3 vViewDirection;

  float hash31(vec3 point) {
    point = fract(point * 0.1031);
    point += dot(point, point.yzx + 33.33);
    return fract((point.x + point.y) * point.z);
  }

  float valueNoise(vec3 point) {
    vec3 cell = floor(point);
    vec3 local = fract(point);
    vec3 blend = local * local * (3.0 - 2.0 * local);

    float n000 = hash31(cell + vec3(0.0, 0.0, 0.0));
    float n100 = hash31(cell + vec3(1.0, 0.0, 0.0));
    float n010 = hash31(cell + vec3(0.0, 1.0, 0.0));
    float n110 = hash31(cell + vec3(1.0, 1.0, 0.0));
    float n001 = hash31(cell + vec3(0.0, 0.0, 1.0));
    float n101 = hash31(cell + vec3(1.0, 0.0, 1.0));
    float n011 = hash31(cell + vec3(0.0, 1.0, 1.0));
    float n111 = hash31(cell + vec3(1.0, 1.0, 1.0));

    float nearX0 = mix(n000, n100, blend.x);
    float nearX1 = mix(n010, n110, blend.x);
    float farX0 = mix(n001, n101, blend.x);
    float farX1 = mix(n011, n111, blend.x);

    return mix(
      mix(nearX0, nearX1, blend.y),
      mix(farX0, farX1, blend.y),
      blend.z
    );
  }

  float solarNoise(vec3 point) {
    float value = valueNoise(point) * 0.58;
    point = point * 2.03 + vec3(7.1, 3.4, 5.8);
    value += valueNoise(point) * 0.29;

    if (uHighDetail > 0.5) {
      point = point * 2.01 + vec3(2.7, 8.3, 1.9);
      value += valueNoise(point) * 0.13;
    }

    return value;
  }

  void main() {
    vec3 direction = normalize(vObjectPosition);
    vec3 drift = vec3(uTime * 0.19, -uTime * 0.13, uTime * 0.09);

    float broadFlow = solarNoise(direction * 3.15 + drift);
    float granulation = valueNoise(
      direction * 11.5 - drift * 1.35 + broadFlow * 1.2
    );
    float surface = broadFlow * 0.72 + granulation * 0.28;
    float hotspot = smoothstep(0.68, 0.88, surface);
    float darkRegion = smoothstep(0.16, 0.46, surface);

    vec3 deepOrange = vec3(0.72, 0.105, 0.012);
    vec3 solarOrange = vec3(1.0, 0.31, 0.035);
    vec3 solarGold = vec3(1.0, 0.64, 0.13);
    vec3 paleGold = vec3(1.0, 0.87, 0.43);

    vec3 color = mix(deepOrange, solarOrange, darkRegion);
    color = mix(color, solarGold, smoothstep(0.42, 0.72, surface));
    color = mix(color, paleGold, hotspot * 0.58);

    float limb = 1.0 - max(
      dot(normalize(vViewNormal), normalize(vViewDirection)),
      0.0
    );
    color += vec3(0.16, 0.055, 0.008) * smoothstep(0.35, 1.0, limb);

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function SunSurface({
  radius,
  reducedMotion,
}: {
  radius: number;
  reducedMotion: boolean;
}) {
  const shaderRef = useRef<ShaderMaterial>(null);
  const compact = useThree((state) => state.size.width < 1024);
  const surfaceSegments = compact ? 48 : 64;
  const glowSegments = compact ? 32 : 48;
  const shaderUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uHighDetail: { value: compact ? 0 : 1 },
    }),
    [compact],
  );

  useFrame((_, delta) => {
    if (shaderRef.current && !reducedMotion) {
      shaderRef.current.uniforms.uTime.value += Math.min(delta, 0.1) * 0.12;
    }
  });

  return (
    <>
      <mesh scale={0.997}>
        <sphereGeometry args={[radius, surfaceSegments, surfaceSegments]} />
        <meshStandardMaterial
          color="#d96821"
          emissive="#ff681c"
          emissiveIntensity={2.85}
          roughness={0.92}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[radius, surfaceSegments, surfaceSegments]} />
        <shaderMaterial
          ref={shaderRef}
          fragmentShader={SUN_FRAGMENT_SHADER}
          uniforms={shaderUniforms}
          vertexShader={SUN_VERTEX_SHADER}
        />
      </mesh>

      <mesh scale={1.035}>
        <sphereGeometry args={[radius, glowSegments, glowSegments]} />
        <meshBasicMaterial
          color="#ffb24f"
          transparent
          opacity={0.1}
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </mesh>

      <mesh scale={1.11}>
        <sphereGeometry args={[radius, 32, 32]} />
        <meshBasicMaterial
          color="#ff5f19"
          transparent
          opacity={0.052}
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </mesh>
    </>
  );
}

export function Sun({
  position = [0, 0, 0],
  radius = 1,
  rotationSpeed = 0.035,
  lightIntensity = 45,
}: SunProps) {
  const sunRef = useRef<Group>(null);
  const reducedMotion = useReducedMotion();

  useFrame((_, delta) => {
    if (sunRef.current && !reducedMotion) {
      sunRef.current.rotation.y += delta * rotationSpeed;
    }
  });

  return (
    <group ref={sunRef} position={position}>
      <SunSurface radius={radius} reducedMotion={reducedMotion} />
      {lightIntensity > 0 ? (
        <pointLight
          color="#ffd6a0"
          intensity={lightIntensity}
          distance={40}
          decay={2}
        />
      ) : null}
    </group>
  );
}
