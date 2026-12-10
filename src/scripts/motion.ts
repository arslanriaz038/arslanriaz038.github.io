import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));

/* ---------------- Theme ---------------- */
$('[data-theme-toggle]')?.addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  const apply = () => {
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch {}
    $('meta[name="theme-color"]')?.setAttribute('content', next === 'light' ? '#f1ede4' : '#0b0b0c');
  };
  const d = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (d.startViewTransition && !reduced) d.startViewTransition(apply);
  else apply();
});

/* ---------------- Lahore clock ---------------- */
const clock = $('[data-clock]');
if (clock) {
  const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Karachi' });
  const tick = () => (clock.textContent = fmt.format(new Date()));
  tick();
  setInterval(tick, 15_000);
}

/* ---------------- Copy email ---------------- */
$$('[data-copy]').forEach((b) =>
  b.addEventListener('click', async () => {
    const label = $('[data-copy-label]', b);
    try {
      await navigator.clipboard.writeText(b.dataset.copy!);
      if (label) label.textContent = 'Copied ✓';
    } catch {
      if (label) label.textContent = b.dataset.copy!;
    }
    setTimeout(() => label && (label.textContent = 'Copy email'), 2200);
  }),
);

/* ---------------- App index filter ---------------- */
const filterBtns = $$('[data-filter]');
filterBtns.forEach((btn) =>
  btn.addEventListener('click', () => {
    const f = btn.dataset.filter!;
    filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    $$('[data-industry]').forEach((row) => {
      const show = f === 'All' || row.dataset.industry === f;
      row.hidden = !show;
      if (show && !reduced) gsap.fromTo(row, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' });
    });
    ScrollTrigger.refresh();
  }),
);

/* ---------------- Stack layer hover ---------------- */
const layers = $$('[data-layer]');
const slabs = $$('[data-slab]');
const setLayer = (i: number | null) => {
  layers.forEach((l) => l.classList.toggle('on', Number(l.dataset.layer) === i));
  slabs.forEach((s) => s.classList.toggle('on', Number(s.dataset.slab) === i));
};
layers.forEach((l) => {
  const i = Number(l.dataset.layer);
  l.addEventListener('mouseenter', () => setLayer(i));
  l.addEventListener('focus', () => setLayer(i));
  l.addEventListener('mouseleave', () => setLayer(null));
  l.addEventListener('blur', () => setLayer(null));
});

/* ---------------- Work: which project is on screen ---------------- */
const workPhone = $('#work-phone .screen');
const workSection = $('[data-work]');
const indexItems = $$('[data-index-item]');
const setProject = (panel: HTMLElement) => {
  const s = panel.dataset.panel!;
  if (workPhone) workPhone.dataset.active = s;
  workSection?.style.setProperty('--tint', panel.dataset.accent!);
  indexItems.forEach((li) => li.classList.toggle('on', li.dataset.indexItem === s));
};
const panels = $$('[data-panel]');
if (panels.length) {
  setProject(panels[0]);
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && setProject(e.target as HTMLElement)),
    { rootMargin: '-45% 0px -45% 0px' },
  );
  panels.forEach((p) => io.observe(p));
}

/* ---------------- Ship it ---------------- */
const ship = $('[data-ship]');
if (ship) {
  const btn = $<HTMLButtonElement>('[data-ship-btn]', ship)!;
  const prog = $<SVGCircleElement>('[data-ship-prog]', ship)!;
  const label = $('[data-ship-label]', ship)!;
  const steps = $$('[data-step]', ship);
  let tl: gsap.core.Timeline | null = null;
  let done = false;

  const finish = () => {
    if (done) return;
    done = true;
    btn.classList.remove('holding');
    label.textContent = 'Shipped ✓';
    ship.classList.add('is-done');
    steps.forEach((s) => s.classList.add('done'));
    if (!reduced) burst(btn);
  };
  const build = () => {
    const t = gsap.timeline({ paused: true, onComplete: finish });
    t.to(prog, { strokeDashoffset: 0, duration: 1.5, ease: 'none' }, 0);
    steps.forEach((s, i) => t.call(() => s.classList.add('done'), [], 0.35 + i * 0.5));
    return t;
  };
  const start = () => {
    if (done) return;
    tl ??= build();
    btn.classList.add('holding');
    label.textContent = 'Shipping…';
    tl.timeScale(1).play();
  };
  const cancel = () => {
    if (done || !tl) return;
    btn.classList.remove('holding');
    label.textContent = 'Hold to ship';
    tl.timeScale(3).reverse();
    tl.eventCallback('onReverseComplete', () => steps.forEach((s) => s.classList.remove('done')));
  };
  btn.addEventListener('pointerdown', (e) => { e.preventDefault(); start(); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => btn.addEventListener(ev, cancel));
  btn.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
      e.preventDefault();
      tl ??= build();
      tl.timeScale(1.4).play();
      label.textContent = 'Shipping…';
    }
  });
  btn.addEventListener('contextmenu', (e) => e.preventDefault());
}

