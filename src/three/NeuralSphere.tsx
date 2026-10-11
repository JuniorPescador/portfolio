"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { motion } from "@/lib/store";
import {
  blobFragment,
  blobVertex,
  linesFragment,
  linesVertex,
  pointsFragment,
  pointsVertex,
} from "./shaders";

const VIOLET = new THREE.Color("#7c5cff");
const CYAN = new THREE.Color("#22d3ee");
const PINK = new THREE.Color("#ff4fd8");

function fibonacciSphere(count: number, radius: number, jitter: number) {
  const pts: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const rr = radius + (Math.random() - 0.5) * jitter;
    pts.push(new THREE.Vector3(Math.cos(theta) * r * rr, y * rr, Math.sin(theta) * r * rr));
  }
  return pts;
}

function useNetwork(count: number, radius: number) {
  return useMemo(() => {
    const nodes = fibonacciSphere(count, radius, 0.5);
    const positions = new Float32Array(count * 3);
    const rands = new Float32Array(count);
    nodes.forEach((p, i) => {
      positions.set([p.x, p.y, p.z], i * 3);
      rands[i] = Math.random();
    });

    // connect each node to its 2 closest neighbours (bounded so it stays sparse)
    const seg: number[] = [];
    const prog: number[] = [];
    const seeds: number[] = [];
    const maxDist = radius * 0.38;
    for (let i = 0; i < count; i++) {
      const dists: [number, number][] = [];
      for (let j = i + 1; j < count; j++) {
        const d = nodes[i].distanceTo(nodes[j]);
        if (d < maxDist) dists.push([d, j]);
      }
      dists.sort((a, b) => a[0] - b[0]);
      for (const [, j] of dists.slice(0, 2)) {
        const a = nodes[i];
        const b = nodes[j];
        seg.push(a.x, a.y, a.z, b.x, b.y, b.z);
        prog.push(0, 1);
        const s = Math.random();
        seeds.push(s, s);
      }
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pointsGeo.setAttribute("aRand", new THREE.BufferAttribute(rands, 1));

    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute("position", new THREE.Float32BufferAttribute(seg, 3));
    linesGeo.setAttribute("aProgress", new THREE.Float32BufferAttribute(prog, 1));
    linesGeo.setAttribute("aSeed", new THREE.Float32BufferAttribute(seeds, 1));

    return { pointsGeo, linesGeo };
  }, [count, radius]);
}

export function NeuralSphere() {
  const root = useRef<THREE.Group>(null);
  const network = useRef<THREE.Group>(null);
  const blob = useRef<THREE.Mesh>(null);
  const { viewport, gl } = useThree();
  const isMobile = viewport.width < 7;

  const { pointsGeo, linesGeo } = useNetwork(isMobile ? 380 : 700, 2.35);

  const blobUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAmp: { value: 0.22 },
      uFreq: { value: 1.1 },
      uMouse: { value: new THREE.Vector2() },
      uColorA: { value: VIOLET },
      uColorB: { value: CYAN },
      uColorC: { value: PINK },
    }),
    [],
  );
  const pointUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
      uSize: { value: 60 },
      uColor: { value: new THREE.Color("#b9a8ff") },
    }),
    [gl],
  );
  const lineUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color("#5b4bd6") },
      uPulse: { value: CYAN.clone() },
      uOpacity: { value: 0.16 },
    }),
    [],
  );

  const intro = useRef(0);
  const dim = useRef(1);
  const target = useMemo(() => new THREE.Vector3(), []);
  const mouseTarget = useMemo(() => new THREE.Vector2(), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 1 / 30);
    blobUniforms.uTime.value = t;
    pointUniforms.uTime.value = t;
    lineUniforms.uTime.value = t;

    // grow in once the preloader is done
    intro.current = THREE.MathUtils.damp(intro.current, motion.ready ? 1 : 0, 2.2, dt);

    const m = motion.mouse;
    blobUniforms.uMouse.value.lerp(mouseTarget.set(m.x, m.y), 0.06);

    // velocity makes the surface boil a bit while scrolling
    const v = Math.min(Math.abs(motion.velocity) * 0.012, 0.35);
    blobUniforms.uAmp.value = THREE.MathUtils.damp(blobUniforms.uAmp.value, 0.22 + v, 4, dt);

    const s = motion.scroll;
    // choreography over the page: center → right → small/left → center again for contact
    const wide = viewport.width;
    let x = 0;
    let y = 0;
    let scale = 1;
    if (!isMobile) {
      if (s < 0.18) {
        const k = s / 0.18;
        x = THREE.MathUtils.lerp(wide * 0.24, wide * 0.28, k);
        scale = THREE.MathUtils.lerp(1, 0.8, k);
      } else if (s < 0.82) {
        const k = (s - 0.18) / 0.64;
        x = wide * 0.28 * Math.cos(k * Math.PI);
        y = Math.sin(k * Math.PI * 2) * 0.4;
        scale = 0.8 - Math.sin(k * Math.PI) * 0.25;
      } else {
        const k = (s - 0.82) / 0.18;
        x = THREE.MathUtils.lerp(-wide * 0.28, 0, k);
        scale = THREE.MathUtils.lerp(0.8, 1.15, k);
      }
    } else {
      // phones: sit above the headline in the hero, then drift to center behind content
      y = THREE.MathUtils.lerp(1.45, 0, Math.min(s * 6, 1));
      scale = THREE.MathUtils.lerp(0.62, 0.8, Math.min(s * 6, 1));
    }

    // dim while reading content, full strength on hero and contact
    const low = isMobile ? 0.22 : 0.35;
    const high = isMobile ? 0.55 : 1;
    const focus =
      s < 0.1 ? 1
      : s > 0.88 ? high
      : s < 0.16 ? 1 - ((s - 0.1) / 0.06) * (1 - low)
      : s > 0.82 ? low + ((s - 0.82) / 0.06) * (high - low)
      : low;
    dim.current = THREE.MathUtils.damp(dim.current, focus, 4, dt);
    gl.domElement.style.opacity = dim.current.toFixed(3);

    if (root.current) {
      target.set(x, y, 0);
      root.current.position.lerp(target, 0.06);
      const sc = scale * (0.4 + intro.current * 0.6);
      root.current.scale.setScalar(THREE.MathUtils.damp(root.current.scale.x, sc, 3, dt));
      root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, m.x * 0.5 + s * Math.PI * 2, 2.5, dt);
      root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, -m.y * 0.35, 2.5, dt);
    }
    if (network.current) {
      network.current.rotation.y += dt * 0.05;
      network.current.rotation.z += dt * 0.02;
    }
    if (blob.current) {
      blob.current.rotation.y -= dt * 0.08;
    }
  });

  return (
    <group ref={root}>
      <mesh ref={blob}>
        <icosahedronGeometry args={[1.25, isMobile ? 48 : 96]} />
        <shaderMaterial vertexShader={blobVertex} fragmentShader={blobFragment} uniforms={blobUniforms} />
      </mesh>

      <group ref={network}>
        <points geometry={pointsGeo}>
          <shaderMaterial
            vertexShader={pointsVertex}
            fragmentShader={pointsFragment}
            uniforms={pointUniforms}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
        <lineSegments geometry={linesGeo}>
          <shaderMaterial
            vertexShader={linesVertex}
            fragmentShader={linesFragment}
            uniforms={lineUniforms}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </lineSegments>
      </group>

      {/* thin orbit ring */}
      <mesh rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[3.1, 0.004, 8, 256]} />
        <meshBasicMaterial color="#7c5cff" transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[Math.PI / 1.8, -0.5, 0.3]}>
        <torusGeometry args={[3.5, 0.003, 8, 256]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.25} />
      </mesh>
    </group>
  );
}
