import { artData } from "../../../data/app-data";
import { useState } from "react";
import { CtrlPanel } from "../CtrlPanel/CtrlPanel";
import "./DisplayArea.css";

export function DisplayArea() {
  const [currentDisplay, setCurrentDisplay] = useState("");
  //mounts / dismounts the display

  const [currentCategory, setCurrentCategory] = useState<string | null>(null);
  //selects current category

  const [currentArtwork, setCurrentArtWork] = useState(0);
  //selects the current artwork

  return (
    <>
      <main className="display-area">
        <CtrlPanel
          currentArtwork={currentArtwork}
          setCurrentArtwork={setCurrentArtWork}
          currentCategory={currentCategory}
          setCurrentCategory={setCurrentCategory}
        />
      </main>
    </>
  );
}
