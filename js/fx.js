// Small celebrations: confetti and a toast. Removed when done.

const COLORS = ["#58cc02", "#ffc247", "#ff9d1c", "#4f8cff", "#ff6aa8", "#8a63d2"];

// A burst from the lower middle that flies up, falls with gravity and air drag, tumbles, and fades out.
// Drawn on one canvas, so it stays smooth, and the canvas is removed when the last piece is gone.
export function confetti({ count = 70, duration = 1800 } = {}) {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const width = window.innerWidth;
  const height = window.innerHeight;
  const canvas = document.createElement("canvas");
  canvas.className = "confetti";
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9998;";
  document.body.appendChild(canvas);
  const g = canvas.getContext("2d");
  g.scale(dpr, dpr);

  const life = duration / 1000 + 0.9;
  const pieces = Array.from({ length: count * 2 }, (_, i) => {
    const fromLeft = i % 2 === 0;
    const angle = (fromLeft ? -62 : -118) * (Math.PI / 180) + (Math.random() - 0.5) * 0.7;
    const speed = 9 + Math.random() * 10;
    return {
      x: width * (fromLeft ? 0.12 : 0.88),
      y: height * 0.78,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 6 + Math.random() * 7,
      rot: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.35,
      flip: Math.random() * Math.PI * 2,
      flipSpeed: 0.08 + Math.random() * 0.2,
      color: COLORS[i % COLORS.length],
      born: Math.random() * 0.12,
    };
  });

  const start = performance.now();
  const frame = (nowMs) => {
    const t = (nowMs - start) / 1000;
    g.clearRect(0, 0, width, height);
    let alive = 0;
    for (const p of pieces) {
      const age = t - p.born;
      if (age < 0) {
        alive += 1;
        continue;
      }
      p.vx *= 0.985;
      p.vy = p.vy * 0.985 + 0.38; // gravity, with air drag so they flutter instead of dropping like stones
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.spin;
      p.flip += p.flipSpeed;
      const fade = Math.max(0, Math.min(1, (life - age) / 0.7));
      if (fade <= 0 || p.y > height + 40) continue;
      alive += 1;
      g.save();
      g.globalAlpha = fade;
      g.translate(p.x, p.y);
      g.rotate(p.rot);
      g.scale(1, Math.cos(p.flip)); // the tumble: the paper turns edge-on and back
      g.fillStyle = p.color;
      g.fillRect(-p.size / 2, -p.size * 0.8, p.size, p.size * 1.6);
      g.restore();
    }
    if (alive && t < life + 1) requestAnimationFrame(frame);
    else canvas.remove();
  };
  requestAnimationFrame(frame);
}

export function toast(html, { duration = 2600 } = {}) {
  const node = document.createElement("div");
  node.className = "toast";
  node.innerHTML = html;
  document.body.appendChild(node);
  requestAnimationFrame(() => node.classList.add("show"));
  setTimeout(() => {
    node.classList.remove("show");
    setTimeout(() => node.remove(), 300);
  }, duration);
}
