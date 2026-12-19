import { artData } from "../../../data/app-data";
import { useState } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import type { CtrlDisplayProps } from "../../../types/types";
import "./CtrlDisplay.css";

export function CtrlDisplay({ category }: CtrlDisplayProps) {
  const activeCategory = artData[category];
  const [activeArt, setActiveArt] = useState(0);

  const increment = () => {
    setActiveArt((prev) => {
      return prev >= activeCategory.length - 1 ? 0 : prev + 1;
    });
  };

  const decrement = () => {
    setActiveArt((prev) => {
      return prev === 0 ? activeCategory.length - 1 : prev - 1;
    });
  };

  return (
    <div className="control-display">
      <h4>{category}</h4>
      <h4>{activeCategory[activeArt].name}</h4>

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

//move state to displayArea and pass down the setter and state as props
