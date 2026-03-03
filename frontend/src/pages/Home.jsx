import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex items-center justify-center text-center px-6 py-20">
      <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-3xl p-10 max-w-3xl">
        <h2 className="text-4xl font-bold text-green-800 mb-6">
          Smart Agricultural Intelligence
        </h2>

        <p className="text-gray-600 mb-8 leading-relaxed">
          CropWise AI uses machine learning to recommend the top 3 crops
          based on soil nutrients, temperature, humidity, pH, and rainfall.
          Make data-driven agricultural decisions with confidence.
        </p>

        <Link
          to="/dashboard"
          className="bg-green-700 text-white px-8 py-3 rounded-lg hover:bg-green-800 transition font-semibold"
        >
          Start Prediction
        </Link>
      </div>
    </div>
  );
}