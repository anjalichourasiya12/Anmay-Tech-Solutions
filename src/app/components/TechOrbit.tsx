"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function TechOrbit() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;

    if (!mount) {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 80);
    camera.position.set(0, 0.3, 7.5);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true,
    });
    renderer.setClearColor(0xffffff, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    group.position.set(1.45, -0.2, 0);
    scene.add(group);

    const cubeMaterial = new THREE.MeshPhysicalMaterial({
      color: "#2563EB",
      emissive: "#1D4ED8",
      emissiveIntensity: 0.22,
      metalness: 0.35,
      roughness: 0.16,
      transparent: true,
      opacity: 0.76,
      clearcoat: 1,
    });

    const cube = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.92, 0.92), cubeMaterial);
    cube.position.set(1.35, -0.7, 0);
    group.add(cube);

    const wire = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, 1.18, 1.18, 4, 4, 4),
      new THREE.MeshBasicMaterial({
        color: "#60A5FA",
        transparent: true,
        opacity: 0.28,
        wireframe: true,
      }),
    );
    wire.position.copy(cube.position);
    group.add(wire);

    const ringMaterial = new THREE.MeshBasicMaterial({
      color: "#2563EB",
      transparent: true,
      opacity: 0.45,
    });

    const rings = [1.05, 1.35, 1.7].map((radius, index) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.012, 12, 150),
        ringMaterial,
      );
      ring.position.copy(cube.position);
      ring.rotation.set(1.28, index * 0.38, index * 0.44);
      group.add(ring);
      return ring;
    });

    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions: number[] = [];
    Array.from({ length: 360 }).forEach(() => {
      particlePositions.push(
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 4.8,
        -Math.random() * 7,
      );
    });
    particleGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(particlePositions, 3),
    );

    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: "#60A5FA",
        transparent: true,
        opacity: 0.5,
        size: 0.025,
      }),
    );
    scene.add(particles);

    scene.add(new THREE.AmbientLight("#FFFFFF", 1.8));

    const blueLight = new THREE.PointLight("#2563EB", 24, 8);
    blueLight.position.set(2, 0.2, 3);
    scene.add(blueLight);

    const goldLight = new THREE.PointLight("#F59E0B", 12, 6);
    goldLight.position.set(-2, 2, 2);
    scene.add(goldLight);

    const mouse = new THREE.Vector2();
    const onPointerMove = (event: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      mouse.y = -((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    mount.addEventListener("pointermove", onPointerMove);

    const resize = () => {
      const width = Math.max(mount.clientWidth, 1);
      const height = Math.max(mount.clientHeight, 1);
      const isMobile = width < 768;
      group.scale.setScalar(isMobile ? 0.7 : 1);
      group.position.set(isMobile ? 0.45 : 1.45, isMobile ? -0.45 : -0.2, 0);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    resize();

    let animationFrame = 0;
    const animate = () => {
      const time = performance.now() * 0.001;
      group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, mouse.x * 0.08, 0.035);
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, mouse.y * 0.05, 0.035);
      cube.rotation.y = time * 0.42;
      cube.rotation.x = Math.sin(time * 0.9) * 0.14;
      wire.rotation.y = -time * 0.35;
      wire.rotation.x = cube.rotation.x;
      rings.forEach((ring, index) => {
        ring.rotation.z = time * (0.4 + index * 0.18);
        ring.scale.setScalar(1 + Math.sin(time * 1.4 + index) * 0.04);
      });
      particles.rotation.y = time * 0.018;
      renderer.render(scene, camera);
      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrame);
      mount.removeEventListener("pointermove", onPointerMove);
      resizeObserver.disconnect();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
      cube.geometry.dispose();
      cubeMaterial.dispose();
      wire.geometry.dispose();
      (wire.material as THREE.Material).dispose();
      rings.forEach((ring) => ring.geometry.dispose());
      ringMaterial.dispose();
      particleGeometry.dispose();
      (particles.material as THREE.Material).dispose();
    };
  }, []);

  return <div aria-hidden="true" className="absolute inset-0" data-tech-orbit ref={mountRef} />;
}
