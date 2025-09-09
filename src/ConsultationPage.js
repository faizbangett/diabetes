import React from "react";
import "./ConsultationPage.css";

function ConsultationPage() {
  return (
    <div className="consultation-page">
      <div className="consultation-container">
        <header className="consultation-header">
          <h1>DIABETES RISK PREDICTION</h1>
          <p>Halaman ini bertujuan untuk memberikan informasi terkait prediksi risiko diabetes berdasarkan data yang diinputkan.</p>
        </header>

        <main className="consultation-main">
          {/* Input Data Pasien Section */}
          <section className="input-section">
            <div className="input-card">
              <h2>Input Data Pasien</h2>
              <p>Tombol "INPUT PATIENT DATA" memungkinkan pengguna untuk mengisi data pasien yang diperlukan untuk melakukan prediksi risiko diabetes.</p>
              <button className="input-button">
                INPUT PATIENT DATA
              </button>
            </div>
          </section>

          {/* Diabetes Risk Prediction Section */}
          <section className="prediction-section">
            <div className="prediction-card">
              <h2>Diabetes Risk Prediction</h2>
              <p>Menyediakan informasi mengenai pentingnya faktor-faktor tambahan dalam menentukan risiko diabetes, seperti tekanan darah dan gaya hidup seksual.</p>
              <div className="risk-factors">
                <div className="factor-item">
                  <span className="factor-icon"></span>
                  <span>Tekanan Darah</span>
                </div>
                <div className="factor-item">
                  <span className="factor-icon"></span>
                  <span>Gaya Hidup Seksual</span>
                </div>
                <div className="factor-item">
                  <span className="factor-icon"></span>
                  <span>Aktivitas Fisik</span>
                </div>
                <div className="factor-item">
                  <span className="factor-icon"></span>
                  <span>Pola Makan</span>
                </div>
              </div>
            </div>
          </section>

          {/* Prediction Model Section */}
          <section className="model-section">
            <div className="model-card">
              <h2>Prediction Model</h2>
              <p>Menyediakan informasi terkait model prediksi yang digunakan untuk menganalisis data pasien dan memberikan prediksi risiko diabetes yang akurat.</p>
              <div className="model-features">
                <div className="feature-item">
                  <h3>Machine Learning Algorithm</h3>
                  <p>Menggunakan algoritma machine learning yang telah dilatih dengan data medis terkini</p>
                </div>
                <div className="feature-item">
                  <h3>Real-time Analysis</h3>
                  <p>Analisis data secara real-time untuk memberikan prediksi yang cepat dan akurat</p>
                </div>
                <div className="feature-item">
                  <h3>Multi-factor Assessment</h3>
                  <p>Menilai berbagai faktor risiko secara komprehensif untuk prediksi yang lebih tepat</p>
                </div>
              </div>
            </div>
          </section>

          {/* Recommendation Section */}
          <section className="recommendation-section">
            <div className="recommendation-card">
              <h2>Recommendation</h2>
              <p>Memberikan rekomendasi yang terkait dengan asupan gula dan label makanan, serta pengingat untuk memperhatikan tekanan darah dan gaya hidup untuk menurunkan risiko diabetes.</p>
              <div className="recommendations">
                <div className="recommendation-item">
                  <div className="rec-icon"></div>
                  <div className="rec-content">
                    <h3>Asupan Gula</h3>
                    <p>Batasi konsumsi gula harian sesuai rekomendasi WHO (maksimal 25g per hari)</p>
                  </div>
                </div>
                <div className="recommendation-item">
                  <div className="rec-icon"></div>
                  <div className="rec-content">
                    <h3>Label Makanan</h3>
                    <p>Perhatikan label nutrisi pada kemasan makanan, khususnya kandungan gula dan karbohidrat</p>
                  </div>
                </div>
                <div className="recommendation-item">
                  <div className="rec-icon"></div>
                  <div className="rec-content">
                    <h3>Tekanan Darah</h3>
                    <p>Monitor tekanan darah secara rutin dan jaga dalam kisaran normal (120/80 mmHg)</p>
                  </div>
                </div>
                <div className="recommendation-item">
                  <div className="rec-icon"></div>
                  <div className="rec-content">
                    <h3>Gaya Hidup</h3>
                    <p>Terapkan gaya hidup sehat dengan olahraga teratur dan pola makan seimbang</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Sign Up Section */}
          <section className="signup-section">
            <div className="signup-card">
              <h2>Dapatkan Prediksi Lebih Lanjut</h2>
              <p>Daftar sekarang untuk mendapatkan prediksi dan rekomendasi yang lebih personal dan akurat</p>
              <button className="signup-button">
                Sign Up
              </button>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default ConsultationPage;
