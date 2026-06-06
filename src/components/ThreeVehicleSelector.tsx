import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ThreeVehicleSelectorProps {
  selectedColor: string;
  selectedType: 'sedan' | 'suv' | 'hatchback';
  onChangeVehicleDetails: (details: { model: string; colorName: string }) => void;
}

export const ThreeVehicleSelector: React.FC<ThreeVehicleSelectorProps> = ({
  selectedColor,
  selectedType,
  onChangeVehicleDetails,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const carGroupRef = useRef<THREE.Group | null>(null);

  // Mouse interaction state
  const isDragging = useRef(false);
  const previousMousePosition = useRef({ x: 0, y: 0 });

  // Map color hex to display names
  const getColorName = (hex: string) => {
    switch (hex.toLowerCase()) {
      case '#0066ff': return 'Alstom Blue';
      case '#00d084': return 'Eco Green';
      case '#ffaa00': return 'Speedy Orange';
      case '#ff4444': return 'Safety Red';
      case '#ffffff': return 'Summit White';
      default: return 'Custom Shade';
    }
  };

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth || 400;
    const height = containerRef.current.clientHeight || 280;

    // Scene
    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(6, 4, 8);
    camera.lookAt(0, 0.3, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    
    containerRef.current.innerHTML = '';
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Grid Floor
    const gridHelper = new THREE.GridHelper(12, 12, 0x0066FF, 0x8093A8);
    gridHelper.position.y = -0.5;
    scene.add(gridHelper);

    // Platform Base (glowing ring under car)
    const platformGeo = new THREE.CylinderGeometry(2.5, 2.5, 0.05, 32);
    const platformMat = new THREE.MeshBasicMaterial({
      color: 0x0066FF,
      transparent: true,
      opacity: 0.1,
    });
    const platform = new THREE.Mesh(platformGeo, platformMat);
    platform.position.y = -0.49;
    scene.add(platform);

    const platformRingGeo = new THREE.RingGeometry(2.4, 2.5, 32);
    const platformRingMat = new THREE.MeshBasicMaterial({
      color: 0x0066FF,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.3,
    });
    const platformRing = new THREE.Mesh(platformRingGeo, platformRingMat);
    platformRing.rotation.x = Math.PI / 2;
    platformRing.position.y = -0.48;
    scene.add(platformRing);

    // Car Parent Group
    const carGroup = new THREE.Group();
    scene.add(carGroup);
    carGroupRef.current = carGroup;

    // Recreate Car Mesh based on props
    const rebuildCar = () => {
      // Clear previous car parts
      while (carGroup.children.length > 0) {
        carGroup.remove(carGroup.children[0]);
      }

      const carColor = new THREE.Color(selectedColor);
      const glassColor = new THREE.Color(0xddeeff);
      const tireColor = new THREE.Color(0x002d62);
      const wheelHubColor = new THREE.Color(0xcccccc);
      
      const bodyMat = new THREE.MeshStandardMaterial({
        color: carColor,
        roughness: 0.2,
        metalness: 0.8,
      });

      const glassMat = new THREE.MeshStandardMaterial({
        color: glassColor,
        roughness: 0.1,
        transparent: true,
        opacity: 0.6,
      });

      const tireMat = new THREE.MeshStandardMaterial({
        color: tireColor,
        roughness: 0.9,
      });

      const hubMat = new THREE.MeshStandardMaterial({
        color: wheelHubColor,
        roughness: 0.5,
        metalness: 0.9,
      });

      // Construct vehicle based on selectedType
      if (selectedType === 'sedan') {
        // Main Lower Body
        const lowerGeo = new THREE.BoxGeometry(3.0, 0.6, 1.4);
        const lowerMesh = new THREE.Mesh(lowerGeo, bodyMat);
        lowerMesh.position.y = 0.1;
        lowerMesh.castShadow = true;
        carGroup.add(lowerMesh);

        // Cabin Upper Body
        const cabinGeo = new THREE.BoxGeometry(1.6, 0.55, 1.25);
        const cabinMesh = new THREE.Mesh(cabinGeo, bodyMat);
        cabinMesh.position.set(-0.1, 0.6, 0);
        cabinMesh.castShadow = true;
        carGroup.add(cabinMesh);

        // Windows (Glass boxes offset slightly)
        const windGeo = new THREE.BoxGeometry(1.5, 0.45, 1.28);
        const windMesh = new THREE.Mesh(windGeo, glassMat);
        windMesh.position.set(-0.1, 0.6, 0);
        carGroup.add(windMesh);

      } else if (selectedType === 'suv') {
        // Main Lower Body (Thicker, higher ground clearance)
        const lowerGeo = new THREE.BoxGeometry(3.1, 0.8, 1.5);
        const lowerMesh = new THREE.Mesh(lowerGeo, bodyMat);
        lowerMesh.position.y = 0.25;
        lowerMesh.castShadow = true;
        carGroup.add(lowerMesh);

        // Cabin Upper Body (Boxier, taller)
        const cabinGeo = new THREE.BoxGeometry(2.0, 0.75, 1.35);
        const cabinMesh = new THREE.Mesh(cabinGeo, bodyMat);
        cabinMesh.position.set(-0.2, 0.95, 0);
        cabinMesh.castShadow = true;
        carGroup.add(cabinMesh);

        // SUV Windows
        const windGeo = new THREE.BoxGeometry(1.9, 0.65, 1.38);
        const windMesh = new THREE.Mesh(windGeo, glassMat);
        windMesh.position.set(-0.2, 0.95, 0);
        carGroup.add(windMesh);

        // Roof rack bars
        const rackGeo = new THREE.BoxGeometry(1.6, 0.06, 1.1);
        const rackMesh = new THREE.Mesh(rackGeo, hubMat);
        rackMesh.position.set(-0.2, 1.35, 0);
        carGroup.add(rackMesh);

      } else if (selectedType === 'hatchback') {
        // Main Lower Body
        const lowerGeo = new THREE.BoxGeometry(2.7, 0.6, 1.35);
        const lowerMesh = new THREE.Mesh(lowerGeo, bodyMat);
        lowerMesh.position.y = 0.1;
        lowerMesh.castShadow = true;
        carGroup.add(lowerMesh);

        // Cabin Upper Body (Extended backwards)
        const cabinGeo = new THREE.BoxGeometry(1.6, 0.6, 1.25);
        const cabinMesh = new THREE.Mesh(cabinGeo, bodyMat);
        cabinMesh.position.set(-0.35, 0.65, 0);
        cabinMesh.castShadow = true;
        carGroup.add(cabinMesh);

        // Hatch Windows
        const windGeo = new THREE.BoxGeometry(1.5, 0.5, 1.28);
        const windMesh = new THREE.Mesh(windGeo, glassMat);
        windMesh.position.set(-0.35, 0.65, 0);
        carGroup.add(windMesh);
      }

      // Add Wheels (4 identical cylinders)
      const wheelRadius = selectedType === 'suv' ? 0.45 : 0.35;
      const wheelThickness = 0.22;
      const wheelY = selectedType === 'suv' ? 0.05 : -0.15;
      
      const wheelGeo = new THREE.CylinderGeometry(wheelRadius, wheelRadius, wheelThickness, 16);
      wheelGeo.rotateX(Math.PI / 2);

      const hubGeo = new THREE.CylinderGeometry(wheelRadius * 0.5, wheelRadius * 0.5, wheelThickness + 0.02, 16);
      hubGeo.rotateX(Math.PI / 2);

      const frontX = selectedType === 'hatchback' ? 0.95 : 1.1;
      const rearX = selectedType === 'hatchback' ? -0.95 : -1.1;
      const wheelPositions = [
        new THREE.Vector3(frontX, wheelY, 0.75),   // Front Left
        new THREE.Vector3(frontX, wheelY, -0.75),  // Front Right
        new THREE.Vector3(rearX, wheelY, 0.75),    // Rear Left
        new THREE.Vector3(rearX, wheelY, -0.75)    // Rear Right
      ];

      wheelPositions.forEach((pos) => {
        const wheel = new THREE.Mesh(wheelGeo, tireMat);
        const hub = new THREE.Mesh(hubGeo, hubMat);
        wheel.position.copy(pos);
        hub.position.copy(pos);
        wheel.castShadow = true;
        carGroup.add(wheel);
        carGroup.add(hub);
      });

      // Headlights (Glowing points)
      const lightGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.05, 8);
      lightGeo.rotateZ(Math.PI / 2);
      const lightMat = new THREE.MeshBasicMaterial({ color: 0xffffee });
      
      const fx = selectedType === 'suv' ? 1.56 : (selectedType === 'hatchback' ? 1.36 : 1.51);
      const ly = selectedType === 'suv' ? 0.45 : 0.2;

      const leftHeadlight = new THREE.Mesh(lightGeo, lightMat);
      leftHeadlight.position.set(fx, ly, 0.45);
      const rightHeadlight = new THREE.Mesh(lightGeo, lightMat);
      rightHeadlight.position.set(fx, ly, -0.45);
      carGroup.add(leftHeadlight);
      carGroup.add(rightHeadlight);

      // Tail lights (red)
      const tailMat = new THREE.MeshBasicMaterial({ color: 0xcc0000 });
      const rx = selectedType === 'suv' ? -1.76 : (selectedType === 'hatchback' ? -1.36 : -1.51);
      const ry = selectedType === 'suv' ? 0.45 : 0.2;

      const leftTail = new THREE.Mesh(lightGeo, tailMat);
      leftTail.position.set(rx, ry, 0.45);
      const rightTail = new THREE.Mesh(lightGeo, tailMat);
      rightTail.position.set(rx, ry, -0.45);
      carGroup.add(leftTail);
      carGroup.add(rightTail);
    };

    rebuildCar();

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
    dirLight.position.set(5, 8, 5);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(0x0066FF, 1, 10);
    pointLight.position.set(0, 2, 2);
    scene.add(pointLight);

    // Animation Loop
    let animationId: number;
    let autoRotateAngle = 0;

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Slow idle rotation when not dragging
      if (!isDragging.current && carGroupRef.current) {
        autoRotateAngle += 0.003;
        carGroupRef.current.rotation.y = autoRotateAngle;
        
        // Gentle float bobbing
        carGroupRef.current.position.y = Math.sin(autoRotateAngle * 4) * 0.06;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Update details to parent React component
    const carModelName = `Alstom Eco-${selectedType.toUpperCase()}`;
    onChangeVehicleDetails({
      model: carModelName,
      colorName: getColorName(selectedColor)
    });

    // Resize Handler
    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Clean up
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      if (rendererRef.current) {
        rendererRef.current.dispose();
      }
    };
  }, [selectedColor, selectedType]);

  // Mouse drag handling to rotate car model manually
  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    previousMousePosition.current = {
      x: e.clientX,
      y: e.clientY
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !carGroupRef.current) return;

    const deltaMove = {
      x: e.clientX - previousMousePosition.current.x,
      y: e.clientY - previousMousePosition.current.y
    };

    carGroupRef.current.rotation.y += deltaMove.x * 0.01;
    carGroupRef.current.rotation.x += deltaMove.y * 0.01;
    // Cap X rotation so it doesn't flip upside down
    carGroupRef.current.rotation.x = Math.max(-0.6, Math.min(0.6, carGroupRef.current.rotation.x));

    previousMousePosition.current = {
      x: e.clientX,
      y: e.clientY
    };
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseLeave = () => {
    isDragging.current = false;
  };

  return (
    <div 
      className="glass-card" 
      style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '12px',
        alignItems: 'center',
        padding: '16px',
        position: 'relative'
      }}
    >
      <div 
        ref={containerRef} 
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        style={{ 
          width: '100%', 
          height: '240px', 
          cursor: 'grab',
          userSelect: 'none'
        }} 
      />
      <div style={{
        position: 'absolute',
        bottom: '60px',
        left: '16px',
        backgroundColor: 'rgba(13, 89, 214, 0.08)',
        border: '1px solid var(--border-glass)',
        padding: '6px 12px',
        borderRadius: '8px',
        fontSize: '0.75rem',
        color: 'var(--text-main)',
        pointerEvents: 'none'
      }}>
        💡 Click & Drag to inspect 3D model
      </div>
      <div style={{ width: '100%', borderTop: '1px solid var(--border-glass)', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-sub)' }}>Selected Spec</span>
          <h4 style={{ color: '#000000', marginTop: '2px', fontSize: '1rem' }}>
            Alstom Eco-{selectedType.charAt(0).toUpperCase() + selectedType.slice(1)}
          </h4>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-sub)' }}>Color Trim</span>
          <h4 style={{ color: selectedColor, marginTop: '2px', fontSize: '1rem' }}>
            {getColorName(selectedColor)}
          </h4>
        </div>
      </div>
    </div>
  );
};
