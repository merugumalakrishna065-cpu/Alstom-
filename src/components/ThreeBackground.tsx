import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const ThreeBackground: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    // 1. Scene Setup
    const scene = new THREE.Scene();
    scene.background = null; 

    // 2. Camera Setup
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(0, 14, 32);
    camera.lookAt(0, 0, 0);

    // 3. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.innerHTML = '';
    mountRef.current.appendChild(renderer.domElement);

    // 4. Commute Network Group
    const networkGroup = new THREE.Group();
    scene.add(networkGroup);

    // 5. Blueprint Grid Floor
    const grid = new THREE.GridHelper(50, 25, 0x0D59D6, 0xbfd9ff);
    grid.position.y = -3;
    if (grid.material && 'opacity' in grid.material) {
      grid.material.transparent = true;
      grid.material.opacity = 0.2;
    }
    scene.add(grid);

    // 6. Central Alstom HQ Node
    const hqNodeGroup = new THREE.Group();
    hqNodeGroup.position.set(0, 0, 0);
    networkGroup.add(hqNodeGroup);

    const hqCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.75, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0x0D59D6, transparent: true, opacity: 0.9 })
    );
    hqNodeGroup.add(hqCore);

    const hqRing = new THREE.Mesh(
      new THREE.RingGeometry(1.0, 1.15, 32),
      new THREE.MeshBasicMaterial({ color: 0x00D084, side: THREE.DoubleSide, transparent: true, opacity: 0.8 })
    );
    hqRing.rotation.x = Math.PI / 2;
    hqNodeGroup.add(hqRing);

    // 7. Outer Residential Hubs (Nodes)
    const hubNames = ['Miyapur', 'Kondapur', 'Madeenaguda', 'Gachibowli', 'Kukatpally', 'Begumpet', 'ORR Junction', 'Hitech City'];
    const hubsCount = hubNames.length;
    const outerNodes: THREE.Mesh[] = [];
    const outerRings: THREE.Mesh[] = [];
    const pathways: THREE.Vector3[][] = [];
    const lines: THREE.Line[] = [];
    const colors = [0x0D59D6, 0x00D084, 0xE30613];

    for (let i = 0; i < hubsCount; i++) {
      const angle = (i / hubsCount) * Math.PI * 2;
      const radius = 14 + Math.random() * 5;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const y = (Math.random() - 0.5) * 1.5;

      // Outer hub node mesh
      const hubMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.32, 16, 16),
        new THREE.MeshBasicMaterial({ color: colors[i % colors.length], transparent: true, opacity: 0.85 })
      );
      hubMesh.position.set(x, y, z);
      networkGroup.add(hubMesh);
      outerNodes.push(hubMesh);

      // Concentric scanner ring
      const hubRing = new THREE.Mesh(
        new THREE.RingGeometry(0.42, 0.48, 16),
        new THREE.MeshBasicMaterial({ color: colors[i % colors.length], transparent: true, opacity: 0.4, side: THREE.DoubleSide })
      );
      hubRing.position.set(x, y, z);
      hubRing.rotation.x = Math.PI / 2;
      networkGroup.add(hubRing);
      outerRings.push(hubRing);

      // Generate Bezier curved pathway towards Alstom HQ (0, 0, 0)
      const start = hubMesh.position;
      const end = new THREE.Vector3(0, 0, 0);
      const points: THREE.Vector3[] = [];
      const steps = 30;

      for (let j = 0; j <= steps; j++) {
        const t = j / steps;
        const p = new THREE.Vector3().lerpVectors(start, end, t);
        const arc = Math.sin(t * Math.PI) * 2.2;
        p.y += arc;
        points.push(p);
      }
      pathways.push(points);

      // Render the curve lines
      const curveGeo = new THREE.BufferGeometry().setFromPoints(points);
      const curveMat = new THREE.LineBasicMaterial({
        color: colors[i % colors.length],
        transparent: true,
        opacity: 0.25,
      });
      const line = new THREE.Line(curveGeo, curveMat);
      networkGroup.add(line);
      lines.push(line);
    }

    // 8. Vehicle Pods (Carpools) traveling along pathways
    const pods: Array<{ mesh: THREE.Mesh; path: THREE.Vector3[]; progress: number; speed: number }> = [];
    const podsCount = 8;

    for (let i = 0; i < podsCount; i++) {
      const podColor = colors[i % colors.length];
      const podMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.28, 8, 8),
        new THREE.MeshBasicMaterial({ color: podColor, transparent: true, opacity: 0.95 })
      );
      
      const pathIndex = i % pathways.length;
      const path = pathways[pathIndex];
      const speed = 0.0035 + Math.random() * 0.0035;
      const progress = Math.random();

      networkGroup.add(podMesh);
      pods.push({ mesh: podMesh, path, progress, speed });
    }

    // 9. Particle Flow Streams (Smaller dots traveling rapidly along pathways)
    const streamParticles: Array<{ mesh: THREE.Mesh; path: THREE.Vector3[]; progress: number; speed: number }> = [];
    
    pathways.forEach((path, pathIdx) => {
      const pathColor = colors[pathIdx % colors.length];
      const particlesOnPath = 3;
      for (let p = 0; p < particlesOnPath; p++) {
        const particleMesh = new THREE.Mesh(
          new THREE.SphereGeometry(0.12, 6, 6),
          new THREE.MeshBasicMaterial({ color: pathColor, transparent: true, opacity: 0.65 })
        );
        
        // Stagger starting progress
        const progress = p / particlesOnPath;
        const speed = 0.007 + Math.random() * 0.005; // Faster stream motion

        networkGroup.add(particleMesh);
        streamParticles.push({ mesh: particleMesh, path, progress, speed });
      }
    });

    // 10. Interactive Mouse Parallax variables
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX - window.innerWidth / 2) / 100;
      mouseY = (event.clientY - window.innerHeight / 2) / 100;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // 11. Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      
      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      // Rotate network group at a visible, active pace
      networkGroup.rotation.y = time * 0.07;

      // Animate HQ central core & rings
      hqCore.scale.setScalar(1 + Math.sin(time * 3) * 0.07);
      hqRing.rotation.z = -time * 0.8;
      hqRing.scale.setScalar(1 + Math.sin(time * 2) * 0.08);

      // Animate outer scanner rings (pulsate)
      outerRings.forEach((ring, idx) => {
        ring.scale.setScalar(1 + Math.sin(time * 3.5 + idx) * 0.18);
        ring.rotation.z = time * 0.3;
      });

      // Pulse connection lines opacity
      lines.forEach((line, idx) => {
        if (line.material && 'opacity' in line.material) {
          line.material.opacity = 0.18 + Math.sin(time * 4.5 + idx) * 0.08;
        }
      });

      // Animate pods along pathways
      pods.forEach((pod) => {
        pod.progress += pod.speed;
        if (pod.progress >= 1) {
          pod.progress = 0;
          const pathIndex = Math.floor(Math.random() * pathways.length);
          pod.path = pathways[pathIndex];
        }

        const pointCount = pod.path.length;
        const floatIdx = pod.progress * (pointCount - 1);
        const idx = Math.floor(floatIdx);
        const nextIdx = Math.min(idx + 1, pointCount - 1);
        const weight = floatIdx - idx;

        if (pod.path[idx] && pod.path[nextIdx]) {
          pod.mesh.position.lerpVectors(pod.path[idx], pod.path[nextIdx], weight);
        }
      });

      // Animate flowing stream particles along pathways
      streamParticles.forEach((particle) => {
        particle.progress += particle.speed;
        if (particle.progress >= 1) {
          particle.progress = 0;
        }

        const pointCount = particle.path.length;
        const floatIdx = particle.progress * (pointCount - 1);
        const idx = Math.floor(floatIdx);
        const nextIdx = Math.min(idx + 1, pointCount - 1);
        const weight = floatIdx - idx;

        if (particle.path[idx] && particle.path[nextIdx]) {
          particle.mesh.position.lerpVectors(particle.path[idx], particle.path[nextIdx], weight);
        }
      });

      // Orbit camera continuously around the Y axis (3D continuous flight path)
      const orbitSpeed = time * 0.06;
      const radius = 28 + Math.sin(time * 0.1) * 3;
      
      const targetCamX = mouseX * 2.5 + Math.cos(orbitSpeed) * radius;
      const targetCamY = -mouseY * 2 + 13 + Math.sin(time * 0.08) * 3;
      const targetCamZ = Math.sin(orbitSpeed) * radius;
      
      camera.position.x += (targetCamX - camera.position.x) * 0.05;
      camera.position.y += (targetCamY - camera.position.y) * 0.05;
      camera.position.z += (targetCamZ - camera.position.z) * 0.05;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -1,
        pointerEvents: 'none',
        opacity: 0.38,
        background: 'transparent',
      }}
    />
  );
};
