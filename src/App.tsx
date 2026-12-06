import "./App.css";
import { CtrlDisplay } from "./components/functional-components/CtrlDisplay";

export function App() {
  return (
    <>
      <main className="display-area">
        <CtrlDisplay />
      </main>
    </>
  );
}

{
  <body>
    <main className="display-area">
      <div className="control-panel">
        <div className="control-panel-body">
          <button className="control-row-btn">title</button>
        </div>
        <div className="control-panel-footer">
          <div className="ctrl-panel-btn">Arrow</div>
          <button className="save-button"></button>
        </div>
      </div>

      <div className="modal"></div>

      <div className="ctrl-display">
        <h3>title</h3>
        <div className="btn-wrapper">
          <button className="forward"></button>
          <button className="backward"></button>
        </div>
      </div>
    </main>
  </body>;
}
