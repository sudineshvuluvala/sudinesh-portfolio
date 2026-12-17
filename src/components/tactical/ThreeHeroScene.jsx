import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeHeroScene({ imageSrc = '/profile.webp' }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    const scene = new THREE.Scene();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 680;

    const camera = new THREE.PerspectiveCamera(42, width / Math.max(1, height), 0.1, 100);
    camera.position.set(0, 0, 5.6);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(width >= 992 ? 1.55 : 0, -0.05, 0);
    scene.add(sculptureGroup);

    // Subtle floating atmospheric dust around head & shoulders
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const dustCount = isCoarse ? 90 : 220;
    const dustPos = new Float32Array(dustCount * 3);
    const dustCol = new Float32Array(dustCount * 3);
    const champagne = new THREE.Color('#D6C29F');
    const silver = new THREE.Color('#C8CCD4');

    for (let i = 0; i < dustCount; i += 1) {
      dustPos[i * 3] = (Math.random() - 0.5) * 11;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 7;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 4.5;
      const c = i % 3 === 0 ? champagne : silver;
      dustCol[i * 3] = c.r;
      dustCol[i * 3 + 1] = c.g;
      dustCol[i * 3 + 2] = c.b;
    }

    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    dustGeo.setAttribute('color', new THREE.BufferAttribute(dustCol, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.024,
      vertexColors: true,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    let portraitGeo = null;
    let portraitMat = null;
    let portraitPoints = null;
    let cancelled = false;

    // Sample the real portrait into a 3D monochromatic point-cloud sculpture
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;
      const cols = isCoarse ? 130 : 210;
      const rows = isCoarse ? 150 : 240;
      const off = document.createElement('canvas');
      off.width = cols;
      off.height = rows;
      const octx = off.getContext('2d');
      if (!octx) return;

      // Center-top crop matching portrait framing
      const sSize = Math.min(img.width, img.height);
      const sx = (img.width - sSize) * 0.5;
      const sy = Math.max(0, (img.height - sSize) * 0.12);
      octx.drawImage(img, sx, sy, sSize, sSize, 0, 0, cols, rows);

      const { data } = octx.getImageData(0, 0, cols, rows);
      const posList = [];
      const colList = [];
      const softWhite = new THREE.Color('#F4F4F2');
      const coolGrey = new THREE.Color('#8E94A0');

      const step = 1;
      for (let y = 0; y < rows; y += step) {
        for (let x = 0; x < cols; x += step) {
          const idx = (y * cols + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

          // Vignette fade at edges so portrait emerges from darkness
          const nx = (x / cols) * 2 - 1;
          const ny = 1 - (y / rows) * 2;
          const radial = Math.sqrt(nx * nx * 1.1 + ny * ny * 0.85);
          const vignette = Math.max(0, 1 - Math.pow(Math.max(0, radial - 0.35) / 0.72, 2));
          const intensity = lum * vignette;

          if (intensity < 0.09) continue;

          // Sculptural Z-depth from luminance + subtle facial volume curve
          const px = nx * 1.65 + (Math.random() - 0.5) * 0.006;
          const py = ny * 1.9 + (Math.random() - 0.5) * 0.006;
          const pz = intensity * 0.92 + Math.max(0, 1 - radial) * 0.35 - 0.35;

          posList.push(px, py, pz);

          // Monochromatic white, silver, champagne & cool-grey shading
          const c = new THREE.Color();
          if (intensity > 0.72) {
            c.copy(softWhite).lerp(champagne, 0.22);
          } else if (intensity > 0.38) {
            c.copy(silver).lerp(champagne, 0.18);
          } else {
            c.copy(coolGrey).multiplyScalar(0.7 + intensity);
          }
          colList.push(c.r, c.g, c.b);
        }
      }

      portraitGeo = new THREE.BufferGeometry();
      portraitGeo.setAttribute('position', new THREE.Float32BufferAttribute(posList, 3));
      portraitGeo.setAttribute('color', new THREE.Float32BufferAttribute(colList, 3));

      portraitMat = new THREE.PointsMaterial({
        size: isCoarse ? 0.022 : 0.017,
        vertexColors: true,
        transparent: true,
        opacity: 0.94,
        depthWrite: false,
      });

      portraitPoints = new THREE.Points(portraitGeo, portraitMat);
      sculptureGroup.add(portraitPoints);
    };
    img.src = imageSrc;

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      pointer.tx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointer.ty = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 680;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      sculptureGroup.position.x = w >= 992 ? 1.55 : 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let rafId = null;
    let clock = 0;
    const animate = () => {
      if (!document.hidden) {
        clock += 0.008;
        pointer.x += (pointer.tx - pointer.x) * 0.06;
        pointer.y += (pointer.ty - pointer.y) * 0.06;

        const scrollTilt = Math.min(0.4, window.scrollY * 0.0007);
        sculptureGroup.rotation.y = pointer.x * 0.24 + Math.sin(clock * 0.7) * 0.06 + scrollTilt;
        sculptureGroup.rotation.x = -pointer.y * 0.14;

        dustPoints.rotation.y = clock * 0.08 + pointer.x * 0.08;
        dustPoints.rotation.x = Math.sin(clock * 0.4) * 0.04;

        renderer.render(scene, camera);
      }
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      if (portraitGeo) portraitGeo.dispose();
      if (portraitMat) portraitMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [imageSrc]);

  return <div ref={mountRef} className="three-hero-canvas" aria-hidden="true" />;
}
