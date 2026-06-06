import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const ThreeMiniCarLogo: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const width = 72;
    const height = 72;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(2.4, 1.8, 3.2);
    camera.lookAt(0, 0.1, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    // Car Group
    const carGroup = new THREE.Group();
    scene.add(carGroup);

    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xE30613, // Alstom Red
      roughness: 0.25,
      metalness: 0.8,
    });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0xddeeff,
      roughness: 0.1,
    });
    const blackMat = new THREE.MeshStandardMaterial({ color: 0x111111 });

    // Chassis
    const chassisGeo = new THREE.BoxGeometry(1.0, 0.2, 0.5);
    const chassis = new THREE.Mesh(chassisGeo, bodyMat);
    chassis.position.y = 0.12;
    carGroup.add(chassis);

    // Cabin
    const cabinGeo = new THREE.BoxGeometry(0.5, 0.18, 0.44);
    const cabin = new THREE.Mesh(cabinGeo, bodyMat);
    cabin.position.set(-0.05, 0.28, 0);
    carGroup.add(cabin);

    // Windshield
    const glassGeo = new THREE.BoxGeometry(0.46, 0.16, 0.46);
    const glass = new THREE.Mesh(glassGeo, glassMat);
    glass.position.set(-0.05, 0.28, 0);
    carGroup.add(glass);

    // Wheels
    const wheelGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.08, 12);
    wheelGeo.rotateX(Math.PI / 2);

    const wheelPositions = [
      new THREE.Vector3(0.3, 0.08, 0.26),
      new THREE.Vector3(0.3, 0.08, -0.26),
      new THREE.Vector3(-0.3, 0.08, 0.26),
      new THREE.Vector3(-0.3, 0.08, -0.26),
    ];

    wheelPositions.forEach((pos) => {
      const w = new THREE.Mesh(wheelGeo, blackMat);
      w.position.copy(pos);
      carGroup.add(w);
    });

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
    dirLight.position.set(2, 4, 3);
    scene.add(dirLight);

    // Animation Loop
    let animId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Spin car slowly
      carGroup.rotation.y = time * 0.9;
      // Gentle floating bob
      carGroup.position.y = Math.sin(time * 2) * 0.04;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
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
        width: '72px',
        height: '72px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'transparent',
      }}
    />
  );
};
