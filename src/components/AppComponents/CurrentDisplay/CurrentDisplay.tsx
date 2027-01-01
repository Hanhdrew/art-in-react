import { useState } from "react";
import { CtrlPanel } from "../CtrlPanel/CtrlPanelMain/CtrlPanelMain";
import { artData } from "../../../data/art-data";

import type { ArtCategory } from "../../../types/types";
import "./CurrentDisplay.css";

export function CurrentDisplay() {
  const [currentCategory, setCurrentCategory] = useState<ArtCategory | null>(
    null,
  );

  const [currentArtwork, setCurrentArtWork] = useState<number>(0);

  const selectedArtwork =
    currentCategory !== null
      ? artData[currentCategory]?.[currentArtwork]
      : null;

  const ArtworkComponent = selectedArtwork?.handler;
  const src = selectedArtwork?.src;

  return (
    <>
      <div className="current-display">
        {ArtworkComponent && <ArtworkComponent src={src} />}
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

//todo:
// - add functionality for the display handlers
// - clean up components
// - add static types to components and data
// - fix galaxy
// - give ts particles 100% x 100% dimensions

//future implementation:
// - create layers for components
// - create a state for layers
// - dynamic states ?
// - work on css for literally everything
