import { useState } from "react";
import LengthConverter from "../uc/length/length";
import WeightConverter from "../uc/weigth/weigth";
import TemperatureConverter from "../uc/temperature/temp";

export default function Home() {
  const [page, setPage] = useState("home");

  if (page === "length")
    return <LengthConverter onBack={() => setPage("home")} />;
  if (page === "weight")
    return <WeightConverter onBack={() => setPage("home")} />;
  if (page === "temperature")
    return <TemperatureConverter onBack={() => setPage("home")} />;

  const categories = [
    {
      key: "length",
      icon: "📏",
      title: "Panjang",
      desc: "m, km, ft, in, mi...",
      accent: "hover:border-indigo-400 hover:bg-indigo-50",
    },
    {
      key: "weight",
      icon: "⚖️",
      title: "Berat",
      desc: "kg, lb, oz, g, t...",
      accent: "hover:border-emerald-400 hover:bg-emerald-50",
    },
    {
      key: "temperature",
      icon: "🌡️",
      title: "Suhu",
      desc: "°C, °F, K",
      accent: "hover:border-rose-400 hover:bg-rose-50",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 w-full max-w-md">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">
            Unit Converter
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Pilih kategori konversi di bawah ini
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setPage(cat.key)}
              className={`flex flex-col items-center p-4 rounded-xl border border-gray-200 bg-gray-50 cursor-pointer transition-all ${cat.accent}`}
            >
              <span className="text-3xl mb-2">{cat.icon}</span>
              <span className="text-sm font-medium text-gray-800">
                {cat.title}
              </span>
              <span className="text-xs text-gray-400 mt-0.5 text-center">
                {cat.desc}
              </span>
            </button>
          ))}
        </div>

        {/* Footer note */}
        <p className="text-xs text-gray-300 text-center">
          Konversi cepat, akurat, dan mudah digunakan.
        </p>
      </div>
    </div>
  );
}
