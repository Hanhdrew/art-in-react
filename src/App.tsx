import { CurrentDisplay } from "./components/AppComponents/CurrentDisplay/CurrentDisplay";
import { Footer } from "./components/AppComponents/Footer/Footer";

import "./App.css";

export function App() {
  return (
    <>
      <main className="display-main">
        <CurrentDisplay />
      </main>
      <Footer />
    </>
  );
}
