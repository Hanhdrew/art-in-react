import { Galaxy } from "../components/art-components/interactive/Galaxy";
import { Doomfire } from "../components/art-components/animated/Doomfire";
import { PixelArt } from "../components/art-components/static/PixelArt";

export const categories: string[] = [
  "static",
  "animated",
  "background",
  "interactive",
  "effects",
];

const exports = ["png", "jpeg", "webp", "mp4", "interactive"];
console.log(exports);

export const artData = [
  {
    id: "galaxy",
    category: "space",
    type: "interactive",
    component: Galaxy,
    export: "interactive",
  },
  {
    id: "doomfire",
    category: "retro",
    type: "animated",
    component: Doomfire,
    export: "video",
  },
  {
    id: "pixel-art",
    category: "cozy",
    type: "staic",
    component: PixelArt,
    export: "image",
  },
];
