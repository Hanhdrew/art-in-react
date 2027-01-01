import { ArtSelector } from "../ArtSelector/ArtSelector";
import { artData } from "../../../../data/art-data";

import type { ArtworkProps, ArtCategory } from "../../../../types/types";
import "./CtrlPanelBody.css";

export function CtrlPanelBody({
  currentCategory,
  setCurrentCategory,
  currentArtwork,
  setCurrentArtwork,
}: ArtworkProps) {
  const categories = Object.keys(artData) as (keyof typeof artData)[];

  function toggleDisplay(categoryName: ArtCategory) {
    setCurrentCategory((prev) => (prev === categoryName ? null : categoryName));
    setCurrentArtwork(0);
  }

  return (
    <div className="control-panel-body">
      {categories.map((categoryName) => {
        return (
          <div key={categoryName} className="control-row-btn-wrapper">
            <button
              key={categoryName}
              className="control-row-button"
              onClick={() => toggleDisplay(categoryName)}>
              {categoryName}
            </button>

            {currentCategory === categoryName && (
              <ArtSelector
                currentArtwork={currentArtwork}
                setCurrentArtwork={setCurrentArtwork}
                categoryName={categoryName}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
