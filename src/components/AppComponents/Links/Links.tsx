import type { FooterGroup } from "../../../types/types";
import "./Links.css";

export function Links({ title, links }: FooterGroup) {
  return (
    <div className="links-container">
      <h3>{title}</h3>
      {links.map((link) => {
        return <a href={link}>{link}</a>;
      })}
    </div>
  );
}
