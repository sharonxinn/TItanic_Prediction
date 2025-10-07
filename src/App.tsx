import { useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import "./index.css";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function App() {
  const [formData, setFormData] = useState({
    age: "",
    sex: "",
    pclass: "",
    fare: "",
  });
  const [prediction, setPrediction] = useState<string | null>(null);
  const [chartData, setChartData] = useState<any>(null);
  const [darkMode, setDarkMode] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { age, sex, pclass, fare } = formData;
    let prob = 0.5;
    if (sex === "female") prob += 0.3;
    if (pclass === "1") prob += 0.2;
    if (pclass === "3") prob -= 0.2;
    const ageNum = Number(age);
    if (age && ageNum > 50) prob -= 0.1;
    const fareNum = Number(fare);
    if (fare && fareNum > 50) prob += 0.1;
    prob = Math.min(Math.max(prob, 0), 1);
    const survived = prob > 0.5;
    setPrediction(survived ? "Survived" : "Did Not Survive");
    setChartData({
      labels: ["Survival Probability", "Death Probability"],
      datasets: [
        {
          label: "Prediction Confidence (%)",
          data: [prob * 100, (1 - prob) * 100],
          backgroundColor: survived
            ? ["#34D399", "#F87171"]
            : ["#60A5FA", "#EF4444"],
          borderRadius: 10,
        },
      ],
    });
  };
  return (
    <div className={darkMode ? "modern-bg-dark" : "modern-bg"}>
      <div className="modern-toggle">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={darkMode ? "modern-btn-dark" : "modern-btn"}
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>
      <div className="modern-center">
        <div className="modern-card">
          <h1 className="modern-title">Titanic Survival Predictor</h1>
          <p className="modern-desc">
            Enter your details to estimate your chance of survival aboard the Titanic.
          </p>
          <form onSubmit={handleSubmit} className="modern-form">
            <label>
              Age
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder="Enter your age"
                required
              />
            </label>
            <label>
              Sex
              <select
                name="sex"
                value={formData.sex}
                onChange={handleChange}
                required
              >
                <option value="">Select your gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </label>
            <label>
              Passenger Class
              <select
                name="pclass"
                value={formData.pclass}
                onChange={handleChange}
                required
              >
                <option value="">Select class</option>
                <option value="1">1st Class</option>
                <option value="2">2nd Class</option>
                <option value="3">3rd Class</option>
              </select>
            </label>
            <label>
              Fare (USD)
              <input
                type="number"
                name="fare"
                value={formData.fare}
                onChange={handleChange}
                placeholder="Enter ticket fare"
                required
              />
            </label>
            <button type="submit" className="modern-submit">
              Predict Survival
            </button>
          </form>
          {prediction && (
            <div className="modern-result">
              <h2>Prediction Result</h2>
              <p
                className={
                  prediction === "Survived"
                    ? "modern-survived"
                    : "modern-not-survived"
                }
              >
                {prediction}
              </p>
            </div>
          )}
          {chartData && (
            <div className="modern-chart">
              <Bar
                data={chartData}
                options={{
                  responsive: true,
                  plugins: {
                    legend: {
                      position: "top",
                      labels: {
                        color: darkMode ? "#E5E7EB" : "#111827",
                      },
                    },
                    title: {
                      display: true,
                      text: "Prediction Confidence",
                      color: darkMode ? "#E5E7EB" : "#111827",
                    },
                  },
                  scales: {
                    x: {
                      ticks: { color: darkMode ? "#D1D5DB" : "#374151" },
                    },
                    y: {
                      beginAtZero: true,
                      max: 100,
                      ticks: { color: darkMode ? "#D1D5DB" : "#374151" },
                    },
                  },
                }}
              />
            </div>
          )}
        </div>
        <footer className="modern-footer">
          Built with <span className="modern-heart">❤️</span> by Rui Xin • Powered by React + Chart.js
        </footer>
      </div>
    </div>
  );
}