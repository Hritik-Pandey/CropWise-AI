import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-green-900 to-green-700 backdrop-blur-md text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold tracking-wide">
          🌾 CropWise AI
        </h1>

        <div className="space-x-6 hidden md:flex">
          <Link to="/" className="hover:text-green-300 transition">
            Home
          </Link>
          <Link to="/dashboard" className="hover:text-green-300 transition">
            Dashboard
          </Link>
          <Link to="/about" className="hover:text-green-300 transition">
            About
          </Link>
        </div>
      </div>
    </nav>
  );
}