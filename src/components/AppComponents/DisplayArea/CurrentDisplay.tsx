import { useState } from "react";
import { CtrlPanel } from "../CtrlPanel/CtrlPanelMain/CtrlPanelMain";
import { artData } from "../../../data/app-data";

import type { ArtCategory } from "../../../types/types";
import "./CurrentDisplay.css";

export function DisplayArea() {
  const [currentCategory, setCurrentCategory] = useState<ArtCategory | null>(
    null,
  );

  const [currentArtwork, setCurrentArtWork] = useState<number>(0);

  const selectedArtwork =
    currentCategory !== null
      ? artData[currentCategory]?.[currentArtwork]
      : null;

  const ArtworkComponent = selectedArtwork?.component;

  return (
    <>
      <div className="current-display">
        {ArtworkComponent && <ArtworkComponent />}
      </div>
      <CtrlPanel
        currentArtwork={currentArtwork}
        setCurrentArtwork={setCurrentArtWork}
        currentCategory={currentCategory}
        setCurrentCategory={setCurrentCategory}
      />
    </>
  );
}
