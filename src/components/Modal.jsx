import React from "react";
import "../styles.css";

const Modal = ({ onClose }) => {
  return (
    <div className="modalOverlay">
      <div className="modalBox">
        
        <h2>Create New Item</h2>

        <input
          type="text"
          placeholder="Enter title"
          className="modalInput"
        />

        <textarea
          placeholder="Enter description"
          className="modalTextarea"
        />

        <div className="modalActions">
          <button onClick={onClose} className="cancelBtn">
            Cancel
          </button>

          <button className="saveBtn">
            Save
          </button>
        </div>

      </div>
    </div>
  );
};

export default Modal;