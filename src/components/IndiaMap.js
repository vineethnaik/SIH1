import React, { useState, useMemo, useEffect, useRef } from 'react';
import { ComposableMap, Geographies, Geography } from 'react-simple-maps';
import data from '../data/rwhStatus.json';
import MapTooltip from './MapTooltip';
import MapDetailsModal from './MapDetailsModal';
import DistrictMap from './DistrictMap';

// Lightweight TopoJSON URL for India states (can be swapped for higher detail if needed)
const INDIA_TOPO = "https://raw.githubusercontent.com/deldersveld/topojson/master/countries/india/india-states.json";

// Explicit fill colors (mirroring tailwind theme extension) to avoid relying on fill-* utilities
const fillColors = {
  implemented: '#0c9151',
  feasible: '#e6b800',
  needed: '#d93025'
};

const IndiaMap = () => {
  const [hovered, setHovered] = useState(null); // { name, status, x, y }
  const [selected, setSelected] = useState(null); // full record
  const [drillState, setDrillState] = useState(null); // state record for district view
  const [legendOpen, setLegendOpen] = useState(true);
  const geoRefs = useRef([]);

  const [topoReady, setTopoReady] = useState(true); // optimistic; react-simple-maps fetches internally
  const [topoError, setTopoError] = useState(null);

  // We pre-flight fetch to know if it 404s / network error for a nicer fallback
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch(INDIA_TOPO, { cache: 'force-cache' });
        if (!res.ok) throw new Error(`Map data request failed (${res.status})`);
        await res.json();
        if (active) setTopoReady(true);
      } catch (e) {
        if (active) { setTopoReady(false); setTopoError(e.message); }
      }
    })();
    return () => { active = false; };
  }, []);

  const statusByName = useMemo(() => {
    const map = new Map();
    data.forEach(d => map.set(d.name, d));
    return map;
  }, []);

  return (
    <div className="relative w-full max-w-[480px] mx-auto" aria-live="polite">
      <div className="shadow-card rounded-xl bg-white p-3">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-sm font-semibold text-slate-700">{drillState ? `${drillState.name} (State)` : 'RWH Implementation Status'}</h4>
          <div className="flex items-center gap-2">
            <button onClick={()=>setLegendOpen(o=>!o)} className="text-[10px] px-2 py-1 rounded-md bg-slate-200 hover:bg-slate-300 font-medium" aria-expanded={legendOpen} aria-controls="map-legend">{legendOpen ? 'Hide' : 'Show'} Legend</button>
          </div>
        </div>
        {legendOpen && (
          <div id="map-legend" className="flex gap-4 text-[11px] leading-tight mb-2" role="group" aria-label="Legend">
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-rwh-implemented"/> Done</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-rwh-feasible"/> Can Be Done</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-rwh-needed"/> To Be Done</span>
          </div>
        )}
        {drillState && (
          <div className="mb-2 flex justify-between items-center">
            <button onClick={()=>setDrillState(null)} className="text-xs px-2 py-1 rounded-md bg-slate-200 hover:bg-slate-300 font-medium">← Back to India</button>
            <span className="text-[10px] text-slate-500">District view</span>
          </div>
        )}
        {drillState && (
          <DistrictMap stateRecord={drillState} onBack={()=>setDrillState(null)} statusColorLookup={{implemented:'#0c9151',feasible:'#e6b800',needed:'#d93025'}} />
        )}
        {!drillState && !topoReady && (
          <div className="p-6 text-center text-sm text-slate-600">
            {topoError ? (
              <>
                <p className="mb-2 font-medium text-slate-700">Map unavailable</p>
                <p className="mb-4">{topoError}</p>
                <button onClick={()=>window.location.reload()} className="px-3 py-2 rounded-md bg-blue-600 text-white text-xs font-medium">Retry</button>
              </>
            ) : (
              <>
                <div className="animate-pulse h-64 w-full rounded-md bg-slate-100" />
                <p className="mt-3">Loading map…</p>
              </>
            )}
          </div>
        )}
        {!drillState && topoReady && (
        <ComposableMap projection="geoMercator" projectionConfig={{ scale: 850, center: [78.9629, 22.5] }} width={420} height={460} style={{ width: '100%', height: 'auto' }}>
          <Geographies geography={INDIA_TOPO}>
            {({ geographies }) => geographies.map((geo, idx) => {
              const name = geo.properties.st_nm;
              const record = statusByName.get(name);
              const status = record?.status || 'needed';
              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  ref={el => geoRefs.current[idx] = el}
                  tabIndex={0}
                  role="button"
                  aria-label={`${name} RWH status ${status}`}
                  className="cursor-pointer outline-none transition-colors duration-300 stroke-[0.4] stroke-slate-400 focus:stroke-slate-600"
                  onMouseEnter={evt => {
                    const rect = evt.currentTarget.getBoundingClientRect();
                    setHovered({
                      name,
                      status,
                      x: rect.x + rect.width / 2,
                      y: rect.y + window.scrollY + rect.height / 2,
                      record
                    });
                  }}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => {
                    const fullRecord = record || { name, status, id: geo.id || name.toUpperCase() };
                    setSelected(fullRecord);
                    setDrillState(fullRecord); // enter district view
                  }}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      const fullRecord = record || { name, status, id: geo.id || name.toUpperCase() };
                      setSelected(fullRecord);
                      setDrillState(fullRecord);
                    } else if (['ArrowRight','ArrowDown'].includes(e.key)) {
                      e.preventDefault();
                      const next = (idx + 1) % geographies.length;
                      geoRefs.current[next]?.focus();
                    } else if (['ArrowLeft','ArrowUp'].includes(e.key)) {
                      e.preventDefault();
                      const prev = (idx - 1 + geographies.length) % geographies.length;
                      geoRefs.current[prev]?.focus();
                    }
                  }}
                  style={{
                    default: { outline: 'none', fill: fillColors[status] },
                    hover: { filter: 'brightness(1.1)', fill: fillColors[status] },
                    pressed: { filter: 'brightness(.95)', fill: fillColors[status] }
                  }}
                />
              );
            })}
          </Geographies>
        </ComposableMap>
        )}
      </div>
      {hovered && <MapTooltip {...hovered} onClose={() => setHovered(null)} />}
      <MapDetailsModal record={selected} onClose={() => setSelected(null)} />
    </div>
  );
};

export default IndiaMap;
