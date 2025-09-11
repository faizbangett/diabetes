import React, { useState } from "react";
import "./PatientFormPage.css";

function PatientFormPage() {
  const [formData, setFormData] = useState({
    pregnancies: "3",
    glucose: "120",
    bloodPressure: "120/80",
    skinThickness: "25",
    insulin: "50",
    diabetesPedigree: "0.5",
    age: "45",
    weight: "65",
    height: "165",
  });

  const [bmi, setBmi] = useState(24.5);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Calculate BMI if weight and height are provided
    if (name === "weight" || name === "height") {
      const weight =
        name === "weight" ? parseFloat(value) : parseFloat(formData.weight);
      const height =
        name === "height" ? parseFloat(value) : parseFloat(formData.height);

      if (weight && height) {
        const heightInMeters = height / 100;
        const calculatedBmi = weight / (heightInMeters * heightInMeters);
        setBmi(calculatedBmi.toFixed(1));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log("Form Data:", formData);
    console.log("BMI:", bmi);
    alert(" Data berhasil dikirim! Prediksi akan segera diproses.");
    setIsSubmitting(false);
  };

  const getBmiCategory = (bmi) => {
    if (bmi < 18.5) return { category: "Kurus", color: "#2196F3", emoji: "" };
    if (bmi < 25) return { category: "Normal", color: "#4CAF50", emoji: "" };
    if (bmi < 30) return { category: "Gemuk", color: "#FF9800", emoji: "" };
    return { category: "Obesitas", color: "#F44336", emoji: "" };
  };

  const bmiInfo = getBmiCategory(parseFloat(bmi));

  return (
    <div className="patient-form-page">
      <div className="form-container">
        {/* Header dengan animasi */}
        <header className="form-header">
          <div className="header-content">
            <h1>Input Data Pasien</h1>
          </div>
        </header>

        <form className="patient-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            {/* Row 1: Jumlah Kehamilan & Kadar Glukosa */}
            <div className="form-group">
              <label htmlFor="pregnancies">
                <span className="label-icon"></span>
                Jumlah Kehamilan *
              </label>
              <input
                type="number"
                id="pregnancies"
                name="pregnancies"
                value={formData.pregnancies}
                onChange={handleInputChange}
                required
                min="0"
                max="20"
              />
            </div>

            <div className="form-group">
              <label htmlFor="glucose">
                <span className="label-icon"></span>
                Kadar Glukosa Darah *
              </label>
              <input
                type="text"
                id="glucose"
                name="glucose"
                value={formData.glucose}
                onChange={handleInputChange}
                placeholder="120-mg/dL"
                required
              />
            </div>

            {/* Row 2: Tekanan Darah & Ketebalan Kulit */}
            <div className="form-group">
              <label htmlFor="bloodPressure">
                <span className="label-icon"></span>
                Tekanan Darah *
              </label>
              <input
                type="text"
                id="bloodPressure"
                name="bloodPressure"
                value={formData.bloodPressure}
                onChange={handleInputChange}
                placeholder="120/80-mmHg"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="skinThickness">
                <span className="label-icon"></span>
                Ketebalan Kulit *
              </label>
              <input
                type="number"
                id="skinThickness"
                name="skinThickness"
                value={formData.skinThickness}
                onChange={handleInputChange}
                required
                min="0"
                max="100"
              />
            </div>

            {/* Row 3: BMI Section - Full Width */}
            <div className="bmi-section">
              <div className="bmi-header">
                <h3>
                  <span className="bmi-icon"></span>
                  Indeks Massa Tubuh (BMI)
                </h3>
                <div className="bmi-status" style={{ color: bmiInfo.color }}>
                  {bmiInfo.emoji} {bmiInfo.category}
                </div>
              </div>

              <div className="bmi-inputs">
                <div className="bmi-input-group">
                  <label htmlFor="weight">
                    <span className="label-icon"></span>
                    Berat Badan (kg)
                  </label>
                  <input
                    type="number"
                    id="weight"
                    name="weight"
                    value={formData.weight}
                    onChange={handleInputChange}
                    required
                    min="20"
                    max="300"
                  />
                </div>
                <div className="bmi-input-group">
                  <label htmlFor="height">
                    <span className="label-icon"></span>
                    Tinggi (cm)
                  </label>
                  <input
                    type="number"
                    id="height"
                    name="height"
                    value={formData.height}
                    onChange={handleInputChange}
                    required
                    min="100"
                    max="250"
                  />
                </div>
                <div className="bmi-display">
                  <div
                    className="bmi-result"
                    style={{ backgroundColor: bmiInfo.color }}
                  >
                    {bmi}
                  </div>
                  <span className="bmi-unit">kg/m</span>
                </div>
              </div>
            </div>

            {/* Row 4: Insulin & Riwayat Keturunan */}
            <div className="form-group">
              <label htmlFor="insulin">
                <span className="label-icon"></span>
                Jumlah insulin dalam Darah *
              </label>
              <input
                type="number"
                id="insulin"
                name="insulin"
                value={formData.insulin}
                onChange={handleInputChange}
                required
                min="0"
                step="0.1"
              />
            </div>

            <div className="form-group">
              <label htmlFor="diabetesPedigree">
                <span className="label-icon"></span>
                Riwayat Keturunan Diabetes *
              </label>
              <select
                id="diabetesPedigree"
                name="diabetesPedigree"
                value={formData.diabetesPedigree}
                onChange={handleInputChange}
                required
                className="select-input"
              >
                <option value="">Pilih riwayat keturunan</option>
                <option value="0">Tidak ada riwayat (0.0)</option>
                <option value="0.1">Satu generasi (0.1)</option>
                <option value="0.2">Dua generasi (0.2)</option>
                <option value="0.3">Tiga generasi (0.3)</option>
                <option value="0.4">Empat generasi (0.4)</option>
                <option value="0.5">Lima generasi (0.5)</option>
              </select>
            </div>

            {/* Row 5: Umur Pasien & Progress Bar */}
            <div className="form-group">
              <label htmlFor="age">
                <span className="label-icon"></span>
                Umur Pasien *
              </label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.age}
                onChange={handleInputChange}
                required
                min="1"
                max="120"
              />
            </div>

            <div className="progress-section">
              <div className="progress-header">
                <h4> Progress Form</h4>
                <span className="progress-text">8/8 Field Terisi</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: "100%" }}></div>
              </div>
            </div>
          </div>

          {/* Submit Button dengan animasi */}
          <div className="form-actions">
            <button
              type="submit"
              className={`submit-button ${isSubmitting ? "submitting" : ""}`}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner"></span>
                  Memproses...
                </>
              ) : (
                <>
                  <span className="button-icon"></span>
                  Kirim Data
                </>
              )}
            </button>
          </div>
        </form>

        {/* Footer dengan tips */}
        <div className="form-footer">
          <div className="tips-section">
            <h4> Tips untuk Gen-Z</h4>
            <div className="tips-grid">
              <div className="tip-card">
                <span className="tip-emoji"></span>
                <p>Olahraga 30 menit sehari bisa menurunkan risiko diabetes!</p>
              </div>
              <div className="tip-card">
                <span className="tip-emoji"></span>
                <p>Kurangi gula dan perbanyak sayuran hijau</p>
              </div>
              <div className="tip-card">
                <span className="tip-emoji"></span>
                <p>Tidur 7-8 jam malam untuk kesehatan optimal</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PatientFormPage;
