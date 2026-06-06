import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeLoginAnimationProps {
  phase: 'approaching' | 'opening' | 'boarding' | 'closing' | 'departing' | 'reset';
}

export const ThreeLoginAnimation: React.FC<ThreeLoginAnimationProps> = ({ phase }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  // References to animate in the loop
  const stateRef = useRef({
    carX: -18,
    doorAngle: 0,
    charX: 2.5,
    charZ: 1.8,
    charScale: 1,
    charOpacity: 1,
    wheelsRotation: 0,
    legSwing: 0,
    charBob: 0,
    camX: 6,
    camY: 3.5,
    camZ: 7,
  });

  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth || 500;
    const height = mountRef.current.clientHeight || 500;

    // 1. Scene setup
    const scene = new THREE.Scene();
    // Warm clean sky color that matches Alstom's soft background
    scene.background = new THREE.Color(0xF5F8FF);
    scene.fog = new THREE.FogExp2(0xF5F8FF, 0.015);

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(stateRef.current.camX, stateRef.current.camY, stateRef.current.camZ);
    camera.lookAt(0, 0.5, 0);

    // 3. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mountRef.current.appendChild(renderer.domElement);

    // 4. Ground Plane (Clean stylized grid)
    const groundGeo = new THREE.PlaneGeometry(100, 100);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0xEBF1FF,
      roughness: 0.9,
      metalness: 0.1,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const grid = new THREE.GridHelper(60, 30, 0x0D59D6, 0xD0DBF2);
    grid.position.y = 0.01;
    scene.add(grid);

    // 5. Stylized Road
    const roadGeo = new THREE.BoxGeometry(50, 0.04, 3.2);
    const roadMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.75,
    });
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.position.set(0, 0.02, 0);
    road.receiveShadow = true;
    scene.add(road);

    // Road dashed markings
    const dashGroup = new THREE.Group();
    const dashGeo = new THREE.BoxGeometry(0.8, 0.01, 0.1);
    const dashMat = new THREE.MeshBasicMaterial({ color: 0xFFFFFF });
    for (let x = -24; x <= 24; x += 3) {
      const dash = new THREE.Mesh(dashGeo, dashMat);
      dash.position.set(x, 0.04, 0);
      dashGroup.add(dash);
    }
    scene.add(dashGroup);

    // 6. Corporate Bus Stop / Carpool Shelter (Alstom Branded)
    const shelterGroup = new THREE.Group();
    shelterGroup.position.set(2, 0, -2.2);

    // Base pad
    const padGeo = new THREE.BoxGeometry(3, 0.1, 1.2);
    const padMat = new THREE.MeshStandardMaterial({ color: 0xDCE5F0, roughness: 0.8 });
    const pad = new THREE.Mesh(padGeo, padMat);
    pad.position.y = 0.05;
    pad.receiveShadow = true;
    shelterGroup.add(pad);

    // Pillars
    const pillarGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.8, 8);
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x78909c, metalness: 0.8, roughness: 0.2 });
    const pillarBackLeft = new THREE.Mesh(pillarGeo, pillarMat);
    pillarBackLeft.position.set(-1.3, 0.95, -0.4);
    pillarBackLeft.castShadow = true;
    shelterGroup.add(pillarBackLeft);

    const pillarBackRight = new THREE.Mesh(pillarGeo, pillarMat);
    pillarBackRight.position.set(1.3, 0.95, -0.4);
    pillarBackRight.castShadow = true;
    shelterGroup.add(pillarBackRight);

    const pillarFrontLeft = new THREE.Mesh(pillarGeo, pillarMat);
    pillarFrontLeft.position.set(-1.3, 0.95, 0.4);
    pillarFrontLeft.castShadow = true;
    shelterGroup.add(pillarFrontLeft);

    const pillarFrontRight = new THREE.Mesh(pillarGeo, pillarMat);
    pillarFrontRight.position.set(1.3, 0.95, 0.4);
    pillarFrontRight.castShadow = true;
    shelterGroup.add(pillarFrontRight);

    // Shelter Glass Roof
    const roofGeo = new THREE.BoxGeometry(3.2, 0.06, 1.4);
    const roofMat = new THREE.MeshStandardMaterial({
      color: 0x0D59D6,
      transparent: true,
      opacity: 0.65,
      roughness: 0.1,
    });
    const roof = new THREE.Mesh(roofGeo, roofMat);
    roof.position.set(0, 1.85, 0);
    shelterGroup.add(roof);

    // Alstom Logo sign on shelter
    const signGeo = new THREE.BoxGeometry(0.8, 0.3, 0.05);
    const signMat = new THREE.MeshStandardMaterial({ color: 0xE30613 }); // Alstom Red sign
    const sign = new THREE.Mesh(signGeo, signMat);
    sign.position.set(0, 1.6, 0.42);
    shelterGroup.add(sign);

    scene.add(shelterGroup);

    // 7. Scenic trees
    const createTree = (tx: number, tz: number, scale = 1) => {
      const tree = new THREE.Group();
      tree.position.set(tx, 0, tz);
      tree.scale.set(scale, scale, scale);

      const trunkGeo = new THREE.CylinderGeometry(0.08, 0.12, 1, 8);
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5d4037, roughness: 0.9 });
      const trunk = new THREE.Mesh(trunkGeo, trunkMat);
      trunk.position.y = 0.5;
      trunk.castShadow = true;
      tree.add(trunk);

      const leavesGeo = new THREE.ConeGeometry(0.8, 1.8, 8);
      const leavesMat = new THREE.MeshStandardMaterial({ color: 0x2e7d32, roughness: 0.8 });
      const leaves = new THREE.Mesh(leavesGeo, leavesMat);
      leaves.position.y = 1.6;
      leaves.castShadow = true;
      tree.add(leaves);

      scene.add(tree);
    };

    createTree(-5, -3, 1.1);
    createTree(6, -4, 0.9);
    createTree(10, -3.2, 1.25);

    // 8. Construct Car (Alstom Metallic Red Carpool Sedan)
    const carGroup = new THREE.Group();
    scene.add(carGroup);

    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xE30613, // Alstom corporate logo Red
      roughness: 0.25,
      metalness: 0.75,
    });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0xddeeff,
      roughness: 0.15,
      transparent: true,
      opacity: 0.6,
    });
    const blackMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.8 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xdddddd, metalness: 0.9, roughness: 0.1 });

    // Chassis Lower
    const chassisGeo = new THREE.BoxGeometry(2.4, 0.45, 1.1);
    const chassis = new THREE.Mesh(chassisGeo, bodyMat);
    chassis.position.y = 0.35;
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    carGroup.add(chassis);

    // Cabin Upper
    const cabinGeo = new THREE.BoxGeometry(1.2, 0.4, 0.98);
    const cabin = new THREE.Mesh(cabinGeo, bodyMat);
    cabin.position.set(-0.1, 0.75, 0);
    cabin.castShadow = true;
    carGroup.add(cabin);

    // Windshield / Windows
    const glassGeo = new THREE.BoxGeometry(1.12, 0.34, 1.02);
    const glass = new THREE.Mesh(glassGeo, glassMat);
    glass.position.set(-0.1, 0.75, 0);
    carGroup.add(glass);

    // Wheels (4 Cylinders)
    const wheelGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.16, 16);
    wheelGeo.rotateX(Math.PI / 2);
    const wheels: THREE.Mesh[] = [];

    const wheelPositions = [
      new THREE.Vector3(0.75, 0.25, 0.56),   // Front Left
      new THREE.Vector3(0.75, 0.25, -0.56),  // Front Right
      new THREE.Vector3(-0.75, 0.25, 0.56),  // Rear Left
      new THREE.Vector3(-0.75, 0.25, -0.56), // Rear Right
    ];

    wheelPositions.forEach((pos) => {
      const w = new THREE.Mesh(wheelGeo, blackMat);
      w.position.copy(pos);
      w.castShadow = true;
      carGroup.add(w);
      wheels.push(w);
    });

    // Front Headlights
    const lightSphereGeo = new THREE.SphereGeometry(0.07, 8, 8);
    const headlightMat = new THREE.MeshBasicMaterial({ color: 0xFFFFAA });
    const headlightLeft = new THREE.Mesh(lightSphereGeo, headlightMat);
    headlightLeft.position.set(1.2, 0.45, 0.36);
    const headlightRight = new THREE.Mesh(lightSphereGeo, headlightMat);
    headlightRight.position.set(1.2, 0.45, -0.36);
    carGroup.add(headlightLeft);
    carGroup.add(headlightRight);

    // Passenger Door Group (Pivot for rotation)
    // Pivot location is at the front-hinge of the door: x = 0.5, y = 0.35, z = 0.55
    const doorPivot = new THREE.Group();
    doorPivot.position.set(0.4, 0.35, 0.55); // Door hinge location
    carGroup.add(doorPivot);

    const doorMeshGeo = new THREE.BoxGeometry(0.8, 0.42, 0.04);
    const doorMesh = new THREE.Mesh(doorMeshGeo, bodyMat);
    // Offset mesh so pivot is at the front-edge of the door panel
    doorMesh.position.set(-0.4, 0.1, 0);
    doorMesh.castShadow = true;
    doorPivot.add(doorMesh);

    // Door Handle
    const handleGeo = new THREE.BoxGeometry(0.08, 0.02, 0.02);
    const handle = new THREE.Mesh(handleGeo, chromeMat);
    handle.position.set(-0.7, 0.18, 0.03);
    doorPivot.add(handle);

    // 9. Construct Character (Sleek Corporate Carpooler)
    const charGroup = new THREE.Group();
    scene.add(charGroup);

    // Head
    const headGeo = new THREE.SphereGeometry(0.18, 16, 16);
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xffcca3, roughness: 0.6 });
    const head = new THREE.Mesh(headGeo, skinMat);
    head.position.y = 0.88;
    head.castShadow = true;
    charGroup.add(head);

    // Torso (Alstom blue corporate suit)
    const torsoGeo = new THREE.BoxGeometry(0.24, 0.44, 0.14);
    const suitMat = new THREE.MeshStandardMaterial({ color: 0x0D59D6, roughness: 0.7 });
    const torso = new THREE.Mesh(torsoGeo, suitMat);
    torso.position.y = 0.54;
    torso.castShadow = true;
    charGroup.add(torso);

    // Laptop Bag / Briefcase
    const bagGroup = new THREE.Group();
    bagGroup.position.set(0.18, 0.38, 0);
    const briefcaseGeo = new THREE.BoxGeometry(0.1, 0.2, 0.24);
    const leatherMat = new THREE.MeshStandardMaterial({ color: 0x4e342e, roughness: 0.8 });
    const briefcase = new THREE.Mesh(briefcaseGeo, leatherMat);
    briefcase.castShadow = true;
    bagGroup.add(briefcase);
    charGroup.add(bagGroup);

    // Legs (Two cylinders side-by-side)
    const legGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.36, 8);
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x0D59D6, roughness: 0.7 });

    const leftLeg = new THREE.Mesh(legGeo, pantsMat);
    leftLeg.position.set(-0.06, 0.18, 0);
    leftLeg.castShadow = true;
    charGroup.add(leftLeg);

    const rightLeg = new THREE.Mesh(legGeo, pantsMat);
    rightLeg.position.set(0.06, 0.18, 0);
    rightLeg.castShadow = true;
    charGroup.add(rightLeg);

    // 10. Lighting setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 1.2);
    sunLight.position.set(8, 12, 5);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    // Lamppost spotlight on the boarding zone
    const lampSpot = new THREE.SpotLight(0xFFFFAA, 8, 12, Math.PI / 6, 0.6, 1.2);
    lampSpot.position.set(2, 2.5, -1.8);
    lampSpot.target.position.set(2, 0, 1.0);
    lampSpot.castShadow = true;
    scene.add(lampSpot);
    scene.add(lampSpot.target);

    // 11. Animation render loop
    let animId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      // State variable targets based on phase
      let targetCarX = -18;
      let targetDoorAngle = 0;
      let targetCharX = 2.5;
      let targetCharZ = 1.8;
      let targetCharScale = 1.0;
      let targetCharOpacity = 1.0;
      let targetLegSwing = 0;
      let targetCharBob = 0;
      let isMoving = false;

      let targetCamX = 6;
      let targetCamY = 3.5;
      let targetCamZ = 7;

      switch (phase) {
        case 'approaching':
          targetCarX = 0;
          targetDoorAngle = 0;
          targetCharX = 2.5;
          targetCharZ = 1.8;
          isMoving = true;
          // Wide camera angle to capture arrival
          targetCamX = 7;
          targetCamY = 4.0;
          targetCamZ = 8;
          break;

        case 'opening':
          targetCarX = 0;
          targetDoorAngle = -Math.PI / 3; // swing open
          targetCharX = 2.5;
          targetCharZ = 1.8;
          // Zoom camera in closer to boarding zone
          targetCamX = 3.8;
          targetCamY = 2.5;
          targetCamZ = 5.2;
          break;

        case 'boarding':
          targetCarX = 0;
          targetDoorAngle = -Math.PI / 3;
          // Character walks towards car door
          targetCharX = 0.0;
          targetCharZ = 0.8;
          // Legs swing and body bobs when moving
          const distanceToDoor = Math.hypot(
            stateRef.current.charX - targetCharX,
            stateRef.current.charZ - targetCharZ
          );

          if (distanceToDoor > 0.05) {
            targetLegSwing = Math.sin(time * 16) * 0.5;
            targetCharBob = Math.abs(Math.sin(time * 16)) * 0.08;
          } else {
            // Once at the door, character hops in (fade/scale down)
            targetCharScale = 0;
            targetCharOpacity = 0;
          }

          targetCamX = 3.2;
          targetCamY = 2.2;
          targetCamZ = 4.5;
          break;

        case 'closing':
          targetCarX = 0;
          targetDoorAngle = 0; // close door
          targetCharX = 0.0;
          targetCharZ = 0.8;
          targetCharScale = 0;
          targetCharOpacity = 0;

          targetCamX = 4.0;
          targetCamY = 2.6;
          targetCamZ = 5.5;
          break;

        case 'departing':
          targetCarX = 18;
          targetDoorAngle = 0;
          targetCharX = 0.0;
          targetCharZ = 0.8;
          targetCharScale = 0;
          targetCharOpacity = 0;
          isMoving = true;

          // Camera pans out to track departure
          targetCamX = 7;
          targetCamY = 3.5;
          targetCamZ = 7.5;
          break;

        case 'reset':
        default:
          targetCarX = -18;
          targetDoorAngle = 0;
          targetCharX = 2.5;
          targetCharZ = 1.8;
          targetCharScale = 1.0;
          targetCharOpacity = 1.0;
          break;
      }

      // Smoothly interpolate current state to targets
      const lerpSpeed = delta * 4.5;
      const state = stateRef.current;

      state.carX += (targetCarX - state.carX) * lerpSpeed;
      state.doorAngle += (targetDoorAngle - state.doorAngle) * (lerpSpeed * 1.5);
      state.charX += (targetCharX - state.charX) * lerpSpeed;
      state.charZ += (targetCharZ - state.charZ) * lerpSpeed;
      state.charScale += (targetCharScale - state.charScale) * (lerpSpeed * 1.5);
      state.charOpacity += (targetCharOpacity - state.charOpacity) * lerpSpeed;
      state.legSwing += (targetLegSwing - state.legSwing) * 0.25;
      state.charBob += (targetCharBob - state.charBob) * 0.25;

      state.camX += (targetCamX - state.camX) * (lerpSpeed * 0.6);
      state.camY += (targetCamY - state.camY) * (lerpSpeed * 0.6);
      state.camZ += (targetCamZ - state.camZ) * (lerpSpeed * 0.6);

      // Spin wheels if moving
      if (isMoving) {
        // Compute speed approximation
        const speed = Math.abs(targetCarX - state.carX) > 0.1 ? (targetCarX > state.carX ? 1 : -1) : 0;
        state.wheelsRotation += speed * delta * 18;
      }

      // Apply state to 3D elements
      carGroup.position.x = state.carX;
      // Gentle engine vibration/bobbing
      carGroup.position.y = Math.sin(time * 28) * 0.008;

      // Spin each wheel
      wheels.forEach((w) => {
        w.rotation.y = state.wheelsRotation;
      });

      // Door rotation
      doorPivot.rotation.y = state.doorAngle;

      // Character position & animations
      charGroup.position.set(state.charX, state.charBob, state.charZ);
      charGroup.scale.set(state.charScale, state.charScale, state.charScale);
      
      // Material opacity handling
      head.material.transparent = true;
      head.material.opacity = state.charOpacity;
      torso.material.transparent = true;
      torso.material.opacity = state.charOpacity;
      leftLeg.material.transparent = true;
      leftLeg.material.opacity = state.charOpacity;
      rightLeg.material.transparent = true;
      rightLeg.material.opacity = state.charOpacity;
      briefcase.material.transparent = true;
      briefcase.material.opacity = state.charOpacity;

      // Swing legs
      leftLeg.rotation.x = state.legSwing;
      rightLeg.rotation.x = -state.legSwing;

      // Character rotation to face direction of movement
      if (phase === 'boarding' && state.charScale > 0.05) {
        charGroup.rotation.y = -Math.PI / 2 - 0.5; // Turn to walk to car
      } else {
        charGroup.rotation.y = 0; // Face road
      }

      // Camera position updating
      camera.position.set(state.camX, state.camY, state.camZ);
      camera.lookAt(state.carX * 0.5, 0.4, 0);

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [phase]);

  return (
    <div 
      ref={mountRef} 
      style={{
        width: '100%',
        height: '100%',
        display: 'block',
        position: 'relative'
      }}
    />
  );
};
