import React, { useState } from 'react';
import { useApp } from '../../lib/store';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { 
  Layers, 
  MapPin, 
  Search, 
  Eye, 
  EyeOff, 
  ZoomIn, 
  ZoomOut, 
  Compass,
  ArrowRight
} from 'lucide-react';
import { Parcel } from '../../types';
import { useNavigate } from 'react-router-dom';

export const PublicMap: React.FC = () => {
  const { parcels } = useApp();
  const navigate = useNavigate();
  const [selectedParcel, setSelectedParcel] = useState<Parcel | null>(parcels[0]);
  const [baseLayer, setBaseLayer] = useState<'satellite' | 'street'>('satellite');
  const [search, setSearch] = useState('');

  const filtered = parcels.filter(
    p =>
      p.ulpin.toLowerCase().includes(search.toLowerCase()) ||
      p.surveyNo.toLowerCase().includes(search.toLowerCase()) ||
      p.village.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4 pb-12 animate-in fade-in duration-200">
      <div>
        <h1 className="gov-section-title text-2xl">Public State Cadastral GIS Viewer</h1>
        <p className="text-xs sm:text-sm text-text-muted mt-1">
          Interactive GIS viewer displaying SVAMITVA village boundaries, 5cm drone ortho-imagery, and cadastral sheets.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left GIS Canvas (8 Cols) */}
        <div className="lg:col-span-8">
          <Card padding="none" className="relative overflow-hidden h-[600px] border border-border bg-[#1E293B]">
            {/* Satellite Background */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-all duration-300 filter brightness-95"
              style={{
                backgroundImage:
                  baseLayer === 'satellite'
                    ? `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1600&auto=format&fit=crop&q=80')`
                    : `none`,
                backgroundColor: baseLayer === 'street' ? '#E2E8F0' : 'transparent',
              }}
            />

            {/* Cadastral Polygon Vectors */}
            <svg viewBox="0 0 600 500" className="absolute inset-0 w-full h-full">
              {parcels.slice(0, 16).map((p, idx) => {
                const isSelected = selectedParcel?.ulpin === p.ulpin;
                const centerLat = 26.8467;
                const centerLng = 80.9462;
                const scale = 80000;
                const offsetX = ((idx % 4) - 1.5) * 90;
                const offsetY = (Math.floor(idx / 4) - 1.5) * 90;

                const points = p.coordinates
                  .map(([lat, lng]) => {
                    const x = 300 + (lng - centerLng) * scale + offsetX;
                    const y = 250 - (lat - centerLat) * scale + offsetY;
                    return `${x},${y}`;
                  })
                  .join(' ');

                const strokeColor =
                  p.status === 'verified' ? 'var(--ok)' :
                  p.status === 'conflict' ? 'var(--danger)' :
                  p.status === 'needs_review' ? 'var(--warn)' : 'var(--info)';

                return (
                  <polygon
                    key={p.ulpin}
                    points={points}
                    fill={p.status === 'verified' ? 'rgba(22, 101, 52, 0.3)' : 'rgba(29, 78, 216, 0.25)'}
                    stroke={isSelected ? '#FFFFFF' : strokeColor}
                    strokeWidth={isSelected ? 3 : 1.5}
                    onClick={() => setSelectedParcel(p)}
                    className="cursor-pointer transition-all hover:fill-opacity-60"
                  />
                );
              })}
            </svg>

            {/* Layer Mode Toggle Top-Left */}
            <div className="absolute top-3 left-3 bg-surface/95 backdrop-blur-md p-1.5 rounded-[var(--radius-sm)] border border-border flex items-center gap-1 text-xs">
              <button
                onClick={() => setBaseLayer('satellite')}
                className={`px-2 py-1 rounded-[var(--radius-sm)] font-medium ${
                  baseLayer === 'satellite' ? 'bg-[var(--primary)] text-white' : 'text-text hover:bg-surface-2'
                }`}
              >
                Satellite Imagery
              </button>
              <button
                onClick={() => setBaseLayer('street')}
                className={`px-2 py-1 rounded-[var(--radius-sm)] font-medium ${
                  baseLayer === 'street' ? 'bg-[var(--primary)] text-white' : 'text-text hover:bg-surface-2'
                }`}
              >
                Street Map
              </button>
            </div>

            {/* Coordinates Badge Top-Right */}
            <div className="absolute top-3 right-3 bg-surface/95 backdrop-blur-md px-2.5 py-1 rounded-[var(--radius-sm)] border border-border text-xs font-mono">
              26.8467° N, 80.9462° E · EPSG:4326
            </div>
          </Card>
        </div>

        {/* Right Search & Inspector Panel (4 Cols) */}
        <div className="lg:col-span-4 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search parcel in map..."
              className="w-full bg-surface border border-border rounded-[var(--radius-sm)] pl-9 pr-3 py-2 text-xs text-text focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          {selectedParcel && (
            <div className="gov-card p-4 space-y-3">
              <div className="flex items-start justify-between gap-2 border-b border-border pb-2">
                <div>
                  <span className="font-mono font-bold text-xs text-text">{selectedParcel.ulpin}</span>
                  <span className="text-[11px] text-text-muted flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-accent" />
                    {selectedParcel.village}, {selectedParcel.ward}
                  </span>
                </div>
                <StatusBadge status={selectedParcel.status} size="sm" />
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-text-muted text-[10px] block">Survey No</span>
                  <span className="font-mono font-medium text-text">{selectedParcel.surveyNo}</span>
                </div>
                <div>
                  <span className="text-text-muted text-[10px] block">Area (Harmonized)</span>
                  <span className="font-mono font-medium text-text">{selectedParcel.measuredAreaHa} ha</span>
                </div>
                <div>
                  <span className="text-text-muted text-[10px] block">Land Use</span>
                  <span className="font-medium text-text">{selectedParcel.landUse}</span>
                </div>
                <div>
                  <span className="text-text-muted text-[10px] block">Confidence</span>
                  <span className="font-mono font-bold text-ok">{(selectedParcel.confidence * 100).toFixed(0)}%</span>
                </div>
              </div>

              <Button
                variant="primary"
                size="sm"
                className="w-full"
                onClick={() => navigate(`/parcel/${selectedParcel.ulpin}`)}
              >
                Inspect Public Record
              </Button>
            </div>
          )}

          {/* Quick List */}
          <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
            <span className="text-[11px] font-semibold text-text-muted uppercase tracking-wider block">
              Parcels in Active Viewport ({filtered.length})
            </span>
            {filtered.slice(0, 5).map(p => (
              <div
                key={p.ulpin}
                onClick={() => setSelectedParcel(p)}
                className={`p-2 rounded-[var(--radius-sm)] border text-xs cursor-pointer transition-colors flex items-center justify-between ${
                  selectedParcel?.ulpin === p.ulpin
                    ? 'bg-accent-soft border-accent font-semibold text-accent'
                    : 'bg-surface border-border text-text hover:bg-surface-2'
                }`}
              >
                <div>
                  <span className="font-mono">{p.ulpin}</span>
                  <span className="text-[10px] text-text-muted block">{p.village} · #{p.surveyNo}</span>
                </div>
                <StatusBadge status={p.status} size="sm" showIcon={false} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
