# 3D Developer Portfolio — Amit Singh

## Overview
A cinematic, scroll-driven 3D city portfolio with 8 immersive sections in a dark cyberpunk/neon developer aesthetic. Scrolling drives the camera down a neon-lit street through a dark urban environment, revealing content sections with frosted glass panels.

## Architecture
- **Frontend**: React + Vite + TailwindCSS v4 + Three.js ecosystem
- **Backend**: Express server (serves static frontend only — no API needed)
- **Type**: Static portfolio site — no database or dynamic API routes required
- **Scroll System**: Custom scroll store (`scrollStore.ts`) bridges HTML scroll (800vh) to 3D camera (8 waypoints)

## Key Technologies
- React 19, Vite 7, TypeScript
- Three.js, @react-three/fiber, @react-three/drei, @react-three/postprocessing
- Framer Motion for UI animations + AnimatePresence for section transitions
- TailwindCSS v4 with dark neon theme: bg hsl(220,18%,10%) / #141822, primary green #00ff88, secondary purple #8b5cf6, accent amber #f59e0b, sky #38bdf8, pink #f472b6
- Orbitron (display) + Inter (body) fonts

## Design Theme
- **Dark developer cityscape** — dark buildings (#0e1218 to #1a1e28), neon accent colors on rooftops/windows/billboards, fog #0f1319
- **Frosted glass panels** — bg-white/[0.05] with backdrop-blur, white/[0.08] borders, dark shadows
- **Neon accents** — primary green (#00ff88), purple (#8b5cf6), sky blue (#38bdf8), pink (#f472b6), amber (#f59e0b)
- **MiniMap** — dark background (rgba(14,18,24,0.85)), green camera dot/cone
- **Bloom** — luminanceThreshold 0.6, intensity 0.4 for neon glow effect

## File Structure
- `client/src/pages/Home.tsx` — Main page with Canvas + Overlay + WebGL fallback + themed loading screen (#0d1117 bg)
- `client/src/components/Scene.tsx` — 3D dark city environment (26 buildings, street, sidewalks, 20 lights, 7 billboards, 7 cursor-reactive floating geos, 12 ambient drifting motes, 18 skyline silhouettes, 8-waypoint scroll camera, bloom)
- `client/src/components/Overlay.tsx` — 8-section scroll-driven UI with side nav + progress bar + dark glass-interactive panels + 12 skill icon tiles with playful click animations
- `client/src/components/MiniMap.tsx` — Top-down 2D canvas mini-map showing city layout, camera position dot, and FOV cone (dark theme)
- `client/src/lib/scrollStore.ts` — Shared scroll progress + pointer state between DOM and Three.js
- `client/src/index.css` — Design system tokens (dark mode), interaction classes (glass-interactive, btn-glow, tag-hover)
- `server/` — Express server for serving the app

## Sections (8 total)
1. **Hero** — Name, title, GitHub/LinkedIn links, scroll hint
2. **About** — Professional summary from resume, stats (3+ yrs, 10+ projects, 90%+ CSAT)
3. **Selected Work** — 4 project cards (3D Portfolio, Bernardino Martin HVAC & Solar, Edu Centre LMS, Tranquil Shelters)
4. **Stack** — 12 skills with SVG icons (Python, JS, SQL, React, Node, MongoDB, REST, Tailwind, Three.js, TS, Django, Git) + 3 capability cards + playful click animations
5. **Lab** — 3 creative experiments (particles, shaders, physics)
6. **Journey** — Year-wise career timeline (no org names): 2024-Present Escalation Engineer, 2022-23 Project Lead, 2021-22 Frontend Dev & Python Lead, 2019-23 B.Tech CS
7. **Exploring** — 4 items (Snowflake, Azure AZ-900, Automation, Selenium) with progress bars
8. **Connect** — Email (amitschouhan118@gmail.com), GitHub, LinkedIn links

## Contact Info
- Email: amitschouhan118@gmail.com
- GitHub: https://github.com/iamitsinghchouhan
- LinkedIn: https://www.linkedin.com/in/theamitchouhan/

## Camera Path
8 waypoints zigzagging through the city: forward → left → right → left → right → left → center → deep forward. Each section gets a unique camera perspective.

## Section Thresholds
0%, 8%, 20%, 34%, 48%, 62%, 76%, 88% — mapped from scroll progress [0, 1]
