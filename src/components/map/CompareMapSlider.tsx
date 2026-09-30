import React, { useState, useRef, useCallback } from 'react';
import { Sliders, SplitSquareVertical } from 'lucide-react';
import { Parcel } from '../../types';

export interface CompareMapSliderProps {
  parcel: Parcel;
  height?: string;
}

export const CompareMapSlider: React.FC<CompareMapSliderProps> = ({
  parcel,
  height = '420px',
}) => {
  const [sliderPos, setSliderPos] = useState(50); // percentage 0 - 100
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPos(percentage);
    },
    []
  );

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs text-text-muted">
        <span className="flex items-center gap-1.5 font-medium text-info">
          <span className="w-2.5 h-2.5 rounded-full bg-info inline-block" />
          Left: Legacy Cadastral Revenue Map (1:4000)
        </span>
        <span className="flex items-center gap-1.5 font-medium text-accent">
          Right: SVAMITVA 5cm High-Res Drone Ortho
          <span className="w-2.5 h-2.5 rounded-full bg-accent inline-block" />
        </span>
      </div>

      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchMove={handleTouchMove}
        className="relative w-full rounded-[var(--radius)] overflow-hidden border border-border select-none cursor-ew-resize"
        style={{ height }}
      >
        {/* Layer B (Full Right Background): Drone Orthomosaic */}
        <div
          className="absolute inset-0 bg-cover bg-center filter brightness-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1508873696983-2df5293cb32f?w=1600&auto=format&fit=crop&q=80')`,
          }}
        >
          {/* Drone Vector Overlay */}
          <svg viewBox="0 0 400 400" className="w-full h-full absolute inset-0">
            <polygon
              points="120,130 280,120 290,270 130,280 120,130"
              fill="rgba(15, 118, 110, 0.35)"
              stroke="var(--accent)"
              strokeWidth="3"
            />
            {/* Detected Roofs */}
            <rect x="160" y="150" width="50" height="40" fill="rgba(245, 158, 11, 0.45)" stroke="var(--warn)" strokeWidth="2" />
          </svg>
          <div className="absolute top-3 right-3 bg-surface/90 backdrop-blur-md px-2.5 py-1 rounded-[var(--radius-sm)] border border-border text-[11px] font-mono font-medium text-accent">
            Drone Ortho GSD 5cm
          </div>
        </div>

        {/* Layer A (Clipped Left Foreground): Cadastral Map */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <div
            className="w-full h-full bg-[#EAE8E3] bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1600&auto=format&fit=crop&q=80')`,
              filter: 'sepia(0.3) contrast(1.1)',
            }}
          >
            {/* Cadastral Polygon Vector */}
            <svg viewBox="0 0 400 400" className="w-full h-full absolute inset-0">
              <polygon
                points="110,120 270,110 275,260 115,270 110,120"
                fill="rgba(29, 78, 216, 0.3)"
                stroke="#1D4ED8"
                strokeWidth="2.5"
                strokeDasharray="6,4"
              />
            </svg>
            <div className="absolute top-3 left-3 bg-surface/90 backdrop-blur-md px-2.5 py-1 rounded-[var(--radius-sm)] border border-border text-[11px] font-mono font-medium text-info">
              Cadastral Sheet #192
            </div>
          </div>
        </div>

        {/* Divider Slider Handle Line */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize flex items-center justify-center shadow-lg"
          style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
          onMouseDown={handleMouseDown}
          onTouchStart={handleMouseDown}
        >
          <div className="w-8 h-8 rounded-full bg-surface border-2 border-accent text-accent flex items-center justify-center shadow-md transform hover:scale-110 transition-transform">
            <SplitSquareVertical className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
};
