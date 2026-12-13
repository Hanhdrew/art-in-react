import { modalData } from "../../../data/app-data";

import "./Modal.css";

export function Modal() {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <button className="exit-btn">Exit</button>
        <div className="modal-header">
          <h4>Save as</h4>
          {modalData.map((item) => {
            return <button key={item.type}>{item.type}</button>;
          })}
        </div>
      </div>
    </div>
  );
}
