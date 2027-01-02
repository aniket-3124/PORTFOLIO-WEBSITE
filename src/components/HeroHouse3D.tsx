import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Move3d, RotateCcw } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeroHouse3DProps {
  className?: string;
}

export const HeroHouse3D: React.FC<HeroHouse3DProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const resetTriggerRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let isDisposed = false;

    // 1. Renderer setup (calibrated ACES Filmic exposure so white stucco doesn't clip)
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.88;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // 2. Scene, atmospheric depth fog & balanced IBL
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x282b27, 0.0085);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.42;
    roomEnv.dispose();

    // 3. Camera framed around the full villa (driveway + facade + roofline)
    const aspect = Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1);
    const camera = new THREE.PerspectiveCamera(36, aspect, 0.5, 280);

    const baseTarget = new THREE.Vector3(-1.2, 2.4, 2.0);
    const desiredCamPos = new THREE.Vector3(-25, 11, 32);
    const currentCamPos = desiredCamPos.clone();
    const desiredTarget = baseTarget.clone();
    const currentTarget = baseTarget.clone();
    camera.position.copy(currentCamPos);
    camera.lookAt(currentTarget);

    // 4. Calibrated Architectural Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x453d34, 0.85);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff1dc, 1.85);
    sunLight.position.set(28, 38, 34);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.camera.near = 5;
    sunLight.shadow.camera.far = 130;
    sunLight.shadow.camera.left = -38;
    sunLight.shadow.camera.right = 38;
    sunLight.shadow.camera.top = 38;
    sunLight.shadow.camera.bottom = -38;
    sunLight.shadow.bias = -0.0025;
    sunLight.shadow.normalBias = 0.14;
    sunLight.shadow.radius = 2;
    sunLight.target.position.copy(baseTarget);
    scene.add(sunLight.target);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0xcbd5e1, 0.65);
    rimLight.position.set(-28, 18, -24);
    rimLight.target.position.copy(baseTarget);
    scene.add(rimLight.target);
    scene.add(rimLight);

    // 5. Interactive pointer drag + mouse hover parallax offsets
    const pointer = { x: 0, y: 0 };
    const dragOffset = { yaw: 0, pitch: 0 };
    let isDragging = false;
    let prevPointer = { x: 0, y: 0 };

    resetTriggerRef.current = () => {
      dragOffset.yaw = 0;
      dragOffset.pitch = 0;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevPointer = { x: e.clientX, y: e.clientY };
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointer.y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;

      if (isDragging) {
        const dx = e.clientX - prevPointer.x;
        const dy = e.clientY - prevPointer.y;
        prevPointer = { x: e.clientX, y: e.clientY };
        dragOffset.yaw -= dx * 0.006;
        dragOffset.pitch = THREE.MathUtils.clamp(dragOffset.pitch + dy * 0.004, -0.25, 0.45);
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    };

    const onPointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);
    container.addEventListener('mouseleave', onPointerLeave);

    // 6. Scroll-driven camera path (single GSAP ScrollTrigger source)
    const scrollState = { progress: 0 };
    ScrollTrigger.config({ ignoreMobileResize: true });

    const applyCameraFromScroll = (p: number) => {
      if (p <= 0.5) {
        const t = p / 0.5;
        desiredCamPos.set(
          THREE.MathUtils.lerp(-25, 6, t),
          THREE.MathUtils.lerp(11, 12.5, t),
          THREE.MathUtils.lerp(32, 35, t)
        );
      } else {
        const t = (p - 0.5) / 0.5;
        desiredCamPos.set(
          THREE.MathUtils.lerp(6, 28, t),
          THREE.MathUtils.lerp(12.5, 20, t),
          THREE.MathUtils.lerp(35, 18, t)
        );
      }
      desiredTarget.set(
        THREE.MathUtils.lerp(-1.2, -0.6, p),
        THREE.MathUtils.lerp(2.4, 2.8, p),
        THREE.MathUtils.lerp(2.0, 2.2, p)
      );
    };

    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to(scrollState, {
        progress: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
          onUpdate: (self) => {
            applyCameraFromScroll(self.progress);
          },
        },
      });
    });

    media.add('(prefers-reduced-motion: reduce)', () => {
      applyCameraFromScroll(0);
    });

    // 7. Load optimized HOUSE.glb with MeshoptDecoder + clean material tuning
    let loadedRoot: THREE.Object3D | null = null;
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);

    loader.load(
      '/models/house.glb',
      (gltf) => {
        if (isDisposed) return;
        const root = gltf.scene;

        root.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            for (const mat of materials) {
              if (!mat) continue;
              mat.side = THREE.DoubleSide;
              if ('envMapIntensity' in mat) {
                (mat as THREE.MeshStandardMaterial).envMapIntensity = 0.4;
              }
              // Eliminate stretched anisotropy/clearcoat glare stripes on flat roof slabs
              if ('anisotropy' in mat) {
                (mat as THREE.MeshPhysicalMaterial).anisotropy = 0;
              }
              if ('clearcoat' in mat) {
                (mat as THREE.MeshPhysicalMaterial).clearcoat = 0;
              }
              if ('specularIntensity' in mat) {
                (mat as THREE.MeshPhysicalMaterial).specularIntensity = 0.25;
              }
              mat.needsUpdate = true;
            }
          }
        });

        loadedRoot = root;
        scene.add(root);
        setIsLoaded(true);
        setLoadProgress(100);
      },
      (xhr) => {
        if (xhr.lengthComputable && xhr.total > 0) {
          setLoadProgress(Math.min(99, Math.round((xhr.loaded / xhr.total) * 100)));
        }
      },
      (err) => {
        if (!isDisposed) {
          console.error('Failed to load 3D house model:', err);
          setLoadError('Unable to load 3D model.');
        }
      }
    );

    // 8. Frame loop with damped camera + pointer + drag orbit
    const clock = new THREE.Clock();
    const orbitOffset = new THREE.Vector3();
    const spherical = new THREE.Spherical();
    const finalCamGoal = new THREE.Vector3();

    renderer.setAnimationLoop(() => {
      const dt = Math.min(clock.getDelta(), 0.05);

      orbitOffset.copy(desiredCamPos).sub(desiredTarget);
      spherical.setFromVector3(orbitOffset);
      spherical.theta += dragOffset.yaw - pointer.x * 0.08;
      spherical.phi = THREE.MathUtils.clamp(
        spherical.phi + dragOffset.pitch - pointer.y * 0.04,
        0.4,
        Math.PI * 0.46
      );
      orbitOffset.setFromSpherical(spherical);
      finalCamGoal.copy(desiredTarget).add(orbitOffset);

      currentCamPos.x = THREE.MathUtils.damp(currentCamPos.x, finalCamGoal.x, 6, dt);
      currentCamPos.y = THREE.MathUtils.damp(currentCamPos.y, finalCamGoal.y, 6, dt);
      currentCamPos.z = THREE.MathUtils.damp(currentCamPos.z, finalCamGoal.z, 6, dt);

      currentTarget.x = THREE.MathUtils.damp(currentTarget.x, desiredTarget.x, 6, dt);
      currentTarget.y = THREE.MathUtils.damp(currentTarget.y, desiredTarget.y, 6, dt);
      currentTarget.z = THREE.MathUtils.damp(currentTarget.z, desiredTarget.z, 6, dt);

      camera.position.copy(currentCamPos);
      camera.lookAt(currentTarget);
      renderer.render(scene, camera);
    });

    // 9. Resize handling
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 1);
        const h = Math.max(entry.contentRect.height, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      }
    });
    resizeObserver.observe(container);

    // 10. Clean disposal
    return () => {
      isDisposed = true;
      media.revert();
      resizeObserver.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      container.removeEventListener('mouseleave', onPointerLeave);
      renderer.setAnimationLoop(null);

      if (loadedRoot) {
        loadedRoot.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.geometry?.dispose();
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            for (const m of mats) {
              if (!m) continue;
              for (const val of Object.values(m)) {
                if (val && typeof (val as THREE.Texture).dispose === 'function') {
                  (val as THREE.Texture).dispose();
                }
              }
              m.dispose();
            }
          }
        });
      }

      envRT.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden select-none cursor-grab active:cursor-grabbing ${className}`}
    >
      {/* Atmospheric sky-to-horizon backdrop behind alpha WebGL canvas */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(56, 66, 74, 0.55) 0%, rgba(40, 43, 39, 0.72) 100%)',
        }}
        aria-hidden="true"
      />

      <canvas
        ref={canvasRef}
        className={`relative z-10 w-full h-full block transition-opacity duration-700 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        aria-label="Interactive 3D house architectural model — scroll page or drag to orbit"
      />

      {/* Top-Left Live 3D Hint Pill */}
      <div className="absolute top-3.5 left-3.5 z-20 liquid-glass-pill text-limestone px-3 py-1.5 rounded-full text-[10px] font-sans font-medium uppercase tracking-wider flex items-center space-x-1.5 pointer-events-none">
        <Move3d size={12} className="text-terracotta-subtle" aria-hidden="true" />
        <span>Scroll Page / Drag to Orbit</span>
      </div>

      {/* Top-Right Camera Reset Pill */}
      <button
        type="button"
        onClick={() => resetTriggerRef.current?.()}
        title="Reset camera angle"
        aria-label="Reset 3D camera angle"
        className="absolute top-3.5 right-3.5 z-20 liquid-glass-btn text-limestone p-2 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-limestone"
      >
        <RotateCcw size={13} aria-hidden="true" />
      </button>

      {/* Loading Indicator */}
      {!isLoaded && !loadError && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 pointer-events-none">
          <div className="liquid-glass-pill px-4 py-2 rounded-full text-xs font-mono text-limestone">
            LOADING 3D VILLA MODEL... {loadProgress}%
          </div>
        </div>
      )}

      {/* Error Fallback */}
      {loadError && (
        <div className="absolute inset-0 z-20 flex items-center justify-center p-4 text-center">
          <div className="liquid-glass-pill px-4 py-2 rounded-full text-xs font-sans text-red-200">
            {loadError}
          </div>
        </div>
      )}
    </div>
  );
};
