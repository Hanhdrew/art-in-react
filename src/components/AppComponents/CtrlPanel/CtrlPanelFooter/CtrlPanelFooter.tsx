import type { CtrlPanelFooterProps } from "../../../../types/types";
import "./CtrlPanelFooter.css";

export function CtrlPanelFooter({ toggleCollapse }: CtrlPanelFooterProps) {
  return (
    <div className="control-panel-footer">
      <button onClick={toggleCollapse} className="ctrl-panel-btn">
        Arrow
      </button>
      <button className="save-button">save as</button>
    </div>
  );
}
