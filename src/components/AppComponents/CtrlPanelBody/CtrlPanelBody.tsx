import { categories } from "../../../data/app-data";
import "./CtrlPanelBody.css";

export function CtrlPanelBody() {
  return (
    <div className="control-panel-body">
      {categories.map((category) => {
        return (
          <button key={category.name} className="control-row-button">
            {category.name}
          </button>
        );
      })}
    </div>
  );
}
