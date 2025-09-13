import React from 'react';

const stats = [
  { id: 'rainfall', icon: '💧', value: '1,200mm', label: 'Annual Rainfall', sub: 'Average in your region' },
  { id: 'groundwater', icon: '📈', value: '15.2m', label: 'Groundwater Depth', sub: 'Below ground level' },
  { id: 'households', icon: '🏠', value: '45,000+', label: 'Households Covered', sub: 'Across India' },
  { id: 'collection', icon: '📍', value: '2.4L litres', label: 'Collection Potential', sub: 'Per 100m² roof' },
];

export default function KeyStatistics() {
  return (
    <section className="py-16 bg-gradient-to-br from-teal-50 via-white to-teal-50" aria-labelledby="key-stats-heading">
      <div className="max-w-7xl mx-auto px-6">
        <h2 id="key-stats-heading" className="text-3xl md:text-4xl font-bold text-slate-800 text-center mb-12">Key Statistics</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map(s => (
            <div key={s.id} className="rounded-xl bg-white shadow-sm border border-slate-100 p-8 flex flex-col items-center text-center hover:shadow-md transition-shadow" role="group" aria-label={s.label}>
              <div className="text-4xl mb-4 select-none" aria-hidden="true">{s.icon}</div>
              <p className="text-2xl font-semibold tracking-tight text-slate-800">{s.value}</p>
              <p className="mt-2 font-medium text-slate-700">{s.label}</p>
              <p className="text-sm text-slate-500 mt-1">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
