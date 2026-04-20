import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const W = mount.clientWidth;
    const H = mount.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 100);
    camera.position.set(0, 0, 5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // ─── Floating torus knot (centerpiece) ───
    const torusGeo = new THREE.TorusKnotGeometry(1.2, 0.38, 160, 20, 2, 3);
    const torusMat = new THREE.MeshStandardMaterial({
      color: 0x0a0a14,
      metalness: 0.95,
      roughness: 0.08,
      envMapIntensity: 1.2,
    });
    const torus = new THREE.Mesh(torusGeo, torusMat);
    scene.add(torus);

    // Wireframe overlay on torus
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x38dcdc,
      wireframe: true,
      transparent: true,
      opacity: 0.06,
    });
    const wire = new THREE.Mesh(torusGeo, wireMat);
    scene.add(wire);

    // ─── Outer glowing ring ───
    const ringGeo = new THREE.TorusGeometry(2.2, 0.015, 8, 120);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x38dcdc, transparent: true, opacity: 0.25 });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI / 2.5;
    scene.add(ring1);

    const ring2Mat = new THREE.MeshBasicMaterial({ color: 0x8b5cf6, transparent: true, opacity: 0.18 });
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.012, 8, 120), ring2Mat);
    ring2.rotation.x = Math.PI / 3;
    ring2.rotation.y = Math.PI / 4;
    scene.add(ring2);

    // ─── Orbiting spheres ───
    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);
    const orbs = [];
    const orbColors = [0x38dcdc, 0x8b5cf6, 0x38dcdc, 0xffffff];
    const orbAngles = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2];
    const orbRadii = [2.8, 2.5, 2.9, 2.4];
    const orbSizes = [0.08, 0.06, 0.09, 0.05];
    orbColors.forEach((c, i) => {
      const sg = new THREE.SphereGeometry(orbSizes[i], 16, 16);
      const sm = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.8 });
      const s = new THREE.Mesh(sg, sm);
      s.position.set(
        Math.cos(orbAngles[i]) * orbRadii[i],
        Math.sin(orbAngles[i] * 0.7) * 0.5,
        Math.sin(orbAngles[i]) * orbRadii[i]
      );
      orbs.push({ mesh: s, angle: orbAngles[i], radius: orbRadii[i], speed: 0.003 + i * 0.001 });
      orbitGroup.add(s);
    });

    // ─── Particle field ───
    const particleCount = 280;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 3.5 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x38dcdc,
      size: 0.025,
      transparent: true,
      opacity: 0.45,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // ─── Lighting ───
    const ambLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambLight);

    const cyanLight = new THREE.PointLight(0x38dcdc, 3, 12);
    cyanLight.position.set(3, 2, 3);
    scene.add(cyanLight);

    const violetLight = new THREE.PointLight(0x8b5cf6, 2.5, 12);
    violetLight.position.set(-3, -2, -2);
    scene.add(violetLight);

    const whiteLight = new THREE.DirectionalLight(0xffffff, 0.8);
    whiteLight.position.set(1, 2, 4);
    scene.add(whiteLight);

    // Mouse interaction
    let mouseX = 0, mouseY = 0;
    const onMouse = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouse);

    // Animation loop
    let frame = 0;
    const animate = () => {
      frame++;
      const t = frame * 0.008;

      // Torus rotation
      torus.rotation.x = t * 0.4 + mouseY * 0.3;
      torus.rotation.y = t * 0.6 + mouseX * 0.3;
      wire.rotation.x = torus.rotation.x;
      wire.rotation.y = torus.rotation.y;

      // Rings
      ring1.rotation.z = t * 0.15;
      ring2.rotation.z = -t * 0.12;
      ring2.rotation.y = t * 0.08;

      // Orbiting spheres
      orbs.forEach((o, i) => {
        o.angle += o.speed;
        o.mesh.position.x = Math.cos(o.angle) * o.radius;
        o.mesh.position.z = Math.sin(o.angle) * o.radius;
        o.mesh.position.y = Math.sin(o.angle * 0.7 + i) * 0.6;
      });

      // Particles drift
      particles.rotation.y = t * 0.05;
      particles.rotation.x = t * 0.02;

      // Light pulsing
      cyanLight.intensity = 2.5 + Math.sin(t * 1.5) * 0.8;
      violetLight.intensity = 2 + Math.cos(t * 1.2) * 0.7;

      // Camera subtle movement
      camera.position.x += (mouseX * 0.4 - camera.position.x) * 0.04;
      camera.position.y += (mouseY * 0.3 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    renderer.setAnimationLoop(animate);

    // Resize
    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      renderer.setAnimationLoop(null);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="w-full h-full"
      style={{ background: 'transparent' }}
    />
  );
}