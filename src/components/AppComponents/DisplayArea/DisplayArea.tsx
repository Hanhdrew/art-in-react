import { useState } from "react";
import { CtrlPanel } from "../CtrlPanel/CtrlPanel";
import "./DisplayArea.css";

export function DisplayArea() {
  const [currentDisplay, setCurrentDisplay] = useState("");
  return (
    <>
      <main className="display-area">
        <CtrlPanel onSetCurrentDisplay={setCurrentDisplay} />
      </main>
    </>
  );
}
