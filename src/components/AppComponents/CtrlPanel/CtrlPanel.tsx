import { CtrlPanelBody } from "../CtrlPanelBody/CtrlPanelBody";
import { CtrlPanelFooter } from "../CtrlPanelFooter/CtrlPanelFooter";
import "./CtrlPanel.css";

export function CtrlPanel() {
  return (
    <div className="control-panel">
      <CtrlPanelBody />
      <CtrlPanelFooter />
    </div>
  );
}
