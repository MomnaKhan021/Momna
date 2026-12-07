"use client";

import dynamic from "next/dynamic";

// Client-only wrapper so the heavy WebGL chunk never touches the server render or the initial bundle.
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export default function HeroSceneLoader() {
  return <HeroScene />;
}
