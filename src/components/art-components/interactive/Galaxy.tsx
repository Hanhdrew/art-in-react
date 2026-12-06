import type { Engine } from "@tsparticles/engine";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { useEffect, useState } from "react";

async function initEngine(engine: Engine) {
  await loadSlim(engine);
}

function useWindowSize() {
  const [size, setSize] = useState(
    `${window.innerWidth}x${window.innerHeight}`,
  );

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        setSize(`${window.innerWidth}x${window.innerHeight}`);
      }, 300);
    };
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return size;
}

export function Galaxy() {
  const size = useWindowSize();
  // return <canvas></canvas>
  return (
    <ParticlesProvider init={initEngine}>
      <Particles
        key={size}
        id="tsparticles"
        options={{
          fullScreen: { zIndex: -1 },
          background: { color: "transparent" },
          detectRetina: true,
          particles: {
            number: { value: 350 },
            paint: {
              fill: {
                enable: true,
                color: {
                  value: [
                    "#ffffff",
                    "#a5b4fc",
                    "#c4b5fd",
                    "#f9a8d4",
                    "#7dd3fc",
                  ],
                },
              },
            },
            shadow: {
              enable: true,
              blur: 8,
              color: { value: "#a5b4fc" },
              offset: { x: 0, y: 0 },
            },
            shape: { type: "circle" },
            size: { value: { min: 1, max: 3.2 } },
            opacity: {
              value: { min: 0.8, max: 1 },
              animation: { enable: true, speed: 0.8, sync: false },
            },
            move: {
              enable: true,
              speed: 0.15,
              direction: "none",
              random: true,
              straight: false,
              outModes: { default: "out" },
            },
            links: { enable: false },
          },
          interactivity: {
            events: { onHover: { enable: true, mode: "repulse" } },
            modes: {
              repulse: {
                distance: 100,
                duration: 0.4,
                restore: {
                  enable: true,
                  delay: 0.5,
                  speed: 0.02,
                  follow: false,
                },
              },
            },
          },
        }}
      />
    </ParticlesProvider>
  );
}
