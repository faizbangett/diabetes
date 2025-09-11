import React from "react";
import "./Sidebar.css";

function Sidebar({ isOpen, onClose, onNavigate, currentPage }) {
  return (
    <>
      {/* Overlay */}
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}

      {/* Sidebar */}
      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <h2>Menu</h2>
        </div>

        <nav className="sidebar-nav">
          <ul className="nav-list">
            <li className="nav-item">
              <button
                className={`nav-link ${currentPage === "home" ? "active" : ""}`}
                onClick={() => onNavigate("home")}
                aria-current={currentPage === "home" ? "page" : undefined}
              >
                <span className="nav-icon icon-dashboard"></span>
                <span>Dashboard</span>
              </button>
            </li>

            <li className="nav-item">
              <button
                className={`nav-link ${
                  currentPage === "consultation" ? "active" : ""
                }`}
                onClick={() => onNavigate("consultation")}
                aria-current={
                  currentPage === "consultation" ? "page" : undefined
                }
              >
                <span className="nav-icon icon-consultation"></span>
                <span>Konsultasi & Rekomendasi</span>
              </button>
            </li>

            <li className="nav-item">
              <button
                className={`nav-link ${
                  currentPage === "patient-form" ? "active" : ""
                }`}
                onClick={() => onNavigate("patient-form")}
                aria-current={
                  currentPage === "patient-form" ? "page" : undefined
                }
              >
                <span className="nav-icon icon-input"></span>
                <span>Input Data Pasien</span>
              </button>
            </li>

            <li className="nav-item">
              <button
                className={`nav-link ${
                  currentPage === "health-summary" ? "active" : ""
                }`}
                onClick={() => onNavigate("health-summary")}
                aria-current={
                  currentPage === "health-summary" ? "page" : undefined
                }
              >
                <span className="nav-icon icon-summary"></span>
                <span>Health Summary</span>
              </button>
            </li>

            <li className="nav-item">
              <button
                className={`nav-link ${
                  currentPage === "reminders" ? "active" : ""
                }`}
                onClick={() => onNavigate("reminders")}
                aria-current={currentPage === "reminders" ? "page" : undefined}
              >
                <span className="nav-icon icon-reminders"></span>
                <span>Reminders</span>
              </button>
            </li>

            <li className="nav-item">
              <button
                className={`nav-link ${
                  currentPage === "recommendations" ? "active" : ""
                }`}
                onClick={() => onNavigate("recommendations")}
                aria-current={
                  currentPage === "recommendations" ? "page" : undefined
                }
              >
                <span className="nav-icon icon-recommendations"></span>
                <span>Recommendations</span>
              </button>
            </li>

            <li className="nav-item">
              <button
                className={`nav-link ${
                  currentPage === "education" ? "active" : ""
                }`}
                onClick={() => onNavigate("education")}
                aria-current={currentPage === "education" ? "page" : undefined}
              >
                <span className="nav-icon icon-education"></span>
                <span>Education</span>
              </button>
            </li>
          </ul>
        </nav>

        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar" aria-hidden="true">
              👤
            </div>
            <div className="user-details">
              <p className="user-name">John Doe</p>
              <p className="user-email">john@example.com</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Sidebar;
