export const CELESTIAL_TEXTURE_PATHS = {
  sun: {
    color: "/textures/sun/sun_color_2k.jpg",
  },
  mercury: {
    color: "/textures/mercury/mercury_color_2k.jpg",
  },
  venus: {
    surface: "/textures/venus/venus_color_2k.jpg",
    atmosphere: "/textures/venus/venus_atmosphere_2k.jpg",
  },
  earth: {
    day: "/textures/earth/earth_day_solar_scope_2k.jpg",
    nasaDay: "/textures/earth/earth_day_2k.jpg",
  },
  moon: {
    color: "/textures/moon/moon_color_2k.jpg",
  },
  mars: {
    color: "/textures/mars/mars_color_2k.jpg",
  },
  jupiter: {
    color: "/textures/jupiter/jupiter_color_2k.jpg",
  },
  saturn: {
    color: "/textures/saturn/saturn_color_2k.jpg",
    rings: "/textures/saturn/saturn_ring_2k.png",
  },
  uranus: {
    color: "/textures/uranus/uranus_color_2k.jpg",
  },
  neptune: {
    color: "/textures/neptune/neptune_color_2k.jpg",
  },
  space: {
    milkyWay: "/textures/space/milky_way_2k.jpg",
  },
} as const;

export const PLANET_PRIMARY_COLOR_TEXTURES = {
  mercury: CELESTIAL_TEXTURE_PATHS.mercury.color,
  venus: CELESTIAL_TEXTURE_PATHS.venus.atmosphere,
  earth: CELESTIAL_TEXTURE_PATHS.earth.day,
  mars: CELESTIAL_TEXTURE_PATHS.mars.color,
  jupiter: CELESTIAL_TEXTURE_PATHS.jupiter.color,
  saturn: CELESTIAL_TEXTURE_PATHS.saturn.color,
  uranus: CELESTIAL_TEXTURE_PATHS.uranus.color,
  neptune: CELESTIAL_TEXTURE_PATHS.neptune.color,
} as const;

export const MOON_COLOR_TEXTURES = {
  earthMoon: CELESTIAL_TEXTURE_PATHS.moon.color,
} as const;
