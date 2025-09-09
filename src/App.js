import React, { useState } from "react";
import "./App.css";
import Sidebar from "./Sidebar";
import ConsultationPage from "./ConsultationPage";
import PatientFormPage from "./PatientFormPage";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [healthData, setHealthData] = useState({
    bloodSugar: 130,
    bmi: 24.8,
    activityMinutes: 45,
    calories: 500,
    status: "Healthy"
  });

  const [reminders, setReminders] = useState([
    { id: 1, title: "Check blood sugar", time: "Today", completed: false, icon: "" },
    { id: 2, title: "Tips to lower your risk", time: "", completed: false, icon: "" }
  ]);

  const [chartData] = useState({
    bloodSugar: [110, 125, 118, 130, 122, 128, 120],
    activity: [30, 45, 35, 50, 40, 55, 45],
    food: [400, 500, 350, 600, 450, 550, 500]
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "Healthy": return "#4CAF50";
      case "At Risk": return "#FF9800";
      case "Needs Improvement": return "#F44336";
      default: return "#2196F3";
    }
  };

  const toggleReminder = (id) => {
    setReminders(reminders.map(reminder =>
      reminder.id === id
        ? { ...reminder, completed: !reminder.completed }
        : reminder
    ));
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
    setSidebarOpen(false);
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const renderPage = () => {
    switch (currentPage) {
      case "consultation":
        return <ConsultationPage />;
      case "patient-form":
        return <PatientFormPage />;
      case "home":
      default:
        return renderHomePage();
    }
  };
  const renderHomePage = () => (
    <main className="main-content">
      <div className="dashboard-container">
        {/* Health Summary - Top Left */}
        <section className="health-summary">
          <h2>Your Health Summary</h2>
          <div className="summary-metrics">
            <div className="metric-item">
              <div className="metric-value">{healthData.bloodSugar}</div>
              <div className="metric-label">Blood sugar</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">{healthData.bmi}</div>
              <div className="metric-label">BMI</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">{healthData.activityMinutes} min</div>
              <div className="metric-label">Min/day</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">{healthData.calories}</div>
              <div className="metric-label">Calories</div>
            </div>
          </div>
          <button
            className="status-button"
            style={{ backgroundColor: getStatusColor(healthData.status) }}
          >
            Status: {healthData.status}
          </button>
        </section>

        {/* Reminders - Top Right */}
        <section className="reminders">
          <h2>Reminders</h2>
          <div className="reminders-list">
            {reminders.map(reminder => (
              <div
                key={reminder.id}
                className={`reminder-card ${reminder.completed ? "completed" : ""}`}
                onClick={() => toggleReminder(reminder.id)}
              >
                <div className="reminder-icon">{reminder.icon}</div>
                <div className="reminder-content">
                  <h3>{reminder.title}</h3>
                  {reminder.time && <p className="reminder-time">{reminder.time}</p>}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Health Tracking - Bottom Left */}
        <section className="health-tracking">
          <h2>Health Tracking</h2>
          <div className="charts-grid">
            <div className="chart-item">
              <h3>Blood Sugar</h3>
              <div className="line-chart">
                <svg viewBox="0 0 200 100" className="chart-svg">
                  <polyline
                    fill="none"
                    stroke="#667eea"
                    strokeWidth="2"
                    points="10,80 30,70 50,75 70,60 90,65 110,55 130,60 150,50 170,45 190,40"
                  />
                  <text x="10" y="95" fontSize="8" fill="#666">S</text>
                  <text x="30" y="95" fontSize="8" fill="#666">M</text>
                  <text x="50" y="95" fontSize="8" fill="#666">T</text>
                  <text x="70" y="95" fontSize="8" fill="#666">W</text>
                  <text x="90" y="95" fontSize="8" fill="#666">T</text>
                  <text x="110" y="95" fontSize="8" fill="#666">F</text>
                  <text x="130" y="95" fontSize="8" fill="#666">S</text>
                </svg>
              </div>
            </div>
            <div className="chart-item">
              <h3>Activity</h3>
              <div className="line-chart">
                <svg viewBox="0 0 200 100" className="chart-svg">
                  <polyline
                    fill="none"
                    stroke="#4CAF50"
                    strokeWidth="2"
                    points="10,70 30,60 50,65 70,50 90,55 110,45 130,50 150,40 170,35 190,30"
                  />
                  <text x="10" y="95" fontSize="8" fill="#666">S</text>
                  <text x="30" y="95" fontSize="8" fill="#666">M</text>
                  <text x="50" y="95" fontSize="8" fill="#666">T</text>
                  <text x="70" y="95" fontSize="8" fill="#666">W</text>
                  <text x="90" y="95" fontSize="8" fill="#666">T</text>
                  <text x="110" y="95" fontSize="8" fill="#666">F</text>
                  <text x="130" y="95" fontSize="8" fill="#666">S</text>
                </svg>
              </div>
            </div>
            <div className="chart-item">
              <h3>Food</h3>
              <div className="bar-chart">
                <div className="bar" style={{ height: "60%" }}></div>
                <div className="bar" style={{ height: "80%" }}></div>
                <div className="bar" style={{ height: "50%" }}></div>
                <div className="bar" style={{ height: "90%" }}></div>
                <div className="bar" style={{ height: "70%" }}></div>
                <div className="bar" style={{ height: "85%" }}></div>
                <div className="bar" style={{ height: "75%" }}></div>
              </div>
              <div className="chart-labels">
                <span>S</span>
                <span>M</span>
                <span>T</span>
                <span>W</span>
                <span>T</span>
                <span>F</span>
                <span>S</span>
              </div>
            </div>
            <div className="chart-item">
              <h3>Food</h3>
              <div className="bar-chart">
                <div className="bar" style={{ height: "60%" }}></div>
                <div className="bar" style={{ height: "80%" }}></div>
                <div className="bar" style={{ height: "50%" }}></div>
                <div className="bar" style={{ height: "90%" }}></div>
                <div className="bar" style={{ height: "70%" }}></div>
                <div className="bar" style={{ height: "85%" }}></div>
                <div className="bar" style={{ height: "75%" }}></div>
              </div>
              <div className="chart-labels">
                <span>S</span>
                <span>M</span>
                <span>T</span>
                <span>W</span>
                <span>T</span>
                <span>F</span>
                <span>S</span>
              </div>
            </div>
          </div>
        </section>

        {/* Useful Information - Bottom Right */}
        <section className="useful-info">
          <h2>Useful information</h2>
          <div className="info-cards">
            <div className="info-card">
              <div className="info-icon"></div>
              <div className="info-content">
                <h3>Recommendations</h3>
                <p>Diet & activity</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon"></div>
              <div className="info-content">
                <h3>Education</h3>
                <p>Read articles</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
  return (
    <div className="App">
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        onNavigate={handleNavigate}
      />
      
      <header className="header">
        <div className="header-content">
          <button className="menu-button" onClick={toggleSidebar}>
            <span className="hamburger-icon">
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
          <div className="header-title">
          <h1>Diabetes Risk Prediction</h1>
          </div>
        </div>
      </header>

      {renderPage()}
    </div>
  );
}

export default App;
