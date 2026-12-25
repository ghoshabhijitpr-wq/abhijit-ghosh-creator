import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/**
 * A rising spiral of steps. Every step is a fixed percentage longer than the
 * one before it, so the shape itself is a compounding curve.
 */
const COUNT = 40;
const GROWTH = 1.03;

/** Studio lighting made in code: a few bright panels reflected in the gloss. */
function studio(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene();
  room.background = new THREE.Color(0x040203);
  const panel = (color: number, power: number, w: number, h: number, x: number, y: number, z: number) => {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
    p.position.set(x, y, z);
    p.lookAt(0, 0, 0);
    room.add(p);
  };
  panel(0xffeeee, 3.2, 9, 5, 3, 8, -5);
  panel(0xffffff, 2.2, 5, 5, -7, 6, 2);
  panel(0xffffff, 6, 0.8, 9, -8, 1, 5);
  panel(0x9c4660, 3.2, 6, 6, 8, 1, 3);
  panel(0x801b3a, 2.4, 9, 3, 0, -8, 2);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(room, 0.03).texture;
  pmrem.dispose();
  room.traverse((o) => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); o.material.dispose(); } });
  return env;
}

const easeOut = (t: number) => 1 - (1 - t) ** 4;

/** `onTooSlow` is called once if the device can't draw the scene smoothly, so a still can take over. */
export function mountSculpture(canvas: HTMLCanvasElement, host: HTMLElement, onTooSlow?: () => void) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const env = studio(renderer);
  scene.environment = env;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);

  const black = new THREE.MeshPhysicalMaterial({ color: 0x141011, metalness: 0.6, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.08 });
  const wine = new THREE.MeshPhysicalMaterial({ color: 0x6e1330, metalness: 0.4, roughness: 0.26, clearcoat: 1, clearcoatRoughness: 0.06 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x9a2c4c, metalness: 0, roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false });

  const key = new THREE.DirectionalLight(0xfff1ee, 1.7);
  key.position.set(-4, 7, 5);
  const rim = new THREE.DirectionalLight(0xd98aa0, 1.6);
  rim.position.set(6, 3, -4);
  scene.add(key, rim);

  const spiral = new THREE.Group();
  const steps = Array.from({ length: COUNT }, (_, i) => {
    const length = 0.78 * GROWTH ** i;
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(length, 0.085, 0.46 + i * 0.006, 3, 0.022), i % 5 === 2 ? glass : i % 5 === 4 || i % 5 === 0 ? wine : black);
    mesh.position.x = 0.2 + length / 2;
    const arm = new THREE.Group();
    arm.add(mesh);
    spiral.add(arm);
    return { arm, mesh, angle: i * 0.262, y: (i - (COUNT - 1) / 2) * 0.112 };
  });

  const tilt = new THREE.Group();
  tilt.add(spiral);
  scene.add(tilt);

  // Fine dust in the light
  const N = 110;
  const pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 9;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 5;
  }
  const dustGeo = new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const dustMat = new THREE.PointsMaterial({ color: 0xe9c6d0, size: 0.018, transparent: true, opacity: 0.55, depthWrite: false });
  const dust = new THREE.Points(dustGeo, dustMat);
  scene.add(dust);

  let sharpness = 1.75;
  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, w < 700 ? 1.5 : 1.75, sharpness));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Keep the whole form in frame at any shape of window
    camera.position.set(0, 3.6, Math.max(12.2, 10.4 / camera.aspect));
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  const target = { x: 0, y: 0 };
  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    target.x = e.clientX / innerWidth - 0.5;
    target.y = e.clientY / innerHeight - 0.5;
  };
  addEventListener("pointermove", onPointer, { passive: true });

  let frame = 0, last = 0, t = 0, visible = true, drawn = 0, spent = 0;
  const render = (now: number) => {
    frame = requestAnimationFrame(render);
    const dt = Math.min((now - last) / 1000, 0.2);
    last = now;
    // Every 40 frames: lower the resolution if drawing is slow, give up if it stays very slow.
    spent += dt;
    if (++drawn % 40 === 0) {
      const average = spent / 40;
      spent = 0;
      if (average > 0.028 && sharpness > 1) { sharpness = 1; resize(); }
      else if (average > 0.07 && onTooSlow) { cancelAnimationFrame(frame); return onTooSlow(); }
    }
    t += dt;
    for (let i = 0; i < COUNT; i++) {
      const s = steps[i];
      const k = easeOut(Math.min(Math.max((t - 0.1 - i * 0.035) / 1.7, 0), 1));
      s.arm.rotation.y = s.angle * k;
      s.arm.position.y = s.y * (0.3 + 0.7 * k) + Math.sin(t * 0.7 + i * 0.28) * 0.018;
      s.arm.scale.setScalar(Math.max(k, 0.001));
    }
    const scroll = Math.min(scrollY / innerHeight, 1.2);
    spiral.rotation.y = t * 0.11 + scroll * 1.5 + 0.4;
    tilt.rotation.x += (0.1 + target.y * 0.22 - tilt.rotation.x) * 0.045;
    tilt.rotation.z += (-0.17 - target.x * 0.16 - tilt.rotation.z) * 0.045;
    tilt.position.y = scroll * 0.7;
    dust.rotation.y = t * 0.018;
    dust.position.y = Math.sin(t * 0.13) * 0.25;
    renderer.render(scene, camera);
  };
  const run = () => {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(render); }
  };
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
  io.observe(host);
  document.addEventListener("visibilitychange", run);

  return () => {
    cancelAnimationFrame(frame);
    ro.disconnect();
    io.disconnect();
    removeEventListener("pointermove", onPointer);
    document.removeEventListener("visibilitychange", run);
    steps.forEach((s) => s.mesh.geometry.dispose());
    dustGeo.dispose();
    [black, wine, glass, dustMat].forEach((x) => x.dispose());
    env.dispose();
    renderer.dispose();
  };
}
