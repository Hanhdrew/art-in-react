import { Galaxy } from "../components/Categories/interactive/Galaxy";
import { Doomfire } from "../components/Categories/animated/Doomfire";
import { PixelArt } from "../components/Categories/static/PixelArt";
import { createFireWork } from "../components/Categories/effects/fireworks";

export const linkData = [
  { title: "listOne", links: ["link", "link", "link", "link"] },
  { title: "listTwo", links: ["link", "link", "link", "link"] },
];

export const modalData = [
  { type: "png", function: "save()" },
  { type: "jpeg", function: "save()" },
  { type: "mp4", function: "save()" },
  { type: "interactive", function: "save()" },
];

export const artData = {
  static: [
    {
      name: "cozy art",
      id: "pixel-art",
      category: "cozy",
      type: "static",
      component: PixelArt,
      export: "image",
    },
  ],
  animated: [
    {
      name: "Doomfire",
      id: "doomfire",
      category: "retro",
      type: "animated",
      component: Doomfire,
      export: "video",
    },
  ],
  background: [],
  interactive: [
    {
      name: "Galaxy",
      id: "galaxy",
      category: "space",
      type: "interactive",
      component: Galaxy,
      export: "interactive",
    },
  ],
  effects: [
    {
      name: "Fireworks",
      id: "fireworks",
      category: "effects",
      type: "effects",
      component: createFireWork,
      export: null,
    },
  ],
};
