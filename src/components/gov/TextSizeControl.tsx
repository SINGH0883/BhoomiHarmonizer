import React, { useState, useEffect } from 'react';

export const TextSizeControl: React.FC = () => {
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>(() => {
    const saved = localStorage.getItem('bhoomi_fs');
    return (saved as 'sm' | 'md' | 'lg') || 'md';
  });

  useEffect(() => {
    if (size === 'sm') {
      document.documentElement.setAttribute('data-fs', 'sm');
    } else if (size === 'lg') {
      document.documentElement.setAttribute('data-fs', 'lg');
    } else {
      document.documentElement.removeAttribute('data-fs');
    }
    localStorage.setItem('bhoomi_fs', size);
  }, [size]);

  return (
    <div className="flex items-center gap-1 border-r border-white/20 pr-2">
      <button
        onClick={() => setSize('sm')}
        className={`px-1.5 py-0.5 text-[11px] font-bold rounded ${
          size === 'sm' ? 'bg-white text-[#0A2247]' : 'text-white/80 hover:text-white'
        }`}
        title="Decrease Text Size (14px)"
        aria-label="Decrease text size"
      >
        A-
      </button>
      <button
        onClick={() => setSize('md')}
        className={`px-1.5 py-0.5 text-xs font-bold rounded ${
          size === 'md' ? 'bg-white text-[#0A2247]' : 'text-white/80 hover:text-white'
        }`}
        title="Default Text Size (16px)"
        aria-label="Normal text size"
      >
        A
      </button>
      <button
        onClick={() => setSize('lg')}
        className={`px-1.5 py-0.5 text-sm font-bold rounded ${
          size === 'lg' ? 'bg-white text-[#0A2247]' : 'text-white/80 hover:text-white'
        }`}
        title="Increase Text Size (18px)"
        aria-label="Increase text size"
      >
        A+
      </button>
    </div>
  );
};

export const ContrastToggle: React.FC = () => {
  const [isContrast, setIsContrast] = useState(() => {
    return localStorage.getItem('bhoomi_contrast') === 'true';
  });

  useEffect(() => {
    if (isContrast) {
      document.documentElement.setAttribute('data-theme', 'contrast');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    localStorage.setItem('bhoomi_contrast', isContrast ? 'true' : 'false');
  }, [isContrast]);

  return (
    <button
      onClick={() => setIsContrast(!isContrast)}
      className="flex items-center gap-1.5 text-xs text-white/90 hover:text-white px-2 py-0.5 rounded border border-white/20 hover:bg-white/10 transition-colors"
      title="Toggle GIGW High Contrast Mode"
      aria-label="Toggle high contrast"
    >
      <span className="w-3.5 h-3.5 rounded-full border border-current bg-gradient-to-r from-transparent to-current inline-block" />
      <span className="hidden sm:inline font-medium">High Contrast</span>
    </button>
  );
};
