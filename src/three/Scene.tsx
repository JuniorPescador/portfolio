"use client";

import { Canvas } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { Bloom, ChromaticAberration, EffectComposer, Noise, Vignette } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { Suspense } from "react";
import * as THREE from "three";
import { NeuralSphere } from "./NeuralSphere";

const aberration = new THREE.Vector2(0.0006, 0.0008);

export default function Scene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 7.5], fov: 45 }}
    >
      <color attach="background" args={["#050507"]} />
      <Suspense fallback={null}>
        <NeuralSphere />
        <Sparkles count={160} scale={[16, 10, 6]} size={1.4} speed={0.25} opacity={0.5} color="#a99bff" />
        <EffectComposer multisampling={0}>
          <Bloom mipmapBlur intensity={1.25} luminanceThreshold={0.18} luminanceSmoothing={0.3} radius={0.75} />
          <ChromaticAberration offset={aberration} blendFunction={BlendFunction.NORMAL} radialModulation={false} modulationOffset={0} />
          <Noise opacity={0.045} premultiply />
          <Vignette eskil={false} offset={0.2} darkness={0.85} />
        </EffectComposer>
      </Suspense>
    </Canvas>
  );
}
