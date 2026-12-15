import { Color, DirectionalLight, Group, HemisphereLight, PerspectiveCamera, Scene, WebGLRenderer } from 'three';
import { makeKye } from './kye-model';

const MOTION_KEY = 'portfolio:motion-paused';
const DOCK_SIZE = 48; // px, the head's size once docked in the header
const DOCK_DISTANCE = 260; // px of scrolling over which the head glides into the header
const HERO_SCALE = 1.1; // the head's size in the hero, relative to the height of its stage

interface Placement {
  dock: number; // 0 = in the hero, 1 = docked in the header
  side: number;
  cx: number;
  cy: number;
}

/**
 * Draws the cartoon head on one fixed, see-through layer over the page.
 * It sits in the hero, then glides into the header beside the name as the
 * top of the viewport reaches it. Clicking the head plays or pauses it; reduced
 * motion starts it paused.
 */
export function startHeadScene(): void {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-head-canvas]');
  const heroBox = document.querySelector<HTMLElement>('[data-head-box]');
  const slot = document.querySelector<HTMLElement>('[data-head-slot]');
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
  // The head is the play/pause control, so it is only exposed once it can be seen.
  const headLabel = heroBox.getAttribute('aria-label')?.replace(/: pause animation$/, '') ?? 'Kye';
  if (heroBox instanceof HTMLButtonElement) heroBox.disabled = false;
  heroBox.removeAttribute('tabindex');
  heroBox.removeAttribute('aria-hidden');

  let t = 0;
  let px = 0;
  let py = 0.04;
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
    // Never wider than the stage, so the head stays clear of the hero text.
    const s0 = Math.min((hb.height / k) * HERO_SCALE, hb.width / k);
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
    // The canvas sits above the header so the head can dock into it, which also puts it
    // above the open mobile menu. Leave out the part of the head the menu covers.
    let top = pl.cy - pl.side / 2;
    let bottom = pl.cy + pl.side / 2;
    const menu = slot?.closest('header')?.hasAttribute('data-menu-open') ? slot.closest('header')?.querySelector('nav') : null;
    if (menu) {
      const cr = canvas.getBoundingClientRect();
      const k = cr.width && canvas.clientWidth ? cr.width / canvas.clientWidth : 1;
      const r = menu.getBoundingClientRect();
      const mTop = (r.top - cr.top) / k;
      const mBottom = (r.bottom - cr.top) / k;
      const mLeft = (r.left - cr.left) / k;
      const mRight = (r.right - cr.left) / k;
      if (mRight > x && mLeft < x + pl.side && mBottom > top && mTop < bottom) {
        if (mBottom - top < bottom - mTop) top = mBottom; // menu covers the head's top
        else bottom = mTop;
      }
    }
    if (bottom - top < 1) return;
    renderer.setViewport(x, y, pl.side, pl.side);
    renderer.setScissor(x, H - bottom, pl.side, bottom - top);
    renderer.setScissorTest(true);
    renderer.render(scene, camera);
  };

  // What the head looks at instead of idly following the pointer: a hovered or
  // focused menu item, or straight up while the mobile menu is open above it.
  const header = slot?.closest('header');
  let lookAt: Element | null = null;
  let hovered: Element | null = null;
  let focused: Element | null = null;
  let menuOpen = false;
  let attention = 0; // eases to 1 while the head is looking at something

  const gazeTarget = (): { yaw: number; pitch: number } | null => {
    if (menuOpen) return { yaw: 0, pitch: -0.45 };
    if (!lookAt) return null;
    const pl = placement();
    if (!pl) return null;
    const cr = canvas.getBoundingClientRect();
    const k = cr.width && canvas.clientWidth ? cr.width / canvas.clientWidth : 1;
    const r = lookAt.getBoundingClientRect();
    const dx = (r.left + r.width / 2 - cr.left) / k - pl.cx;
    const dy = (r.top + r.height / 2 - cr.top) / k - pl.cy;
    const depth = 450; // px: how far in front of the screen the head "stands"
    return {
      yaw: Math.max(-0.8, Math.min(0.8, Math.atan2(dx, depth))),
      pitch: Math.max(-0.45, Math.min(0.45, Math.atan2(dy, depth))),
    };
  };

  const step = () => {
    t += 0.016;
    const gaze = gazeTarget();
    attention += ((gaze ? 1 : 0) - attention) * 0.08;
    const ease = gaze ? 0.1 : 0.04;
    px += ((gaze ? gaze.yaw : tx) - px) * ease;
    py += ((gaze ? gaze.pitch : 0.04 + ty * 0.5) - py) * ease;
    const sway = 1 - attention;
    const yaw = Math.sin(t * 0.35) * 0.28 * sway + px;
    group.rotation.y = Math.max(-0.8, Math.min(0.8, yaw));
    group.rotation.x = py;
    group.position.y = Math.sin(t * 0.6) * 0.04;
    head.rotation.z = Math.sin(t * 0.9) * 0.05 * sway;
    head.rotation.x = Math.sin(t * 0.7 + 1) * 0.04 * sway;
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
    heroBox.setAttribute('aria-label', `${headLabel}: ${paused ? 'play' : 'pause'} animation`);
    if (paused) draw();
    else play();
  };

  // Only the head itself responds, not the empty space around it in the stage.
  const overHead = (e: MouseEvent) => {
    const pl = placement();
    if (!pl || pl.dock > 0.01) return false;
    const cr = canvas.getBoundingClientRect();
    const k = cr.width && canvas.clientWidth ? cr.width / canvas.clientWidth : 1;
    const dx = (e.clientX - cr.left) / k - pl.cx;
    const dy = (e.clientY - cr.top) / k - pl.cy;
    return Math.hypot(dx, dy) < pl.side * 0.4;
  };
  heroBox.addEventListener('pointermove', (e) => {
    heroBox.style.cursor = overHead(e) ? 'pointer' : '';
  });
  heroBox.addEventListener('pointerleave', () => {
    heroBox.style.cursor = '';
  });
  heroBox.addEventListener('click', (e) => {
    // A keyboard press arrives as a click with detail 0 and always toggles.
    if (e.detail > 0 && !overHead(e)) return;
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
  // Opening the mobile menu grows the header and moves the hero, so redraw even while paused.
  if (header) new ResizeObserver(() => draw()).observe(header);

  // Links inside any [data-head-look] container (the menu, the hero CTAs) catch the head's eye.
  const lookable = (e: Event) => (e.target as Element).closest?.('[data-head-look] a') ?? null;
  const update = () => {
    lookAt = hovered ?? focused;
  };
  document.addEventListener('pointerover', (e) => {
    if (e.pointerType !== 'mouse') return;
    hovered = lookable(e);
    update();
  });
  document.addEventListener('focusin', (e) => {
    focused = lookable(e);
    update();
  });
  document.addEventListener('focusout', () => {
    focused = null;
    update();
  });
  if (header) {
    const readMenu = () => {
      menuOpen = header.hasAttribute('data-menu-open');
      draw(); // re-clip around the menu, even while paused
    };
    new MutationObserver(readMenu).observe(header, { attributes: true, attributeFilter: ['data-menu-open'] });
    readMenu();
  }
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
