import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function FloatingCards3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const W = mount.clientWidth;
    const H = mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, W / H, 0.1, 100);
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // Floating glass panels
    const panels = [];
    const panelData = [
      { x: -2.5, y: 1.2, z: 0, rx: 0.1, ry: -0.3, color: 0x38dcdc, w: 2.2, h: 1.4 },
      { x: 2.2, y: -0.8, z: -1, rx: -0.15, ry: 0.4, color: 0x8b5cf6, w: 2, h: 1.3 },
      { x: 0.5, y: 1.8, z: -2, rx: 0.2, ry: 0.1, color: 0x38dcdc, w: 1.5, h: 1 },
      { x: -1.8, y: -1.5, z: -1.5, rx: -0.1, ry: -0.2, color: 0x8b5cf6, w: 1.8, h: 1.1 },
    ];

    panelData.forEach((d) => {
      const geo = new THREE.PlaneGeometry(d.w, d.h, 1, 1);
      const mat = new THREE.MeshStandardMaterial({
        color: 0x0a0a18,
        metalness: 0.5,
        roughness: 0.3,
        transparent: true,
        opacity: 0.6,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(d.x, d.y, d.z);
      mesh.rotation.set(d.rx, d.ry, 0);
      scene.add(mesh);

      // Edge glow
      const edgeGeo = new THREE.EdgesGeometry(geo);
      const edgeMat = new THREE.LineBasicMaterial({ color: d.color, transparent: true, opacity: 0.4 });
      const edges = new THREE.LineSegments(edgeGeo, edgeMat);
      edges.position.copy(mesh.position);
      edges.rotation.copy(mesh.rotation);
      scene.add(edges);

      panels.push({ mesh, edges, offset: Math.random() * Math.PI * 2, speed: 0.3 + Math.random() * 0.2 });
    });

    // Ambient light + accent lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.3));
    const l1 = new THREE.PointLight(0x38dcdc, 4, 15);
    l1.position.set(3, 3, 5);
    scene.add(l1);
    const l2 = new THREE.PointLight(0x8b5cf6, 3, 15);
    l2.position.set(-3, -2, 3);
    scene.add(l2);

    // Particles
    const pCount = 180;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 14;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pm = new THREE.PointsMaterial({ color: 0x38dcdc, size: 0.022, transparent: true, opacity: 0.35 });
    scene.add(new THREE.Points(pg, pm));

    let mouseX = 0, mouseY = 0;
    const onMouse = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouse);

    let frame = 0;
    const animate = () => {
      frame++;
      const t = frame * 0.008;

      panels.forEach((p) => {
        p.mesh.position.y += Math.sin(t * p.speed + p.offset) * 0.003;
        p.mesh.rotation.y += Math.sin(t * 0.3 + p.offset) * 0.001;
        p.edges.position.copy(p.mesh.position);
        p.edges.rotation.copy(p.mesh.rotation);
      });

      camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.03;
      camera.position.y += (mouseY * 0.3 - camera.position.y) * 0.03;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };
    renderer.setAnimationLoop(animate);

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

  return <div ref={mountRef} className="w-full h-full" />;
}