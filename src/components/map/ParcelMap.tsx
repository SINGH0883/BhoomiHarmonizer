import React, { useState, useEffect, useRef } from 'react';
import { Layers, Eye, EyeOff, MapPin, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import { Parcel } from '../../types';

export interface ParcelMapProps {
  parcel: Parcel;
  neighborParcels?: Parcel[];
  height?: string;
  showCompareMode?: boolean;
}

export const ParcelMap: React.FC<ParcelMapProps> = ({
  parcel,
  neighborParcels = [],
  height = '480px',
  showCompareMode = false,
}) => {
  const [baseLayer, setBaseLayer] = useState<'satellite' | 'streets'>('satellite');
  const [activeLayers, setActiveLayers] = useState({
    cadastral: true,
    droneOri: true,
    buildings: true,
    neighbors: true,
    gnssPillars: true,
  });
  const [sliderPosition, setSliderPosition] = useState(50); // 0 to 100
  const [zoom, setZoom] = useState(17);
  const containerRef = useRef<HTMLDivElement>(null);

  const toggleLayer = (layer: keyof typeof activeLayers) => {
    setActiveLayers(prev => ({ ...prev, [layer]: !prev[layer] }));
  };

  const centerLat = parcel.coordinates[0]?.[0] || 26.8467;
  const centerLng = parcel.coordinates[0]?.[1] || 80.9462;

  // Convert coords to relative SVG points
  const pointsToSvg = (coords: [number, number][], scale = 120000, offsetX = 0, offsetY = 0) => {
    return coords
      .map(([lat, lng]) => {
        const x = 200 + (lng - centerLng) * scale + offsetX;
        const y = 200 - (lat - centerLat) * scale + offsetY;
        return `${x},${y}`;
      })
      .join(' ');
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full rounded-[var(--radius)] overflow-hidden border border-border bg-surface-2 select-none group"
      style={{ height }}
    >
      {/* Background Imagery Canvas Simulation */}
      <div className="absolute inset-0 overflow-hidden">
        {baseLayer === 'satellite' ? (
          <div
            className="w-full h-full bg-cover bg-center transition-all duration-300 filter brightness-95"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1600&auto=format&fit=crop&q=80')`,
              transform: `scale(${zoom / 16})`,
            }}
          />
        ) : (
          <div
            className="w-full h-full bg-[#E5E3DF] flex items-center justify-center transition-all duration-300"
            style={{
              backgroundImage: `radial-gradient(#d1cfcb 1px, transparent 1px)`,
              backgroundSize: '20px 20px',
              transform: `scale(${zoom / 16})`,
            }}
          >
            {/* Street Grid Lines */}
            <svg className="w-full h-full opacity-40">
              <line x1="0" y1="240" x2="1000" y2="240" stroke="#FFFFFF" strokeWidth="8" />
              <line x1="300" y1="0" x2="300" y2="800" stroke="#FFFFFF" strokeWidth="6" />
              <line x1="600" y1="0" x2="600" y2="800" stroke="#FFFFFF" strokeWidth="6" />
              <line x1="0" y1="420" x2="1000" y2="420" stroke="#FED7AA" strokeWidth="12" />
            </svg>
          </div>
        )}

        {/* Dynamic Vector GIS Overlay */}
        <svg
          viewBox="0 0 400 400"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <defs>
            {/* Pattern for overlap conflict */}
            <pattern id="diagonalHatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="8" stroke="var(--danger)" strokeWidth="2.5" />
            </pattern>
          </defs>

          {/* Neighbor Parcels */}
          {activeLayers.neighbors &&
            neighborParcels.map((n, idx) => (
              <polygon
                key={n.ulpin || idx}
                points={pointsToSvg(n.coordinates, 100000, (idx - 1) * 35, (idx % 2 ? 35 : -35))}
                fill="rgba(255, 255, 255, 0.15)"
                stroke="rgba(255, 255, 255, 0.45)"
                strokeWidth="1.5"
                strokeDasharray="3,3"
              />
            ))}

          {/* Drone Measured Boundary (Green/Teal) */}
          {activeLayers.droneOri && parcel.droneCoordinates && (
            <polygon
              points={pointsToSvg(parcel.droneCoordinates, 100000)}
              fill="rgba(15, 118, 110, 0.25)"
              stroke="var(--accent)"
              strokeWidth="2.5"
            />
          )}

          {/* Cadastral Revenue Boundary (Amber/Blue) */}
          {activeLayers.cadastral && (
            <polygon
              points={pointsToSvg(parcel.coordinates, 100000)}
              fill="rgba(29, 78, 216, 0.15)"
              stroke="#1D4ED8"
              strokeWidth="2"
              strokeDasharray="4,2"
            />
          )}

          {/* Conflict Overlap Zone if exists */}
          {parcel.overlapCoordinates && (
            <polygon
              points={pointsToSvg(parcel.overlapCoordinates, 100000, 10, -10)}
              fill="url(#diagonalHatch)"
              stroke="var(--danger)"
              strokeWidth="2"
            />
          )}

          {/* Extracted Building Footprints */}
          {activeLayers.buildings && (
            <rect
              x="170"
              y="170"
              width="45"
              height="35"
              rx="2"
              fill="rgba(245, 158, 11, 0.4)"
              stroke="var(--warn)"
              strokeWidth="1.5"
            />
          )}

          {/* Survey GNSS Geo-Pillars */}
          {activeLayers.gnssPillars && (
            <>
              <circle cx="140" cy="140" r="4" fill="var(--ok)" stroke="#FFFFFF" strokeWidth="1.5" />
              <circle cx="260" cy="140" r="4" fill="var(--ok)" stroke="#FFFFFF" strokeWidth="1.5" />
              <circle cx="260" cy="260" r="4" fill="var(--ok)" stroke="#FFFFFF" strokeWidth="1.5" />
              <circle cx="140" cy="260" r="4" fill="var(--ok)" stroke="#FFFFFF" strokeWidth="1.5" />
            </>
          )}
        </svg>
      </div>

      {/* Top Floating Controls */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-20">
        {/* Layer Toggle Chips */}
        <div className="flex items-center gap-1.5 flex-wrap pointer-events-auto bg-surface/90 backdrop-blur-md p-1.5 rounded-[var(--radius)] border border-border shadow-sm">
          <button
            onClick={() => setBaseLayer(baseLayer === 'satellite' ? 'streets' : 'satellite')}
            className="px-2.5 py-1 text-xs font-medium rounded-[var(--radius-sm)] border border-border bg-surface hover:bg-surface-2 text-text transition-colors flex items-center gap-1.5"
          >
            <Layers className="w-3.5 h-3.5 text-accent" />
            <span>{baseLayer === 'satellite' ? 'Satellite Base' : 'Road Map Base'}</span>
          </button>

          <div className="h-4 w-[1px] bg-border mx-0.5" />

          <button
            onClick={() => toggleLayer('cadastral')}
            className={`px-2 py-1 text-xs font-medium rounded-[var(--radius-sm)] border transition-colors flex items-center gap-1 ${
              activeLayers.cadastral
                ? 'bg-info-soft text-info border-info/30'
                : 'bg-surface text-text-muted border-border'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-info" />
            Cadastral (1:4000)
          </button>

          <button
            onClick={() => toggleLayer('droneOri')}
            className={`px-2 py-1 text-xs font-medium rounded-[var(--radius-sm)] border transition-colors flex items-center gap-1 ${
              activeLayers.droneOri
                ? 'bg-accent-soft text-accent border-accent/30'
                : 'bg-surface text-text-muted border-border'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-accent" />
            Drone 5cm ORI
          </button>

          <button
            onClick={() => toggleLayer('buildings')}
            className={`px-2 py-1 text-xs font-medium rounded-[var(--radius-sm)] border transition-colors flex items-center gap-1 ${
              activeLayers.buildings
                ? 'bg-warn-soft text-warn border-warn/30'
                : 'bg-surface text-text-muted border-border'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-warn" />
            Structures
          </button>
        </div>

        {/* Quick Zoom & Coordinates HUD */}
        <div className="flex items-center gap-1.5 pointer-events-auto bg-surface/90 backdrop-blur-md px-2.5 py-1.5 rounded-[var(--radius)] border border-border text-xs font-mono shadow-sm">
          <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
          <span className="text-text">
            {centerLat.toFixed(5)}° N, {centerLng.toFixed(5)}° E
          </span>
        </div>
      </div>

      {/* Floating Zoom Controls Bottom-Right */}
      <div className="absolute bottom-3 right-3 flex flex-col gap-1.5 pointer-events-auto z-20">
        <button
          onClick={() => setZoom(prev => Math.min(prev + 1, 20))}
          className="p-2 bg-surface hover:bg-surface-2 text-text rounded-[var(--radius-sm)] border border-border shadow-sm transition-colors"
          title="Zoom In"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={() => setZoom(prev => Math.max(prev - 1, 14))}
          className="p-2 bg-surface hover:bg-surface-2 text-text rounded-[var(--radius-sm)] border border-border shadow-sm transition-colors"
          title="Zoom Out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
      </div>

      {/* Map Legend Overlay Bottom-Left */}
      <div className="absolute bottom-3 left-3 bg-surface/90 backdrop-blur-md p-2 rounded-[var(--radius-sm)] border border-border text-[11px] space-y-1 shadow-sm pointer-events-auto">
        <div className="flex items-center gap-2">
          <span className="w-3 h-0.5 border-b-2 border-dashed border-info inline-block" />
          <span className="text-text-muted">Recorded Cadastral Boundary</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-0.5 bg-accent inline-block" />
          <span className="text-text-muted">High-Res Drone Ortho Polygon</span>
        </div>
        {parcel.status === 'conflict' && (
          <div className="flex items-center gap-2 text-danger">
            <span className="w-3 h-2 bg-danger-soft border border-danger inline-block" />
            <span className="font-semibold">Anomaly Overlap Zone</span>
          </div>
        )}
      </div>
    </div>
  );
};
