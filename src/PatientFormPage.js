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
    await new Promise((resolve) => setTimeout(resolve, 900));
    alert("Data berhasil dikirim! Prediksi akan segera diproses.");
    setIsSubmitting(false);
  };

  const getBmiCategory = (bmi) => {
    if (bmi < 18.5) return { category: "Kurus", color: "#60a5fa" };
    if (bmi < 25) return { category: "Normal", color: "#22c55e" };
    if (bmi < 30) return { category: "Gemuk", color: "#f59e0b" };
    return { category: "Obesitas", color: "#ef4444" };
  };

  const bmiInfo = getBmiCategory(parseFloat(bmi));

  const totalFields = 8;
  const filledFields = Object.values(formData).filter(
    (v) => String(v).trim() !== ""
  ).length;
  const progress = Math.min(
    100,
    Math.round((filledFields / totalFields) * 100)
  );

  return (
    <div className="modern-form-page">
      <div className="form-container">
        <div className="form-card hero-card">
          <div className="hero-avatar">
            <div className="hero-avatar-circle">👨‍⚕️</div>
          </div>
          <h1 className="hero-title">Input Data Pasien</h1>

          <form onSubmit={handleSubmit} className="form-body">
            {/* Left column - info cards */}
            <div className="col-left">
              <div className="info-card">
                <div className="icon-circle">🧑‍🍼</div>
                <div className="info-content">
                  <div className="info-label">Jumlah Kehamilan</div>
                  <input
                    className="value-plain"
                    type="number"
                    name="pregnancies"
                    value={formData.pregnancies}
                    onChange={handleInputChange}
                    min="0"
                    max="20"
                  />
                </div>
              </div>

              <div className="info-card">
                <div className="icon-circle">🩺</div>
                <div className="info-content">
                  <div className="info-label">Tekanan Darah</div>
                  <input
                    className="value-plain"
                    type="text"
                    name="bloodPressure"
                    value={formData.bloodPressure}
                    onChange={handleInputChange}
                    placeholder="120/80"
                  />
                </div>
              </div>

              <div className="info-card">
                <div className="icon-circle">💉</div>
                <div className="info-content">
                  <div className="info-label">Jumlah Insulin dl</div>
                  <input
                    className="value-plain"
                    type="number"
                    name="insulin"
                    value={formData.insulin}
                    onChange={handleInputChange}
                    min="0"
                  />
                </div>
              </div>

              <div className="info-card">
                <div className="icon-circle">👥</div>
                <div className="info-content">
                  <div className="info-label">Riwayat Keturunan Diabetes</div>
                  <select
                    className="value-plain select-plain"
                    name="diabetesPedigree"
                    value={formData.diabetesPedigree}
                    onChange={handleInputChange}
                  >
                    <option value="0">Tidak ada riwayat (0,0)</option>
                    <option value="0.1">Satu generasi (0,1)</option>
                    <option value="0.2">Dua generasi (0,2)</option>
                    <option value="0.3">Tiga generasi (0,3)</option>
                    <option value="0.4">Empat generasi (0,4)</option>
                    <option value="0.5">Lima generasi (0,5)</option>
                  </select>
                </div>
              </div>

              <div className="info-card">
                <div className="icon-circle">👶</div>
                <div className="info-content">
                  <div className="info-label">Umur Pasien</div>
                  <input
                    className="value-plain"
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    min="1"
                    max="120"
                  />
                </div>
              </div>
            </div>

            {/* Right column - BMI + actions */}
            <div className="col-right">
              <div className="bmi-panel">
                <div className="bmi-header-row">
                  <div className="bmi-title">Indeks Massa Tubuh (BMI)</div>
                  <div
                    className="bmi-chip"
                    style={{ color: bmiInfo.color, borderColor: bmiInfo.color }}
                  >
                    {bmiInfo.category}
                  </div>
                </div>

                <div className="bmi-row">
                  <div className="bmi-field">
                    <label>Berat Badan (kg)</label>
                    <input
                      type="number"
                      name="weight"
                      value={formData.weight}
                      onChange={handleInputChange}
                      min="20"
                      max="300"
                    />
                  </div>
                  <div
                    className="bmi-badge"
                    style={{ background: bmiInfo.color }}
                  >
                    {bmi}
                  </div>
                </div>

                <div className="bmi-row">
                  <div className="bmi-field">
                    <label>Tinggi (cm)</label>
                    <input
                      type="number"
                      name="height"
                      value={formData.height}
                      onChange={handleInputChange}
                      min="100"
                      max="250"
                    />
                  </div>
                  <div className="bmi-unit">kg/m²</div>
                </div>
              </div>

              <div className="progress-box">
                <div className="progress-label">Progress Form</div>
                <div className="progress-value">{progress}%</div>
                <div className="progress-track">
                  <div
                    className="progress-thumb"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>

              <button
                type="submit"
                className={`cta-button ${isSubmitting ? "loading" : ""}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Memproses..." : "KIRIM DATA"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default PatientFormPage;
