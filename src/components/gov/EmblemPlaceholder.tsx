import React from 'react';

export const EmblemPlaceholder: React.FC<{ className?: string }> = ({ className = 'w-12 h-14' }) => {
  return (
    <svg
      viewBox="0 0 100 120"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="National Emblem Placeholder"
      role="img"
    >
      {/* Ashoka Pillar Lion Capital Symbolic Silhouette */}
      <path
        d="M50 10 C38 10 32 20 32 30 C32 40 40 46 44 48 C38 52 30 62 30 76 L70 76 C70 62 62 52 56 48 C60 46 68 40 68 30 C68 20 62 10 50 10 Z"
        fill="currentColor"
        opacity="0.9"
      />
      {/* Ashoka Chakra Base */}
      <circle cx="50" cy="88" r="8" stroke="currentColor" strokeWidth="2" fill="none" />
      <path d="M50 80 L50 96 M42 88 L58 88 M44 82 L56 94 M44 94 L56 82" stroke="currentColor" strokeWidth="1.2" />
      {/* Base Plinth */}
      <rect x="24" y="98" width="52" height="6" rx="1" fill="currentColor" />
      <rect x="18" y="106" width="64" height="6" rx="1" fill="currentColor" />
      {/* Satyameva Jayate Inscription Line */}
      <text x="50" y="118" textAnchor="middle" fontSize="6" fontWeight="bold" fill="currentColor" letterSpacing="0.5">
        सत्यमेव जयते
      </text>
    </svg>
  );
};
