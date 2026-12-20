"use client";

import { useEffect, useRef } from "react";
import type { WebGLRenderer } from "three";
import { site } from "@/content/site";

/*
 * A wireframe Himalayan ridge drawn behind the footer wordmark, with a lime
 * marker in the Kathmandu Valley. Purely decorative: the parent hides it from
 * screen readers.
 *
 * Performance and accessibility rules (docs/DESIGN_SYSTEM.md §6):
 * - three.js is only downloaded when the footer is about to scroll into view.
 * - The animation pauses while the footer is off screen or the tab is hidden.
 * - prefers-reduced-motion: one still frame, no drift, no pointer tilt.
 * - No WebGL: nothing is drawn and the footer looks as it did before.
 */

// Terrain size in world units and how finely it is sampled.
const WIDTH = 34;
const DEPTH = 22;
const ROWS = 56; // contour lines, front to back
const COLS = 150; // points along each line
const VALLEY = { x: -5, z: -5 }; // Kathmandu Valley position on the terrain

// Colours from globals.css: canvas, line, fg-muted, accent.
const CANVAS = 0x0a0a0b;
const LOW = 0x26262b;
const HIGH = 0xa1a1aa;
const ACCENT = 0xb8f36b;

const SCAN_SECONDS = 1.8;

type SceneHandle = { wake: () => void; dispose: () => void };

export function FooterTerrain() {
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = canvasHostRef.current;
    const label = labelRef.current;
    if (!host || !label || !("IntersectionObserver" in window)) return;

    let handle: SceneHandle | null = null;
    let loading = false;
    let disposed = false;
    let visible = false;
    const shouldRun = () => visible && !document.hidden;

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        if (!visible) return;
        if (handle) {
          handle.wake();
          return;
        }
        if (loading) return;
        loading = true;
        void mountScene(host, label, shouldRun).then((result) => {
          if (disposed) result?.dispose();
          else handle = result;
        });
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(host);

    const onVisibilityChange = () => {
      if (!document.hidden) handle?.wake();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      disposed = true;
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      handle?.dispose();
    };
  }, []);

  return (
    <div className="absolute inset-0">
      <div ref={canvasHostRef} className="absolute inset-0" />
      <div
        ref={labelRef}
        className="pointer-events-none absolute top-0 left-0 flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.08em] whitespace-nowrap text-fg-muted uppercase opacity-0 transition-opacity duration-700"
      >
        <span className="text-accent">KTM</span>
        {site.coordinates}
      </div>
    </div>
  );
}

