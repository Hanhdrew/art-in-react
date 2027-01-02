import { modalData } from "../../../data/app-data";
import "./Modal.css";

interface SaveModalProps {
  setIsVisible: React.Dispatch<React.SetStateAction<boolean>>;
}

export function SaveModal({ setIsVisible }: SaveModalProps) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <button onClick={() => setIsVisible(false)} className="exit-btn">
          Exit
        </button>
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
