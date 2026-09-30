import React from 'react';
import { Parcel } from '../../types';
import { Layers, MapPin, Sparkles, Compass } from 'lucide-react';

export const MiniMapThumbnail: React.FC<{ parcel: Parcel; className?: string }> = ({
  parcel,
  className = 'h-72 w-full',
}) => {
  const statusColors = {
    verified: { stroke: '#10B981', fill: 'rgba(16, 185, 129, 0.22)', label: 'Harmonized' },
    auto_matched: { stroke: '#3B82F6', fill: 'rgba(59, 130, 246, 0.22)', label: 'Auto-Matched' },
    needs_review: { stroke: '#F59E0B', fill: 'rgba(245, 158, 11, 0.25)', label: 'Review Req.' },
    conflict: { stroke: '#EF4444', fill: 'rgba(239, 68, 68, 0.28)', label: 'Boundary Conflict' },
    pending: { stroke: '#94A3B8', fill: 'rgba(148, 163, 184, 0.2)', label: 'Pending Survey' },
  };

  const currentStatus = statusColors[parcel.status] || statusColors.verified;

  return (
    <div
      className={`relative rounded-[var(--radius-sm)] overflow-hidden bg-slate-900 border border-border select-none group transition-all duration-300 ${className}`}
    >
      {/* 1. Realistic High-Resolution Satellite Orthomosaic Texture */}
      <div 
        className="absolute inset-0 bg-cover bg-center filter brightness-[0.88] contrast-[1.1] group-hover:scale-105 transition-transform duration-700 ease-out"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&auto=format&fit=crop&q=80')`,
        }}
      />

      {/* 2. Top-Layer Gradient / Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40 pointer-events-none" />

      {/* 3. Cadastral Spatial Coordinate Grid */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.8) 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />

      {/* 4. Vector GIS Geometry & Survey Pillars */}
      <svg
        viewBox="0 0 400 240"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <defs>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          {/* Anomaly Conflict Diagonal Pattern */}
          <pattern id="conflictStripe" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#EF4444" strokeWidth="2" />
          </pattern>
        </defs>

        {/* Neighboring Cadastral Parcels in subtle white dashed borders */}
        <polygon
          points="20,40 110,30 100,190 10,180"
          fill="rgba(0, 0, 0, 0.2)"
          stroke="rgba(255, 255, 255, 0.4)"
          strokeWidth="1.2"
          strokeDasharray="4,4"
        />
        <text x="45" y="115" fill="rgba(255,255,255,0.6)" fontSize="9" fontFamily="monospace">Plot 481</text>

        <polygon
          points="290,30 380,45 375,190 280,185"
          fill="rgba(0, 0, 0, 0.2)"
          stroke="rgba(255, 255, 255, 0.4)"
          strokeWidth="1.2"
          strokeDasharray="4,4"
        />
        <text x="315" y="115" fill="rgba(255,255,255,0.6)" fontSize="9" fontFamily="monospace">Plot 483</text>

        {/* 1950s Revenue Cadastral Record (Blue Dashed Outline) */}
        <polygon
          points="115,42 275,32 295,192 95,202"
          fill="rgba(37, 99, 235, 0.12)"
          stroke="#60A5FA"
          strokeWidth="2"
          strokeDasharray="6,3"
        />

        {/* High-Precision 5cm Drone Harmonized Polygon */}
        <polygon
          points="120,40 280,35 288,188 102,195"
          fill={currentStatus.fill}
          stroke={currentStatus.stroke}
          strokeWidth="2.5"
          filter="url(#glow)"
        />

        {/* Structure / Building Footprint detected by YOLO */}
        <rect
          x="155"
          y="75"
          width="65"
          height="45"
          rx="2"
          fill="rgba(245, 158, 11, 0.45)"
          stroke="#FBBF24"
          strokeWidth="1.5"
        />
        <text x="160" y="102" fill="#FFFFFF" fontSize="8" fontWeight="bold" fontFamily="sans-serif">Res. Unit</text>

        {/* Boundary Anomaly / Discrepancy Highlight */}
        {parcel.status === 'conflict' ? (
          <polygon
            points="245,36 280,35 288,95 255,88"
            fill="url(#conflictStripe)"
            stroke="#EF4444"
            strokeWidth="1.8"
          />
        ) : (
          <circle cx="200" cy="120" r="3.5" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />
        )}

        {/* GNSS CORS Ground Geo-Pillars with Pulsing Rings */}
        <circle cx="120" cy="40" r="3" fill="#10B981" stroke="#FFFFFF" strokeWidth="1" />
        <circle cx="280" cy="35" r="3" fill="#10B981" stroke="#FFFFFF" strokeWidth="1" />
        <circle cx="288" cy="188" r="3" fill="#10B981" stroke="#FFFFFF" strokeWidth="1" />
        <circle cx="102" cy="195" r="3" fill="#10B981" stroke="#FFFFFF" strokeWidth="1" />
      </svg>

      {/* 5. Top Telemetry HUD Bar */}
      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between text-[11px] pointer-events-none">
        <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-white font-mono border border-white/15 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-semibold text-white">SVAMITVA 5cm Drone Ortho</span>
        </div>

        <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-amber-300 font-mono text-[10px] border border-white/15">
          <Compass className="w-3 h-3 text-amber-400" />
          <span>26.8467° N, 80.9462° E</span>
        </div>
      </div>

      {/* 6. Bottom HUD Indicators & Legend */}
      <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-end justify-between pointer-events-none text-xs">
        {/* Layer Badges */}
        <div className="flex items-center gap-1.5 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-[var(--radius-sm)] border border-white/15 text-[10px] text-white">
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-1 border-b-2 border-dashed border-blue-400 inline-block" />
            <span className="text-white/80">Cadastral</span>
          </div>
          <span className="text-white/30">|</span>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-1 bg-emerald-400 inline-block rounded-xs" />
            <span className="text-emerald-300 font-semibold">Drone ORI</span>
          </div>
        </div>

        {/* Survey No & Scale */}
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[10px] text-white bg-black/75 backdrop-blur-md px-2 py-0.5 rounded-[var(--radius-sm)] border border-white/20 font-bold">
            {parcel.surveyNo || '482/1-Ka'}
          </span>
          <span className="font-mono text-[9px] text-white/70 bg-black/60 px-1.5 py-0.5 rounded-[2px] border border-white/10 hidden sm:inline-block">
            Scale: 1:500
          </span>
        </div>
      </div>
    </div>
  );
};

