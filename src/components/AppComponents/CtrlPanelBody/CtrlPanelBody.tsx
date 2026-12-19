import { useState } from "react";
import { CtrlDisplay } from "../CtrlDisplay/CtrlDisplay";
import { artData } from "../../../data/app-data";
import "./CtrlPanelBody.css";

export function CtrlPanelBody() {
  const categories = Object.keys(artData);

  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  function toggleDisplay(categoryName: string) {
    setActiveCategory((prev) => (prev === categoryName ? null : categoryName));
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

            {activeCategory === category && <CtrlDisplay category={category} />}
          </div>
        );
      })}
    </div>
  );
}
