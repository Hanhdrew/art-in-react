import { CtrlDisplay } from "../CtrlDisplay/CtrlDisplay";
import { artData } from "../../../data/app-data";
import "./CtrlPanelBody.css";

export function CtrlPanelBody({
  currentCategory,
  setCurrentCategory,
  currentArtwork,
  setCurrentArtwork,
}) {
  const categories = Object.keys(artData);

  function toggleDisplay(categoryName: string) {
    setCurrentCategory((prev) => (prev === categoryName ? null : categoryName));
  }

  return (
    <div className="control-panel-body">
      {categories.map((category) => {
        return (
          <div key={category} className="control-row-btn-wrapper">
            <button
              key={category}
              className="control-row-button"
              onClick={() => toggleDisplay(category)}>
              {category}
            </button>

            {currentCategory === category && (
              <CtrlDisplay
                currentArtwork={currentArtwork}
                setCurrentArtwork={setCurrentArtwork}
                category={category}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
