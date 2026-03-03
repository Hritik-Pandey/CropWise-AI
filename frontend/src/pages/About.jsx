export default function About() {
  return (
    <div className="flex items-center justify-center px-6 py-20">
      <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-3xl p-10 max-w-4xl text-center">
        <h2 className="text-3xl font-bold text-green-800 mb-6">
          About CropWise AI
        </h2>

        <p className="text-gray-600 mb-4 leading-relaxed">
          CropWise AI is an intelligent crop recommendation platform built
          using machine learning techniques. It analyzes soil nutrients,
          climate conditions, and rainfall data to suggest the top three
          suitable crops with confidence scores.
        </p>

        <p className="text-gray-600 leading-relaxed">
          Built using React, Tailwind CSS, Flask, and a Random Forest model,
          this project demonstrates full-stack AI integration for real-world
          agricultural decision support systems.
        </p>
      </div>
    </div>
  );
}