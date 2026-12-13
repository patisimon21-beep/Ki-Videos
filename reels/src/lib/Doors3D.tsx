import {ThreeCanvas} from '@remotion/three';
import {continueRender, delayRender, staticFile, useVideoConfig} from 'remotion';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {useEffect, useMemo, useState} from 'react';

// Textur aus public laden (Remotion wartet, bis sie da ist)
const useTex = (file: string) => {
  const [tex, setTex] = useState<THREE.Texture | null>(null);
  const [h] = useState(() => delayRender('Textur ' + file));
  useEffect(() => {
    new THREE.TextureLoader().load(staticFile(file), (t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; setTex(t); continueRender(h); },
      undefined, () => continueRender(h));
  }, [file, h]);
  return tex;
};

// Grosse Tuernummer als Textur – neu gezeichnet, sobald die Schrift bereit ist (Check bei jedem Frame)
const useNumber = (n: number) => {
  const ready = typeof document !== 'undefined' && document.fonts.check("700 100px 'Space Grotesk'");
  return useMemo(() => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 512;
    const g = c.getContext('2d')!;
    g.fillStyle = '#f5c451'; g.font = "700 360px 'Space Grotesk', sans-serif"; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.shadowColor = 'rgba(245,196,81,0.6)'; g.shadowBlur = 30; g.fillText(String(n), 256, 280);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  }, [n, ready]);
};

export type DoorState = {glow: number; open: number};

const Door: React.FC<{x: number; n: number; s: DoorState; behind?: THREE.Texture | null; behindAspect?: number}> = ({x, n, s, behind, behindAspect = 1}) => {
  const num = useNumber(n);
  const W = 2.0, H = 3.6, gold = '#f5c451';
  const frameMat = <meshStandardMaterial color="#2a1c10" metalness={0.3} roughness={0.45} emissive={gold} emissiveIntensity={0.9 * s.glow} />;
  const bw = 1.55, bh = bw / behindAspect;
  return (
    <group position={[x, 0, 0]}>
      {/* Rahmen */}
      <mesh position={[-W / 2 - 0.12, H / 2, 0]}><boxGeometry args={[0.24, H + 0.24, 0.4]} />{frameMat}</mesh>
      <mesh position={[W / 2 + 0.12, H / 2, 0]}><boxGeometry args={[0.24, H + 0.24, 0.4]} />{frameMat}</mesh>
      <mesh position={[0, H + 0.12, 0]}><boxGeometry args={[W + 0.48, 0.24, 0.4]} />{frameMat}</mesh>
      {/* dunkler Raum hinter der Tuer, leicht violett beleuchtet */}
      <mesh position={[0, H / 2, -0.35]}><planeGeometry args={[W, H]} /><meshStandardMaterial color="#120a2a" emissive="#3a1f7a" emissiveIntensity={0.55} /></mesh>
      {behind && <mesh position={[0, bh / 2 + 0.02, -0.2]}><planeGeometry args={[bw, bh]} /><meshBasicMaterial map={behind} transparent toneMapped={false} /></mesh>}
      {/* Tuerblatt, dreht sich um das linke Scharnier */}
      <group position={[-W / 2, 0, 0.02]} rotation={[0, -s.open * 1.75, 0]}>
        <mesh position={[W / 2, H / 2, 0]}><boxGeometry args={[W, H, 0.12]} /><meshStandardMaterial color="#4a2fa8" metalness={0.25} roughness={0.35} /></mesh>
        <mesh position={[W / 2, H * 0.72, 0.065]}><boxGeometry args={[W * 0.72, H * 0.32, 0.02]} /><meshStandardMaterial color="#5b3cc4" metalness={0.3} roughness={0.3} /></mesh>
        <mesh position={[W / 2, H * 0.27, 0.065]}><boxGeometry args={[W * 0.72, H * 0.38, 0.02]} /><meshStandardMaterial color="#5b3cc4" metalness={0.3} roughness={0.3} /></mesh>
        {num && <mesh position={[W / 2, H * 0.72, 0.12]}><planeGeometry args={[1.15, 1.15]} /><meshBasicMaterial map={num} transparent depthWrite={false} toneMapped={false} /></mesh>}
        <mesh position={[W - 0.25, H * 0.47, 0.12]}><sphereGeometry args={[0.09, 24, 24]} /><meshStandardMaterial color={gold} metalness={1} roughness={0.15} /></mesh>
      </group>
      {s.glow > 0.01 && <pointLight position={[0, H * 0.6, 1.4]} intensity={9 * s.glow} distance={5} color={gold} />}
    </group>
  );
};

const Cam: React.FC<{x: number}> = ({x}) => {
  const {camera} = useThree();
  camera.position.set(x, 1.85, 11.8);
  camera.lookAt(new THREE.Vector3(x, 1.55, 0));
  return null;
};

// Drei Tueren; doors[i] = {glow 0..1, open 0..1}; shift = Kamera seitlich (Platz fuer den Moderator); rise = Einblenden 0..1
export const Doors3D: React.FC<{doors: DoorState[]; shift?: number; rise?: number; style?: React.CSSProperties; width?: number; height?: number}> =
  ({doors, shift = 0, rise = 1, style, width = 1080, height = 900}) => {
  useVideoConfig();
  const goat = useTex('r3/ziege-frei.png');
  const aspect = 548 / 757;
  return (
    <ThreeCanvas width={width} height={height} style={style} dpr={2} gl={{alpha: true, antialias: true}}
      camera={{fov: 35, position: [0, 1.85, 11.8]}} onCreated={({gl}) => gl.setClearColor(0x000000, 0)}>
      <Cam x={shift} />
      <ambientLight intensity={0.45} />
      <spotLight position={[0, 9, 6]} angle={0.6} penumbra={0.7} intensity={160} color="#fff1dc" />
      <pointLight position={[-6, 3, 2]} intensity={30} color="#7a4dff" />
      <pointLight position={[6, 3, 2]} intensity={22} color="#ff3b5c" />
      <group position={[0, -4 * (1 - rise), 0]}>
        {[-2.7, 0, 2.7].map((x, i) => <Door key={i} x={x} n={i + 1} s={doors[i]} behind={i === 2 ? goat : null} behindAspect={aspect} />)}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 1.5]}><planeGeometry args={[14, 6]} /><meshStandardMaterial color="#160e33" roughness={0.6} metalness={0.2} /></mesh>
      </group>
    </ThreeCanvas>
  );
};
