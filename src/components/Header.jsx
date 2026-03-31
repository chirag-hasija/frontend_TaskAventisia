import React from "react";
import { Search, Bell } from "lucide-react";
import "../styles.css";

const Header = () => {
  return (
    <div className="outerContainer">
      {/* LEFT */}
      <div className="leftContainer">
        <div className="logoSection">
          <img
            src="https://th.bing.com/th/id/OIP.l8n-Klr7F9gG95Q6utUyEQAAAA?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
            alt="logo"
            className="logo"
          />
          <h1 className="appTitle">Worcspace</h1>
        </div>

        <div className="workspaceDropdown">Workspace 1 ▾</div>
      </div>

      {/* CENTER */}
      <div className="centerContainer">
        <Search size={16} className="icon" />
        <input
          type="text"
          placeholder="Search..."
          className="headerSearchInput"
        />
        <span className="shortcut">⌘K</span>
      </div>

      {/* RIGHT */}
      <div className="rightContainer">
        <Bell className="icon" />

        <div className="avatar">GK</div>
      </div>
    </div>
  );
};

export default Header;
