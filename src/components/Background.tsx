"use client";

import dynamic from "next/dynamic";

// WebGL only runs on the client
const Scene = dynamic(() => import("@/three/Scene"), { ssr: false });

export function Background() {
  return (
    <div className="fixed inset-0 z-0" aria-hidden>
      <Scene />
    </div>
  );
}
