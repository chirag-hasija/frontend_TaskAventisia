import React from "react";
import "../styles.css";

const Drawer = ({ onClose }) => {
  return (
    <div className="drawerOverlay">
      
      {/* RIGHT PANEL */}
      <div className="drawerPanel">
        
        {/* HEADER */}
        <div className="drawerHeader">
          <div>
            <h2>Create New Knowledge Base</h2>
            <p className="subText">
              Best for quick answers from documents, websites and text files.
            </p>
          </div>

          <button onClick={onClose}>✕</button>
        </div>

        {/* FORM */}
        <div className="drawerBody">
          
          <label>Name *</label>
          <input placeholder="Name" />

          <label>Description</label>
          <textarea placeholder="Description" />

          <label>Vector Store *</label>
          <select>
            <option>Qdrant</option>
          </select>

          <label>LLM Embedding Model *</label>
          <select>
            <option>text-embedding-ada-002</option>
          </select>

        </div>

        {/* FOOTER */}
        <div className="drawerFooter">
          <button className="createBtn">Create</button>
        </div>

      </div>
    </div>
  );
};

export default Drawer;