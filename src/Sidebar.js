import React from "react";
import "./Sidebar.css";

function Sidebar({ isOpen, onClose, onNavigate }) {
  return (
    <>
      {/* Overlay */}
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}
      
      {/* Sidebar */}
      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <h2>Menu</h2>
          <button className="close-btn" onClick={onClose}>
            
          </button>
        </div>
        
        <nav className="sidebar-nav">
          <ul className="nav-list">
            <li className="nav-item">
              <button 
                className="nav-link"
                onClick={() => onNavigate("home")}
              >
                <span className="nav-icon"></span>
                <span>Dashboard</span>
              </button>
            </li>
            
            <li className="nav-item">
              <button 
                className="nav-link"
                onClick={() => onNavigate("consultation")}
              >
                <span className="nav-icon"></span>
                <span>Konsultasi & Rekomendasi</span>
              </button>
            </li>
            
            <li className="nav-item">
              <button 
                className="nav-link"
                onClick={() => onNavigate("patient-form")}
              >
                <span className="nav-icon"></span>
                <span>Input Data Pasien</span>
              </button>
            </li>
            
            <li className="nav-item">
              <button 
                className="nav-link"
                onClick={() => onNavigate("health-summary")}
              >
                <span className="nav-icon"></span>
                <span>Health Summary</span>
              </button>
            </li>
            
            <li className="nav-item">
              <button 
                className="nav-link"
                onClick={() => onNavigate("reminders")}
              >
                <span className="nav-icon"></span>
                <span>Reminders</span>
              </button>
            </li>
            
            <li className="nav-item">
              <button 
                className="nav-link"
                onClick={() => onNavigate("recommendations")}
              >
                <span className="nav-icon"></span>
                <span>Recommendations</span>
              </button>
            </li>
            
            <li className="nav-item">
              <button 
                className="nav-link"
                onClick={() => onNavigate("education")}
              >
                <span className="nav-icon"></span>
                <span>Education</span>
              </button>
            </li>
          </ul>
        </nav>
        
        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar"></div>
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
