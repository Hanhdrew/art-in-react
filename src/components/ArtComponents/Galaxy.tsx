import type { Engine } from "@tsparticles/engine";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

async function initEngine(engine: Engine) {
  await loadSlim(engine);
}

export function Galaxy() {
  return (
    <div className="galaxy">
      <ParticlesProvider init={initEngine}>
        <Particles
          style={{ width: "100%", height: "100%" }}
          id="tsparticles"
          options={{
            fullScreen: {
              enable: false,
            },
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
                animation: {
                  enable: true,
                  speed: 0.8,
                  sync: false,
                },
              },
              move: {
                enable: true,
                speed: 0.15,
                direction: "none",
                random: true,
                straight: false,
                outModes: { default: "out" },
              },
              links: { enable: true },
            },
            interactivity: {
              events: {
                onHover: {
                  enable: true,
                  mode: "repulse",
                },
              },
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
    </div>
  );
}
