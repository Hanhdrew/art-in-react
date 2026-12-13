import { Galaxy } from "../components/Categories/interactive/Galaxy";
import { Doomfire } from "../components/Categories/animated/Doomfire";
import { PixelArt } from "../components/Categories/static/PixelArt";

export const categories = [
  { name: "static" },
  { name: "animated" },
  { name: "background" },
  { name: "interactive" },
  { name: "effects" },
];

export const linkData = [
  { title: "listOne", links: ["link", "link", "link", "link"] },
  { title: "listTwo", links: ["link", "link", "link", "link"] },
];

// const exports = ["png", "jpeg", "webp", "mp4", "interactive"];

export const modalData = [
  { type: "png", function: "save()" },
  { type: "jpeg", function: "save()" },
  { type: "mp4", function: "save()" },
  { type: "interactive", function: "save()" },
];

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
    type: "static",
    component: PixelArt,
    export: "image",
  },
];
