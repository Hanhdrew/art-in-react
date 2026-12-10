import { Links } from "../Links/Links";

const link1 = ["Home", "About"];
const link2 = ["Contact", "Support"];

export function Footer() {
  return (
    <footer className="site-footer">
      <Links links={link1} />

      <img src="" alt="" />

      <Links links={link2} />
    </footer>
  );
}
