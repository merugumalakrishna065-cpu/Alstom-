import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface Premium3DAnimationProps {
  variant?: 'hero' | 'compact';
}

export const Premium3DAnimation: React.FC<Premium3DAnimationProps> = ({ variant = 'hero' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;

    // ============ SCENE SETUP ============
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf5f8ff);
    sceneRef.current = scene;

    // ============ CAMERA SETUP ============
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.set(0, 2.2, 5.5);
    cameraRef.current = camera;

    // ============ RENDERER SETUP ============
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // ============ LIGHTING ============
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.9);
    directionalLight.position.set(8, 10, 8);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    directionalLight.shadow.camera.left = -25;
    directionalLight.shadow.camera.right = 25;
    directionalLight.shadow.camera.top = 15;
    directionalLight.shadow.camera.bottom = -15;
    directionalLight.shadow.bias = -0.0001;
    scene.add(directionalLight);

    // ============ ROAD SETUP ============
    const roadGeometry = new THREE.PlaneGeometry(40, 4);
    const roadMaterial = new THREE.MeshStandardMaterial({
      color: 0xcccccc,
      metalness: 0.05,
      roughness: 0.9,
    });
    const road = new THREE.Mesh(roadGeometry, roadMaterial);
    road.receiveShadow = true;
    road.rotation.x = -Math.PI / 2;
    road.position.y = -0.01;
    road.position.z = -0.5;
    scene.add(road);

    // ============ ROAD MARKINGS ============
    const markingGeometry = new THREE.PlaneGeometry(40, 0.1);
    const markingMaterial = new THREE.MeshStandardMaterial({
      color: 0xffff00,
      metalness: 0,
      roughness: 1,
    });
    const marking = new THREE.Mesh(markingGeometry, markingMaterial);
    marking.rotation.x = -Math.PI / 2;
    marking.position.y = 0;
    marking.position.z = -0.5;
    scene.add(marking);

    // ============ HELPER FUNCTION TO CREATE CAR ============
    const createCar = (x: number) => {
      const carGroup = new THREE.Group();

      // Car body
      const bodyGeometry = new THREE.BoxGeometry(2, 1.2, 4.5);
      const bodyMaterial = new THREE.MeshStandardMaterial({
        color: 0x0d59d6,
        metalness: 0.6,
        roughness: 0.2,
      });
      const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
      body.castShadow = true;
      body.receiveShadow = true;
      body.position.y = 0.6;
      carGroup.add(body);

      // Windows/Seats
      const windowGeometry = new THREE.BoxGeometry(0.6, 0.8, 0.8);
      const windowMaterial = new THREE.MeshStandardMaterial({
        color: 0xb3d9ff,
        metalness: 0.6,
        roughness: 0.1,
        emissive: 0x00d4ff,
        emissiveIntensity: 0,
      });

      // Driver seat window
      const driverWindow = new THREE.Mesh(windowGeometry, windowMaterial.clone());
      driverWindow.position.set(0.6, 1, -1);
      driverWindow.castShadow = true;
      carGroup.add(driverWindow);

      // Passenger seats (empty)
      const passengerWindow1 = new THREE.Mesh(windowGeometry, windowMaterial.clone());
      passengerWindow1.position.set(-0.6, 1, -0.3);
      passengerWindow1.castShadow = true;
      carGroup.add(passengerWindow1);

      const passengerWindow2 = new THREE.Mesh(windowGeometry, windowMaterial.clone());
      passengerWindow2.position.set(-0.6, 1, 0.6);
      passengerWindow2.castShadow = true;
      carGroup.add(passengerWindow2);

      // Wheels
      const wheelGeometry = new THREE.CylinderGeometry(0.5, 0.5, 0.25, 32);
      const wheelMaterial = new THREE.MeshStandardMaterial({
        color: 0x1a1a1a,
        metalness: 0.8,
        roughness: 0.3,
      });

      const wheels: THREE.Mesh[] = [];
      const wheelPositions = [
        [-0.85, 0.5, -1.4],
        [0.85, 0.5, -1.4],
        [-0.85, 0.5, 1.4],
        [0.85, 0.5, 1.4],
      ];

      wheelPositions.forEach((pos) => {
        const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
        wheel.rotation.z = Math.PI / 2;
        wheel.position.set(...(pos as [number, number, number]));
        wheel.castShadow = true;
        carGroup.add(wheel);
        wheels.push(wheel);
      });

      carGroup.position.x = x;
      carGroup.position.y = 0;
      carGroup.userData.wheels = wheels;
      carGroup.userData.windows = [driverWindow, passengerWindow1, passengerWindow2];
      return carGroup;
    };

    // ============ CREATE THREE CARS ============
    const car1 = createCar(-7);
    const car2 = createCar(0);
    const car3 = createCar(7);
    scene.add(car1, car2, car3);

    // ============ EMPLOYEE CIRCLES (INSIDE CARS) ============
    const createEmployee = (x: number) => {
      const employee = new THREE.Mesh(
        new THREE.SphereGeometry(0.25, 32, 32),
        new THREE.MeshStandardMaterial({
          color: 0xf8a86d,
          metalness: 0.3,
          roughness: 0.4,
        })
      );
      employee.position.set(x, 1.4, -1);
      employee.castShadow = true;
      return employee;
    };

    const employee1 = createEmployee(-7);
    const employee2 = createEmployee(0);
    const employee3 = createEmployee(7);
    scene.add(employee1, employee2, employee3);

    // ============ FLOATING BENEFIT ICONS ============
    const benefitIcons: THREE.Group[] = [];
    const createBenefitIcon = (x: number, y: number, z: number, color: number) => {
      const group = new THREE.Group();
      const icon = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.2, 4),
        new THREE.MeshStandardMaterial({
          color: color,
          emissive: color,
          emissiveIntensity: 0,
          metalness: 0.8,
          roughness: 0.2,
        })
      );
      icon.castShadow = true;
      group.add(icon);
      group.position.set(x, y, z);
      group.userData.initialY = y;
      return group;
    };

    const fuelIcon = createBenefitIcon(-7, 2.2, 0, 0x00ff88);
    const teamIcon = createBenefitIcon(0, 2.2, 0, 0xff00ff);
    const greenIcon = createBenefitIcon(7, 2.2, 0, 0x00dd00);
    const trafficIcon = createBenefitIcon(-2, 2.2, 0, 0xffaa00);
    
    benefitIcons.push(fuelIcon, teamIcon, greenIcon, trafficIcon);
    scene.add(fuelIcon, teamIcon, greenIcon, trafficIcon);

    // ============ CONNECTION LINE ============
    const connectionLine = new THREE.Group();
    connectionLine.userData.alpha = 0;
    scene.add(connectionLine);

    // ============ TEXT OVERLAY ============
    const textCanvas = document.createElement('canvas');
    textCanvas.width = 1024;
    textCanvas.height = 256;
    const ctx = textCanvas.getContext('2d')!;

    const updateTextCanvas = (text: string, fontSize: number = 64) => {
      ctx.clearRect(0, 0, textCanvas.width, textCanvas.height);
      ctx.fillStyle = '#002D62';
      ctx.font = `${fontSize}px Poppins, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, textCanvas.width / 2, textCanvas.height / 2);
      return new THREE.CanvasTexture(textCanvas);
    };

    // ============ ANIMATION LOOP ============
    let animationStartTime = Date.now();

    const animate = () => {
      animationFrameRef.current = requestAnimationFrame(animate);

      const elapsed = (Date.now() - animationStartTime) / 1000;
      const t = Math.min(elapsed / 10, 1);

      // ============ SCENE 1: Cars moving left to right with glowing empty seats ============
      if (t < 0.25) {
        const moveProgress = t / 0.25;
        
        car1.position.x = -7 + moveProgress * 1.5;
        car3.position.x = 7 - moveProgress * 1.5;

        employee1.position.x = car1.position.x;
        employee3.position.x = car3.position.x;

        [car1, car2, car3].forEach((car) => {
          const windows = car.userData.windows;
          windows.forEach((win: THREE.Mesh, idx: number) => {
            if (idx > 0) {
              const mat = win.material as THREE.MeshStandardMaterial;
              mat.emissiveIntensity = Math.sin(elapsed * 3) * 0.5 + 0.5;
            }
          });
        });

        [car1, car2, car3].forEach((car) => {
          car.userData.wheels.forEach((wheel: THREE.Mesh) => {
            wheel.rotation.x += 0.06;
          });
        });

        camera.position.x = car2.position.x;
        camera.position.z = 5.5 + moveProgress * 0.5;
      }

      // ============ SCENE 2: Empty seats glow, benefit icons appear ============
      else if (t < 0.45) {
        const moveProgress = (t - 0.25) / 0.2;
        
        [car1, car2, car3].forEach((car) => {
          const windows = car.userData.windows;
          windows.forEach((win: THREE.Mesh, idx: number) => {
            if (idx > 0) {
              const mat = win.material as THREE.MeshStandardMaterial;
              mat.emissiveIntensity = 0.6 + moveProgress * 0.4;
            }
          });
        });

        benefitIcons.forEach((icon, i) => {
          const mesh = icon.children[0] as THREE.Mesh;
          const mat = mesh.material as THREE.MeshStandardMaterial;
          mat.emissiveIntensity = moveProgress;
          icon.position.y = icon.userData.initialY + Math.sin(elapsed * 2 + i) * 0.3;
          icon.rotation.x += 0.03;
          icon.rotation.y += 0.02;
        });

        [car1, car2, car3].forEach((car) => {
          car.userData.wheels.forEach((wheel: THREE.Mesh) => {
            wheel.rotation.x += 0.06;
          });
        });
      }

      // ============ SCENE 3: Connection lines form, cars move closer ============
      else if (t < 0.6) {
        const moveProgress = (t - 0.45) / 0.15;

        car1.position.x = -5.5 - moveProgress * 0.5;
        car3.position.x = 5.5 + moveProgress * 0.5;

        employee1.position.x = car1.position.x;
        employee3.position.x = car3.position.x;

        connectionLine.clear();
        const line = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(car1.position.x, 2, 0),
            new THREE.Vector3(car2.position.x, 2, 0),
            new THREE.Vector3(car3.position.x, 2, 0),
          ]),
          new THREE.LineBasicMaterial({
            color: 0x00d4ff,
            linewidth: 3,
          })
        );
        connectionLine.add(line);

        benefitIcons.forEach((icon) => {
          const mesh = icon.children[0] as THREE.Mesh;
          const mat = mesh.material as THREE.MeshStandardMaterial;
          mat.emissiveIntensity = Math.max(0, 1 - moveProgress);
        });

        camera.position.z = 6 - moveProgress * 1;
      }

      // ============ SCENE 4: Employees transfer with glowing trails ============
      else if (t < 0.75) {
        const moveProgress = (t - 0.6) / 0.15;

        const easeProgress = moveProgress < 0.5 
          ? 2 * moveProgress * moveProgress 
          : -1 + (4 - 2 * moveProgress) * moveProgress;

        employee1.position.x = car1.position.x + (car2.position.x - car1.position.x) * easeProgress;
        employee1.position.z = -1 + easeProgress * 0.7;
        employee1.position.y = 1.4 + Math.sin(easeProgress * Math.PI) * 0.3;

        employee3.position.x = car3.position.x + (car2.position.x - car3.position.x) * easeProgress;
        employee3.position.z = -1 + (1 - easeProgress) * 0.7;
        employee3.position.y = 1.4 + Math.sin(easeProgress * Math.PI) * 0.3;

        [car1, car3].forEach((car) => {
          const body = car.children[0] as THREE.Mesh;
          const mat = body.material as THREE.MeshStandardMaterial;
          mat.opacity = Math.max(0, 1 - moveProgress * 2);
          mat.transparent = true;
        });
      }

      // ============ SCENE 5-6: Only center car with all employees ============
      else if (t < 0.88) {
        const moveProgress = (t - 0.75) / 0.13;

        car2.position.x += 0.02;
        employee1.position.x = car2.position.x - 0.3;
        employee2.position.x = car2.position.x;
        employee3.position.x = car2.position.x + 0.3;

        employee1.position.z = -0.4;
        employee2.position.z = -1;
        employee3.position.z = 0.6;

        car2.userData.wheels.forEach((wheel: THREE.Mesh) => {
          wheel.rotation.x += 0.06;
        });

        [car1, car3].forEach((car) => {
          const body = car.children[0] as THREE.Mesh;
          const mat = body.material as THREE.MeshStandardMaterial;
          mat.opacity = 0;
        });
      }

      // ============ SCENE 7: Final text display ============
      else {
        if (t >= 0.98) {
          animationStartTime = Date.now();
        }
      }

      renderer.render(scene, camera);
      setProgress(t);
    };

    animate();

    // ============ HANDLE WINDOW RESIZE ============
    const handleResize = () => {
      if (!containerRef.current) return;
      const newWidth = containerRef.current.clientWidth;
      const newHeight = containerRef.current.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      renderer.dispose();
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  const isCompact = variant === 'compact';

  return (
    <div className="premium-3d-animation">
      <div
        ref={containerRef}
        style={{
          width: '100%',
          height: '100%',
          position: 'relative',
          overflow: 'hidden',
          borderRadius: isCompact ? '12px' : '24px',
        }}
      />

      {/* Text Overlay */}
      <div className="animation-text-overlay">
        <div className={`animation-text ${progress > 0.8 ? 'visible' : ''}`}>
          {progress > 0.88 ? (
            <>
              <h2>Save Fuel • Reduce Traffic • Build Connections</h2>
              <p>Commute Together. Save Together.</p>
            </>
          ) : progress > 0.75 ? (
            <h2>Every Empty Seat Is An Opportunity</h2>
          ) : null}
        </div>
      </div>
    </div>
  );
};
