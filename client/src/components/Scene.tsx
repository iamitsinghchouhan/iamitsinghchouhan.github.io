import { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import { getScrollProgress, tickSmoothedScroll, setPointerState, getPointerState } from '@/lib/scrollStore';

const cameraPath = [
  { pos: new THREE.Vector3(0, 2.2, 22), lookAt: new THREE.Vector3(0, 2, -20) },
  { pos: new THREE.Vector3(-2, 2.5, 6), lookAt: new THREE.Vector3(-4, 2, -15) },
  { pos: new THREE.Vector3(2, 3.2, -6), lookAt: new THREE.Vector3(4, 2, -25) },
  { pos: new THREE.Vector3(-1, 3.8, -18), lookAt: new THREE.Vector3(-3, 2.5, -35) },
  { pos: new THREE.Vector3(3, 2.8, -30), lookAt: new THREE.Vector3(5, 2, -48) },
  { pos: new THREE.Vector3(-2, 4.2, -42), lookAt: new THREE.Vector3(-4, 3, -60) },
  { pos: new THREE.Vector3(1, 3, -54), lookAt: new THREE.Vector3(2, 2.5, -72) },
  { pos: new THREE.Vector3(0, 2.8, -66), lookAt: new THREE.Vector3(0, 3, -90) },
];

const _pathPos = new THREE.Vector3();
const _pathLook = new THREE.Vector3();

function lerpPath(progress: number) {
  const segments = cameraPath.length - 1;
  const raw = progress * segments;
  const idx = Math.min(Math.floor(raw), segments - 1);
  const t = raw - idx;
  const ease = t * t * t * (t * (t * 6 - 15) + 10);
  _pathPos.lerpVectors(cameraPath[idx].pos, cameraPath[idx + 1].pos, ease);
  _pathLook.lerpVectors(cameraPath[idx].lookAt, cameraPath[idx + 1].lookAt, ease);
}

function expDecay(current: number, target: number, rate: number, dt: number): number {
  return current + (target - current) * (1 - Math.exp(-rate * dt));
}

const Street = () => {
  const laneLines = useMemo(() => {
    const arr: { x: number; z: number }[] = [];
    for (let i = 0; i < 30; i++) {
      const z = 30 - i * 7;
      arr.push({ x: -5.5, z });
      arr.push({ x: 5.5, z });
    }
    return arr;
  }, []);

  const dashes = useMemo(() => {
    const arr: number[] = [];
    for (let i = 0; i < 40; i++) arr.push(35 - i * 5);
    return arr;
  }, []);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -30]}>
        <planeGeometry args={[12, 200]} />
        <meshStandardMaterial color="#1a1e2a" roughness={0.92} metalness={0.1} />
      </mesh>
      {laneLines.map((l, i) => (
        <mesh key={`ln-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={[l.x, 0.005, l.z]}>
          <planeGeometry args={[0.06, 3]} />
          <meshBasicMaterial color="#2a3040" transparent opacity={0.4} />
        </mesh>
      ))}
      {dashes.map((z, i) => (
        <mesh key={`d-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, z]}>
          <planeGeometry args={[0.04, 1.5]} />
          <meshBasicMaterial color="#3a4050" transparent opacity={0.4} />
        </mesh>
      ))}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-20, -0.01, -30]}>
        <planeGeometry args={[30, 200]} />
        <meshStandardMaterial color="#12161e" roughness={0.95} metalness={0.05} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[20, -0.01, -30]}>
        <planeGeometry args={[30, 200]} />
        <meshStandardMaterial color="#12161e" roughness={0.95} metalness={0.05} />
      </mesh>
    </group>
  );
};

const Sidewalk = ({ side }: { side: 'left' | 'right' }) => {
  const x = side === 'left' ? -6.5 : 6.5;
  return (
    <group>
      <mesh position={[x, 0.12, -30]}>
        <boxGeometry args={[1.5, 0.25, 200]} />
        <meshStandardMaterial color="#1e222e" roughness={0.85} metalness={0.1} />
      </mesh>
      <mesh position={[x, 0.255, -30]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.5, 200]} />
        <meshStandardMaterial color="#222838" roughness={0.8} metalness={0.12} />
      </mesh>
    </group>
  );
};

