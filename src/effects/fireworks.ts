type Point = { x: number; y: number };

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  decay: number;
  size: number;
  color: string;
}

export function createFireWork(origin: HTMLElement | Point, count = 90) {
  let x: number;
  let y: number;
  if (origin instanceof HTMLElement) {
    const rect = origin.getBoundingClientRect();
    x = rect.left + rect.width / 2;
    y = rect.top + rect.height / 2;
  } else {
    ({ x, y } = origin);
  }

  const canvas = document.createElement("canvas");
  const dpr = window.devicePixelRatio || 1;
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: "9999",
  });
  document.body.append(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    return;
  }
  ctx.scale(dpr, dpr);

  const baseHue = Math.random() * 360;
  let sparks: Spark[] = Array.from({ length: count }, () => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1 + Math.random() * 6;
    return {
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: 0.008 + Math.random() * 0.012,
      size: 1 + Math.random() * 2,
      color: `hsl(${baseHue + (Math.random() - 0.5) * 40}, 100%, ${60 + Math.random() * 25}%)`,
    };
  });

  function frame() {
    ctx!.globalCompositeOperation = "destination-out";
    ctx!.fillStyle = "rgba(0, 0, 0, 0.25)";
    ctx!.fillRect(0, 0, w, h);

    ctx!.globalCompositeOperation = "lighter";

    for (const s of sparks) {
      s.vx *= 0.97;
      s.vy = s.vy * 0.97 + 0.05;
      s.x += s.vx;
      s.y += s.vy;
      s.life -= s.decay;
      if (s.life <= 0) continue;

      ctx!.globalAlpha = s.life;
      ctx!.fillStyle = s.color;
      ctx!.beginPath();
      ctx!.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx!.fill();
    }
    ctx!.globalAlpha = 1;

    sparks = sparks.filter((s) => s.life > 0);
    if (sparks.length > 0) {
      requestAnimationFrame(frame);
    } else {
      canvas.remove();
    }
  }

  requestAnimationFrame(frame);
}
