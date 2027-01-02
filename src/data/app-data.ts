import crow from "../assets/crow.png";
import logo from "../assets/logo.jpg";
import mary from "../assets/mary.jpg";
import paladin from "../assets/paladin.png";
import pistol from "../assets/pistol.jpg";

import { SpiritFire } from "../components/ArtComponents/SpiritFire";
import { DoomFire } from "../components/ArtComponents/Doomfire";
import { Galaxy } from "../components/ArtComponents/Galaxy";
import { createFireWork } from "../components/ArtComponents/fireworks";

export const staticImages = {
  crow,
  logo,
  mary,
  paladin,
  pistol,
};

export const animated = {
  DoomFire,
  SpiritFire,
};

export const background = {
  blue: "blue",
  red: "red",
  purple: "purple",
  green: "green",
};

export const interactive = {
  Galaxy,
};

export const effects = {
  createFireWork,
};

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