function burst(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  const colors = ['#c8ff3d', '#7cc6ff', '#b28cff', '#ffd23d', '#ff8a3d', '#3dffb5'];
  for (let i = 0; i < 36; i++) {
    const p = document.createElement('span');
    const size = 6 + Math.random() * 8;
    Object.assign(p.style, {
      position: 'fixed', left: `${cx}px`, top: `${cy}px`, width: `${size}px`, height: `${size}px`,
      borderRadius: Math.random() > 0.5 ? '9999px' : '2px', background: colors[i % colors.length],
      zIndex: '160', pointerEvents: 'none',
    });
    document.body.appendChild(p);
    const a = Math.random() * Math.PI * 2;
    const d = 120 + Math.random() * 220;
    gsap.to(p, {
      x: Math.cos(a) * d, y: Math.sin(a) * d - 80, rotate: Math.random() * 540, opacity: 0,
      duration: 1.2 + Math.random() * 0.6, ease: 'power3.out', onComplete: () => p.remove(),
    });
  }
}

/* ======================================================================
   Everything below is pure motion and is skipped for reduced motion.
   ====================================================================== */
if (!reduced) {
  /* Smooth scroll, kept in sync with ScrollTrigger */
  const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  $$<HTMLAnchorElement>('a[href*="#"]').forEach((a) =>
    a.addEventListener('click', (e) => {
      const url = new URL(a.href);
      if (url.pathname !== location.pathname || !url.hash) return;
      const target = $(url.hash);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: url.hash === '#top' ? 0 : -20, duration: 1.6 });
      history.pushState(null, '', url.hash);
    }),
  );

  /* Hide nav on scroll down, show on scroll up */
  let lastY = 0;
  lenis.on('scroll', ({ scroll }: { scroll: number }) => {
    root.classList.toggle('nav-hidden', scroll > lastY && scroll > 400);
    lastY = scroll;
  });

  /* Split headings into masked words */
  $$('[data-split]').forEach((el) => {
    splitWords(el);
    gsap.from($$('.word-mask > span', el), {
      yPercent: 110,
      rotate: 4,
      duration: 1.1,
      ease: 'expo.out',
      stagger: 0.06,
      scrollTrigger: { trigger: el, start: 'top 85%' },
    });
  });

  /* Generic reveals */
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%',
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.08, overwrite: true }),
  });

  /* Counters */
  $$('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const o = { v: 0 };
    el.textContent = '0';
    gsap.to(o, {
      v: end,
      duration: 1.8,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 90%' },
      onUpdate: () => (el.textContent = String(Math.round(o.v))),
    });
  });

  /* Hero intro */
  const hero = $('[data-hero]');
  if (hero) {
    const words = $$('.hero-title .w', hero);
    words.forEach((w) => {
      const mask = document.createElement('span');
      mask.className = 'word-mask';
      w.parentNode!.insertBefore(mask, w);
      mask.appendChild(w);
    });
    gsap.set('[data-hero-in]', { opacity: 0, y: 30 });
    gsap.set(['.hero-title', '[data-hero-phone]', '[data-hero-in]'], { visibility: 'visible' });
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from(words, { yPercent: 115, rotate: 6, duration: 1.4, stagger: 0.07 }, 0.15)
      .fromTo('.hl', { '--hl': 0 }, { '--hl': 1, duration: 1, ease: 'expo.inOut' }, 0.9)
      .from('[data-hero-phone]', { y: 160, opacity: 0, rotate: 8, duration: 1.8 }, 0.3)
      .to('[data-hero-in]', { opacity: 1, y: 0, duration: 1, stagger: 0.08 }, 0.8);

    // Parallax out as you scroll away
    gsap.to('.hero-title', {
      yPercent: -18,
      ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
    });
    gsap.to('[data-hero-phone]', {
      yPercent: 20,
      rotate: -6,
      ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
    });

    // WebGL backdrop, loaded after first paint and only on capable devices
    const canvas = $<HTMLCanvasElement>('[data-hero-gl]', hero);
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (canvas && !conn?.saveData) {
      const go = () => import('./hero-gl').then((m) => m.initHeroGL(canvas)).catch(() => {});
      'requestIdleCallback' in window ? requestIdleCallback(go, { timeout: 1500 }) : setTimeout(go, 600);
    }
  }

  /* Journey progress line */
  const log = $('[data-log]');
  const line = $('[data-log-progress]');
  if (log && line) {
    gsap.fromTo(line, { '--p': 0 }, {
      '--p': 1,
      ease: 'none',
      scrollTrigger: { trigger: log, start: 'top 70%', end: 'bottom 70%', scrub: true },
    });
  }

  /* Stack: slabs explode apart as the section scrolls in */
  const slabWrap = $('[data-slabs]');
  if (slabWrap) {
    gsap.fromTo(slabWrap, { '--gap': '0.2rem', rotateZ: -20 }, {
      '--gap': window.innerWidth < 640 ? '2.2rem' : '3.6rem',
      rotateZ: -38,
      ease: 'none',
      scrollTrigger: { trigger: '[data-stack]', start: 'top 80%', end: 'center center', scrub: 1 },
    });
  }

  /* Phones tilt toward the pointer */
  const phones = $$('[data-tilt]');
  if (finePointer) {
    const cur = { ry: -14, rx: 6, gx: 0 };
    const tgt = { ...cur };
    window.addEventListener('pointermove', (e) => {
      const nx = e.clientX / innerWidth - 0.5;
      const ny = e.clientY / innerHeight - 0.5;
      tgt.ry = -14 + nx * 26;
      tgt.rx = 6 - ny * 16;
      tgt.gx = nx * 60;
    });
    gsap.ticker.add(() => {
      const k = 0.08;
      if (Math.abs(tgt.ry - cur.ry) + Math.abs(tgt.rx - cur.rx) < 0.01) return;
      cur.ry += (tgt.ry - cur.ry) * k;
      cur.rx += (tgt.rx - cur.rx) * k;
      cur.gx += (tgt.gx - cur.gx) * k;
      phones.forEach((p) => {
        p.style.setProperty('--ry', `${cur.ry}deg`);
        p.style.setProperty('--rx', `${cur.rx}deg`);
        p.style.setProperty('--gx', `${cur.gx}deg`);
      });
    });
  } else if ('DeviceOrientationEvent' in window) {
    window.addEventListener('deviceorientation', (e) => {
      if (e.gamma == null || e.beta == null) return;
      const g = Math.max(-30, Math.min(30, e.gamma));
      const b = Math.max(-30, Math.min(30, e.beta - 45));
      phones.forEach((p) => {
        p.style.setProperty('--ry', `${-10 + g * 0.6}deg`);
        p.style.setProperty('--rx', `${6 - b * 0.3}deg`);
      });
    });
  }

  /* Custom cursor + magnetic buttons */
  if (finePointer) {
    const dot = $('.cursor-dot');
    const ring = $('.cursor-ring');
    const ringLabel = $('.cursor-ring em');
    if (dot && ring) {
      const dx = gsap.quickTo(dot, 'x', { duration: 0.1 });
      const dy = gsap.quickTo(dot, 'y', { duration: 0.1 });
      const rx = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3.out' });
      const ry = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3.out' });
      window.addEventListener('pointermove', (e) => {
        dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
        root.classList.add('cursor-on');
      });
      document.addEventListener('pointerleave', () => root.classList.remove('cursor-on'));
      document.addEventListener('pointerover', (e) => {
        const t = e.target as HTMLElement;
        const labelled = t.closest<HTMLElement>('[data-cursor]');
        const interactive = t.closest('a, button, [tabindex]');
        root.classList.toggle('cursor-label', !!labelled);
        root.classList.toggle('cursor-hover', !labelled && !!interactive);
        if (labelled && ringLabel) ringLabel.textContent = labelled.dataset.cursor!;
      });
    }
    $$('[data-magnetic]').forEach((el) => {
      const x = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      const y = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * 0.3);
        y((e.clientY - r.top - r.height / 2) * 0.3);
      });
      el.addEventListener('pointerleave', () => { x(0); y(0); });
    });
  }

  // Fonts change line lengths, so measure again once they are in.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

(window as Window & { __motionReady?: boolean }).__motionReady = true;

function splitWords(el: HTMLElement) {
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = (child.textContent ?? '').split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(' '));
          else {
            const mask = document.createElement('span');
            mask.className = 'word-mask';
            const inner = document.createElement('span');
            inner.textContent = part;
            mask.appendChild(inner);
            frag.appendChild(mask);
          }
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child);
      }
    });
  };
  if (!el.getAttribute('aria-label')) el.setAttribute('aria-label', el.textContent?.replace(/\s+/g, ' ').trim() ?? '');
  walk(el);
}
