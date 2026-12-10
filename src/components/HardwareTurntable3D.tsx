import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Pause, Play, RotateCw } from 'lucide-react';
import {
  buildHardwareModelById,
  BuiltHardwareAsset,
  createTurntableRingTexture,
} from '../three/hardwareModels';

interface HardwareTurntable3DProps {
  modelId: string;
  modelShortName: string;
  swatchHex: string;
  colorLabel: string;
  storageLabel: string;
  className?: string;
}

/**
 * High-precision WebGL Three.js forensic studio turntable rendering accurate multi-part
 * 3D hardware models rotating 360° continuously around a true upright vertical centerpoint.
 */
export const HardwareTurntable3D: React.FC<HardwareTurntable3DProps> = ({
  modelId,
  modelShortName,
  swatchHex,
  colorLabel,
  storageLabel,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isSpinning, setIsSpinning] = useState<boolean>(true);
  const [azimuthDeg, setAzimuthDeg] = useState<number>(0);

  const isSpinningRef = useRef<boolean>(true);
  const isDraggingRef = useRef<boolean>(false);
  const lastPointerXRef = useRef<number>(0);
  const turntableRef = useRef<THREE.Group | null>(null);
  const activeAssetRef = useRef<BuiltHardwareAsset | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const lastHudUpdateRef = useRef<number>(0);

  useEffect(() => {
    isSpinningRef.current = isSpinning;
  }, [isSpinning]);

  // Mount Three.js studio scene once (stable React ref lifecycle)
  useEffect(() => {
    const mount = containerRef.current;
    if (!mount) return;

    // Detect software WebGL via GPU renderer string (never UA)
    const isSoftwareGl = (() => {
      const probe = document.createElement('canvas');
      const gl = probe.getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = Math.max(300, mount.clientWidth);
    const height = Math.max(240, mount.clientHeight);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#070B12');
    scene.fog = new THREE.Fog('#070B12', 7.5, 14);

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 1.55, 5.55);
    camera.lookAt(0, 1.3, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    mount.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Procedural Studio Environment Map for authentic metallic & glass reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // 3-Point Forensic Studio Lighting Rig (Warm Key + Cool Hemisphere Fill + Cobalt/Cyan Rim)
    const hemiLight = new THREE.HemisphereLight('#94B8E8', '#0D131E', 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFF7ED', 2.1);
    keyLight.position.set(3.4, 4.8, 3.6);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 14;
    keyLight.shadow.camera.left = -2.5;
    keyLight.shadow.camera.right = 2.5;
    keyLight.shadow.camera.top = 2.5;
    keyLight.shadow.camera.bottom = -2.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    // Forensic Cobalt/Cyan dual edge rim lights for machined hardware silhouette clarity
    const cobaltRim = new THREE.DirectionalLight('#3B82F6', 1.65);
    cobaltRim.position.set(-3.8, 2.6, -2.8);
    scene.add(cobaltRim);

    const cyanRim = new THREE.DirectionalLight('#06B6D4', 1.2);
    cyanRim.position.set(3.2, 1.4, -3.2);
    scene.add(cyanRim);

    // Grounded Calibration Turntable Pedestal + Radial Contact Shadow Ring
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const ringTex = createTurntableRingTexture(maxAniso);
    const ringGeo = new THREE.PlaneGeometry(3.4, 3.4);
    const ringMat = new THREE.MeshBasicMaterial({
      map: ringTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.92,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = -Math.PI / 2;
    ringMesh.position.y = 0.02;
    scene.add(ringMesh);

    const plinthGeo = new THREE.CylinderGeometry(1.52, 1.62, 0.06, 48);
    const plinthMat = new THREE.MeshStandardMaterial({
      color: '#101620',
      metalness: 0.65,
      roughness: 0.42,
    });
    const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
    plinthMesh.position.y = -0.02;
    plinthMesh.receiveShadow = true;
    scene.add(plinthMesh);

    // Upright Centerpoint Rotation Group (pivoted strictly on vertical Y-axis at x=0, z=0)
    const turntableGroup = new THREE.Group();
    turntableGroup.position.set(0, 0, 0);
    // Start slightly angled so front & edge bevels read immediately on frame 1
    turntableGroup.rotation.y = 0.42;
    scene.add(turntableGroup);
    turntableRef.current = turntableGroup;

    // Build initial hardware model synchronously before first render
    const initialAsset = buildHardwareModelById(modelId, swatchHex, storageLabel, maxAniso);
    turntableGroup.add(initialAsset.group);
    activeAssetRef.current = initialAsset;

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // ResizeObserver keeps aspect crisp across desktop/mobile split panes
    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(240, Math.floor(entry.contentRect.width));
      const h = Math.max(200, Math.floor(entry.contentRect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(mount);

    // Continuous 360° Upright Centerpoint Spin Loop with software-WebGL fence pacing
    let frameId = 0;
    let disposed = false;
    let lastTs = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const delta = Math.min(0.12, (now - lastTs) / 1000);
      lastTs = now;

      if (isSpinningRef.current && !isDraggingRef.current && turntableRef.current) {
        // Pure upright 360° continuous centerpoint rotation (0.68 rad/s ≈ 9.2s full revolution)
        turntableRef.current.rotation.y =
          (turntableRef.current.rotation.y + delta * 0.68) % (Math.PI * 2);
        ringMesh.rotation.z -= delta * 0.68;
      }

      // Update azimuth degree readout gently (~8 Hz) without stressing React
      if (turntableRef.current && now - lastHudUpdateRef.current > 120) {
        lastHudUpdateRef.current = now;
        const normalizedDeg =
          Math.round(((turntableRef.current.rotation.y * 180) / Math.PI) % 360 + 360) % 360;
        setAzimuthDeg(normalizedDeg);
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      ro.disconnect();

      if (activeAssetRef.current) {
        turntableGroup.remove(activeAssetRef.current.group);
        activeAssetRef.current.dispose();
        activeAssetRef.current = null;
      }
      ringGeo.dispose();
      ringMat.dispose();
      ringTex.dispose();
      plinthGeo.dispose();
      plinthMat.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
      rendererRef.current = null;
      turntableRef.current = null;
      cameraRef.current = null;
    };
    // Intentionally mounted once; dynamic model/finish swaps happen in the lightweight effect below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Hot-swap accurate hardware model & finish color without recreating WebGL context
  useEffect(() => {
    const turntable = turntableRef.current;
    const renderer = rendererRef.current;
    const camera = cameraRef.current;
    if (!turntable || !renderer || !camera) return;

    if (activeAssetRef.current) {
      turntable.remove(activeAssetRef.current.group);
      activeAssetRef.current.dispose();
    }

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const nextAsset = buildHardwareModelById(modelId, swatchHex, storageLabel, maxAniso);
    turntable.add(nextAsset.group);
    activeAssetRef.current = nextAsset;

    // Frame camera elevation & distance precisely for each hardware silhouette with crisp HUD breathing room
    if (modelId === 'thinkpad-x1') {
      camera.position.set(0, 2.05, 5.85);
      camera.lookAt(0, 1.0, 0);
    } else if (modelId === 'beryl-ax-router') {
      camera.position.set(0, 1.95, 5.35);
      camera.lookAt(0, 0.96, 0);
    } else {
      camera.position.set(0, 1.55, 5.55);
      camera.lookAt(0, 1.3, 0);
    }
    camera.updateProjectionMatrix();
  }, [modelId, swatchHex, storageLabel]);

  // Pointer drag allows inspecting any angle smoothly while preserving upright centerpoint axis
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    lastPointerXRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !turntableRef.current) return;
    const dx = e.clientX - lastPointerXRef.current;
    lastPointerXRef.current = e.clientX;
    turntableRef.current.rotation.y =
      (turntableRef.current.rotation.y + dx * 0.012) % (Math.PI * 2);
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <div
      className={`relative bg-[#070B12] select-none overflow-hidden ${className}`}
      data-testid="hardware-turntable-3d"
    >
      {/* Dedicated isolated WebGL canvas mount (zero backdrop-filter over canvas) */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="img"
        aria-label={`Interactive 360-degree upright rotating 3D model of ${modelShortName} in ${colorLabel} finish with ${storageLabel}`}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />

      {/* Minimal Top-Left / Top-Right Machined Instrument HUD (solid rgba surfaces, zero backdrop-blur) */}
      <div className="pointer-events-none absolute top-3 left-3.5 flex items-center gap-2 font-mono text-[10px] tracking-[0.1em] uppercase">
        <span className="bg-[#080C12]/95 border border-[#243042] px-2 py-1 text-[#06B6D4] font-semibold inline-flex items-center gap-1.5">
          <RotateCw className="w-3 h-3" />
          <span>360° AXIS · {String(azimuthDeg).padStart(3, '0')}°</span>
        </span>
      </div>

      <button
        type="button"
        onClick={() => setIsSpinning((prev) => !prev)}
        aria-label={isSpinning ? 'Pause 360-degree hardware rotation' : 'Resume 360-degree hardware rotation'}
        className="absolute top-3 right-3.5 bg-[#080C12]/95 hover:bg-[#141A24] border border-[#243042] hover:border-[#3B82F6] px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] uppercase text-[#DCE3EC] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
      >
        {isSpinning ? <Pause className="w-3 h-3 text-[#06B6D4]" /> : <Play className="w-3 h-3 text-[#3B82F6]" />}
        <span>{isSpinning ? 'SPINNING' : 'PAUSED'}</span>
      </button>

      {/* Bottom Spec Strip */}
      <div className="pointer-events-none absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2 font-mono text-[11px]">
        <span className="bg-[#080C12]/95 border border-[#243042] px-2.5 py-1 text-[#DCE3EC] truncate">
          {modelShortName} · {storageLabel} · {colorLabel}
        </span>
        <span className="bg-[#080C12]/95 border border-[#10B981]/55 px-2.5 py-1 text-[#10B981] font-semibold shrink-0">
          VERIFIED BOOT: PASS
        </span>
      </div>
    </div>
  );
};
