import { linkData } from "../../../data/app-data";

import type { FooterGroup } from "../../../types/types";
import "./Footer.css";

export function Footer() {
  return (
    <footer className="app-footer">
      <Links {...linkData[0]} />

      <img src="" alt="" />

      <Links {...linkData[1]} />
    </footer>
  );
}

export function Links({ title, links }: FooterGroup) {
  return (
    <div className="links-container">
      <h3>{title}</h3>
      {links.map((link) => {
        return (
          <a key={link} href={link}>
            {link}
          </a>
        );
      })}
    </div>
  );
}
