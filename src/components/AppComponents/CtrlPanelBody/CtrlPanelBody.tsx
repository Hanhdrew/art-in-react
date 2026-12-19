import { useState } from "react";
import { CtrlDisplay } from "../CtrlDisplay/CtrlDisplay";
import { categories } from "../../../data/app-data";
import "./CtrlPanelBody.css";

export function CtrlPanelBody() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  function toggleDisplay(categoryName: string) {
    setActiveCategory((prev) => (prev === categoryName ? null : categoryName));
  }

  return (
    <div className="control-panel-body">
      {categories.map((category) => {
        return (
          <div key={category.name} className="control-row-btn-wrapper">
            <button
              key={category.name}
              className="control-row-button"
              onClick={() => toggleDisplay(category.name)}>
              {category.name}
            </button>

            {activeCategory === category.name && (
              <CtrlDisplay category={category.name} />
            )}
          </div>
        );
      })}
    </div>
  );
}
