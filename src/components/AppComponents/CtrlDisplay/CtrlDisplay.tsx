import { artData } from "../../../data/app-data";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

import type { CtrlDisplayProps } from "../../../types/types";
import "./CtrlDisplay.css";

export function CtrlDisplay({
  categoryName,
  currentArtwork,
  setCurrentArtwork,
}: CtrlDisplayProps) {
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
      <h4>{categoryName}</h4>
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
