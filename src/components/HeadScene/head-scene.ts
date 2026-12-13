import { Color, DirectionalLight, Group, HemisphereLight, PerspectiveCamera, Scene, WebGLRenderer } from 'three';
import { makeKye } from './kye-model';

const MOTION_KEY = 'portfolio:motion-paused';
const DOCK_SIZE = 48; // px, the head's size once docked in the header
const DOCK_DISTANCE = 260; // px of scrolling over which the head glides into the header

interface Placement {
  dock: number; // 0 = in the hero, 1 = docked in the header
  side: number;
  cx: number;
  cy: number;
}

/**
 * Draws the cartoon head on one fixed, see-through layer over the page.
 * It sits in the hero, then glides into the header beside the name as the
 * top of the viewport reaches it. Respects "Pause motion" and reduced motion.
 */
export function startHeadScene(): void {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-head-canvas]');
  const heroBox = document.querySelector<HTMLElement>('[data-head-box]');
  const slot = document.querySelector<HTMLElement>('[data-head-slot]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-motion-toggle]');
  const toggleLabel = toggle?.querySelector<HTMLElement>('[data-motion-label]');
  if (!canvas || !heroBox) return;

  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch {
    return; // No WebGL: the page works without the head.
  }
  renderer.autoClear = false;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduceMotion.matches || readStoredPause();

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 5.8);
  const group = new Group();
  scene.add(group);
  // Light intensities are scaled by π for three's physically based lighting.
  scene.add(new HemisphereLight(0xffffff, 0x9aa6b8, 0.5 * Math.PI));
  const sun = new DirectionalLight(0xfff1e2, 0.6 * Math.PI);
  sun.position.set(-4, 5, 5);
  scene.add(sun);
  const accent = getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim() || '#FF5A36';
  const rim = new DirectionalLight(new Color(accent), 0.5 * Math.PI);
  rim.position.set(5, 2, -2);
  scene.add(rim);

  const kye = makeKye();
  group.add(kye);
  const head = kye.userData.head as Group;
  heroBox.setAttribute('aria-hidden', 'false');

  let t = 0;
  let px = 0;
  let py = 0;
  let tx = 0;
  let ty = 0;
  let raf = 0;

  const placement = (): Placement | null => {
    const hb = heroBox.getBoundingClientRect();
    if (!hb.height) return null;
    const cr = canvas.getBoundingClientRect();
    const k = cr.width && canvas.clientWidth ? cr.width / canvas.clientWidth : 1;
    const toX = (v: number) => (v - cr.left) / k;
    const toY = (v: number) => (v - cr.top) / k;
    const s0 = hb.height / k;
    const x0 = toX(hb.left + hb.width / 2);
    const y0 = toY(hb.top + hb.height / 2);
    const headTop = y0 - s0 * 0.39;
    let p = headTop >= 0 ? 0 : Math.min(1, -headTop / DOCK_DISTANCE);
    if (reduceMotion.matches) p = p > 0.5 ? 1 : 0;
    const dock = p * p * (3 - 2 * p);
    const sb = slot?.getBoundingClientRect();
    const x1 = sb ? toX(sb.left) + DOCK_SIZE / 2 : x0;
    const y1 = sb ? toY(sb.top + sb.height / 2) : 40;
    return {
      dock,
      side: s0 + (DOCK_SIZE - s0) * dock,
      cx: x0 + (x1 - x0) * dock,
      cy: y0 + (y1 - y0) * dock,
    };
  };

  let lastDock = -1;
  const draw = () => {
    renderer.setScissorTest(false);
    renderer.clear();
    const pl = placement();
    if (!pl) return;
    const dock = Math.round(pl.dock * 100) / 100;
    if (slot && dock !== lastDock) {
      lastDock = dock;
      slot.style.width = `${Math.round(DOCK_SIZE * dock)}px`;
      slot.style.marginRight = `${Math.round(12 * dock)}px`;
    }
    if (pl.side < 4) return;
    const H = canvas.clientHeight;
    const x = pl.cx - pl.side / 2;
    const y = H - (pl.cy + pl.side / 2);
    renderer.setViewport(x, y, pl.side, pl.side);
    renderer.setScissor(x, y, pl.side, pl.side);
    renderer.setScissorTest(true);
    renderer.render(scene, camera);
  };

  const step = () => {
    t += 0.016;
    px += (tx - px) * 0.04;
    py += (ty - py) * 0.04;
    const yaw = Math.sin(t * 0.35) * 0.28 + px;
    group.rotation.y = Math.max(-0.6, Math.min(0.6, yaw));
    group.rotation.x = 0.04 + py * 0.5;
    group.position.y = Math.sin(t * 0.6) * 0.04;
    head.rotation.z = Math.sin(t * 0.9) * 0.05;
    head.rotation.x = Math.sin(t * 0.7 + 1) * 0.04;
  };

  const tick = () => {
    raf = 0;
    if (paused) return;
    step();
    draw();
    raf = requestAnimationFrame(tick);
  };
  const play = () => {
    if (!raf && !paused) raf = requestAnimationFrame(tick);
  };

  const resize = () => {
    const w = Math.max(1, canvas.clientWidth);
    const h = Math.max(1, canvas.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(6e6 / (w * h))));
    renderer.setSize(w, h, false);
    draw();
  };

  const setPaused = (value: boolean) => {
    paused = value;
    if (toggleLabel) toggleLabel.textContent = paused ? 'Play motion' : 'Pause motion';
    if (paused) draw();
    else play();
  };

  toggle?.addEventListener('click', () => {
    setPaused(!paused);
    try {
      localStorage.setItem(MOTION_KEY, paused ? '1' : '0');
    } catch {
      /* storage unavailable: the choice lasts for this visit only */
    }
  });
  reduceMotion.addEventListener('change', (e) => setPaused(e.matches));
  window.addEventListener('pointermove', (e) => {
    tx = (e.clientX / window.innerWidth - 0.5) * 0.5;
    ty = (e.clientY / window.innerHeight - 0.5) * 0.2;
  }, { passive: true });
  window.addEventListener('scroll', () => paused && draw(), { passive: true });
  new ResizeObserver(resize).observe(canvas);
  new ResizeObserver(() => draw()).observe(heroBox);
  document.fonts?.ready.then(() => draw());

  resize();
  setPaused(paused);
}

function readStoredPause(): boolean {
  try {
    return localStorage.getItem(MOTION_KEY) === '1';
  } catch {
    return false;
  }
}
