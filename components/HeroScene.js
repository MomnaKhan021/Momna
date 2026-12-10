"use client";

import { useEffect, useRef } from "react";

/**
 * Lightweight WebGL hero. three.js is loaded on demand (dynamic import), the render loop
 * pauses when off-screen, pixel ratio is capped, and reduced-motion users get a single still frame.
 * If WebGL is unavailable the CSS fallback behind it stays visible.
 */
export default function HeroScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      if (disposed) return;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        return;
      }

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const coarse = window.matchMedia("(pointer: coarse)").matches;

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 1.75));
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";
      renderer.domElement.setAttribute("aria-hidden", "true");
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
      camera.position.set(0, 0, 8);

      const ACCENT = 0x2dd4bf;
      const IRIS = 0xa78bfa;

      const group = new THREE.Group();
      scene.add(group);

      // Core: metallic torus knot
      const knotGeo = new THREE.TorusKnotGeometry(0.95, 0.3, 220, 28, 2, 3);
      const knotMat = new THREE.MeshStandardMaterial({
        color: 0x1b2a4a,
        metalness: 0.85,
        roughness: 0.25,
        emissive: 0x0f766e,
        emissiveIntensity: 0.35,
      });
      const knot = new THREE.Mesh(knotGeo, knotMat);
      group.add(knot);

      // Wireframe shell
      const shellGeo = new THREE.IcosahedronGeometry(2.1, 2);
      const shellMat = new THREE.MeshBasicMaterial({ color: IRIS, wireframe: true, transparent: true, opacity: 0.28 });
      const shell = new THREE.Mesh(shellGeo, shellMat);
      group.add(shell);

      // Orbit rings
      const ringGeo = new THREE.TorusGeometry(2.9, 0.008, 8, 220);
      const ringMat = new THREE.MeshBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.55 });
      const ring1 = new THREE.Mesh(ringGeo, ringMat);
      ring1.rotation.x = Math.PI / 2.4;
      const ring2 = new THREE.Mesh(ringGeo, ringMat);
      ring2.rotation.set(Math.PI / 3, Math.PI / 5, 0);
      ring2.scale.setScalar(0.82);
      group.add(ring1, ring2);

      // Orbiting small spheres
      const orbGeo = new THREE.SphereGeometry(0.09, 16, 16);
      const orbMat = new THREE.MeshBasicMaterial({ color: ACCENT });
      const orbs = [0, 1, 2].map((i) => {
        const m = new THREE.Mesh(orbGeo, orbMat);
        m.userData.phase = (i / 3) * Math.PI * 2;
        group.add(m);
        return m;
      });

      // Particle field
      const COUNT = coarse ? 260 : 520;
      const pos = new Float32Array(COUNT * 3);
      for (let i = 0; i < COUNT; i++) {
        const r = 3.6 + Math.random() * 4.2;
        const th = Math.random() * Math.PI * 2;
        const ph = Math.acos(2 * Math.random() - 1);
        pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
        pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
        pos[i * 3 + 2] = r * Math.cos(ph);
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const pMat = new THREE.PointsMaterial({ color: 0x99f6e4, size: 0.035, transparent: true, opacity: 0.8, sizeAttenuation: true });
      const points = new THREE.Points(pGeo, pMat);
      scene.add(points);

      // Lights
      scene.add(new THREE.AmbientLight(0xbfd8ff, 0.5));
      const key = new THREE.DirectionalLight(0xd5f7ff, 3.2);
      key.position.set(4, 5, 6);
      scene.add(key);
      const rim = new THREE.PointLight(IRIS, 40, 20);
      rim.position.set(-5, -2, 3);
      scene.add(rim);
      const warm = new THREE.PointLight(ACCENT, 30, 20);
      warm.position.set(3, -4, 2);
      scene.add(warm);

      const resize = () => {
        const w = mount.clientWidth || 1;
        const h = mount.clientHeight || 1;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.position.z = w / h < 0.9 ? 10 : 8;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(mount);

      // Pointer parallax
      const target = { x: 0, y: 0 };
      const current = { x: 0, y: 0 };
      const onMove = (e) => {
        const rect = mount.getBoundingClientRect();
        target.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        target.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      };
      if (!coarse && !reduceMotion) window.addEventListener("pointermove", onMove, { passive: true });

      let raf = 0;
      let visible = true;
      const clock = new THREE.Clock();

      const frame = () => {
        const t = clock.getElapsedTime();
        current.x += (target.x - current.x) * 0.05;
        current.y += (target.y - current.y) * 0.05;

        knot.rotation.x = t * 0.25;
        knot.rotation.y = t * 0.35;
        shell.rotation.y = -t * 0.08;
        shell.rotation.x = t * 0.05;
        ring1.rotation.z = t * 0.12;
        ring2.rotation.z = -t * 0.1;
        points.rotation.y = t * 0.015;
        orbs.forEach((o, i) => {
          const a = t * (0.5 + i * 0.12) + o.userData.phase;
          const rad = 2.9 - i * 0.2;
          o.position.set(Math.cos(a) * rad, Math.sin(a * 1.3) * 1.1, Math.sin(a) * rad * 0.6);
        });

        group.rotation.y = current.x * 0.5;
        group.rotation.x = current.y * 0.3;
        group.position.y = Math.sin(t * 0.8) * 0.12;

        renderer.render(scene, camera);
      };

      const loop = () => {
        if (disposed) return;
        raf = requestAnimationFrame(loop);
        if (visible && !document.hidden) frame();
      };

      if (reduceMotion) {
        knot.rotation.set(0.6, 0.8, 0);
        renderer.render(scene, camera);
      } else {
        loop();
      }

      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      });
      io.observe(mount);

      mount.dataset.ready = "true";

      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("pointermove", onMove);
        ro.disconnect();
        io.disconnect();
        [knotGeo, shellGeo, ringGeo, orbGeo, pGeo].forEach((g) => g.dispose());
        [knotMat, shellMat, ringMat, orbMat, pMat].forEach((m) => m.dispose());
        renderer.dispose();
        if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <div ref={mountRef} className="h-full w-full" />;
}
