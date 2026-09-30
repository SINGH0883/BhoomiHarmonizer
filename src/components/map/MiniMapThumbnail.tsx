import React from 'react';
import { Parcel } from '../../types';

export const MiniMapThumbnail: React.FC<{ parcel: Parcel; className?: string }> = ({
  parcel,
  className = 'h-32 w-full',
}) => {
  const statusColors = {
    verified: 'var(--ok)',
    auto_matched: 'var(--info)',
    needs_review: 'var(--warn)',
    conflict: 'var(--danger)',
    pending: 'var(--text-muted)',
  };

  const color = statusColors[parcel.status] || 'var(--accent)';

  return (
    <div
      className={`relative rounded-[var(--radius-sm)] overflow-hidden bg-surface-2 border border-border flex items-center justify-center ${className}`}
      style={{
        backgroundImage: `radial-gradient(var(--border) 1px, transparent 1px)`,
        backgroundSize: '12px 12px',
      }}
    >
      <svg viewBox="0 0 200 120" className="w-full h-full p-2">
        {/* Cadastral Boundary */}
        <polygon
          points="50,25 150,20 160,95 40,100 50,25"
          fill="rgba(0,0,0,0.03)"
          stroke={color}
          strokeWidth="2.5"
        />
        {/* Extracted Center Marker */}
        <circle cx="100" cy="60" r="3" fill={color} />
        {parcel.status === 'conflict' && (
          <polygon
            points="130,22 155,20 160,50 135,45"
            fill="var(--danger-soft)"
            stroke="var(--danger)"
            strokeWidth="1.5"
          />
        )}
      </svg>
      <span className="absolute bottom-1 right-1.5 font-mono text-[10px] text-text-muted bg-surface/90 px-1 rounded-[2px] border border-border">
        {parcel.surveyNo}
      </span>
    </div>
  );
};
