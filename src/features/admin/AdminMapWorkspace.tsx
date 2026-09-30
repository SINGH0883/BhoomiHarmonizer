import React, { useState } from 'react';
import { useApp } from '../../lib/store';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { 
  Layers, 
  Eye, 
  EyeOff, 
  Ruler, 
  Square, 
  Crosshair, 
  Sliders, 
  MapPin, 
  Maximize2, 
  Compass,
  Filter,
  Info
} from 'lucide-react';
import { Parcel } from '../../types';

export const AdminMapWorkspace: React.FC = () => {
  const { parcels } = useApp();
  const [selectedParcel, setSelectedParcel] = useState<Parcel | null>(parcels[0]);
  const [colorBy, setColorBy] = useState<'status' | 'confidence' | 'landUse'>('status');
  const [activeTool, setActiveTool] = useState<'select' | 'measure_distance' | 'measure_area' | 'draw_aoi' | 'snap_gnss'>('select');
  const [measureResult, setMeasureResult] = useState<string | null>(null);

  // Layer Visibility & Opacity Stack
  const [layers, setLayers] = useState({
    satellite: { visible: true, opacity: 100, name: 'High-Res Satellite / Aerial' },
    cadastral: { visible: true, opacity: 85, name: '1:4000 Cadastral Mussavi' },
    droneOri: { visible: true, opacity: 90, name: 'SVAMITVA 5cm Drone Ortho' },
    revenue: { visible: true, opacity: 75, name: 'Revenue Khata Records' },
    municipal: { visible: false, opacity: 70, name: 'Municipal Masterplan 2031' },
    buildings: { visible: true, opacity: 80, name: 'AI Extracted Structures' },
    utilities: { visible: false, opacity: 60, name: 'Roads & Drainage Networks' },
    gnssPoints: { visible: true, opacity: 100, name: 'SOI CORS GNSS Survey Benchmarks' },
  });

  const toggleLayerVis = (key: keyof typeof layers) => {
    setLayers(prev => ({
      ...prev,
      [key]: { ...prev[key], visible: !prev[key].visible },
    }));
  };

  const setLayerOpacity = (key: keyof typeof layers, val: number) => {
    setLayers(prev => ({
      ...prev,
      [key]: { ...prev[key], opacity: val },
    }));
  };

  const handleToolClick = (tool: typeof activeTool) => {
    setActiveTool(tool);
    if (tool === 'measure_distance') {
      setMeasureResult('Measured Baseline: 124.6 meters (±0.05m accuracy)');
    } else if (tool === 'measure_area') {
      setMeasureResult('Polygon Demarcation: 4,720 m² (0.472 ha)');
    } else if (tool === 'snap_gnss') {
      setMeasureResult('Boundary vertices snapped to 4 nearest CORS GCP benchmarks.');
    } else {
      setMeasureResult(null);
    }
  };

  const centerLat = selectedParcel?.coordinates[0]?.[0] || 26.8467;
  const centerLng = selectedParcel?.coordinates[0]?.[1] || 80.9462;

  const pointsToSvg = (coords: [number, number][], scale = 110000, offsetX = 0, offsetY = 0) => {
    return coords
      .map(([lat, lng]) => {
        const x = 300 + (lng - centerLng) * scale + offsetX;
        const y = 250 - (lat - centerLat) * scale + offsetY;
        return `${x},${y}`;
      })
      .join(' ');
  };

  const getParcelColor = (p: Parcel) => {
    if (colorBy === 'status') {
      return p.status === 'verified' ? 'var(--ok)' :
             p.status === 'auto_matched' ? 'var(--info)' :
             p.status === 'needs_review' ? 'var(--warn)' :
             p.status === 'conflict' ? 'var(--danger)' : 'var(--text-muted)';
    } else if (colorBy === 'confidence') {
      return p.confidence >= 0.9 ? 'var(--ok)' : p.confidence >= 0.75 ? 'var(--warn)' : 'var(--danger)';
    } else {
      return p.landUse === 'Residential' ? '#F59E0B' :
             p.landUse === 'Commercial' ? '#8B5CF6' :
             p.landUse === 'Agricultural' ? '#10B981' : '#3B82F6';
    }
  };

  return (
    <div className="space-y-4 max-w-7xl mx-auto pb-12 animate-in fade-in duration-200">
      {/* Top Header & GIS Tools Strip */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-text">GIS Map Workspace & Layer Engine</h1>
          <p className="text-text-muted text-sm mt-0.5">
            Full-featured spatial workbench for multi-source vector overlay, GNSS ground snapping, and geometric inspection.
          </p>
        </div>

        {/* GIS Action Tools (Section 6.7) */}
        <div className="flex items-center gap-1.5 bg-surface border border-border p-1.5 rounded-[var(--radius)] text-xs">
          {[
            { id: 'select', label: 'Select Parcel', icon: <Crosshair className="w-3.5 h-3.5" /> },
            { id: 'measure_distance', label: 'Measure Dist', icon: <Ruler className="w-3.5 h-3.5" /> },
            { id: 'measure_area', label: 'Measure Area', icon: <Square className="w-3.5 h-3.5" /> },
            { id: 'draw_aoi', label: 'Draw AOI', icon: <Compass className="w-3.5 h-3.5" /> },
            { id: 'snap_gnss', label: 'Snap to GNSS', icon: <Crosshair className="w-3.5 h-3.5 text-ok" /> },
          ].map(tool => (
            <button
              key={tool.id}
              onClick={() => handleToolClick(tool.id as any)}
              className={`px-2.5 py-1.5 rounded-[var(--radius-sm)] font-medium transition-colors flex items-center gap-1.5 ${
                activeTool === tool.id
                  ? 'bg-accent text-white shadow-sm'
                  : 'bg-surface hover:bg-surface-2 text-text'
              }`}
            >
              {tool.icon}
              <span className="hidden sm:inline">{tool.label}</span>
            </button>
          ))}
        </div>
      </div>

      {measureResult && (
        <div className="p-2.5 bg-info-soft border border-info/30 text-info text-xs rounded-[var(--radius)] flex items-center justify-between">
          <span className="font-mono font-medium">{measureResult}</span>
          <button onClick={() => setMeasureResult(null)} className="text-[11px] underline">
            Clear
          </button>
        </div>
      )}

      {/* Main Split Interface: Left Layers Panel (300px), Right Full Map (Flexible) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left Side: Layers & Styling Controls */}
        <Card className="lg:col-span-4 space-y-4 max-h-[640px] overflow-y-auto">
          <div className="flex items-center justify-between border-b border-border pb-2">
            <span className="font-semibold text-xs text-text flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-accent" />
              Active Geospatial Layers
            </span>
            <span className="font-mono text-[11px] text-text-muted">8 Total</span>
          </div>

          {/* Color-by Mode Selector */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-text-muted uppercase tracking-wider block">
              Vector Color Coding Mode
            </label>
            <div className="grid grid-cols-3 gap-1 text-xs">
              {[
                { id: 'status', label: 'Status' },
                { id: 'confidence', label: 'Confidence' },
                { id: 'landUse', label: 'Land Use' },
              ].map(mode => (
                <button
                  key={mode.id}
                  onClick={() => setColorBy(mode.id as any)}
                  className={`py-1.5 rounded-[var(--radius-sm)] border text-center font-medium capitalize ${
                    colorBy === mode.id
                      ? 'bg-accent-soft text-accent border-accent font-semibold'
                      : 'bg-surface-2 text-text-muted border-border hover:bg-surface'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          {/* Layer List with Opacity Sliders */}
          <div className="space-y-2.5 pt-2 border-t border-border">
            {Object.entries(layers).map(([key, layer]) => (
              <div
                key={key}
                className="p-2 rounded-[var(--radius-sm)] bg-surface-2 border border-border space-y-1.5 text-xs"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleLayerVis(key as any)}
                      className="text-text-muted hover:text-text"
                    >
                      {layer.visible ? (
                        <Eye className="w-3.5 h-3.5 text-accent" />
                      ) : (
                        <EyeOff className="w-3.5 h-3.5 text-text-muted" />
                      )}
                    </button>
                    <span className={`font-medium ${layer.visible ? 'text-text' : 'text-text-muted line-through'}`}>
                      {layer.name}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-text-muted">{layer.opacity}%</span>
                </div>

                {layer.visible && (
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={layer.opacity}
                    onChange={e => setLayerOpacity(key as any, parseInt(e.target.value))}
                    className="w-full accent-accent h-1"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Selected Parcel Inspector Mini Drawer */}
          {selectedParcel && (
            <div className="pt-2 border-t border-border space-y-2">
              <span className="text-[11px] font-semibold text-text flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-accent" />
                Active Parcel Inspector
              </span>
              <div className="p-2.5 rounded-[var(--radius-sm)] bg-surface-2 border border-border text-xs space-y-1">
                <div className="font-mono font-bold text-text">{selectedParcel.ulpin}</div>
                <div className="text-text-muted">Survey #{selectedParcel.surveyNo} · {selectedParcel.village}</div>
                <div className="grid grid-cols-2 gap-1 pt-1 font-mono text-[11px]">
                  <span>Meas: {selectedParcel.measuredAreaHa} ha</span>
                  <span>Conf: {(selectedParcel.confidence * 100).toFixed(0)}%</span>
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Right Side: Full GIS Canvas */}
        <div className="lg:col-span-8">
          <Card padding="none" className="relative overflow-hidden h-[640px] border border-border bg-[#1a202c]">
            {/* Satellite Background */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1600&auto=format&fit=crop&q=80')`,
                opacity: layers.satellite.visible ? layers.satellite.opacity / 100 : 0,
              }}
            />

            {/* Vector Map Renderer SVG */}
            <svg viewBox="0 0 600 500" className="absolute inset-0 w-full h-full">
              {/* Render all parcels */}
              {parcels.slice(0, 15).map((p, idx) => {
                const color = getParcelColor(p);
                const isSelected = selectedParcel?.ulpin === p.ulpin;
                const points = pointsToSvg(p.coordinates, 90000, ((idx % 4) - 1.5) * 80, (Math.floor(idx / 4) - 1) * 80);

                return (
                  <g key={p.ulpin} onClick={() => setSelectedParcel(p)} className="cursor-pointer">
                    <polygon
                      points={points}
                      fill={color}
                      fillOpacity={isSelected ? 0.5 : 0.25}
                      stroke={isSelected ? '#FFFFFF' : color}
                      strokeWidth={isSelected ? 3 : 1.5}
                      className="transition-all hover:fill-opacity-60"
                    />
                  </g>
                );
              })}

              {/* CORS GNSS Points Overlay */}
              {layers.gnssPoints.visible && (
                <>
                  <circle cx="200" cy="180" r="5" fill="var(--ok)" stroke="#FFF" strokeWidth="2" />
                  <circle cx="380" cy="190" r="5" fill="var(--ok)" stroke="#FFF" strokeWidth="2" />
                  <circle cx="280" cy="350" r="5" fill="var(--ok)" stroke="#FFF" strokeWidth="2" />
                  <circle cx="450" cy="330" r="5" fill="var(--ok)" stroke="#FFF" strokeWidth="2" />
                </>
              )}
            </svg>

            {/* Coordinates Floating HUD */}
            <div className="absolute top-3 right-3 bg-surface/90 backdrop-blur-md px-3 py-1.5 rounded-[var(--radius-sm)] border border-border text-xs font-mono">
              <MapPin className="w-3.5 h-3.5 text-accent inline mr-1" />
              {centerLat.toFixed(5)}° N, {centerLng.toFixed(5)}° E · Scale 1:2,500
            </div>

            {/* Legend Bottom-Left */}
            <div className="absolute bottom-3 left-3 bg-surface/90 backdrop-blur-md p-2.5 rounded-[var(--radius-sm)] border border-border text-[11px] space-y-1">
              <span className="font-semibold text-text block mb-1">Color Key ({colorBy})</span>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-ok inline-block" />
                <span>Verified / High Conf (≥90%)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-warn inline-block" />
                <span>Needs Review (75-89%)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-danger inline-block" />
                <span>Conflict / Anomaly (&lt;75%)</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