const Building = ({ position, width, depth, height, color, accentColor, windowRows = 6, windowCols = 3 }: {
  position: [number, number, number]; width: number; depth: number; height: number;
  color: string; accentColor: string; windowRows?: number; windowCols?: number;
}) => {
  const windows = useMemo(() => {
    const arr: { x: number; y: number }[] = [];
    for (let r = 0; r < windowRows; r++) {
      for (let c = 0; c < windowCols; c++) {
        if (Math.random() > 0.3) {
          arr.push({
            x: -width / 2 + (width / (windowCols + 1)) * (c + 1),
            y: (height / (windowRows + 1)) * (r + 1),
          });
        }
      }
    }
    return arr;
  }, [width, height, windowRows, windowCols]);

  const winW = width / (windowCols + 1) * 0.6;
  const winH = height / (windowRows + 1) * 0.5;

  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial color={color} roughness={0.7} metalness={0.2} />
      </mesh>
      <mesh position={[0, height / 2, depth / 2 + 0.01]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.25} emissive={accentColor} emissiveIntensity={0.04} />
      </mesh>
      {windows.map((w, i) => (
        <mesh key={i} position={[w.x, w.y, depth / 2 + 0.02]}>
          <planeGeometry args={[winW, winH]} />
          <meshBasicMaterial color={accentColor} transparent opacity={0.25} />
        </mesh>
      ))}
      <mesh position={[0, height + 0.05, 0]}>
        <boxGeometry args={[width + 0.1, 0.1, depth + 0.1]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.5} roughness={0.3} metalness={0.6} />
      </mesh>
    </group>
  );
};

