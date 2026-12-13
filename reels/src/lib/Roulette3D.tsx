import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, useVideoConfig, interpolate, Easing} from 'remotion';
import * as THREE from 'three';
import {useMemo} from 'react';

// Europaeisches Roulette: 37 Faecher (0 gruen), Reihenfolge der Farben
const ORDER = [0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
const REDS = new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);

const Wheel: React.FC<{spin: number}> = ({spin}) => {
  const seg = (Math.PI * 2) / 37;
  const pockets = useMemo(() => ORDER.map((n, i) => ({n, i, color: n === 0 ? '#11a35a' : REDS.has(n) ? '#d3162f' : '#141414'})), []);
  return (
    <group rotation={[0, spin, 0]}>
      {/* Holzrand */}
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <cylinderGeometry args={[3.35, 3.5, 0.5, 96]} />
        <meshStandardMaterial color="#3a1f12" roughness={0.35} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.21, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.25, 0.08, 16, 96]} />
        <meshStandardMaterial color="#f5c451" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Faecher */}
      {pockets.map(({i, color}) => (
        <mesh key={i} position={[0, 0.22, 0]}>
          <cylinderGeometry args={[3.1, 3.1, 0.06, 4, 1, false, i * seg, seg * 0.96]} />
          <meshStandardMaterial color={color} roughness={0.25} metalness={0.15} />
        </mesh>
      ))}
      {/* Goldene Stege zwischen den Faechern */}
      {pockets.map(({i}) => (
        <mesh key={'f' + i} position={[Math.sin(i * seg) * 2.55, 0.27, Math.cos(i * seg) * 2.55]} rotation={[0, i * seg, 0]}>
          <boxGeometry args={[0.03, 0.06, 1.1]} />
          <meshStandardMaterial color="#f5c451" metalness={1} roughness={0.2} />
        </mesh>
      ))}
      {/* Innenkegel + Goldkreuz */}
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[1.2, 2.0, 0.3, 64]} />
        <meshStandardMaterial color="#5a2f18" roughness={0.3} metalness={0.25} />
      </mesh>
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.18, 0.3, 0.5, 32]} />
        <meshStandardMaterial color="#f5c451" metalness={1} roughness={0.15} />
      </mesh>
      {[0, 1, 2, 3].map((k) => (
        <mesh key={k} position={[0, 0.6, 0]} rotation={[0, (k * Math.PI) / 2, 0]}>
          <boxGeometry args={[1.9, 0.07, 0.09]} />
          <meshStandardMaterial color="#f5c451" metalness={1} roughness={0.15} />
        </mesh>
      ))}
    </group>
  );
};

// Kugel faellt ins Fach: Absprung bei BOUNCES[0], Landungen bei den folgenden Zeiten (Sekunden)
export const ballBounces = (end: number) => [end - 0.85, end - 0.55, end - 0.32, end - 0.17, end - 0.07, end];
const HOPS = [0.16, 0.1, 0.055, 0.028, 0.012];

export const Roulette3D: React.FC<{style?: React.CSSProperties; width?: number; height?: number; dropAt?: number}> = ({style, width = 1080, height = 1000, dropAt}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const spin = t * 1.9;
  // Kugelwinkel: rollt schneller als das Rad (-4.2), bremst beim Fallen auf Radtempo (-1.9) und bleibt im Fach
  let ballA = -t * 4.2, ballR = 2.75, ballY = 0.42;
  if (dropAt !== undefined) {
    const B = ballBounces(dropAt); const a = B[0], b = dropAt;
    if (t > a) {
      const tt = Math.min(t, b) - a;
      ballA = -4.2 * a - 4.2 * tt + (2.3 * tt * tt) / (2 * (b - a));
      if (t > b) ballA += -1.9 * (t - b);
      ballR = 2.75 - 0.2 * Math.min(1, (t - a) / (b - a));
      const k = B.findIndex((x, i) => i < B.length - 1 && t >= x && t < B[i + 1]);
      if (k >= 0) ballY = 0.42 + HOPS[k] * Math.sin(Math.PI * (t - B[k]) / (B[k + 1] - B[k]));
      else ballY = 0.36;
    }
  }
  // langsame Kamerafahrt: von oben-weit zu flacher-naeher
  const d = interpolate(t, [0, 8.5], [15.5, 13.2], {easing: Easing.inOut(Easing.cubic)});
  const el = interpolate(t, [0, 8.5], [58, 44], {easing: Easing.inOut(Easing.cubic)}) * Math.PI / 180;
  const camY = d * Math.sin(el);
  const camZ = d * Math.cos(el);
  return (
    <ThreeCanvas width={width} height={height} style={style} dpr={2} camera={{fov: 30, position: [0, camY, camZ]}}
      gl={{alpha: true, antialias: true}} onCreated={({camera, gl}) => {camera.lookAt(0, 0, 0); gl.setClearColor(0x000000, 0);}}>
      <CameraLook y={camY} z={camZ} />
      <ambientLight intensity={0.35} />
      <spotLight position={[0, 9, 2]} angle={0.55} penumbra={0.6} intensity={140} color="#fff3dc" />
      <pointLight position={[-5, 2, -3]} intensity={40} color="#7a4dff" />
      <pointLight position={[5, 2, 3]} intensity={25} color="#ff3b5c" />
      <Wheel spin={spin} />
      <mesh position={[Math.cos(ballA) * ballR, ballY, Math.sin(ballA) * ballR]}>
        <sphereGeometry args={[0.13, 32, 32]} />
        <meshStandardMaterial color="#ffffff" roughness={0.1} metalness={0.1} emissive="#ffffff" emissiveIntensity={0.15} />
      </mesh>
    </ThreeCanvas>
  );
};

// Kamera jedes Frame auf die Mitte ausrichten
import {useThree} from '@react-three/fiber';
const CameraLook: React.FC<{y: number; z: number}> = ({y, z}) => {
  const {camera} = useThree();
  camera.position.set(0, y, z);
  camera.lookAt(new THREE.Vector3(0, 0, 0));
  return null;
};
