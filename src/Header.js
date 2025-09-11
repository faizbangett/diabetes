import React from "react";

function Header({ onMenuClick, title = "Diabetes Risk Prediction" }) {
  return (
    <header className="header">
      <div className="header-content">
        <button
          className="menu-button"
          onClick={onMenuClick}
          aria-label="Buka menu"
        >
          <span className="hamburger-icon">
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
        <div className="header-title">
          <h1>{title}</h1>
        </div>
      </div>
    </header>
  );
}

export default Header;
