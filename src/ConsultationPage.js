import React from "react";
import "./ConsultationPage.css";

function ConsultationPage() {
  return (
    <div className="consultation-page">
      <div className="app-card">
        <div className="topbar">
          <h1>DIABETES RISK PREDICTION</h1>
          <button className="signup-pill">Sign Up</button>
        </div>

        <div className="hero">
          <div className="avatar-illustration" aria-hidden="true">
            👨‍⚕️
          </div>
          <button className="primary-cta">INPUT PATIENT DATA</button>
        </div>

        <div className="info-list">
          <div className="info-item">
            <div className="info-icon bulb" aria-hidden="true">
              💡
            </div>
            <div className="info-content">
              <h3>Diabetes Risk Prediction</h3>
              <p>
                Memberikan gambaran risiko diabetes berdasarkan faktor seperti
                tekanan darah, pola makan, dan aktivitas fisik.
              </p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon crystal" aria-hidden="true">
              🔮
            </div>
            <div className="info-content">
              <h3>Prediction Model</h3>
              <p>
                Model mengolah data pasien untuk menentukan tingkat risiko
                dengan pendekatan yang jelas dan dapat dijelaskan.
              </p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon gear" aria-hidden="true">
              ⚙️
            </div>
            <div className="info-content">
              <h3>Recommendation</h3>
              <p>
                Saran praktis terkait pembatasan gula, membaca label makanan,
                dan menjaga tekanan darah serta gaya hidup.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConsultationPage;
