import { useState } from "react";
import { CtrlPanelBody } from "../CtrlPanelBody/CtrlPanelBody";
import { CtrlPanelFooter } from "../CtrlPanelFooter/CtrlPanelFooter";

import type { ArtworkProps } from "../../../../types/types";
import "./CtrlPanelMain.css";

export function CtrlPanel({
  currentCategory,
  setCurrentCategory,
  currentArtwork,
  setCurrentArtwork,
}: ArtworkProps) {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);

  function toggleCollapse() {
    setIsCollapsed((prev) => !prev);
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
