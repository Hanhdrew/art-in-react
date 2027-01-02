import { AnimatedArt } from "../components/DisplayHandlers/AnimatedArt";
import { Background } from "../components/DisplayHandlers/BackgroundArt";
import { Effects } from "../components/DisplayHandlers/Effects";
import { InteractiveArt } from "../components/DisplayHandlers/InteractiveArt";
import { StaticArt } from "../components/DisplayHandlers/StaticArt";

import {
  staticImages,
  animated,
  background,
  interactive,
  effects,
} from "./app-data";

export const artData = {
  static: [
    {
      name: "crow",
      id: "pixel-art-one",
      category: "cozy",
      type: "static",
      handler: StaticArt,
      export: "image",
      src: { img: staticImages.crow, alt: "crow" },
    },
    {
      name: "logo",
      id: "pixel-art-two",
      category: "cozy",
      type: "static",
      handler: StaticArt,
      export: "image",
      src: { img: staticImages.logo, alt: "logo" },
    },
    {
      name: "mary",
      id: "pixel-art-two",
      category: "cozy",
      type: "static",
      handler: StaticArt,
      export: "image",
      src: { img: staticImages.mary, alt: "mary" },
    },
    {
      name: "paladin",
      id: "pixel-art-two",
      category: "cozy",
      type: "static",
      handler: StaticArt,
      export: "image",
      src: { img: staticImages.paladin, alt: "paladin" },
    },
    {
      name: "pistol",
      id: "pixel-art-two",
      category: "cozy",
      type: "static",
      handler: StaticArt,
      export: "image",
      src: { img: staticImages.pistol, alt: "pistol" },
    },
  ],
  animated: [
    {
      name: "Doom Fire",
      id: "DoomFire",
      category: "retro",
      type: "animated",
      handler: AnimatedArt,
      export: "video",
      src: { component: animated.DoomFire, alt: "DoomFire" },
    },
    {
      name: "spirit Fire",
      id: "spiritFire",
      category: "retro",
      type: "animated",
      handler: AnimatedArt,
      export: "video",
      src: { component: animated.SpiritFire, alt: "DoomFire" },
    },
  ],
  background: [
    {
      name: "Galaxy 1",
      id: "galaxy",
      category: "space",
      type: "interactive",
      handler: Background,
      export: "interactive",
      src: { className: background.blue, alt: "blue" },
    },
  ],
  interactive: [
    {
      name: "Galaxy 2",
      id: "galaxy",
      category: "space",
      type: "interactive",
      handler: InteractiveArt,
      export: "interactive",
      src: { component: interactive.Galaxy, alt: "galaxy" },
    },
  ],
  effects: [
    {
      name: "Fireworks",
      id: "fireworks",
      category: "effects",
      type: "effects",
      handler: Effects,
      export: null,
      src: { effect: effects.createFireWork, alt: "fireworks" },
    },
  ],
};
