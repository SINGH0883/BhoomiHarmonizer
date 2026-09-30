import React from 'react';
import { clsx } from 'clsx';

export interface ConfidenceRingProps {
  score: number; // 0.0 to 1.0
  size?: number;
  strokeWidth?: number;
  showLabel?: boolean;
}

export const ConfidenceRing: React.FC<ConfidenceRingProps> = ({
  score,
  size = 64,
  strokeWidth = 6,
  showLabel = true,
}) => {
  const percentage = Math.round(score * 100);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  let strokeColor = 'var(--ok)';
  let ratingText = 'High';

  if (score < 0.70) {
    strokeColor = 'var(--danger)';
    ratingText = 'Low';
  } else if (score < 0.88) {
    strokeColor = 'var(--warn)';
    ratingText = 'Moderate';
  }

  return (
    <div className="flex items-center gap-3">
      <div className="relative inline-flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="var(--surface-2)"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-500 ease-out"
          />
        </svg>
        <span className="absolute font-mono font-semibold text-xs text-text">
          {percentage}%
        </span>
      </div>

      {showLabel && (
        <div className="flex flex-col">
          <span className="text-xs text-text-muted">AI Harmonization Confidence</span>
          <span className="text-sm font-semibold text-text flex items-center gap-1.5">
            <span
              className="inline-block w-2 h-2 rounded-full"
              style={{ backgroundColor: strokeColor }}
            />
            {percentage >= 90 ? 'High Confidence (Auto-Matched)' : percentage >= 70 ? 'Moderate (Review Needed)' : 'Low Confidence (Conflict)'}
          </span>
        </div>
      )}
    </div>
  );
};
