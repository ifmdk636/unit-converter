import { useState } from "react";

const UNITS = [
  "Meter (m)",
  "Kilometer (km)",
  "Centimeter (cm)",
  "Millimeter (mm)",
  "Mile (mi)",
  "Yard (yd)",
  "Foot (ft)",
  "Inch (in)",
];

const TO_METER = {
  "Meter (m)": 1,
  "Kilometer (km)": 1000,
  "Centimeter (cm)": 0.01,
  "Millimeter (mm)": 0.001,
  "Mile (mi)": 1609.344,
  "Yard (yd)": 0.9144,
  "Foot (ft)": 0.3048,
  "Inch (in)": 0.0254,
};

function shortUnit(u) {
  const m = u.match(/\(([^)]+)\)/);
  return m ? m[1] : u;
}

function formatResult(n) {
  if (Math.abs(n) >= 0.001 && Math.abs(n) < 1e7)
    return parseFloat(n.toFixed(6)).toString();
  return n.toExponential(4);
}

function convert(val, from, to) {
  return (val * TO_METER[from]) / TO_METER[to];
}

export default function LengthConverter({ onBack }) {
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState(UNITS[0]);
  const [toUnit, setToUnit] = useState(UNITS[2]);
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
          Konversi Panjang
        </h1>
        <p className="text-sm text-gray-400 mb-5">
          Meter, kilometer, kaki, inci, dan lainnya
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
          <span className="text-lg">📏</span>
          <span className="text-sm font-medium text-indigo-600 border-b-2 border-indigo-500 pb-0.5">
            Panjang
          </span>
        </div>

        {result ? (
          /* Result State */
          <div>
            <p className="text-sm text-gray-400 mb-2">Hasil kalkulasi Anda</p>
            <p className="text-4xl font-semibold text-gray-900 tracking-tight mb-7 leading-tight">
              {result.val} {shortUnit(result.from)} ={" "}
              <span className="text-indigo-600">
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
                placeholder="Contoh: 20"
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1.5">
                Unit asal
              </label>
              <select
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-400"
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
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-400"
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
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg py-2.5 text-sm font-medium transition-colors"
            >
              Konversi
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
