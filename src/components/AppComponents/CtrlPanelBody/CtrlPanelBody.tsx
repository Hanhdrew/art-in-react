import { CtrlDisplay } from "../CtrlDisplay/CtrlDisplay";
import { artData } from "../../../data/app-data";

import type { ArtworkProps, ArtCategory } from "../../../types/types";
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
              <CtrlDisplay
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
