import React, { useState } from "react";
import { Routes, Route, Navigate, Link } from "react-router-dom";
import "./App.css";
import Sidebar from "./Sidebar";
import Header from "./Header";
import PatientFormPage from "./PatientFormPage";
import HomePage from "./HomePage";
import ConsultationPage from "./ConsultationPage";
import LoginPage from "./auth/LoginPage";
import RegisterPage from "./auth/RegisterPage";
import ResetPasswordPage from "./auth/ResetPasswordPage";
import { getCurrentUser } from "./auth/auth";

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

  const RequireAuth = ({ children }) => {
    const user = getCurrentUser();
    if (!user) return <Navigate to="/login" replace />;
    return children;
  };

  const DashboardLayout = () => (
    <div className="App">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNavigate={handleNavigate}
        currentPage={currentPage}
      />
      <Header onMenuClick={toggleSidebar} />
      {currentPage === "home" && (
        <HomePage
          healthData={healthData}
          reminders={reminders}
          onToggleReminder={toggleReminder}
          getStatusColor={getStatusColor}
        />
      )}
      {currentPage === "patient-form" && <PatientFormPage />}
      {currentPage === "consultation" && <ConsultationPage />}
    </div>
  );

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route
        path="/app"
        element={
          <RequireAuth>
            <DashboardLayout />
          </RequireAuth>
        }
      />
      <Route path="*" element={<div style={{ padding: 24 }}>Halaman tidak ditemukan. <Link to="/login">Kembali ke Login</Link></div>} />
    </Routes>
  );
}

export default App;
