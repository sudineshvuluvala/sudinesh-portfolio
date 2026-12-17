import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeHeroScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return undefined;
    }

    const scene = new THREE.Scene();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 640;

    const camera = new THREE.PerspectiveCamera(45, width / Math.max(1, height), 0.1, 100);
    camera.position.set(0, 0, 7.5);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Stark-Tech Orbital Group positioned toward the right hero column on desktop
    const orbitalGroup = new THREE.Group();
    orbitalGroup.position.set(width >= 992 ? 2.1 : 0, 0.2, 0);
    scene.add(orbitalGroup);

    const coreGeo = new THREE.IcosahedronGeometry(1.15, 1);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x5cd6ff,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    orbitalGroup.add(coreMesh);

    const ringGeo1 = new THREE.TorusGeometry(1.75, 0.018, 12, 80);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xe23636,
      transparent: true,
      opacity: 0.52,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.35;
    orbitalGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.25, 0.014, 12, 96);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xf5b544,
      transparent: true,
      opacity: 0.38,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.y = Math.PI * 0.28;
    orbitalGroup.add(ring2);

    // Subtle 3D particle field
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const starCount = isCoarse ? 80 : 180;
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    const starsGeo = new THREE.BufferGeometry();
    starsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const starsMat = new THREE.PointsMaterial({
      color: 0x5cd6ff,
      size: 0.045,
      transparent: true,
      opacity: 0.55,
    });
    const stars = new THREE.Points(starsGeo, starsMat);
    scene.add(stars);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      pointer.tx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointer.ty = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 640;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      orbitalGroup.position.x = w >= 992 ? 2.1 : 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let rafId = null;
    const animate = () => {
      if (!document.hidden) {
        pointer.x += (pointer.tx - pointer.x) * 0.06;
        pointer.y += (pointer.ty - pointer.y) * 0.06;

        const scrollFactor = Math.min(2.5, window.scrollY * 0.002);
        coreMesh.rotation.y += 0.0035;
        coreMesh.rotation.x += 0.0018;
        ring1.rotation.z += 0.004;
        ring2.rotation.z -= 0.003;

        orbitalGroup.rotation.y = pointer.x * 0.35 + scrollFactor * 0.4;
        orbitalGroup.rotation.x = -pointer.y * 0.25;
        stars.rotation.y = pointer.x * 0.08 + scrollFactor * 0.1;

        renderer.render(scene, camera);
      }
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      coreGeo.dispose();
      coreMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      starsGeo.dispose();
      starsMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="three-hero-canvas" aria-hidden="true" />;
}
