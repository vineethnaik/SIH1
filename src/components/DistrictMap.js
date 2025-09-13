import React, { useEffect, useState } from 'react';
import { ComposableMap, Geographies, Geography } from 'react-simple-maps';
import MapTooltip from './MapTooltip';

/*
  Full India district TopoJSON can be large (2–4MB). For production, host a simplified version.
  Below we construct a URL pattern per state code; replace with your own CDN or local assets if needed.
*/

const DISTRICT_TOPO_URL = (stateCode) => `https://raw.githubusercontent.com/akshaiabraham/india-districts-topojson/master/states/${stateCode}.json`;

const fallbackFill = '#d3d9e2';

const DistrictMap = ({ stateRecord, onBack, statusColorLookup }) => {
  const [topoData, setTopoData] = useState(null);
  const [error, setError] = useState(null);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        setError(null);
        setTopoData(null);
        const code = (stateRecord?.id || '').split('-')[1]; // e.g., IN-RJ -> RJ
        const url = DISTRICT_TOPO_URL(code);
        const res = await fetch(url);
        if (!res.ok) throw new Error(`Failed to load districts (${res.status})`);
        const json = await res.json();
        if (active) setTopoData(json);
      } catch (e) {
        if (active) setError(e.message);
      }
    };
    if (stateRecord) load();
    return () => { active = false; };
  }, [stateRecord]);

  if (!stateRecord) return null;

  return (
    <div className="relative" aria-live="polite">
      <div className="flex items-center justify-between mb-2">
        <button onClick={onBack} className="text-xs px-2 py-1 rounded-md bg-slate-200 hover:bg-slate-300 font-medium">← Back</button>
        <h4 className="text-sm font-semibold text-slate-700">{stateRecord.name} Districts</h4>
        <div className="w-14" />
      </div>
      {error && (
        <div className="p-4 text-center text-xs text-red-700 bg-red-50 rounded-md">{error}</div>
      )}
      {!error && !topoData && (
        <div className="animate-pulse h-72 w-full rounded-md bg-slate-100" />
      )}
      {topoData && (
        <ComposableMap projection="geoMercator" projectionConfig={{ scale: 1800 }} width={420} height={460} style={{ width: '100%', height: 'auto' }}>
          <Geographies geography={topoData}>
            {({ geographies }) => geographies.map(geo => {
              const name = geo.properties?.district || geo.properties?.dtname || 'District';
              const status = stateRecord.status; // inherit parent state status; extend with district-level data as needed
              const fill = statusColorLookup[status] || fallbackFill;
              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  tabIndex={0}
                  role="button"
                  aria-label={`${name} RWH status ${status}`}
                  className="cursor-pointer outline-none transition-colors duration-300 stroke-[0.25] stroke-slate-400 focus:stroke-slate-600"
                  onMouseEnter={evt => {
                    const rect = evt.currentTarget.getBoundingClientRect();
                    setHovered({ name, status, x: rect.x + rect.width/2, y: rect.y + window.scrollY + rect.height/2 });
                  }}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    default: { outline:'none', fill },
                    hover: { outline:'none', fill, filter:'brightness(1.1)' },
                    pressed: { outline:'none', fill, filter:'brightness(.95)' }
                  }}
                />
              );
            })}
          </Geographies>
        </ComposableMap>
      )}
      {hovered && <MapTooltip {...hovered} />}
    </div>
  );
};

export default DistrictMap;
