import { useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { getRawScrollProgress } from '@/lib/scrollStore';

const CAMERA_PATH = [
  { px: 0, pz: 22, lx: 0, lz: -20 },
  { px: -2, pz: 6, lx: -4, lz: -15 },
  { px: 2, pz: -6, lx: 4, lz: -25 },
  { px: -1, pz: -18, lx: -3, lz: -35 },
  { px: 3, pz: -30, lx: 5, lz: -48 },
  { px: -2, pz: -42, lx: -4, lz: -60 },
  { px: 1, pz: -54, lx: 2, lz: -72 },
  { px: 0, pz: -66, lx: 0, lz: -90 },
];

const BUILDINGS = [
  { x: -10, z: 18, w: 4, d: 4 }, { x: -9, z: 10, w: 3.5, d: 3 }, { x: -11, z: 2, w: 5, d: 4 },
  { x: -9, z: -6, w: 3, d: 3 }, { x: -10.5, z: -14, w: 4.5, d: 4 }, { x: -9, z: -22, w: 3.5, d: 3.5 },
  { x: -11, z: -30, w: 5, d: 4 }, { x: -9.5, z: -38, w: 4, d: 3 }, { x: -10, z: -46, w: 4.5, d: 4 },
  { x: -9, z: -54, w: 3.5, d: 3 }, { x: -11, z: -62, w: 5, d: 4 }, { x: -9.5, z: -70, w: 4, d: 3.5 },
  { x: -10.5, z: -78, w: 5, d: 4 },
  { x: 10, z: 20, w: 4, d: 4 }, { x: 9, z: 12, w: 3, d: 3 }, { x: 11, z: 4, w: 5, d: 4.5 },
  { x: 9.5, z: -4, w: 3.5, d: 3 }, { x: 10.5, z: -12, w: 4.5, d: 4 }, { x: 9, z: -20, w: 3, d: 3 },
  { x: 11, z: -28, w: 5, d: 4 }, { x: 10, z: -36, w: 4, d: 3.5 }, { x: 9, z: -44, w: 3.5, d: 3 },
  { x: 11, z: -52, w: 5, d: 4 }, { x: 10.5, z: -60, w: 4, d: 3.5 }, { x: 9, z: -68, w: 3.5, d: 3 },
  { x: 11, z: -76, w: 5, d: 4 },
];

const SKYLINE = [
  { x: -22, z: -30, w: 3 }, { x: -25, z: -10, w: 4 }, { x: -20, z: -50, w: 5 },
  { x: 22, z: -25, w: 3.5 }, { x: 25, z: -5, w: 4 }, { x: 20, z: -45, w: 5 },
  { x: -18, z: -60, w: 6 }, { x: 18, z: -55, w: 5.5 }, { x: -22, z: -85, w: 5 }, { x: 22, z: -80, w: 4 },
];

const MAP_W = 140;
const MAP_H = 200;

const WORLD_X_MIN = -32;
const WORLD_X_MAX = 32;
const WORLD_Z_MIN = -95;
const WORLD_Z_MAX = 35;

function worldToMap(wx: number, wz: number): [number, number] {
  const mx = ((wx - WORLD_X_MIN) / (WORLD_X_MAX - WORLD_X_MIN)) * MAP_W;
  const my = ((WORLD_Z_MAX - wz) / (WORLD_Z_MAX - WORLD_Z_MIN)) * MAP_H;
  return [mx, my];
}

function lerpCameraPath(progress: number) {
  const segments = CAMERA_PATH.length - 1;
  const raw = progress * segments;
  const idx = Math.min(Math.floor(raw), segments - 1);
  const t = raw - idx;
  const ease = t * t * t * (t * (t * 6 - 15) + 10);
  const from = CAMERA_PATH[idx];
  const to = CAMERA_PATH[idx + 1];
  return {
    px: from.px + (to.px - from.px) * ease,
    pz: from.pz + (to.pz - from.pz) * ease,
    lx: from.lx + (to.lx - from.lx) * ease,
    lz: from.lz + (to.lz - from.lz) * ease,
  };
}

export default function MiniMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio, 2) : 1;

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = MAP_W * dpr;
    const h = MAP_H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.clearRect(0, 0, MAP_W, MAP_H);

    ctx.fillStyle = 'rgba(14, 18, 24, 0.85)';
    ctx.fillRect(0, 0, MAP_W, MAP_H);

    const [sx1] = worldToMap(-6, 0);
    const [sx2] = worldToMap(6, 0);
    const streetW = sx2 - sx1;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
    for (let zz = WORLD_Z_MAX; zz > WORLD_Z_MIN; zz -= 1) {
      const [mx, my] = worldToMap(0, zz);
      ctx.fillRect(sx1, my, streetW, 1);
    }

    ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
    SKYLINE.forEach(s => {
      const [mx, my] = worldToMap(s.x - s.w / 2, s.z - s.w * 0.4);
      const [mx2, my2] = worldToMap(s.x + s.w / 2, s.z + s.w * 0.4);
      ctx.fillRect(mx, my, mx2 - mx, my2 - my);
    });

    BUILDINGS.forEach(b => {
      const [mx, my] = worldToMap(b.x - b.w / 2, b.z - b.d / 2);
      const [mx2, my2] = worldToMap(b.x + b.w / 2, b.z + b.d / 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.fillRect(mx, my, mx2 - mx, my2 - my);
    });

    const progress = getRawScrollProgress();
    const cam = lerpCameraPath(Math.max(0, Math.min(1, progress)));

    const [cx, cy] = worldToMap(cam.px, cam.pz);
    const [lx, ly] = worldToMap(cam.lx, cam.lz);

    const dx = lx - cx;
    const dy = ly - cy;
    const len = Math.sqrt(dx * dx + dy * dy);
    if (len > 0) {
      const nx = dx / len;
      const ny = dy / len;
      const fovHalf = 0.45;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      const coneLen = 28;
      const leftX = cx + (nx * Math.cos(-fovHalf) - ny * Math.sin(-fovHalf)) * coneLen;
      const leftY = cy + (nx * Math.sin(-fovHalf) + ny * Math.cos(-fovHalf)) * coneLen;
      const rightX = cx + (nx * Math.cos(fovHalf) - ny * Math.sin(fovHalf)) * coneLen;
      const rightY = cy + (nx * Math.sin(fovHalf) + ny * Math.cos(fovHalf)) * coneLen;
      ctx.lineTo(leftX, leftY);
      ctx.lineTo(rightX, rightY);
      ctx.closePath();

      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, coneLen);
      grad.addColorStop(0, 'rgba(0, 255, 136, 0.18)');
      grad.addColorStop(1, 'rgba(0, 255, 136, 0)');
      ctx.fillStyle = grad;
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 255, 136, 0.9)';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(0, 255, 136, 0.35)';
    ctx.lineWidth = 1;
    ctx.stroke();

    rafRef.current = requestAnimationFrame(draw);
  }, [dpr]);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, [draw]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, delay: 3, ease: [0.22, 0.68, 0, 1] }}
      className="fixed bottom-5 right-5 z-40 hidden lg:block pointer-events-auto"
      data-testid="minimap"
    >
      <div className="relative bg-[rgba(14,18,24,0.7)] backdrop-blur-[20px] border border-white/[0.08] rounded-xl overflow-hidden shadow-[0_4px_20px_-6px_rgba(0,0,0,0.3)] group hover:bg-[rgba(14,18,24,0.8)] transition-all duration-500">
        <canvas
          ref={canvasRef}
          width={MAP_W * dpr}
          height={MAP_H * dpr}
          style={{ width: MAP_W, height: MAP_H }}
        />
        <div className="absolute top-2 left-2.5 flex items-center gap-1.5">
          <div className="w-1 h-1 rounded-full bg-primary/50" />
          <span className="text-[0.4rem] font-display font-bold text-foreground/25 tracking-[0.3em] uppercase">Map</span>
        </div>
      </div>
    </motion.div>
  );
}