const StreetLights = ({ positions, colors }: { positions: [number, number, number][]; colors: string[] }) => {
  const groupRef = useRef<THREE.Group>(null);

  return (
    <group ref={groupRef}>
      {positions.map((pos, i) => (
        <group key={i} position={pos}>
          <mesh position={[0, 2.5, 0]}>
            <cylinderGeometry args={[0.03, 0.04, 5, 4]} />
            <meshStandardMaterial color="#2a2e3a" roughness={0.5} metalness={0.6} />
          </mesh>
          <mesh position={[0, 5.1, 0]}>
            <sphereGeometry args={[0.1, 6, 6]} />
            <meshStandardMaterial color={colors[i % colors.length]} emissive={colors[i % colors.length]} emissiveIntensity={0.4} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

const HoloBillboard = ({ position, color, width = 3, height = 2 }: {
  position: [number, number, number]; color: string; width?: number; height?: number;
}) => (
  <group position={position}>
    <mesh position={[0, 0, -0.05]}>
      <boxGeometry args={[width + 0.2, height + 0.2, 0.08]} />
      <meshStandardMaterial color="#1a1e28" roughness={0.7} metalness={0.3} />
    </mesh>
    <mesh>
      <planeGeometry args={[width, height]} />
      <meshStandardMaterial color="#0e1218" emissive={color} emissiveIntensity={0.3} roughness={0.3} metalness={0.4} />
    </mesh>
  </group>
);

const SkylineBuilding = ({ position, width, height, color }: {
  position: [number, number, number]; width: number; height: number; color: string;
}) => (
  <mesh position={[position[0], height / 2, position[2]]}>
    <boxGeometry args={[width, height, width * 0.8]} />
    <meshStandardMaterial color={color} roughness={0.8} metalness={0.05} />
  </mesh>
);

const FloatingGeos = () => {
  const geos = useMemo(() => [
    { pos: [-3, 4, 5] as [number,number,number], color: '#00ff88', type: 'oct', size: 0.4 },
    { pos: [3, 5, -10] as [number,number,number], color: '#8b5cf6', type: 'ico', size: 0.45 },
    { pos: [-2, 3.5, -25] as [number,number,number], color: '#38bdf8', type: 'dod', size: 0.5 },
    { pos: [4, 4, -38] as [number,number,number], color: '#f59e0b', type: 'oct', size: 0.35 },
    { pos: [-3, 4.5, -50] as [number,number,number], color: '#f472b6', type: 'ico', size: 0.4 },
    { pos: [2, 3.8, -62] as [number,number,number], color: '#00ff88', type: 'dod', size: 0.45 },
    { pos: [0, 4.2, -74] as [number,number,number], color: '#8b5cf6', type: 'oct', size: 0.4 },
  ], []);

  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const offsets = useRef(geos.map(() => ({ x: 0, y: 0, rotY: 0, rotX: 0 })));

  useFrame((_s, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = _s.clock.getElapsedTime();
    const ptr = getPointerState();

    for (let i = 0; i < geos.length; i++) {
      const mesh = refs.current[i];
      if (!mesh) continue;
      const g = geos[i];
      const o = offsets.current[i];

      const relX = ptr.x * 6 - g.pos[0];
      const relY = ptr.y * 3 - (g.pos[1] - 3);
      const dist = Math.sqrt(relX * relX + relY * relY);
      const influence = Math.max(0, 1 - dist / 5);
      const push = influence * influence * 0.3;
      const tgtX = dist > 0.01 ? (-relX / dist) * push : 0;
      const tgtY = dist > 0.01 ? (-relY / dist) * push : 0;

      o.x = expDecay(o.x, tgtX, 2, dt);
      o.y = expDecay(o.y, tgtY, 2, dt);
      o.rotY += dt * 0.15;
      o.rotX += dt * 0.05;

      const floatY = Math.sin(t * 0.3 + i * 2) * 0.25;

      mesh.position.set(g.pos[0] + o.x, g.pos[1] + o.y + floatY, g.pos[2]);
      mesh.rotation.set(o.rotX, o.rotY, 0);

      const breathe = 1 + Math.sin(t * 1.2 + i * 2) * 0.03;
      mesh.scale.setScalar(breathe);
    }
  });

  return (
    <group>
      {geos.map((g, i) => (
        <mesh
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          position={g.pos}
        >
          {g.type === 'ico' ? <icosahedronGeometry args={[g.size, 0]} /> :
           g.type === 'dod' ? <dodecahedronGeometry args={[g.size, 0]} /> :
           <octahedronGeometry args={[g.size, 0]} />}
          <meshStandardMaterial color={g.color} emissive={g.color} emissiveIntensity={0.3} roughness={0.2} metalness={0.7} />
        </mesh>
      ))}
    </group>
  );
};

const DriftingMotes = () => {
  const count = 8;
  const data = useMemo(() => Array.from({ length: count }).map((_, i) => ({
    x: (Math.random() - 0.5) * 16,
    y: 1.5 + Math.random() * 6,
    z: 25 - Math.random() * 110,
    speed: 0.1 + Math.random() * 0.15,
    phase: Math.random() * Math.PI * 2,
    size: 0.025 + Math.random() * 0.035,
  })), []);

  const refs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((_s) => {
    const t = _s.clock.getElapsedTime();
    for (let i = 0; i < count; i++) {
      const mesh = refs.current[i];
      if (!mesh) continue;
      const m = data[i];
      mesh.position.x = m.x + Math.sin(t * m.speed + m.phase) * 2;
      mesh.position.y = m.y + Math.cos(t * m.speed * 0.7 + m.phase) * 0.8;
      mesh.position.z = m.z + Math.sin(t * m.speed * 0.4 + m.phase * 1.3) * 1.5;
    }
  });

  return (
    <group>
      {data.map((m, i) => (
        <mesh key={i} ref={(el) => { refs.current[i] = el; }} position={[m.x, m.y, m.z]}>
          <sphereGeometry args={[m.size, 4, 4]} />
          <meshStandardMaterial color="#00ff88" emissive="#00ff88" emissiveIntensity={0.4} transparent opacity={0.25} />
        </mesh>
      ))}
    </group>
  );
};

const _startPos = new THREE.Vector3(0, 4, 45);
const _desiredPos = new THREE.Vector3();
const _desiredLook = new THREE.Vector3();
const _smoothedLook = new THREE.Vector3(0, 2, -20);

const ScrollCamera = () => {
  const { camera, pointer } = useThree();
  const smoothPointer = useRef({ x: 0, y: 0 });
  const initialized = useRef(false);

  useEffect(() => {
    camera.position.copy(_startPos);
    _smoothedLook.set(0, 2, -20);
    initialized.current = false;
  }, [camera]);

  useFrame((_state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = _state.clock.getElapsedTime();

    tickSmoothedScroll(dt);
    const progress = getScrollProgress();

    const flyIn = Math.min(t / 4, 1);
    const flyInEase = 1 - Math.pow(1 - flyIn, 4);

    lerpPath(Math.max(0, Math.min(1, progress)));

    const pointerDamp = 1 - Math.exp(-2.5 * dt);
    smoothPointer.current.x += (pointer.x - smoothPointer.current.x) * pointerDamp;
    smoothPointer.current.y += (pointer.y - smoothPointer.current.y) * pointerDamp;

    setPointerState(smoothPointer.current.x, smoothPointer.current.y);

    const driftX = Math.sin(t * 0.04) * 0.08;
    const driftY = Math.cos(t * 0.03) * 0.04;
    const parallaxX = smoothPointer.current.x * 0.3;
    const parallaxY = smoothPointer.current.y * 0.15;

    _desiredPos.set(
      _pathPos.x + driftX + parallaxX,
      _pathPos.y + driftY + parallaxY,
      _pathPos.z
    );
    _desiredPos.lerpVectors(_startPos, _desiredPos, flyInEase);

    camera.position.x = expDecay(camera.position.x, _desiredPos.x, 2.2, dt);
    camera.position.y = expDecay(camera.position.y, _desiredPos.y, 2.2, dt);
    camera.position.z = expDecay(camera.position.z, _desiredPos.z, 2.2, dt);

    _desiredLook.set(
      _pathLook.x + smoothPointer.current.x * 0.1,
      _pathLook.y + smoothPointer.current.y * 0.06,
      _pathLook.z
    );

    _smoothedLook.x = expDecay(_smoothedLook.x, _desiredLook.x, 2.8, dt);
    _smoothedLook.y = expDecay(_smoothedLook.y, _desiredLook.y, 2.8, dt);
    _smoothedLook.z = expDecay(_smoothedLook.z, _desiredLook.z, 2.8, dt);

    camera.lookAt(_smoothedLook);
  });

  return null;
};

const allBuildings: { pos: [number, number, number]; w: number; d: number; h: number; color: string; accent: string; wr: number; wc: number }[] = [
  { pos: [-10, 0, 18], w: 4, d: 4, h: 14, color: '#1a1e2a', accent: '#00ff88', wr: 6, wc: 3 },
  { pos: [-9, 0, 10], w: 3.5, d: 3, h: 18, color: '#1e2230', accent: '#8b5cf6', wr: 8, wc: 3 },
  { pos: [-11, 0, 2], w: 5, d: 4, h: 22, color: '#161a26', accent: '#38bdf8', wr: 8, wc: 3 },
  { pos: [-9, 0, -6], w: 3, d: 3, h: 12, color: '#1c2028', accent: '#f59e0b', wr: 5, wc: 2 },
  { pos: [-10.5, 0, -14], w: 4.5, d: 4, h: 20, color: '#181c28', accent: '#00ff88', wr: 8, wc: 3 },
  { pos: [-9, 0, -22], w: 3.5, d: 3.5, h: 16, color: '#1e2232', accent: '#f472b6', wr: 6, wc: 3 },
  { pos: [-11, 0, -30], w: 5, d: 4, h: 24, color: '#141824', accent: '#38bdf8', wr: 8, wc: 3 },
  { pos: [-9.5, 0, -38], w: 4, d: 3, h: 15, color: '#1a1e2a', accent: '#8b5cf6', wr: 6, wc: 3 },
  { pos: [-10, 0, -46], w: 4.5, d: 4, h: 20, color: '#161a26', accent: '#f59e0b', wr: 7, wc: 3 },
  { pos: [-9, 0, -54], w: 3.5, d: 3, h: 18, color: '#1e2230', accent: '#00ff88', wr: 6, wc: 3 },
  { pos: [-11, 0, -62], w: 5, d: 4, h: 26, color: '#141822', accent: '#f472b6', wr: 8, wc: 3 },
  { pos: [-9.5, 0, -70], w: 4, d: 3.5, h: 14, color: '#1c2028', accent: '#38bdf8', wr: 5, wc: 3 },
  { pos: [-10.5, 0, -78], w: 5, d: 4, h: 22, color: '#161a26', accent: '#8b5cf6', wr: 7, wc: 3 },
  { pos: [10, 0, 20], w: 4, d: 4, h: 16, color: '#1a1e2a', accent: '#8b5cf6', wr: 6, wc: 3 },
  { pos: [9, 0, 12], w: 3, d: 3, h: 20, color: '#1c2028', accent: '#00ff88', wr: 8, wc: 3 },
  { pos: [11, 0, 4], w: 5, d: 4.5, h: 25, color: '#141824', accent: '#38bdf8', wr: 8, wc: 3 },
  { pos: [9.5, 0, -4], w: 3.5, d: 3, h: 13, color: '#1e2232', accent: '#f59e0b', wr: 5, wc: 2 },
  { pos: [10.5, 0, -12], w: 4.5, d: 4, h: 18, color: '#181c28', accent: '#f472b6', wr: 7, wc: 3 },
  { pos: [9, 0, -20], w: 3, d: 3, h: 22, color: '#1a1e2a', accent: '#00ff88', wr: 8, wc: 3 },
  { pos: [11, 0, -28], w: 5, d: 4, h: 20, color: '#141822', accent: '#38bdf8', wr: 7, wc: 3 },
  { pos: [10, 0, -36], w: 4, d: 3.5, h: 17, color: '#161a26', accent: '#8b5cf6', wr: 6, wc: 3 },
  { pos: [9, 0, -44], w: 3.5, d: 3, h: 21, color: '#1c2028', accent: '#f59e0b', wr: 7, wc: 3 },
  { pos: [11, 0, -52], w: 5, d: 4, h: 19, color: '#141824', accent: '#00ff88', wr: 7, wc: 3 },
  { pos: [10.5, 0, -60], w: 4, d: 3.5, h: 24, color: '#181c28', accent: '#38bdf8', wr: 8, wc: 3 },
  { pos: [9, 0, -68], w: 3.5, d: 3, h: 16, color: '#1e2230', accent: '#8b5cf6', wr: 6, wc: 3 },
  { pos: [11, 0, -76], w: 5, d: 4, h: 20, color: '#141822', accent: '#f472b6', wr: 7, wc: 3 },
];

const streetLightPositions: [number, number, number][] = [
  [-6.8, 0, 15], [-6.8, 0, 0], [-6.8, 0, -15], [-6.8, 0, -30], [-6.8, 0, -45], [-6.8, 0, -60], [-6.8, 0, -75],
  [6.8, 0, 18], [6.8, 0, 3], [6.8, 0, -12], [6.8, 0, -27], [6.8, 0, -42], [6.8, 0, -57], [6.8, 0, -72],
];

const lightColors = ['#00ff88', '#8b5cf6', '#38bdf8', '#f472b6', '#f59e0b'];

const skylineData = [
  { pos: [-22, 0, -30] as [number,number,number], w: 3, h: 35, c: '#0e1218' },
  { pos: [-25, 0, -10] as [number,number,number], w: 4, h: 45, c: '#10141c' },
  { pos: [-20, 0, -50] as [number,number,number], w: 5, h: 50, c: '#0c1016' },
  { pos: [22, 0, -25] as [number,number,number], w: 3.5, h: 40, c: '#0e1218' },
  { pos: [25, 0, -5] as [number,number,number], w: 4, h: 48, c: '#10141c' },
  { pos: [20, 0, -45] as [number,number,number], w: 5, h: 42, c: '#0c1016' },
  { pos: [-18, 0, -60] as [number,number,number], w: 6, h: 55, c: '#0a0e14' },
  { pos: [18, 0, -55] as [number,number,number], w: 5.5, h: 52, c: '#0a0e14' },
  { pos: [-22, 0, -85] as [number,number,number], w: 5, h: 50, c: '#0a0e14' },
  { pos: [22, 0, -80] as [number,number,number], w: 4, h: 44, c: '#0e1218' },
];

const billboards = [
  { pos: [-8, 8, 10] as [number,number,number], color: '#00ff88', w: 3.5, h: 2 },
  { pos: [9, 10, 4] as [number,number,number], color: '#f472b6', w: 4, h: 2.5 },
  { pos: [-9.5, 7, -14] as [number,number,number], color: '#8b5cf6', w: 3, h: 1.8 },
  { pos: [10, 9, -28] as [number,number,number], color: '#38bdf8', w: 3.5, h: 2 },
  { pos: [-8.5, 8, -40] as [number,number,number], color: '#f59e0b', w: 3, h: 2 },
  { pos: [9.5, 7.5, -52] as [number,number,number], color: '#00ff88', w: 3.5, h: 1.8 },
  { pos: [-9, 9, -64] as [number,number,number], color: '#8b5cf6', w: 3, h: 2 },
];

export default function Scene() {
  return (
    <>
      <ScrollCamera />

      <color attach="background" args={['#141822']} />
      <fog attach="fog" args={['#0f1319', 20, 90]} />

      <ambientLight intensity={0.25} color="#8090b0" />
      <directionalLight position={[15, 30, 20]} intensity={0.5} color="#4488cc" />
      <directionalLight position={[-10, 20, -5]} intensity={0.3} color="#6644aa" />

      <hemisphereLight color="#1a2040" groundColor="#080c14" intensity={0.3} />

      <Street />
      <Sidewalk side="left" />
      <Sidewalk side="right" />

      {allBuildings.map((b, i) => (
        <Building key={i} position={b.pos} width={b.w} depth={b.d} height={b.h} color={b.color} accentColor={b.accent} windowRows={b.wr} windowCols={b.wc} />
      ))}

      <StreetLights positions={streetLightPositions} colors={lightColors} />

      {billboards.map((b, i) => (
        <HoloBillboard key={i} position={b.pos} color={b.color} width={b.w} height={b.h} />
      ))}

      <FloatingGeos />
      <DriftingMotes />

      {skylineData.map((s, i) => (
        <SkylineBuilding key={i} position={s.pos} width={s.w} height={s.h} color={s.c} />
      ))}

      <EffectComposer disableNormalPass multisampling={0}>
        <Bloom luminanceThreshold={0.6} luminanceSmoothing={0.9} mipmapBlur intensity={0.4} levels={3} />
      </EffectComposer>
    </>
  );
}
