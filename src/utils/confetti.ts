/**
 * Shared celebratory Canvas Confetti FX utility.
 * Replaces duplicated confetti loops across components.
 */

export function triggerConfetti(canvas: HTMLCanvasElement | null, particleCount = 70) {
  if (!canvas || typeof window === 'undefined') return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#6366f1', '#a855f7', '#ec4899', '#10b981', '#f59e0b', '#3b82f6'];
  const particles = Array.from({ length: particleCount }, () => ({
    x: canvas.width / 2 + (Math.random() - 0.5) * 180,
    y: canvas.height / 2 + (Math.random() - 0.5) * 80,
    vx: (Math.random() - 0.5) * 16,
    vy: (Math.random() - 0.7) * 18 - 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    size: Math.random() * 7 + 4,
    rotation: Math.random() * 360,
    vrot: (Math.random() - 0.5) * 12,
    alpha: 1
  }));

  let animationId = 0;

  function animate() {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let alive = false;
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.45;
      p.rotation += p.vrot;
      p.alpha -= 0.015;

      if (p.alpha > 0) {
        alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      }
    }

    if (alive) {
      animationId = requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  animate();
  return () => cancelAnimationFrame(animationId);
}
