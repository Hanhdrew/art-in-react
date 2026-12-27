import { PixelArt } from "../components/ArtCategories/static/PixelArt";
import { Doomfire } from "../components/ArtCategories/animated/Doomfire";
import { Galaxy } from "../components/ArtCategories/interactive/Galaxy";

export const linkData = [
  { title: "listOne", links: ["link1", "link2", "link3", "link4"] },
  { title: "listTwo", links: ["link5", "link6", "link7", "link8"] },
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
      name: "Sunset something",
      id: "pixel-art-one",
      category: "cozy",
      type: "static",
      component: PixelArt,
      export: "image",
    },
    {
      name: "Beach something",
      id: "pixel-art-two",
      category: "cozy",
      type: "static",
      component: PixelArt,
      export: "image",
    },
    {
      name: "Snowfall",
      id: "pixel-art-two",
      category: "cozy",
      type: "static",
      component: PixelArt,
      export: "image",
    },
  ],
  animated: [
    {
      name: "Doomfire 1",
      id: "doomfire",
      category: "retro",
      type: "animated",
      component: Doomfire,
      export: "video",
    },
    {
      name: "Doomfire 2",
      id: "doomfire",
      category: "retro",
      type: "animated",
      component: Doomfire,
      export: "video",
    },
  ],
  background: [
    {
      name: "Galaxy 1",
      id: "galaxy",
      category: "space",
      type: "interactive",
      component: Galaxy,
      export: "interactive",
    },
  ],
  interactive: [
    {
      name: "Galaxy 2",
      id: "galaxy",
      category: "space",
      type: "interactive",
      component: Galaxy,
      export: "interactive",
    },
  ],
  effects: [
    {
      name: "Fireworks 1",
      id: "fireworks",
      category: "effects",
      type: "effects",
      component: Galaxy,
      export: null,
    },
  ],
};
