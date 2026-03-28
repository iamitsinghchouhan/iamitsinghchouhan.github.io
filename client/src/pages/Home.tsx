import { Suspense, useState, useEffect, Component, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion, AnimatePresence } from 'framer-motion';
import Scene from '@/components/Scene';
import Overlay from '@/components/Overlay';
import MiniMap from '@/components/MiniMap';

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    return !!gl;
  } catch {
    return false;
  }
}

class WebGLErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function SpaceFallback() {
  return (
    <div className="absolute inset-0 z-0 bg-[#141822] overflow-hidden">
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse at 30% 40%, rgba(0,255,136,0.04) 0%, transparent 60%), radial-gradient(ellipse at 70% 60%, rgba(139,92,246,0.03) 0%, transparent 60%)',
      }} />
    </div>
  );
}

const luxuryEase = [0.22, 0.68, 0, 1] as const;

function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 400);
    const t2 = setTimeout(() => setPhase(2), 1200);
    const t3 = setTimeout(() => setPhase(3), 2200);
    const t4 = setTimeout(() => onComplete(), 3200);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ backgroundColor: '#0d1117' }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [...luxuryEase] }}
    >
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse at 50% 45%, rgba(0,255,136,0.03) 0%, transparent 70%)',
      }} />

      <div className="relative flex flex-col items-center gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: phase >= 1 ? 1 : 0, scale: phase >= 1 ? 1 : 0.92 }}
          transition={{ duration: 0.9, ease: [...luxuryEase] }}
          className="flex flex-col items-center gap-2"
        >
          <h1 className="font-display text-[clamp(1.8rem,5vw,3.5rem)] font-black tracking-[-0.03em] text-foreground/85 leading-none">
            AMIT SINGH
          </h1>
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-[1px] bg-primary/30" />
            <span className="font-display text-[0.55rem] font-medium text-foreground/35 tracking-[0.35em] uppercase">Full-Stack Developer</span>
            <div className="w-6 h-[1px] bg-primary/30" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: phase >= 2 ? 1 : 0 }}
          transition={{ duration: 0.6, ease: [...luxuryEase] }}
          className="flex flex-col items-center gap-3"
        >
          <div className="w-32 h-[1px] bg-white/[0.08] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary/40 to-primary/15 rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: phase >= 2 ? '100%' : '0%' }}
              transition={{ duration: 1.8, ease: [...luxuryEase] }}
            />
          </div>
          <span className="text-foreground/25 text-[0.5rem] font-display tracking-[0.4em] uppercase">
            {phase >= 3 ? 'Ready' : 'Loading experience'}
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const [webglSupported, setWebglSupported] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setWebglSupported(detectWebGL());
  }, []);

  return (
    <div className="w-full h-screen bg-[#141822] overflow-hidden relative">
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen key="loader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {webglSupported ? (
        <WebGLErrorBoundary fallback={<SpaceFallback />}>
          <div className="absolute inset-0 z-0">
            <Canvas dpr={[1, 1.5]} camera={{ fov: 50, near: 0.1, far: 200 }}>
              <Suspense fallback={null}>
                <Scene />
              </Suspense>
            </Canvas>
          </div>
        </WebGLErrorBoundary>
      ) : (
        <SpaceFallback />
      )}
      {!loading && <Overlay />}
      {!loading && <MiniMap />}
    </div>
  );
}
