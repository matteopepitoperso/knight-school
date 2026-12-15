// Small celebrations: confetti and a toast. Plain DOM, removed when done.

const COLORS = ["#58cc02", "#ffc247", "#ff9d1c", "#4f8cff", "#ff6aa8", "#8a63d2"];

export function confetti({ count = 70, duration = 1800 } = {}) {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const layer = document.createElement("div");
  layer.className = "confetti";
  document.body.appendChild(layer);
  const width = window.innerWidth;
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement("i");
    const size = 6 + Math.random() * 7;
    piece.style.cssText = `left:${Math.random() * width}px;width:${size}px;height:${size * 1.6}px;background:${COLORS[i % COLORS.length]}`;
    layer.appendChild(piece);
    const drift = (Math.random() - 0.5) * 220;
    piece.animate(
      [
        { transform: "translate(0, -20px) rotate(0deg)", opacity: 1 },
        { transform: `translate(${drift}px, ${window.innerHeight * (0.55 + Math.random() * 0.45)}px) rotate(${360 + Math.random() * 540}deg)`, opacity: 0.9 },
      ],
      { duration: duration * (0.7 + Math.random() * 0.6), delay: Math.random() * 250, easing: "cubic-bezier(0.2, 0.6, 0.4, 1)", fill: "forwards" },
    );
  }
  setTimeout(() => layer.remove(), duration * 1.6 + 400);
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
