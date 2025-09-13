import React, { useState } from 'react';

export default function FeasibilityCheck() {
  const [roofArea, setRoofArea] = useState('');
  const [rainfall, setRainfall] = useState('1200');
  const [runoffCoeff, setRunoffCoeff] = useState('0.8');
  const [result, setResult] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    const A = parseFloat(roofArea);
    const R = parseFloat(rainfall);
    const C = parseFloat(runoffCoeff);
    if (isNaN(A) || isNaN(R) || isNaN(C) || A <= 0 || R <= 0 || C <= 0) {
      setResult({ error: 'Please enter valid positive numbers.' });
      return;
    }
    const volume = A * R * C; // 1 mm over 1 m² = 1 litre
    setResult({ volume });
  }

  return (
    <section className="py-20 bg-gradient-to-b from-teal-50/60 to-white" aria-labelledby="feasibility-heading">
      <div className="max-w-4xl mx-auto px-6">
        <h2 id="feasibility-heading" className="text-3xl md:text-4xl font-bold text-slate-800 text-center mb-12">Quick Feasibility Check</h2>
        <div className="bg-white/70 backdrop-blur rounded-2xl border border-slate-100 shadow-sm p-8">
          <form onSubmit={handleSubmit} className="grid gap-6 md:grid-cols-2" aria-describedby="calc-desc">
            <p id="calc-desc" className="sr-only">Calculate potential annual rainwater harvesting volume.</p>
            <div className="flex flex-col">
              <label htmlFor="roofArea" className="font-medium text-slate-700 mb-1">Roof Area (m²)</label>
              <input id="roofArea" type="number" min="1" step="0.1" value={roofArea} onChange={e=>setRoofArea(e.target.value)} required className="input-field" placeholder="e.g. 120" />
            </div>
            <div className="flex flex-col">
              <label htmlFor="rainfall" className="font-medium text-slate-700 mb-1">Annual Rainfall (mm)</label>
              <input id="rainfall" type="number" min="1" step="1" value={rainfall} onChange={e=>setRainfall(e.target.value)} required className="input-field" />
            </div>
            <div className="flex flex-col">
              <label htmlFor="runoffCoeff" className="font-medium text-slate-700 mb-1">Runoff Coefficient</label>
              <input id="runoffCoeff" type="number" min="0.1" max="1" step="0.05" value={runoffCoeff} onChange={e=>setRunoffCoeff(e.target.value)} required className="input-field" />
              <span className="text-xs text-slate-500 mt-1">Typical: Concrete 0.8, Tile 0.75, Metal 0.9</span>
            </div>
            <div className="flex flex-col justify-end">
              <button type="submit" className="mt-2 inline-flex items-center justify-center rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3 shadow focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-colors">Calculate</button>
            </div>
          </form>
          {result && (
            <div className="mt-8" role="status" aria-live="polite">
              {result.error ? (
                <p className="text-red-600 font-medium">{result.error}</p>
              ) : (
                <p className="text-slate-700">Estimated Annual Harvestable Volume: <span className="font-semibold text-teal-700">{result.volume.toLocaleString()} litres</span></p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
