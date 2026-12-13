import { useState } from "react";
import { CtrlPanelBody } from "../CtrlPanelBody/CtrlPanelBody";
import { CtrlPanelFooter } from "../CtrlPanelFooter/CtrlPanelFooter";
import "./CtrlPanel.css";

export function CtrlPanel() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  function toggleCollapse() {
    setIsCollapsed((prev) => {
      return !prev;
    });
  }
  return (
    <div className={`control-panel ${isCollapsed ? "collapsed" : ""}`}>
      {!isCollapsed && <CtrlPanelBody />}
      <CtrlPanelFooter toggleCollapse={toggleCollapse} />
    </div>
  );
}
