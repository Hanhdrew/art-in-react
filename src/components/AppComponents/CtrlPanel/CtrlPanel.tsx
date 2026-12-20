import { useState } from "react";
import { CtrlPanelBody } from "../CtrlPanelBody/CtrlPanelBody";
import { CtrlPanelFooter } from "../CtrlPanelFooter/CtrlPanelFooter";
import "./CtrlPanel.css";

export function CtrlPanel({
  currentCategory,
  setCurrentCategory,
  currentArtwork,
  setCurrentArtwork,
}) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  function toggleCollapse() {
    setIsCollapsed((prev) => {
      return !prev;
    });
  }
  return (
    <div className={`control-panel ${isCollapsed ? "collapsed" : ""}`}>
      {!isCollapsed && (
        <CtrlPanelBody
          currentCategory={currentCategory}
          setCurrentCategory={setCurrentCategory}
          currentArtwork={currentArtwork}
          setCurrentArtwork={setCurrentArtwork}
        />
      )}
      <CtrlPanelFooter toggleCollapse={toggleCollapse} />
    </div>
  );
}
