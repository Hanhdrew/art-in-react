import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import "./CtrlDisplay.css";

type CtrlDisplayProps = {
  category: string;
};

export function CtrlDisplay({ category }: CtrlDisplayProps) {
  return (
    <div className="control-display">
      <h4>{category}</h4>

      <div className="btn-wrapper">
        <button className="backward">
          <LuChevronLeft />
        </button>

        <button className="forward">
          <LuChevronRight />
        </button>
      </div>
    </div>
  );
}
