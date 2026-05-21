import { useState } from "react";

const UNITS = ["Celsius (°C)", "Fahrenheit (°F)", "Kelvin (K)"];

function shortUnit(u) {
  const m = u.match(/\(([^)]+)\)/);
  return m ? m[1] : u;
}

function formatResult(n) {
  return parseFloat(n.toFixed(4)).toString();
}

function convert(val, from, to) {
  // Convert input → Celsius first
  let celsius;
  if (from === "Celsius (°C)") celsius = val;
  else if (from === "Fahrenheit (°F)") celsius = ((val - 32) * 5) / 9;
  else celsius = val - 273.15; // Kelvin

  // Celsius → target
  if (to === "Celsius (°C)") return celsius;
  if (to === "Fahrenheit (°F)") return (celsius * 9) / 5 + 32;
  return celsius + 273.15; // Kelvin
}

export default function TemperatureConverter({ onBack }) {
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState(UNITS[0]);
  const [toUnit, setToUnit] = useState(UNITS[1]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function handleConvert() {
    const val = parseFloat(value);
    if (isNaN(val)) {
      setError("Masukkan angka yang valid.");
      return;
    }
    if (fromUnit === toUnit) {
      setError("Pilih unit yang berbeda.");
      return;
    }
    setResult({
      val,
      from: fromUnit,
      to: toUnit,
      res: convert(val, fromUnit, toUnit),
    });
    setError("");
  }

  function handleReset() {
    setResult(null);
    setValue("");
    setError("");
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 w-full max-w-md">
        {/* Header */}
        <h1 className="text-2xl font-semibold text-gray-900 tracking-tight mb-1">
          Konversi Suhu
        </h1>
        <p className="text-sm text-gray-400 mb-5">
          Celsius, Fahrenheit, dan Kelvin
        </p>

        {/* Back */}
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-sm text-gray-400 hover:text-gray-700 mb-6 transition-colors"
        >
          ← Kembali ke Home
        </button>

        {/* Tab indicator */}
        <div className="flex items-center gap-2 mb-6">
          <span className="text-lg">🌡️</span>
          <span className="text-sm font-medium text-rose-500 border-b-2 border-rose-400 pb-0.5">
            Suhu
          </span>
        </div>

        {result ? (
          /* Result State */
          <div>
            <p className="text-sm text-gray-400 mb-2">Hasil kalkulasi Anda</p>
            <p className="text-4xl font-semibold text-gray-900 tracking-tight mb-7 leading-tight">
              {result.val} {shortUnit(result.from)} ={" "}
              <span className="text-rose-500">
                {formatResult(result.res)} {shortUnit(result.to)}
              </span>
            </p>
            <button
              onClick={handleReset}
              className="px-6 py-2 rounded-lg border border-gray-300 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Reset
            </button>
          </div>
        ) : (
          /* Input State */
          <div className="flex flex-col gap-5">
            <div>
              <label className="block text-xs text-gray-400 mb-1.5">
                Masukkan nilai yang ingin dikonversi
              </label>
              <input
                type="number"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Contoh: 100"
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-rose-300"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1.5">
                Unit asal
              </label>
              <select
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-rose-300"
              >
                {UNITS.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1.5">
                Unit tujuan
              </label>
              <select
                value={toUnit}
                onChange={(e) => setToUnit(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-rose-300"
              >
                {UNITS.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>

            {error && <p className="text-xs text-red-500">{error}</p>}

            <button
              onClick={handleConvert}
              className="w-full bg-rose-500 hover:bg-rose-600 text-white rounded-lg py-2.5 text-sm font-medium transition-colors"
            >
              Konversi
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
