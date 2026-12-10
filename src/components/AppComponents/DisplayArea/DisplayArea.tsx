import { CtrlPanelBody } from "../CtrlPanelBody/CtrlPanelBody";
import { CtrlPanelFooter } from "../CtrlPanelFooter/CtrlPanelFooter";

export function DisplayArea() {
  return (
    <>
      <main className="display-area">
        <div className="control-panel">
          <CtrlPanelBody />
          <CtrlPanelFooter />
        </div>
      </main>
    </>
  );
}
