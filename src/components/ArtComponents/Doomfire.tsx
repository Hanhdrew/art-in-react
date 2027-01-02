import { useEffect, useRef, type CSSProperties } from "react";

// Classic PSX Doom palette, coldest to hottest (RGB)
const PALETTE: ReadonlyArray<readonly [number, number, number]> = [
  [7, 7, 7],
  [31, 7, 7],
  [47, 15, 7],
  [71, 15, 7],
  [87, 23, 7],
  [103, 31, 7],
  [119, 31, 7],
  [143, 39, 7],
  [159, 47, 7],
  [175, 63, 7],
  [191, 71, 7],
  [199, 71, 7],
  [223, 79, 7],
  [223, 87, 7],
  [223, 87, 7],
  [215, 95, 7],
  [215, 95, 7],
  [215, 103, 15],
  [207, 111, 15],
  [207, 119, 15],
  [207, 127, 15],
  [207, 135, 23],
  [199, 135, 23],
  [199, 143, 23],
  [199, 151, 31],
  [191, 159, 31],
  [191, 159, 31],
  [191, 167, 39],
  [191, 167, 39],
  [191, 175, 47],
  [183, 175, 47],
  [183, 183, 47],
  [183, 183, 55],
  [207, 207, 111],
  [223, 223, 159],
  [239, 239, 199],
  [255, 255, 255],
];

const MAX_HEAT = PALETTE.length - 1;

export interface DoomFireProps {
  /** Simulation resolution; the canvas is scaled up with CSS */
  width?: number;
  height?: number;
  fps?: number;
  /** Higher values give shorter flames (1 is the classic look) */
  cooling?: number;
  /** Whole number: positive drifts right, negative left, 0 is straight */
  wind?: number;
  /** Set to false to let the fire die out */
  burning?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function DoomFire({
  width = 320,
  height = 168,
  fps = 30,
  cooling = 1,
  wind = 0,
  burning = true,
  className,
  style,
}: DoomFireProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heatRef = useRef<Uint8Array | null>(null);
  // A ref lets us toggle the fire without restarting the animation
  const burningRef = useRef(burning);

  useEffect(() => {
    burningRef.current = burning;
  }, [burning]);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    const size = width * height;
    if (heatRef.current?.length !== size) {
      heatRef.current = new Uint8Array(size);
    }
    const heat = heatRef.current;
    const image = ctx.createImageData(width, height);
    const pixels = image.data;

    const update = () => {
      // The bottom row is the fuel source
      const source = burningRef.current ? MAX_HEAT : 0;
      heat.fill(source, size - width);

      // Each pixel pushes its heat up one row, with random drift and decay
      for (let y = 1; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const from = y * width + x;
          const rand = Math.floor(Math.random() * 3); // 0, 1 or 2
          const toX = (((x - rand + 1 + wind) % width) + width) % width;
          const decay = Math.floor(Math.random() * (cooling + 1));
          heat[(y - 1) * width + toX] = Math.max(0, heat[from] - decay);
        }
      }
    };

    const draw = () => {
      for (let i = 0; i < size; i++) {
        const value = heat[i];
        const [r, g, b] = PALETTE[value];
        const p = i * 4;
        pixels[p] = r;
        pixels[p + 1] = g;
        pixels[p + 2] = b;
        pixels[p + 3] = value === 0 ? 0 : 255; // coldest is transparent
      }
      ctx.putImageData(image, 0, 0);
    };

    const interval = 1000 / fps;
    let last = 0;
    let frame = 0;

    const loop = (time: number) => {
      frame = requestAnimationFrame(loop);
      if (time - last < interval) return;
      last = time - ((time - last) % interval);
      update();
      draw();
    };

    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [width, height, fps, cooling, wind]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className={className}
      aria-label="Animated fire effect"
      role="img"
      style={{
        display: "block",
        width: "100%",
        imageRendering: "pixelated",
        background: "#070707",
        ...style,
      }}
    />
  );
}
