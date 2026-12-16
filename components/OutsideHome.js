"use client";

import { usePathname } from "next/navigation";

/** The home page brings its own header and footer. */
export default function OutsideHome({ children }) {
  return usePathname() === "/" ? null : children;
}
