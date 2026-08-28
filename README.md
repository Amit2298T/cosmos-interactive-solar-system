COSMOS — Interactive Solar System Explorer

COSMOS is a cinematic, interactive 3D Solar System experience built with Next.js, TypeScript, React Three Fiber, Three.js, GSAP, and Tailwind CSS.

It combines scientifically inspired data with visually scaled 3D presentation so users can explore the Solar System without sacrificing readability or performance.

Live Demo

Live: https://cosmos-interactive-solar-system.vercel.app/

Overview

COSMOS was built as a portfolio-grade interactive web experience focused on modern frontend engineering, 3D rendering, motion design, responsive interaction, and scientific visualization.

The project includes a cinematic landing page, an animated Solar System journey, an interactive Overview mode, realistic planet textures, major moon systems, simulation controls, detailed planet pages, and simplified 3D internal-structure visualizations.

Scientific values and visual scale are intentionally separated. Real planetary data is preserved in the data layer, while object sizes and orbit distances are visually scaled so the experience remains usable.

Features

Interactive 3D Solar System

All 8 planets plus the Sun

Planetary orbital motion around the Sun

Planet self-rotation

Axial tilt

Retrograde rotation for Venus and Uranus

Realistic planet textures

Textured Saturn rings

Sun-based directional illumination

Milky Way environment background

Sparse procedural starfield

Major moon systems

Moon orbital motion around parent planets

Simulation speed controls

Pause / 1× / 10× / 100× simulation modes

Free-hand Solar System camera rotation

Controlled zoom

Reset View

Cinematic GSAP scroll journey

Interactive Solar System Overview

Surface / Moon System / Structure detail modes

Simplified 3D planetary structure cutaways

Responsive desktop, tablet, and mobile layouts

Touch interaction support

Reduced-motion accessibility support

Custom 404 page

Static production build optimized for Vercel

Major Moons Included

Earth

Moon

Mars

Phobos

Deimos

Jupiter

Io

Europa

Ganymede

Callisto

Saturn

Titan

Enceladus

Uranus

Titania

Oberon

Neptune

Triton

Mercury and Venus have no natural moons.

Planet Detail Modes

Each planet detail page supports up to three interactive viewing modes.

Surface

Displays the textured 3D planet with the current lighting, atmosphere/rings where applicable, nearby contextual bodies, starfield, and interactive camera controls.

Moon System

Displays the planet with its featured moon system and orbital paths.

Mercury and Venus show no moon system because they have no natural satellites.

Structure

Displays a simplified 3D sectional model of the planet's internal structure.

Rocky planets use crust, mantle, and core-based models.

Gas giants use simplified atmospheric, hydrogen-envelope, metallic-hydrogen, and dense-core regions.

Ice giants use atmosphere, icy mantle, and rocky-core regions.

These internal structures are conceptual visualizations rather than exact physical boundary models.

Tech Stack

Framework

Next.js

React

TypeScript

Styling

Tailwind CSS

3D

Three.js

React Three Fiber

Drei

Animation

GSAP

ScrollTrigger

Deployment

Vercel

Architecture

src/
├── app/
│   ├── planets/[slug]/
│   ├── star/sun/
│   └── ...
├── components/
│   ├── celestial/
│   ├── planet/
│   ├── solar-system/
│   └── ui/
├── data/
│   ├── planets.ts
│   ├── moons.ts
│   ├── planetStructures.ts
│   └── ...
├── hooks/
├── lib/
│   ├── animations/
│   └── three/
└── types/

Scientific Data vs Visual Scale

COSMOS does not use literal astronomical scale for rendering.

Actual planet radii, orbital periods, rotation periods, distances, temperatures, masses, gravity, and moon data are stored separately from the 3D visual configuration.

Visual values such as planet radius, orbit radius, moon orbit radius, animation duration, and camera distance are intentionally compressed or scaled for readability.

Simulation

Planet Orbits

Planet orbital motion is derived from real orbital periods, then compressed into visually useful animation durations.

Planet Rotation

Self-rotation is based on each planet's rotation period. Venus and Uranus preserve their unusual retrograde rotational behavior.

Axial Tilt

Planet meshes use their approximate real axial tilt values. Saturn's rings inherit Saturn's axial orientation.

Moon Motion

Featured moons orbit their parent planets while also inheriting the parent planet's translation around the Sun.

Performance

Performance-focused choices include:

local 2K texture assets

controlled device pixel ratio

reduced star counts on compact devices

lightweight moon materials

no heavy post-processing pipeline

memoized geometry where appropriate

direct ref-based Three.js animation

no per-frame React state updates

reduced-motion support

static generation for planet pages

Routes

/
/?mode=overview
/star/sun
/planets/mercury
/planets/venus
/planets/earth
/planets/mars
/planets/jupiter
/planets/saturn
/planets/uranus
/planets/neptune

Run Locally

npm install
npm run dev

Open:

http://localhost:3000

Production Validation

npm run lint
npx tsc --noEmit
npm run build

Screenshots

Recommended paths:

public/screenshots/
├── hero.png
├── overview.png
├── journey.png
├── earth-surface.png
├── jupiter-moons.png
├── structure-view.png
└── mobile.png

Hero



Solar System Overview



Planet Detail



Moon System



Structure Mode



Mobile



Asset & Scientific Credits

Key visual/reference sources include:

Solar System Scope texture resources

NASA planetary imagery and educational resources

NASA Earth Observatory / Blue Marble imagery

NASA / Solar Dynamics Observatory references for the Sun

The Sun's visible surface is rendered procedurally in the application rather than using the downloaded flat solar image as a sphere texture.

Please retain attribution for third-party texture assets according to the source terms under which they were downloaded.

Deployment

https://cosmos-interactive-solar-system.vercel.app/

Author

Amit Thombare

Full-stack developer focused on JavaScript, TypeScript, React, Next.js, Node.js, SQL, and interactive web experiences.

Built as a portfolio project to explore modern 3D web development, scientific visualization, responsive interaction, and production-ready frontend architecture.