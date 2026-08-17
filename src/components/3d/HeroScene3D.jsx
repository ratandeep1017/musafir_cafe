import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroScene3D({ mousePos, scrollProgress }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Warm Ambient Light & Point Light (representing the warm café sun / lantern)
    const ambientLight = new THREE.AmbientLight(0xf3e6c4, 1.2);
    scene.add(ambientLight);

    const sunPointLight = new THREE.PointLight(0xd7bd83, 3, 50);
    sunPointLight.position.set(10, 10, 15);
    scene.add(sunPointLight);

    // Generate Golden Fireflies / Dust Motes
    const particleCount = prefersReducedMotion ? 40 : 160;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    const speeds = new Float32Array(particleCount);
    const offsets = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 45;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 35;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
      scales[i] = Math.random() * 0.8 + 0.4;
      speeds[i] = Math.random() * 0.4 + 0.2;
      offsets[i] = Math.random() * Math.PI * 2;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('scale', new THREE.BufferAttribute(scales, 1));

    // Custom Canvas Texture for glowing circular ember
    const createParticleTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, 'rgba(255, 248, 220, 1)');
      gradient.addColorStop(0.25, 'rgba(215, 189, 131, 0.85)');
      gradient.addColorStop(0.6, 'rgba(185, 145, 75, 0.35)');
      gradient.addColorStop(1, 'rgba(185, 145, 75, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 64, 64);

      const texture = new THREE.CanvasTexture(canvas);
      return texture;
    };

    const material = new THREE.PointsMaterial({
      size: 1.4,
      map: createParticleTexture(),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const fireflyParticles = new THREE.Points(geometry, material);
    scene.add(fireflyParticles);

    // Floating mountain geometry planes for deep parallax
    const createMountainMesh = (color, zPos, yOffset, scaleY) => {
      const shape = new THREE.Shape();
      shape.moveTo(-35, -20);
      shape.lineTo(-35, yOffset);
      shape.bezierCurveTo(-15, yOffset + 4, 0, yOffset - 3, 15, yOffset + 5);
      shape.bezierCurveTo(25, yOffset + 8, 30, yOffset + 2, 35, yOffset + 4);
      shape.lineTo(35, -20);
      shape.closePath();

      const geom = new THREE.ShapeGeometry(shape);
      const mat = new THREE.MeshBasicMaterial({
        color: color,
        transparent: true,
        opacity: 0.15
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.z = zPos;
      mesh.position.y = -6;
      mesh.scale.set(1, scaleY, 1);
      return mesh;
    };

    const distantHills = createMountainMesh(0x78856c, -12, 4, 1.2);
    const midHills = createMountainMesh(0x263b32, -6, 2, 0.9);
    scene.add(distantHills);
    scene.add(midHills);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Animate fireflies
      if (!prefersReducedMotion) {
        const pos = fireflyParticles.geometry.attributes.position.array;
        for (let i = 0; i < particleCount; i++) {
          const idx = i * 3;
          pos[idx + 1] += Math.sin(elapsed * speeds[i] + offsets[i]) * 0.02;
          pos[idx] += Math.cos(elapsed * (speeds[i] * 0.8) + offsets[i]) * 0.015;

          // Wrap boundaries
          if (pos[idx + 1] > 20) pos[idx + 1] = -18;
          if (pos[idx + 1] < -18) pos[idx + 1] = 20;
          if (pos[idx] > 25) pos[idx] = -25;
          if (pos[idx] < -25) pos[idx] = 25;
        }
        fireflyParticles.geometry.attributes.position.needsUpdate = true;
      }

      // Parallax reaction to mouse
      const targetCamX = (mousePos.current.x * 2.5);
      const targetCamY = (-mousePos.current.y * 2.0) - (scrollProgress.current * 8);

      camera.position.x += (targetCamX - camera.position.x) * 0.05;
      camera.position.y += (targetCamY - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      // Parallax on layered hills
      distantHills.position.x = -targetCamX * 0.2;
      midHills.position.x = -targetCamX * 0.5;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      className="hero-3d-canvas-container" 
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 2
      }}
      aria-hidden="true"
    />
  );
}