async function mountScene(
  host: HTMLDivElement,
  label: HTMLDivElement,
  shouldRun: () => boolean,
): Promise<SceneHandle | null> {
  const THREE = await import("three");

  let renderer: WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "low-power",
    });
  } catch {
    return null; // No WebGL on this device: keep the plain footer.
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setClearColor(CANVAS, 0);
  const canvas = renderer.domElement;
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity 1s";
  host.appendChild(canvas);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(CANVAS, 8, 26);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);

  // Terrain: one line segment between every pair of neighbouring points.
  // Rows are stored front to back, so drawing more vertices "scans" away.
  const positions = new Float32Array(ROWS * (COLS - 1) * 2 * 3);
  const colors = new Float32Array(positions.length);
  const low = new THREE.Color(LOW);
  const high = new THREE.Color(HIGH);
  const mixed = new THREE.Color();
  const pointAt = (col: number, row: number): [number, number, number] => {
    const x = (col / (COLS - 1) - 0.5) * WIDTH;
    const z = 2 - (row / (ROWS - 1)) * DEPTH;
    return [x, terrainHeight(x, z), z];
  };
  let i = 0;
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS - 1; col++) {
      for (const point of [pointAt(col, row), pointAt(col + 1, row)]) {
        mixed.lerpColors(low, high, Math.min(1, point[1] / 3.2));
        positions.set(point, i);
        colors.set([mixed.r, mixed.g, mixed.b], i);
        i += 3;
      }
    }
  }
  const terrainGeometry = new THREE.BufferGeometry();
  terrainGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  terrainGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const terrainMaterial = new THREE.LineBasicMaterial({ vertexColors: true });
  scene.add(new THREE.LineSegments(terrainGeometry, terrainMaterial));
  const totalVertices = positions.length / 3;

  // Kathmandu marker: a dot on the valley floor and a thin pin above it.
  const groundY = terrainHeight(VALLEY.x, VALLEY.z) + 0.04;
  const pinTop = new THREE.Vector3(VALLEY.x, groundY + 1.4, VALLEY.z);
  const marker = new THREE.Group();
  const dotGeometry = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(VALLEY.x, groundY, VALLEY.z),
  ]);
  const dotMaterial = new THREE.PointsMaterial({ color: ACCENT, size: 6, sizeAttenuation: false });
  const pinGeometry = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(VALLEY.x, groundY, VALLEY.z),
    pinTop,
  ]);
  const pinMaterial = new THREE.LineBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.6 });
  marker.add(new THREE.Points(dotGeometry, dotMaterial), new THREE.Line(pinGeometry, pinMaterial));
  marker.visible = false;
  scene.add(marker);

  // Pointer tilt (mouse only). The scene leans a little; nothing follows the cursor.
  const pointer = { x: 0, y: 0 };
  const eased = { x: 0, y: 0 };
  const canHover = window.matchMedia("(hover: hover)").matches;
  const onPointerMove = (event: PointerEvent) => {
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
  };
  if (canHover && !reduceMotion) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
  }

  const projected = new THREE.Vector3();
  let elapsed = reduceMotion ? SCAN_SECONDS : 0;
  let lastTime = 0;
  let frameId = 0;

  function draw() {
    const scan = Math.min(1, elapsed / SCAN_SECONDS);
    const eased3 = 1 - (1 - scan) ** 3;
    terrainGeometry.setDrawRange(0, Math.floor((eased3 * totalVertices) / 2) * 2);
    marker.visible = scan >= 1;

    eased.x += (pointer.x - eased.x) * 0.04;
    eased.y += (pointer.y - eased.y) * 0.04;
    const drift = reduceMotion ? 0 : Math.sin(elapsed * 0.07) * 1.6;
    camera.position.set(drift + eased.x * 0.9, 2.8 - eased.y * 0.4, 8);
    camera.lookAt(eased.x * 0.5, 1.2, -8);
    renderer.render(scene, camera);

    // Keep the HTML label pinned to the top of the 3D marker.
    projected.copy(pinTop).project(camera);
    const x = ((projected.x + 1) / 2) * host.clientWidth;
    const y = ((1 - projected.y) / 2) * host.clientHeight;
    const onScreen = marker.visible && projected.z < 1 && x > 0 && x < host.clientWidth;
    label.style.transform = `translate(${x}px, ${y}px) translate(-50%, calc(-100% - 6px))`;
    label.style.opacity = onScreen ? "1" : "0";
  }

  function frame(now: number) {
    frameId = 0;
    // Cap the step so returning to the tab does not make the camera jump.
    elapsed += lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0;
    lastTime = now;
    draw();
    if (shouldRun()) frameId = requestAnimationFrame(frame);
    else lastTime = 0;
  }

  function wake() {
    if (!reduceMotion && !frameId) frameId = requestAnimationFrame(frame);
  }

  function resize() {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.fov = camera.aspect < 1.2 ? 58 : 40; // wider view on phones
    camera.updateProjectionMatrix();
    if (reduceMotion || !frameId) draw();
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  resize();
  canvas.style.opacity = "1";
  wake();

  return {
    wake,
    dispose() {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      for (const item of [terrainGeometry, terrainMaterial, dotGeometry, dotMaterial, pinGeometry, pinMaterial]) {
        item.dispose();
      }
      renderer.dispose();
      canvas.remove();
    },
  };
}

/* ── Terrain shape ─────────────────────────────────────────── */

/** Height of the ground at (x, z). Ridges rise towards the back. */
function terrainHeight(x: number, z: number): number {
  const distance = (2 - z) / DEPTH; // 0 at the front, 1 at the back
  const range = 0.2 + 0.8 * smoothstep(0.15, 0.85, distance);
  let height = ridged(x * 0.15 + 3.1, z * 0.15 + 7.3) * 5.4 * range;
  // Carve out the valley floor around Kathmandu.
  const fromValley = Math.hypot(x - VALLEY.x, z - VALLEY.z);
  height *= 0.12 + 0.88 * smoothstep(1, 4.5, fromValley);
  return height;
}

/** Sharp mountain ridges: layers of folded noise, finer and fainter each time. */
function ridged(x: number, y: number): number {
  let sum = 0;
  let amplitude = 0.5;
  let frequency = 1;
  for (let octave = 0; octave < 5; octave++) {
    const n = 1 - Math.abs(valueNoise(x * frequency, y * frequency) * 2 - 1);
    sum += n * n * amplitude;
    amplitude *= 0.5;
    frequency *= 2;
  }
  return sum;
}

/** Smooth random values between 0 and 1 on a grid (value noise). */
function valueNoise(x: number, y: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const u = smoothstep(0, 1, x - xi);
  const v = smoothstep(0, 1, y - yi);
  const a = hash(xi, yi);
  const b = hash(xi + 1, yi);
  const c = hash(xi, yi + 1);
  const d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function hash(x: number, y: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function smoothstep(edge0: number, edge1: number, value: number): number {
  const t = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}
