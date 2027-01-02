import { SaveModal } from "../../Modal/SaveModal";
import { useState } from "react";

import type { CtrlPanelFooterProps } from "../../../../types/types";
import "./CtrlPanelFooter.css";

export function CtrlPanelFooter({ toggleCollapse }: CtrlPanelFooterProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <>
      <div className="control-panel-footer">
        <button onClick={toggleCollapse} className="ctrl-panel-btn">
          Arrow
        </button>
        <button onClick={() => setIsVisible(true)} className="save-button">
          save as
        </button>
      </div>
      {isVisible && <SaveModal setIsVisible={setIsVisible} />}
    </>
  );
}

//declare open and close modal functions here
//pass close modal as a prop to modal
