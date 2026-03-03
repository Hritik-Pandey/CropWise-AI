import CropForm from "../components/CropForm";

export default function Dashboard() {
  return (
    <div className="flex items-center justify-center px-6 py-16">
      <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-3xl p-8 w-full max-w-6xl hover:shadow-green-200 transition-all duration-500">
        <h2 className="text-4xl font-extrabold text-center text-green-800 mb-10 tracking-wide">
          🌱 AI Crop Prediction Dashboard
        </h2>

        <CropForm />
      </div>
    </div>
  );
}