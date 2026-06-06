import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeGlobeProps {
  co2Saved: number;
}

export const ThreeGlobe: React.FC<ThreeGlobeProps> = ({ co2Saved }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth || 300;
    const height = containerRef.current.clientHeight || 300;

    // Scene setup
    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 18;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    // Clear any previous canvas
    containerRef.current.innerHTML = '';
    containerRef.current.appendChild(renderer.domElement);

    // Globe Group
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // Base Sphere (Glassy Earth)
    const sphereGeo = new THREE.SphereGeometry(5, 32, 32);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0x0D59D6,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    });
    const globeBase = new THREE.Mesh(sphereGeo, sphereMat);
    globeGroup.add(globeBase);

    // Continent Nodes (glowing points)
    const pointGeo = new THREE.SphereGeometry(0.12, 8, 8);
    const pointMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
    
    // Generate scattered points representing eco-active Alstom offices/cities
    const pointsCount = 40;
    for (let i = 0; i < pointsCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 5.0; // sphere radius

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      const pointMesh = new THREE.Mesh(pointGeo, pointMat);
      pointMesh.position.set(x, y, z);
      globeGroup.add(pointMesh);
    }

    // Commute Arcs (Lines linking cities)
    const linesGroup = new THREE.Group();
    globeGroup.add(linesGroup);
    
    const arcCount = 6;
    const colors = [0x0D59D6, 0x000000, 0x002D62];
    
    for (let i = 0; i < arcCount; i++) {
      const startLat = (Math.random() - 0.5) * Math.PI;
      const startLng = Math.random() * Math.PI * 2;
      const endLat = (Math.random() - 0.5) * Math.PI;
      const endLng = Math.random() * Math.PI * 2;
      
      const r = 5.05;
      
      // Calculate coordinates
      const startX = r * Math.cos(startLat) * Math.cos(startLng);
      const startY = r * Math.sin(startLat);
      const startZ = r * Math.cos(startLat) * Math.sin(startLng);
      
      const endX = r * Math.cos(endLat) * Math.cos(endLng);
      const endY = r * Math.sin(endLat);
      const endZ = r * Math.cos(endLat) * Math.sin(endLng);
      
      const start = new THREE.Vector3(startX, startY, startZ);
      const end = new THREE.Vector3(endX, endY, endZ);
      
      // Interpolate for curved arc
      const points: THREE.Vector3[] = [];
      const steps = 30;
      for (let j = 0; j <= steps; j++) {
        const t = j / steps;
        const p = new THREE.Vector3().lerpVectors(start, end, t);
        // Elevate middle to create arch
        const distance = start.distanceTo(end);
        const arcHeight = distance * 0.25;
        const multiplier = 1 + Math.sin(t * Math.PI) * (arcHeight / r);
        p.multiplyScalar(multiplier);
        points.push(p);
      }
      
      const curveGeo = new THREE.BufferGeometry().setFromPoints(points);
      const curveMat = new THREE.LineBasicMaterial({
        color: colors[i % colors.length],
        transparent: true,
        opacity: 0.6,
      });
      const line = new THREE.Line(curveGeo, curveMat);
      linesGroup.add(line);
    }

    // Outer Atmosphere Glow Ring
    const ringGeo = new THREE.RingGeometry(5.4, 5.6, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x0D59D6,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.2,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    scene.add(ring);

    // Orbiting Satellites (glowing pods)
    const satGeo = new THREE.BoxGeometry(0.25, 0.25, 0.25);
    const satMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
    const satMesh = new THREE.Mesh(satGeo, satMat);
    scene.add(satMesh);

    // Lighting (ambient and directional)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(5, 3, 5);
    scene.add(dirLight);

    // Animation variables
    let animationId: number;
    let satAngle = 0;
    
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Rotate Globe
      globeGroup.rotation.y += 0.003;
      globeGroup.rotation.x += 0.001;

      // Orbit Satellite
      satAngle += 0.015;
      satMesh.position.x = 6.8 * Math.cos(satAngle);
      satMesh.position.z = 6.8 * Math.sin(satAngle);
      satMesh.position.y = 2.0 * Math.sin(satAngle * 0.5);
      satMesh.rotation.y += 0.02;

      renderer.render(scene, camera);
    };

    animate();

    // Handle Resize
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      if (renderer) {
        renderer.dispose();
      }
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%', minHeight: '220px' }} />
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center',
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.85)',
        padding: '12px 18px',
        borderRadius: '50%',
        backdropFilter: 'blur(2px)',
        border: '1px solid rgba(13, 89, 214, 0.15)',
        width: '140px',
        height: '140px',
      }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-sub)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>CO₂ SAVED</span>
        <span style={{ fontSize: '1.8rem', fontWeight: 800, color: '#00D084', marginTop: '2px', fontFamily: 'var(--font-poppins)' }}>{co2Saved}kg</span>
        <span style={{ fontSize: '0.65rem', color: '#0D59D6', fontWeight: 700 }}>ECO IMPACT</span>
      </div>
    </div>
  );
};
