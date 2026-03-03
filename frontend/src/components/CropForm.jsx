import { useState } from "react";
import { predictCrops } from "../services/api";

export default function CropForm() {
  const [form, setForm] = useState({
    N: "",
    P: "",
    K: "",
    temperature: "",
    humidity: "",
    ph: "",
    rainfall: "",
  });

  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validateInput = () => {
    const ranges = {
      N: [0, 140],
      P: [5, 150],
      K: [5, 205],
      temperature: [0, 50],
      humidity: [10, 100],
      ph: [3.5, 9],
      rainfall: [20, 300],
    };

    for (let key in form) {
      const value = Number(form[key]);
      if (isNaN(value)) return `${key.toUpperCase()} must be a valid number`;

      const [min, max] = ranges[key];
      if (value < min || value > max)
        return `${key.toUpperCase()} must be between ${min} and ${max}`;
    }

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationError = validateInput();
    if (validationError) {
      setError(validationError);
      setResults([]);
      return;
    }

    setLoading(true);
    setError("");
    setResults([]);

    try {
      const formData = Object.fromEntries(
        Object.entries(form).map(([k, v]) => [k, Number(v)])
      );

      const data = await predictCrops(formData);

      if (!data.success) {
        setError(data.error);
      } else {
        setResults(data.top3);
      }
    } catch {
      setError("Backend connection error");
    }

    setLoading(false);
  };

  return (
    <div className="w-full">
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8"
      >
        {Object.keys(form).map((key) => (
          <div key={key} className="flex flex-col">
            <label className="text-sm font-medium text-green-800 mb-1">
              {key.toUpperCase()}
            </label>
            <input
              type="number"
              name={key}
              value={form[key]}
              onChange={handleChange}
              required
              className="border border-green-200 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none transition"
            />
          </div>
        ))}

        <button
          type="submit"
          disabled={loading}
          className="col-span-1 sm:col-span-2 bg-green-700 text-white py-3 rounded-lg hover:bg-green-800 transition font-semibold text-lg"
        >
          {loading ? "⏳ Predicting..." : "Predict Crops"}
        </button>
      </form>

      {loading && (
        <div className="flex justify-center mb-6">
          <div className="animate-spin rounded-full h-10 w-10 border-b-4 border-green-600"></div>
        </div>
      )}

      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6 text-center">
          {error}
        </div>
      )}

      {results.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-green-700 mb-6 text-center">
            Top 3 Recommended Crops
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((item, index) => (
              <div
                key={index}
                className="bg-green-50 p-6 rounded-xl shadow-sm hover:shadow-md transition"
              >
                <div className="flex justify-between mb-3">
                  <span className="font-semibold text-green-800">
                    {index + 1}. {item.crop}
                  </span>
                  <span className="font-bold text-green-700">
                    {item.confidence}%
                  </span>
                </div>

                <div className="w-full bg-green-200 rounded-full h-3">
                  <div
                    className="bg-green-600 h-3 rounded-full transition-all duration-700"
                    style={{ width: `${item.confidence}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

//---------------------------------------------

<div className="bg-red-500 text-white p-10">
  TEST TAILWIND
</div>