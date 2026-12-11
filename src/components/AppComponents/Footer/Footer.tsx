import { Links } from "../Links/Links";
import "./Footer.css";

const link1 = ["Home", "About, footer"];
const link2 = ["Contact", "Support, footer"];

export function Footer() {
  return (
    <footer className="site-footer">
      <Links links={link1} />

      <img src="" alt="" />

      <Links links={link2} />
    </footer>
  );
}
