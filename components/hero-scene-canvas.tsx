"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const ACCENT_HEX = "#3fe0ff";

/** Blips placed by angle (radians) and radius on the polar deck. */
const NODES = [
  { angle: 0.38, radius: 2.3, scale: 0.8 },
  { angle: 0.95, radius: 4.3, scale: 1.1 },
  { angle: 1.55, radius: 3.1, scale: 0.75 },
  { angle: 2.15, radius: 5.6, scale: 0.95 },
  { angle: 2.75, radius: 2.7, scale: 1 },
  { angle: 3.35, radius: 4.8, scale: 0.75 },
  { angle: 3.95, radius: 3.4, scale: 0.9 },
  { angle: 4.55, radius: 5.9, scale: 0.7 },
  { angle: 5.35, radius: 2.1, scale: 0.85 },
] as const;

/** Indices of the blips reached by a link from the control tower. */
const LINKED = [1, 4, 7] as const;

type HeroSceneCanvasProps = {
  onFirstFrame?: () => void;
};

export default function HeroSceneCanvas({ onFirstFrame }: HeroSceneCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let frame = 0;
    let inView = true;
    let visible = true;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 120);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const canvas = renderer.domElement;
    canvas.style.display = "block";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.setAttribute("aria-hidden", "true");
    host.appendChild(canvas);

    const accent = new THREE.Color(ACCENT_HEX);

    /* ------------------------------- deck -------------------------------- */
    const world = new THREE.Group();
    const deck = new THREE.Group();
    world.add(deck);
    scene.add(world);

    const gridPositions: number[] = [];
    const radialSegments = 96;
    for (const radius of [1.5, 3, 4.5, 6]) {
      for (let i = 0; i < radialSegments; i += 1) {
        const a0 = (i / radialSegments) * Math.PI * 2;
        const a1 = ((i + 1) / radialSegments) * Math.PI * 2;
        gridPositions.push(
          Math.cos(a0) * radius,
          0,
          Math.sin(a0) * radius,
          Math.cos(a1) * radius,
          0,
          Math.sin(a1) * radius,
        );
      }
    }
    for (let i = 0; i < 12; i += 1) {
      const angle = (i / 12) * Math.PI * 2;
      gridPositions.push(
        Math.cos(angle) * 0.6,
        0,
        Math.sin(angle) * 0.6,
        Math.cos(angle) * 6,
        0,
        Math.sin(angle) * 6,
      );
    }

    const gridGeometry = new THREE.BufferGeometry();
    gridGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(gridPositions, 3),
    );
    const gridMaterial = new THREE.LineBasicMaterial({
      color: accent,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const grid = new THREE.LineSegments(gridGeometry, gridMaterial);
    deck.add(grid);

    const rimPoints: THREE.Vector3[] = [];
    for (let i = 0; i <= 160; i += 1) {
      const angle = (i / 160) * Math.PI * 2;
      rimPoints.push(
        new THREE.Vector3(Math.cos(angle) * 6.2, 0.01, Math.sin(angle) * 6.2),
      );
    }
    const rimGeometry = new THREE.BufferGeometry().setFromPoints(rimPoints);
    const rimMaterial = new THREE.LineBasicMaterial({
      color: accent,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const rim = new THREE.Line(rimGeometry, rimMaterial);
    deck.add(rim);

    /* ------------------------------- nodes ------------------------------- */
    const nodeGeometry = new THREE.OctahedronGeometry(0.085, 0);
    const nodeMaterial = new THREE.MeshBasicMaterial({
      color: accent,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const nodesMesh = new THREE.InstancedMesh(
      nodeGeometry,
      nodeMaterial,
      NODES.length,
    );
    const helper = new THREE.Object3D();
    const nodeVector = NODES.map((node) => {
      const x = Math.cos(node.angle) * node.radius;
      const z = Math.sin(node.angle) * node.radius;
      return new THREE.Vector3(x, 0.08, z);
    });
    NODES.forEach((node, index) => {
      const position = nodeVector[index];
      helper.position.copy(position);
      helper.scale.setScalar(node.scale);
      helper.rotation.set(0.4, node.angle, 0.2);
      helper.updateMatrix();
      nodesMesh.setMatrixAt(index, helper.matrix);
    });
    nodesMesh.instanceMatrix.needsUpdate = true;
    deck.add(nodesMesh);

    /* ------------------------------- arcs -------------------------------- */
    const tower = new THREE.Vector3(0, 0.12, 0);
    const arcs = LINKED.map((index) => {
      const target = nodeVector[index];
      const control = target
        .clone()
        .multiplyScalar(0.55)
        .setY(1.5 + target.length() * 0.1);
      return new THREE.QuadraticBezierCurve3(tower.clone(), control, target);
    });

    const arcPositions: number[] = [];
    for (const curve of arcs) {
      const points = curve.getPoints(54);
      for (let i = 0; i < points.length - 1; i += 1) {
        arcPositions.push(
          points[i].x,
          points[i].y,
          points[i].z,
          points[i + 1].x,
          points[i + 1].y,
          points[i + 1].z,
        );
      }
    }
    const arcGeometry = new THREE.BufferGeometry();
    arcGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(arcPositions, 3),
    );
    const arcMaterial = new THREE.LineBasicMaterial({
      color: accent,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const arcLines = new THREE.LineSegments(arcGeometry, arcMaterial);
    deck.add(arcLines);

    /* ------------------------------ packets ------------------------------ */
    const packetGeometry = new THREE.SphereGeometry(0.055, 10, 8);
    const packetMaterial = new THREE.MeshBasicMaterial({
      color: accent,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const packets = new THREE.InstancedMesh(
      packetGeometry,
      packetMaterial,
      arcs.length,
    );
    deck.add(packets);

    /* ------------------------------ tower -------------------------------- */
    const towerGeometry = new THREE.RingGeometry(0.26, 0.3, 64);
    const towerMaterial = new THREE.MeshBasicMaterial({
      color: accent,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const towerRing = new THREE.Mesh(towerGeometry, towerMaterial);
    towerRing.rotation.x = -Math.PI / 2;
    towerRing.position.y = 0.03;
    deck.add(towerRing);

    const pulseGeometry = new THREE.RingGeometry(0.36, 0.38, 64);
    const pulseMaterial = new THREE.MeshBasicMaterial({
      color: accent,
      transparent: true,
      opacity: 0.4,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const pulseRing = new THREE.Mesh(pulseGeometry, pulseMaterial);
    pulseRing.rotation.x = -Math.PI / 2;
    pulseRing.position.y = 0.02;
    deck.add(pulseRing);

    /* ------------------------------ camera ------------------------------- */
    const placeCamera = () => {
      const narrow = camera.aspect < 0.95;
      camera.position.set(0, narrow ? 7.6 : 6.6, narrow ? 14.4 : 11.8);
      camera.lookAt(0, 0.35, 0);
    };

    const resize = () => {
      const width = host.clientWidth || 1;
      const height = host.clientHeight || 1;
      const dpr = Math.min(
        window.devicePixelRatio || 1,
        window.innerWidth < 768 ? 1.5 : 2,
      );
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      placeCamera();
    };

    resize();
    placeCamera();
    const observer = new ResizeObserver(resize);
    observer.observe(host);

    /* ---------------------------- interaction ---------------------------- */
    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    const onPointerMove = (event: PointerEvent) => {
      target.x = (event.clientX / window.innerWidth) * 2 - 1;
      target.y = (event.clientY / window.innerHeight) * 2 - 1;
    };

    if (finePointer) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    const onVisibility = () => {
      visible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);

    const viewObserver = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0 },
    );
    viewObserver.observe(host);

    /* ------------------------------- loop -------------------------------- */
    const startTime = performance.now();
    const packetMatrix = new THREE.Matrix4();
    const packetPosition = new THREE.Vector3();
    const packetScale = new THREE.Vector3(1, 1, 1);
    const packetQuaternion = new THREE.Quaternion();
    let firstFrame = false;

    const ease = (value: number) => value * value * (3 - 2 * value);

    const render = () => {
      frame = window.requestAnimationFrame(render);
      if (!inView || !visible || disposed) return;

      const elapsed = (performance.now() - startTime) / 1000;
      pointer.x += (target.x - pointer.x) * 0.06;
      pointer.y += (target.y - pointer.y) * 0.06;

      world.rotation.z = pointer.x * 0.035;
      world.rotation.x = pointer.y * 0.03;
      deck.rotation.y = -0.55 + elapsed * 0.035 + pointer.x * 0.06;

      for (let i = 0; i < arcs.length; i += 1) {
        const t = ease((elapsed * 0.16 + i * 0.33) % 1);
        arcs[i].getPointAt(t, packetPosition);
        packetPosition.y += 0.02;
        packetMatrix.compose(
          packetPosition,
          packetQuaternion,
          packetScale,
        );
        packets.setMatrixAt(i, packetMatrix);
      }
      packets.instanceMatrix.needsUpdate = true;

      const pulse = (Math.sin(elapsed * 1.6) + 1) / 2;
      pulseRing.scale.setScalar(1 + pulse * 0.55);
      pulseMaterial.opacity = 0.38 * (1 - pulse);

      renderer.render(scene, camera);

      if (!firstFrame) {
        firstFrame = true;
        onFirstFrame?.();
      }
    };

    render();

    /* ------------------------------ cleanup ------------------------------ */
    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      viewObserver.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      if (finePointer) {
        window.removeEventListener("pointermove", onPointerMove);
      }

      const geometries = new Set<THREE.BufferGeometry>();
      const materials = new Set<THREE.Material>();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line) {
          geometries.add(object.geometry);
          const material = object.material;
          if (Array.isArray(material)) {
            material.forEach((item) => materials.add(item));
          } else {
            materials.add(material);
          }
        }
      });
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      if (canvas.parentNode === host) {
        host.removeChild(canvas);
      }
    };
  }, [onFirstFrame]);

  return <div ref={hostRef} className="absolute inset-0" />;
}
