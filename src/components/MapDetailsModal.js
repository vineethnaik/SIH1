import React, { useEffect, useRef } from 'react';

const statusLabel = {
  implemented: 'Done',
  feasible: 'Can Be Done',
  needed: 'To Be Done'
};

const MapDetailsModal = ({ record, onClose }) => {
  const dialogRef = useRef(null);
  useEffect(() => {
    if (record && dialogRef.current) {
      dialogRef.current.focus();
    }
  }, [record]);

  if (!record) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 bg-black/30" role="dialog" aria-modal="true" aria-label={`${record.name} details`}>
      <div ref={dialogRef} tabIndex={-1} className="bg-white rounded-xl shadow-xl w-full max-w-md mx-4 outline-none">
        <div className="flex items-center justify-between border-b px-5 py-3">
          <h3 className="text-lg font-semibold text-slate-800">{record.name}</h3>
          <button onClick={onClose} aria-label="Close details" className="text-slate-500 hover:text-slate-800 text-xl leading-none px-1">×</button>
        </div>
        <div className="p-5 space-y-4 text-sm text-slate-700">
          <div className="flex items-center gap-2"><span className={`w-3 h-3 rounded-full bg-rwh-${record.status}`}></span><span className="font-medium">Status:</span> {statusLabel[record.status]}</div>
          {record.rainfall_mm && <div><span className="font-medium">Avg Annual Rainfall:</span> {record.rainfall_mm} mm</div>}
          {record.aquifer && <div><span className="font-medium">Aquifer Type:</span> {record.aquifer}</div>}
          {record.suggested_structures && <div><span className="font-medium">Suggested Structures:</span> {record.suggested_structures.join(', ')}</div>}
          {record.notes && <div className="text-slate-600">{record.notes}</div>}
        </div>
        <div className="px-5 py-4 bg-slate-50 border-t flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 rounded-md text-sm font-medium bg-white border border-slate-300 hover:bg-slate-100">Close</button>
          <button className="px-4 py-2 rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">View Full Report</button>
        </div>
      </div>
    </div>
  );
};

export default MapDetailsModal;
