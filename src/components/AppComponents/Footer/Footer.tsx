import { Links } from "../Links/Links";
import { linkData } from "../../../data/app-data";
import "./Footer.css";

export function Footer() {
  return (
    <footer className="site-footer">
      <Links {...linkData[0]} />

      <img src="" alt="" />

      <Links {...linkData[1]} />
    </footer>
  );
}
