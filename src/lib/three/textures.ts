import { useEffect, useState } from "react";
import { useTexture } from "@react-three/drei";
import { SRGBColorSpace, type Texture, TextureLoader } from "three";

export const CELESTIAL_TEXTURE_PATHS = {
  sun: {
    color: "/textures/sun/sun_color_2k.jpg",
  },
  earth: {
    day: "/textures/earth/earth_day_2k.jpg",
  },
} as const;

const AVAILABLE_COLOR_TEXTURES = new Set<string>([
  CELESTIAL_TEXTURE_PATHS.earth.day,
]);
const optionalTextureLoader = new TextureLoader();
const optionalTextureCache = new Map<string, Promise<Texture | null>>();

function configureColorTexture(texture: Texture) {
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
}

export function useEarthDayTexture() {
  return useTexture(
    CELESTIAL_TEXTURE_PATHS.earth.day,
    configureColorTexture,
  );
}

export function isVerifiedColorTexture(path?: string): path is string {
  return Boolean(path && AVAILABLE_COLOR_TEXTURES.has(path));
}

export function useVerifiedColorTexture(path: string) {
  return useTexture(path, configureColorTexture);
}

function loadOptionalColorTexture(path: string) {
  const cachedTexture = optionalTextureCache.get(path);

  if (cachedTexture) {
    return cachedTexture;
  }

  const texturePromise = new Promise<Texture | null>((resolve) => {
    optionalTextureLoader.load(
      path,
      (texture) => {
        configureColorTexture(texture);
        resolve(texture);
      },
      undefined,
      () => {
        optionalTextureCache.delete(path);
        resolve(null);
      },
    );
  });

  optionalTextureCache.set(path, texturePromise);
  return texturePromise;
}

export function useOptionalColorTexture(path?: string) {
  const [texture, setTexture] = useState<Texture | null>(null);

  useEffect(() => {
    if (!path || !AVAILABLE_COLOR_TEXTURES.has(path)) {
      return;
    }

    let isMounted = true;

    void loadOptionalColorTexture(path).then((loadedTexture) => {
      if (isMounted) {
        setTexture(loadedTexture);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [path]);

  return texture;
}
