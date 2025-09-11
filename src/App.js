import React, { useState } from "react";
import "./App.css";
import Sidebar from "./Sidebar";
import Header from "./Header";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const healthDataInitial = {
    bloodSugar: 130,
    bmi: 24.8,
    activityMinutes: 45,
    calories: 500,
    status: "Healthy",
  };
  const [healthData] = useState(healthDataInitial);

  const [reminders, setReminders] = useState([
    {
      id: 1,
      title: "Periksa gula darah",
      time: "Hari ini",
      completed: false,
      icon: "",
    },
    {
      id: 2,
      title: "Tips untuk mengurangi risiko",
      time: "",
      completed: false,
      icon: "",
    },
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Healthy":
        return "#22c55e";
      case "At Risk":
        return "#f59e0b";
      case "Needs Improvement":
        return "#ef4444";
      default:
        return "#3b82f6";
    }
  };

  const toggleReminder = (id) => {
    setReminders((prev) =>
      prev.map((r) => (r.id === id ? { ...r, completed: !r.completed } : r))
    );
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
    setSidebarOpen(false);
  };

  const toggleSidebar = () => setSidebarOpen((v) => !v);

  const renderHomePage = () => (
    <main className="main-content">
      <div className="dashboard-container">
        {/* Health Summary */}
        <section className="health-summary card">
          <h2>Ringkasan Kesehatan Anda</h2>
          <div className="summary-metrics">
            <div className="metric-item">
              <div className="metric-value">{healthData.bloodSugar}</div>
              <div className="metric-label">Gula darah</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">{healthData.bmi}</div>
              <div className="metric-label">BMI</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">{healthData.activityMinutes}</div>
              <div className="metric-label">Min/hari</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">{healthData.calories}</div>
              <div className="metric-label">Kalori</div>
            </div>
          </div>
          <button
            className="status-button"
            style={{ backgroundColor: getStatusColor(healthData.status) }}
          >
            Status:{" "}
            {healthData.status === "Healthy" ? "Sehat" : healthData.status}
          </button>
        </section>

        {/* Reminders */}
        <section className="reminders card">
          <h2>Pengingat</h2>
          <div className="reminders-list">
            {reminders.map((reminder) => (
              <div
                key={reminder.id}
                className={`reminder-card ${
                  reminder.completed ? "completed" : ""
                }`}
                onClick={() => toggleReminder(reminder.id)}
              >
                <div className="reminder-icon"></div>
                <div className="reminder-content">
                  <h3>{reminder.title}</h3>
                  {reminder.time && (
                    <p className="reminder-time">{reminder.time}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Health Tracking */}
        <section className="health-tracking card">
          <h2>Health Tracking</h2>
          <div className="charts-grid">
            <div className="chart-item">
              <h3>Gula Darah</h3>
              <div className="line-chart">
                <svg viewBox="0 0 200 100" className="chart-svg">
                  <polyline
                    fill="none"
                    stroke="#60a5fa"
                    strokeWidth="3"
                    points="10,75 30,70 50,72 70,65 90,67 110,60 130,63 150,55 170,52 190,48"
                  />
                  <text x="10" y="95" fontSize="8" fill="#666">
                    S
                  </text>
                  <text x="30" y="95" fontSize="8" fill="#666">
                    M
                  </text>
                  <text x="50" y="95" fontSize="8" fill="#666">
                    T
                  </text>
                  <text x="70" y="95" fontSize="8" fill="#666">
                    W
                  </text>
                  <text x="90" y="95" fontSize="8" fill="#666">
                    T
                  </text>
                  <text x="110" y="95" fontSize="8" fill="#666">
                    F
                  </text>
                  <text x="130" y="95" fontSize="8" fill="#666">
                    S
                  </text>
                </svg>
              </div>
            </div>
            <div className="chart-item">
              <h3>Aktivitas</h3>
              <div className="line-chart">
                <svg viewBox="0 0 200 100" className="chart-svg">
                  <polyline
                    fill="none"
                    stroke="#34d399"
                    strokeWidth="3"
                    points="10,70 30,60 50,64 70,58 90,60 110,55 130,58 150,50 170,48 190,45"
                  />
                  <text x="10" y="95" fontSize="8" fill="#666">
                    M
                  </text>
                  <text x="35" y="95" fontSize="8" fill="#666">
                    T
                  </text>
                  <text x="60" y="95" fontSize="8" fill="#666">
                    W
                  </text>
                  <text x="85" y="95" fontSize="8" fill="#666">
                    T
                  </text>
                  <text x="110" y="95" fontSize="8" fill="#666">
                    F
                  </text>
                  <text x="135" y="95" fontSize="8" fill="#666">
                    S
                  </text>
                  <text x="160" y="95" fontSize="8" fill="#666">
                    S
                  </text>
                </svg>
              </div>
            </div>
            <div className="chart-item">
              <h3>Makanan</h3>
              <div className="bar-chart">
                <div className="bar" style={{ height: "25%" }}></div>
                <div className="bar" style={{ height: "40%" }}></div>
                <div className="bar" style={{ height: "30%" }}></div>
                <div className="bar" style={{ height: "50%" }}></div>
                <div className="bar" style={{ height: "45%" }}></div>
                <div className="bar" style={{ height: "60%" }}></div>
                <div className="bar" style={{ height: "80%" }}></div>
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
              <h3>Makanan</h3>
              <div className="bar-chart">
                <div className="bar" style={{ height: "20%" }}></div>
                <div className="bar" style={{ height: "35%" }}></div>
                <div className="bar" style={{ height: "50%" }}></div>
                <div className="bar" style={{ height: "55%" }}></div>
                <div className="bar" style={{ height: "65%" }}></div>
                <div className="bar" style={{ height: "70%" }}></div>
                <div className="bar" style={{ height: "95%" }}></div>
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

        {/* Useful Info */}
        <section className="useful-info card">
          <h2>Informasi berguna</h2>
          <div className="info-cards">
            <div className="info-card">
              <div className="info-icon"></div>
              <div className="info-content">
                <h3>Rekomendasi</h3>
                <p>Diet & aktivitas</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon"></div>
              <div className="info-content">
                <h3>Pendidikan</h3>
                <p>Baca artikel</p>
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
        currentPage={currentPage}
      />

      <Header onMenuClick={toggleSidebar} />

      {renderHomePage()}
    </div>
  );
}

export default App;
