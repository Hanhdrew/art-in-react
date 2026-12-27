import { artData } from "../../../../data/app-data";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

import type { ArtSelectorProps } from "../../../../types/types";
import "./ArtSelector.css";

export function ArtSelector({
  categoryName,
  currentArtwork,
  setCurrentArtwork,
}: ArtSelectorProps) {
  const activeCategory = artData[categoryName];

  const increment = () => {
    setCurrentArtwork((prev) => {
      return prev >= activeCategory.length - 1 ? 0 : prev + 1;
    });
  };

  const decrement = () => {
    setCurrentArtwork((prev) => {
      return prev === 0 ? activeCategory.length - 1 : prev - 1;
    });
  };

  return (
    <div className="control-display">
      <h4>{activeCategory[currentArtwork]?.name}</h4>

      <div className="btn-wrapper">
        <button onClick={decrement} className="backward">
          <LuChevronLeft />
        </button>

        <button onClick={increment} className="forward">
          <LuChevronRight />
        </button>
      </div>
    </div>
  );
}
