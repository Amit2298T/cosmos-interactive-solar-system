<div align="center">

# 🌌 COSMOS

### Interactive 3D Solar System Explorer

A cinematic, interactive Solar System experience built with **Next.js, TypeScript, React Three Fiber, Three.js, GSAP, and Tailwind CSS**.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=for-the-badge&logo=vercel)](https://cosmos-interactive-solar-system.vercel.app/)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-3D-000000?style=for-the-badge&logo=threedotjs)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=for-the-badge&logo=vercel)

</div>

---

## ✨ About

**COSMOS** is a portfolio-grade interactive 3D Solar System experience designed to combine cinematic presentation with scientifically inspired simulation.

The project allows users to explore the Sun, all eight planets, selected major moons, planetary motion, internal structure visualizations, and an interactive Solar System overview.

COSMOS focuses on:

- modern frontend engineering
- interactive 3D rendering
- scientific visualization
- responsive interaction
- cinematic animation
- performance-conscious WebGL development

> Real scientific values are stored separately from visual scale. Planet sizes, orbit distances, camera distances, and animation speeds are intentionally compressed so the Solar System remains readable and explorable.

---

## 🚀 Live Demo

### [cosmos-interactive-solar-system.vercel.app](https://cosmos-interactive-solar-system.vercel.app/)

---

## 📸 Screenshots

### 🌌 Solar System Overview

![COSMOS Solar System Overview](public/screenshots/overview.png)

### 🌍 Earth Surface View

![Earth Surface View](public/screenshots/earth.png)

### 🌙 Jupiter Moon System

![Jupiter Moon System](public/screenshots/jupiter.png)

### 🧬 Planet Structure View

![Jupiter Structure View](public/screenshots/structure.png)

---

## 🌍 Core Features

| Feature | Description |
|---|---|
| 🪐 **Interactive Solar System** | Explore the Sun and all eight planets in a fully interactive 3D environment |
| 🔄 **Planetary Orbits** | Planets continuously orbit the Sun using scientifically inspired relative speeds |
| 🌐 **Planet Self-Rotation** | Every planet rotates around its own axis |
| 📐 **Axial Tilt** | Approximate real axial tilt values are applied to each planet |
| ↩️ **Retrograde Rotation** | Venus and Uranus preserve their unusual rotation direction |
| 🎨 **Realistic Planet Textures** | Local 2K planetary textures replace simple fallback spheres |
| ☀️ **Sun-Based Lighting** | Planet illumination originates from the Sun |
| 💫 **Milky Way Environment** | A distant Milky Way texture and layered starfield provide depth |
| 🌙 **Major Moon Systems** | Selected major moons orbit their parent planets |
| ⏱️ **Simulation Controls** | Pause, 1×, 10×, and 100× simulation speeds |
| 🖱️ **Free Camera Exploration** | Rotate and zoom around the Solar System Overview |
| 🎯 **Reset View** | Restore the default Solar System camera position |
| 🎬 **Cinematic Journey** | GSAP-powered scroll journey from the Sun through the planetary system |
| 🌍 **Planet Detail Pages** | Dedicated routes for every planet |
| 🌙 **Moon System Mode** | Explore featured moons and their orbital paths |
| 🧬 **Structure Mode** | Interactive simplified 3D planetary cutaways |
| 📱 **Responsive Design** | Optimized for desktop, tablet, and mobile |
| ♿ **Reduced Motion** | Accessibility-aware motion handling |
| 🚫 **Custom 404** | Invalid planet routes use a custom COSMOS not-found experience |

---

## 🌙 Featured Moon Systems

COSMOS focuses on a curated set of important moons rather than rendering every known natural satellite.

| Planet | Featured Moons |
|---|---|
| Earth | Moon |
| Mars | Phobos, Deimos |
| Jupiter | Io, Europa, Ganymede, Callisto |
| Saturn | Titan, Enceladus |
| Uranus | Titania, Oberon |
| Neptune | Triton |

**Mercury and Venus have no natural moons.**

Earth's Moon uses a real texture map, while the remaining featured moons use lightweight material-based appearances designed to resemble their general visual character.

---

## 🔭 Planet Detail Modes

Each planet detail page supports multiple interactive viewing modes.

### Surface

The default mode.

Includes:

- realistic planet texture
- interactive 3D rotation
- zoom controls
- starfield
- planet-specific lighting
- atmosphere where applicable
- Saturn rings
- nearby contextual celestial bodies

### Moon System

Available for planets with featured moons.

Displays:

- parent planet
- important moons
- moon orbital paths
- moon orbital animation
- expanded camera framing

Mercury and Venus display no moon system because they have no natural satellites.

### Structure

A simplified 3D sectional model showing planetary interior regions.

#### Rocky planets

Mercury, Venus, Earth, and Mars use variations of:

- crust
- mantle
- metallic core
- inner / outer core where appropriate

#### Gas giants

Jupiter and Saturn use conceptual regions such as:

- atmosphere and clouds
- molecular hydrogen / helium envelope
- metallic hydrogen region
- dense core region

#### Ice giants

Uranus and Neptune use:

- atmosphere
- icy mantle
- rocky core

> These structure views are conceptual educational visualizations and are not intended to represent exact physical layer boundaries.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Framework | Next.js |
| UI Library | React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| 3D Rendering | Three.js |
| React 3D Layer | React Three Fiber |
| 3D Helpers | Drei |
| Animation | GSAP |
| Scroll Animation | ScrollTrigger |
| Deployment | Vercel |

---

## 🧠 Engineering Highlights

COSMOS was structured as a production-style frontend project instead of a single monolithic 3D scene.

Key engineering decisions include:

- typed planet data
- typed moon data
- typed planet-structure data
- scientific values separated from visual configuration
- reusable celestial components
- reusable moon-system components
- reusable structure visualization
- centralized texture path configuration
- local texture loading
- cached texture usage
- React Three Fiber ref-based animation
- no per-frame React state updates for simulation motion
- memoized geometry where practical
- compact-device performance optimizations
- reduced-motion accessibility
- statically generated planet routes

---

## 📐 Scientific Data vs Visual Scale

A literal-scale Solar System is impractical for a browser-based interactive experience.

If the Sun and planets were rendered at exact relative scale:

- Mercury would appear extremely small
- inner planets would be difficult to distinguish
- Neptune would be extremely far away
- moon systems would become nearly invisible

COSMOS therefore stores scientific values separately from presentation values.

### Scientific values include

- planet radius
- diameter
- mass
- gravity
- distance from the Sun
- orbital period
- rotation period
- axial tilt
- temperature
- moon orbital data

### Visual values include

- rendered sphere radius
- orbit radius
- moon orbit radius
- camera distance
- animation duration
- visual moon size

This preserves scientific relationships while keeping the experience usable.

---

## 🔄 Simulation System

### Planetary Orbits

Planet orbital movement is based on real orbital periods, then compressed into visually useful durations.

Inner planets orbit faster than outer planets.

### Planet Rotation

Planet self-rotation is derived from real rotation periods.

The system preserves unusual rotation behavior for:

- Venus
- Uranus

### Axial Tilt

Each planet uses its approximate real axial tilt.

Examples:

- Earth ≈ 23.4°
- Mars ≈ 25.2°
- Saturn ≈ 26.7°
- Uranus ≈ 97.8°

Saturn's rings inherit Saturn's axial orientation.

### Moon Motion

Featured moons orbit their parent planets.

The moon hierarchy allows moons to:

- follow the parent planet around the Sun
- orbit the parent planet independently
- avoid inheriting the planet surface's self-spin

---

## ⏱️ Simulation Controls

The Solar System Overview includes:

```text
Pause
1×
10×
100×
Reset View