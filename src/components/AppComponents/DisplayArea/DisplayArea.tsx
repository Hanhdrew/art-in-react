import { useState } from "react";
import { CtrlPanel } from "../CtrlPanel/CtrlPanel";
import { artData } from "../../../data/app-data";
import type { ArtCategory } from "../../../types/types";
import "./DisplayArea.css";

export function DisplayArea() {
  const [currentCategory, setCurrentCategory] = useState<ArtCategory | null>(
    null,
  );
  //selects current category

  const [currentArtwork, setCurrentArtWork] = useState<number>(0);
  //selects the current artwork

  //derive the current category and current artwork from these states
  const selectedArtwork =
    currentCategory !== null
      ? artData[currentCategory]?.[currentArtwork]
      : null;

  const Artwork = selectedArtwork?.component;

  //give each artwork a return component

  return (
    <>
      <main className="display-area">
        <div className="currentDisplay">{Artwork && <Artwork />}</div>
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

//todo:
// - first category should render a whole lot of nothing
// - wrap everything in artData in a react component for compatibility
// - structure logic to support it
// - remove currentDisplay from document
