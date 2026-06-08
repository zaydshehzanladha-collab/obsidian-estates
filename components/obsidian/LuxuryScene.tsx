"use client";

import { useEffect, useRef } from "react";

export function LuxuryScene({ className }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    let raf: number;
    let disposeAll: (() => void) | undefined;

    // Dynamic import of core three only — JSM examples cause webpack ESM errors
    import("three").then((THREE) => {
      if (!mountRef.current) return;

      const W = el.clientWidth || 560;
      const H = el.clientHeight || 900;

      // ── Renderer ──────────────────────────────────────────────────────────
      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setSize(W, H);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.3;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      // Solid cream background — matches site, avoids alpha edge artifacts
      renderer.setClearColor(new THREE.Color("#F9F6F2"), 1);
      el.appendChild(renderer.domElement);

      // ── Scene / Camera ─────────────────────────────────────────────────────
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, W / H, 0.1, 100);
      camera.position.set(0, 0.6, 9.2);
      camera.lookAt(0, 0, 0);

      // ── Palette ────────────────────────────────────────────────────────────
      const cGold      = new THREE.Color("#B89A6A");
      const cGoldLight = new THREE.Color("#D4B896");
      const cGoldDark  = new THREE.Color("#7A6040");

      // ── Materials ──────────────────────────────────────────────────────────
      // MeshPhysicalMaterial with clearcoat looks exceptional under direct lights
      const matTower = new THREE.MeshPhysicalMaterial({
        color: cGold,
        metalness: 0.75,
        roughness: 0.09,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        emissive: cGold,
        emissiveIntensity: 0.04,
      });

      const matSlab = new THREE.MeshPhysicalMaterial({
        color: cGoldDark,
        metalness: 0.9,
        roughness: 0.15,
        emissive: cGoldDark,
        emissiveIntensity: 0.02,
      });

      const matRingFn = (emiIntensity = 0.1) =>
        new THREE.MeshPhysicalMaterial({
          color: cGoldLight,
          metalness: 0.95,
          roughness: 0.03,
          clearcoat: 0.8,
          clearcoatRoughness: 0.02,
          emissive: cGold,
          emissiveIntensity: emiIntensity,
        });

      const matGlow = new THREE.MeshBasicMaterial({
        color: cGoldLight,
        transparent: true,
        opacity: 0.95,
      });

      // ── Tower — architectural LatheGeometry, octagonal faceting ────────────
      // Each [x, y] = [radius, height] revolved 8-sided around Y axis
      const profile = [
        [0,    3.9 ],
        [0.03, 3.65],
        [0.09, 3.15],
        [0.17, 2.85],
        [0.25, 2.55],
        [0.19, 2.30],  // setback — architectural articulation
        [0.28, 1.75],
        [0.31, 0.40],
        [0.33, -1.00],
        [0.37, -1.90],
        [0.43, -2.40],
        [0.52, -2.68],
        [0.58, -2.88],
        [0.60, -3.05],
        [0,    -3.05],
      ].map(([x, y]) => new THREE.Vector2(x, y));

      const towerGroup = new THREE.Group();
      scene.add(towerGroup);

      const towerGeo = new THREE.LatheGeometry(profile, 8);
      towerGeo.computeVertexNormals();
      const tower = new THREE.Mesh(towerGeo, matTower);
      tower.castShadow = true;
      tower.receiveShadow = true;
      towerGroup.add(tower);

      // Floor accent slabs
      const slabData = [
        { y: -2.90, r: 0.65 },
        { y: -2.40, r: 0.51 },
        { y: -1.80, r: 0.42 },
        { y: -0.80, r: 0.37 },
        { y:  0.45, r: 0.33 },
        { y:  1.75, r: 0.30 },
        { y:  2.35, r: 0.24 },
        { y:  2.85, r: 0.15 },
      ];
      slabData.forEach(({ y, r }) => {
        const slab = new THREE.Mesh(
          new THREE.CylinderGeometry(r + 0.06, r + 0.06, 0.038, 8),
          matSlab
        );
        slab.position.y = y;
        towerGroup.add(slab);
      });

      // Base platform
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(0.92, 1.02, 0.09, 8),
        matSlab
      );
      base.position.y = -3.16;
      towerGroup.add(base);

      // Crown accent dots
      [[-0.08, 3.18, 0.06], [0.08, 3.18, 0.06],
       [-0.08, 3.18, -0.06], [0.08, 3.18, -0.06]].forEach(([x, y, z]) => {
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), matGlow);
        dot.position.set(x, y, z);
        towerGroup.add(dot);
      });

      // ── Orbiting ring system ────────────────────────────────────────────────
      const ringsGroup = new THREE.Group();
      scene.add(ringsGroup);

      const ringDefs = [
        { r: 1.52, tube: 0.014, rx:  0.48, rz:  0.20, spd:  0.30, emi: 0.12 },
        { r: 2.05, tube: 0.009, rx: -0.62, rz:  0.52, spd: -0.19, emi: 0.07 },
        { r: 2.55, tube: 0.006, rx:  0.15, rz: -0.85, spd:  0.13, emi: 0.05 },
      ];

      const ringMeshes = ringDefs.map(({ r, tube, rx, rz, emi }) => {
        const mesh = new THREE.Mesh(
          new THREE.TorusGeometry(r, tube, 16, 180),
          matRingFn(emi)
        );
        mesh.rotation.x = rx;
        mesh.rotation.z = rz;
        ringsGroup.add(mesh);
        return mesh;
      });

      // ── Particle field ──────────────────────────────────────────────────────
      const N = 280;
      const pPos = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) {
        const r  = 2.8 + Math.random() * 3.8;
        const th = Math.random() * Math.PI * 2;
        const ph = (Math.random() - 0.5) * Math.PI * 1.3;
        pPos[i * 3]     = r * Math.cos(th) * Math.cos(ph);
        pPos[i * 3 + 1] = r * Math.sin(ph);
        pPos[i * 3 + 2] = r * Math.sin(th) * Math.cos(ph);
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
      const dust = new THREE.Points(pGeo, new THREE.PointsMaterial({
        color: cGold,
        size: 0.022,
        transparent: true,
        opacity: 0.4,
        sizeAttenuation: true,
      }));
      scene.add(dust);

      // ── Ground elements ─────────────────────────────────────────────────────
      const shadowCatcher = new THREE.Mesh(
        new THREE.PlaneGeometry(20, 20),
        new THREE.ShadowMaterial({ opacity: 0.07 })
      );
      shadowCatcher.rotation.x = -Math.PI / 2;
      shadowCatcher.position.y = -3.35;
      shadowCatcher.receiveShadow = true;
      scene.add(shadowCatcher);

      const groundGlow = new THREE.Mesh(
        new THREE.CircleGeometry(1.4, 64),
        new THREE.MeshBasicMaterial({ color: cGold, transparent: true, opacity: 0.06 })
      );
      groundGlow.rotation.x = -Math.PI / 2;
      groundGlow.position.y = -3.18;
      scene.add(groundGlow);

      // ── Lighting — rich 5-light rig (compensates for no env map) ────────────
      scene.add(new THREE.AmbientLight(0xfff8f0, 0.12));

      // Key — warm gold from upper-right, sweeps slowly in render loop
      const key = new THREE.DirectionalLight(new THREE.Color("#FFE4A8"), 5.0);
      key.position.set(6, 10, 5);
      key.castShadow = true;
      key.shadow.mapSize.setScalar(1024);
      key.shadow.camera.near = 1;
      key.shadow.camera.far = 30;
      key.shadow.camera.left = -5;
      key.shadow.camera.right = 5;
      key.shadow.camera.top = 8;
      key.shadow.camera.bottom = -8;
      scene.add(key);

      // Rim — cool blue-white from behind-left, creates edge separation
      const rim = new THREE.DirectionalLight(new THREE.Color("#BDD0FF"), 2.2);
      rim.position.set(-7, 1, -5);
      scene.add(rim);

      // Fill — warm from below-front, lifts shadow areas
      const fill = new THREE.PointLight(cGold, 1.5, 18);
      fill.position.set(0, -5, 5);
      scene.add(fill);

      // Accent — left side, cold white, adds dimensionality
      const accent = new THREE.DirectionalLight(new THREE.Color("#E8F0FF"), 1.0);
      accent.position.set(-4, 5, 3);
      scene.add(accent);

      // Top spot — hits the spire crown
      const topSpot = new THREE.SpotLight(new THREE.Color("#FFD580"), 3.0, 14, Math.PI / 10, 0.5, 1.5);
      topSpot.position.set(0.5, 10, 2);
      topSpot.target.position.set(0, 3.5, 0);
      scene.add(topSpot);
      scene.add(topSpot.target);

      // ── Mouse tracking ──────────────────────────────────────────────────────
      let tRotX = 0;
      let tRotY = 0;

      const onMouse = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        tRotX = ((e.clientY - rect.top) / rect.height - 0.5) * -0.32;
        tRotY = ((e.clientX - rect.left) / rect.width - 0.5) * 0.85;
      };
      el.addEventListener("mousemove", onMouse);

      // ── Resize ──────────────────────────────────────────────────────────────
      const onResize = () => {
        const nW = el.clientWidth;
        const nH = el.clientHeight;
        camera.aspect = nW / nH;
        camera.updateProjectionMatrix();
        renderer.setSize(nW, nH);
      };
      window.addEventListener("resize", onResize);

      // ── Animation loop ──────────────────────────────────────────────────────
      const t0 = performance.now();

      const tick = () => {
        raf = requestAnimationFrame(tick);
        const t = (performance.now() - t0) * 0.001;

        // Tower: smooth spring towards mouse target + slow auto-rotate
        towerGroup.rotation.x += (tRotX - towerGroup.rotation.x) * 0.045;
        towerGroup.rotation.y += (tRotY - towerGroup.rotation.y) * 0.045;
        tRotY += 0.0026;

        // Rings: follow at different lag for parallax depth
        ringsGroup.rotation.x += (tRotX * 0.55 - ringsGroup.rotation.x) * 0.032;
        ringsGroup.rotation.y += (tRotY - ringsGroup.rotation.y) * 0.036;

        // Vertical float (tower + rings desync slightly)
        const floatY = Math.sin(t * 0.38) * 0.14;
        towerGroup.position.y = floatY;
        ringsGroup.position.y = floatY * 0.65;

        // Individual ring orbits
        ringMeshes.forEach((m, i) => {
          m.rotation.y = t * ringDefs[i].spd;
        });

        // Particle drift
        dust.rotation.y = t * 0.028;
        dust.rotation.x = Math.sin(t * 0.09) * 0.06;

        // Key light arc sweep — constantly shifts specular highlights
        key.position.x = Math.sin(t * 0.11) * 7 + 2;
        key.position.z = Math.cos(t * 0.11) * 4 + 3;

        // Subtle camera sway — cinematic, barely perceptible
        camera.position.x = Math.sin(t * 0.05) * 0.22;
        camera.position.y = 0.6 + Math.sin(t * 0.07 + 1.2) * 0.12;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
      };
      tick();

      disposeAll = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", onResize);
        el.removeEventListener("mousemove", onMouse);
        if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
        renderer.dispose();
        scene.clear();
      };
    });

    return () => {
      cancelAnimationFrame(raf);
      disposeAll?.();
    };
  }, []);

  return (
    <div ref={mountRef} className={`w-full h-full ${className ?? ""}`} />
  );
}
