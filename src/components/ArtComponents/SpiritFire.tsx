import { useEffect, useRef } from "react";

const W = 320;
const H = 168;

// coldest to hottest
const STOPS = [
  [5, 3, 15], // void
  [40, 8, 80], // deep violet
  [110, 30, 170], // purple
  [80, 70, 230], // indigo
  [60, 150, 255], // blue
  [170, 225, 255], // ice
  [255, 255, 255], // white
];

// blend the stops into 37 colors
const PALETTE = Array.from({ length: 37 }, (_, i) => {
  const pos = (i / 36) * (STOPS.length - 1);
  const a = Math.min(Math.floor(pos), STOPS.length - 2);
  const t = pos - a;
  return STOPS[a].map((c, ch) => Math.round(c + (STOPS[a + 1][ch] - c) * t));
});

export function SpiritFire() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    const fire = new Uint8Array(W * H);
    fire.fill(36, W * (H - 1)); // hottest bottom row

    const image = ctx.createImageData(W, H);
    let frame = 0;

    const render = () => {
      // spread the fire upwards
      for (let i = W; i < W * H; i++) {
        const rand = Math.floor(Math.random() * 4);
        const dst = Math.max(0, i - W - rand + 1);
        fire[dst] = Math.max(0, fire[i] - (rand & 1));
      }

      // paint it
      fire.forEach((heat, i) => {
        image.data.set([...PALETTE[heat], 255], i * 4);
      });
      ctx.putImageData(image, 0, 0);

      frame = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={W}
      height={H}
      style={{ width: "100%", imageRendering: "pixelated" }}
    />
  );
}
