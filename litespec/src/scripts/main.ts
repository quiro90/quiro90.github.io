const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Theme toggle
document.getElementById('theme')?.addEventListener('click', () => {
  const root = document.documentElement;
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  localStorage.setItem('ls-theme', next);
});

// Reveal on scroll + counters
const animateCount = (el: HTMLElement) => {
  const to = Number(el.dataset.to || 0);
  if (reduced) return;
  const start = performance.now();
  const dur = 1400;
  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / dur);
    el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
    if (p < 1) requestAnimationFrame(tick);
  };
  el.textContent = '0';
  requestAnimationFrame(tick);
};

const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target as HTMLElement;
      el.classList.add('in');
      el.querySelectorAll<HTMLElement>('.count').forEach(animateCount);
      io.unobserve(el);
    }
  },
  { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
);
document.querySelectorAll('.reveal, .flow').forEach((el) => io.observe(el));

// Install tabs + copy
document.querySelectorAll<HTMLElement>('.term').forEach((term) => {
  term.querySelectorAll<HTMLButtonElement>('.tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      term.querySelectorAll<HTMLButtonElement>('.tab').forEach((t) => {
        const on = t === tab;
        t.classList.toggle('active', on);
        t.setAttribute('aria-selected', String(on));
      });
      term.querySelectorAll<HTMLElement>('.term-body').forEach((p) => {
        p.hidden = p.dataset.panel !== tab.dataset.tab;
      });
    });
  });
  term.querySelectorAll<HTMLButtonElement>('.copy').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.cmd || '');
        btn.textContent = term.dataset.copiedLabel || 'Copied';
        btn.classList.add('done');
        setTimeout(() => {
          btn.textContent = term.dataset.copyLabel || 'Copy';
          btn.classList.remove('done');
        }, 1600);
      } catch {}
    });
  });
});

// Particles: soft, slow, behind everything
const canvas = document.getElementById('particles') as HTMLCanvasElement | null;
const ctx = canvas?.getContext('2d');
if (canvas && ctx) {
  type P = { x: number; y: number; vx: number; vy: number; r: number; a: number; tw: number; ph: number };
  let w = 0, h = 0, dpr = 1;
  let ps: P[] = [];
  const mouse = { x: -9999, y: -9999 };

  const rgb = () =>
    document.documentElement.dataset.theme === 'light' ? '232, 88, 106' : '244, 113, 127';

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(90, (w * h) / 16000));
    ps = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -0.05 - Math.random() * 0.2,
      r: 0.5 + Math.random() * 1.7,
      a: 0.12 + Math.random() * 0.4,
      tw: 0.004 + Math.random() * 0.012,
      ph: Math.random() * Math.PI * 2,
    }));
  };

  const draw = (move: boolean) => {
    ctx.clearRect(0, 0, w, h);
    const c = rgb();
    for (const p of ps) {
      if (move) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 14000) {
          const f = (1 - d2 / 14000) * 0.6;
          const d = Math.sqrt(d2) || 1;
          p.x += (dx / d) * f;
          p.y += (dy / d) * f;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.ph += p.tw;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
      }
      const alpha = p.a * (0.6 + 0.4 * Math.sin(p.ph));
      ctx.beginPath();
      ctx.fillStyle = `rgba(${c}, ${alpha})`;
      ctx.shadowColor = `rgba(${c}, ${alpha})`;
      ctx.shadowBlur = p.r * 4;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  window.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });

  if (reduced) {
    draw(false);
    new MutationObserver(() => draw(false)).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  } else {
    const loop = () => {
      if (!document.hidden) draw(true);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
}
