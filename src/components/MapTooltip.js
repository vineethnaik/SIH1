import React from 'react';

const statusLabels = {
  implemented: 'Done',
  feasible: 'Can Be Done',
  needed: 'To Be Done'
};

const MapTooltip = ({ name, status, x, y }) => {
  return (
    <div
      className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-full px-3 py-2 rounded-md shadow-md bg-white border border-slate-200 text-xs font-medium text-slate-700"
      style={{ left: x, top: y - 14 }}
      role="status"
    >
      <div className="font-semibold text-slate-800 mb-0.5">{name}</div>
      <div className="flex items-center gap-1">
        <span className={`inline-block w-2 h-2 rounded-full bg-rwh-${status}`}></span>
        {statusLabels[status]}
      </div>
    </div>
  );
};

export default MapTooltip;
