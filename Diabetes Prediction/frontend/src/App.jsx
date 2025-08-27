import { useState } from "react";

export default function App() {
  const [formData, setFormData] = useState({
    Pregnancies: "",
    Glucose: "",
    BloodPressure: "",
    SkinThickness: "",
    Insulin: "",
    BMI: "",
    DiabetesPedigreeFunction: "",
    Age: "",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    const numericData = Object.fromEntries(
      Object.entries(formData).map(([k, v]) => [k, Number(v)])
    );

    try {
      const response = await fetch("http://localhost:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(numericData),
      });

      const data = await response.json();
      setResult(data.prediction === 1 ? "Diabetic" : "Not Diabetic");
    } catch (error) {
      setResult("Error connecting to backend");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="w-full max-w-2xl bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-2xl font-bold mb-6 text-center text-indigo-600">
          Diabetes Prediction
        </h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
          {Object.keys(formData).map((field) => (
            <div key={field} className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 mb-1">
                {field}
              </label>
              <input
                type="number"
                name={field}
                value={formData[field]}
                onChange={handleChange}
                placeholder={`Enter ${field}`}
                className="p-2 border rounded-lg focus:ring focus:ring-indigo-300"
                required
              />
            </div>
          ))}

          <div className="col-span-2 flex justify-center mt-4">
            <button
              type="submit"
              disabled={loading}
              className="cursor-pointer px-6 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
            >
              {loading ? "Predicting..." : "Predict"}
            </button>
          </div>
        </form>

        {result && (
          <div className="mt-6 text-center">
            <p
              className={`text-lg font-semibold ${
                result === "Diabetic" ? "text-red-500" : "text-green-500"
              }`}
            >
              Result: {result}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
