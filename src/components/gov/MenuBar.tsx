import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Play, Pause, ChevronRight, ChevronLeft, Home } from 'lucide-react';

export const MenuBar: React.FC = () => {
  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/search', label: 'Search Parcel' },
    { to: '/map', label: 'Public Map' },
    { to: '/stats', label: 'Statistics' },
    { to: '/help', label: 'Help & FAQ' },
    { to: '/contact', label: 'Contact Us' },
  ];

  return (
    <nav
      aria-label="Public Navigation"
      className="bg-[var(--primary)] text-white text-xs font-semibold h-11 flex items-center px-4 sm:px-6 shadow-sm overflow-x-auto"
    >
      <div className="max-w-7xl w-full mx-auto flex items-center gap-1 sm:gap-2 whitespace-nowrap">
        {navLinks.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) =>
              `px-3.5 py-2 rounded-[var(--radius-sm)] transition-colors no-underline !text-white ${
                isActive
                  ? 'bg-white/25 font-bold shadow-sm'
                  : 'opacity-90 hover:opacity-100 hover:bg-white/15'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export const NewsTicker: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const updates = [
    {
      category: 'SVAMITVA',
      color: 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800',
      title: 'SVAMITVA Mission: 1,420 new parcels successfully harmonized in Lucknow Zone-4.',
      date: 'Today',
      isNew: true,
    },
    {
      category: 'GIS UPDATE',
      color: 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800',
      title: 'Public Land Record Search updated with 5cm high-resolution drone orthomosaics.',
      date: 'Yesterday',
      isNew: false,
    },
    {
      category: 'SURVEY',
      color: 'bg-purple-100 text-purple-800 border-purple-300 dark:bg-purple-950 dark:text-purple-300 dark:border-purple-800',
      title: 'Puducherry Ariyankuppam coastal boundary survey completed with CORS GNSS network.',
      date: '28 Sep',
      isNew: false,
    },
    {
      category: 'CITIZEN CAMP',
      color: 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800',
      title: 'Special camp for citizen land title rectification & grievance redressal scheduled from 05 Oct 2026.',
      date: '27 Sep',
      isNew: true,
    },
  ];

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % updates.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused, updates.length]);

  const handlePrev = () => {
    setCurrentIndex(prev => (prev - 1 + updates.length) % updates.length);
  };

  const handleNext = () => {
    setCurrentIndex(prev => (prev + 1) % updates.length);
  };

  const activeItem = updates[currentIndex];

  return (
    <div
      role="region"
      aria-label="Latest Updates Ticker"
      className="bg-gradient-to-r from-blue-50/70 via-surface to-amber-50/40 dark:from-slate-900 dark:via-surface dark:to-slate-900/60 border-b border-border py-1.5 px-4 sm:px-6 text-xs select-none shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-3">
        {/* Left: Live Badge */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[var(--primary)] text-white text-[11px] font-bold tracking-wide shadow-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-300"></span>
            </span>
            <span>LATEST UPDATES</span>
          </div>

          <span className="text-border hidden sm:inline">|</span>
        </div>

        {/* Center: Dynamic News Content with transition */}
        <div className="flex-1 min-w-0 flex items-center gap-2 overflow-hidden">
          <span
            className={`hidden md:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border shrink-0 ${activeItem.color}`}
          >
            {activeItem.category}
          </span>

          <p
            key={currentIndex}
            className="text-text font-medium text-xs truncate flex-1 animate-[fadeIn_0.3s_ease-in-out]"
          >
            {activeItem.title}
          </p>

          {activeItem.isNew && (
            <span className="hidden sm:inline-block px-1.5 py-0.2 bg-red-600 text-white text-[9px] font-bold uppercase tracking-widest rounded-sm animate-pulse shrink-0">
              NEW
            </span>
          )}
        </div>

        {/* Right: Controls (Prev, Pause/Play, Next, Counter) */}
        <div className="flex items-center gap-1 shrink-0">
          <span className="text-[10px] font-mono text-text-muted px-1.5 py-0.5 bg-surface rounded border border-border hidden sm:inline-block">
            {currentIndex + 1}/{updates.length}
          </span>

          <button
            onClick={handlePrev}
            className="p-1 rounded text-text-muted hover:text-text hover:bg-surface border border-transparent hover:border-border transition-colors"
            title="Previous update"
            aria-label="Previous update"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => setIsPaused(!isPaused)}
            className="p-1 rounded text-text-muted hover:text-[var(--primary)] hover:bg-surface border border-transparent hover:border-border transition-colors"
            title={isPaused ? 'Resume Scrolling Updates' : 'Pause Updates'}
            aria-label={isPaused ? 'Resume scrolling' : 'Pause scrolling'}
          >
            {isPaused ? <Play className="w-3.5 h-3.5 text-accent fill-accent" /> : <Pause className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={handleNext}
            className="p-1 rounded text-text-muted hover:text-text hover:bg-surface border border-transparent hover:border-border transition-colors"
            title="Next update"
            aria-label="Next update"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export const Breadcrumb: React.FC<{ items?: { label: string; to?: string }[] }> = ({ items }) => {
  const location = useLocation();

  // If custom items not provided, construct from path
  const pathParts = location.pathname.split('/').filter(Boolean);

  if (!items && pathParts.length === 0) {
    return null;
  }

  const crumbs = items || [
    { label: 'Home', to: '/' },
    ...pathParts.map((part, idx) => {
      const url = `/${pathParts.slice(0, idx + 1).join('/')}`;
      const formatted = part.replace(/[-_]/g, ' ');
      return {
        label: formatted.charAt(0).toUpperCase() + formatted.slice(1),
        to: idx === pathParts.length - 1 ? undefined : url,
      };
    }),
  ];

  if (crumbs.length <= 1) {
    return null;
  }

  return (
    <nav aria-label="Breadcrumb" className="py-2.5 text-xs text-text-muted select-none">
      <ol className="flex items-center gap-1.5 flex-wrap">
        {crumbs.map((crumb, idx) => {
          const isLast = idx === crumbs.length - 1;
          return (
            <li key={idx} className="flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="w-3 h-3 text-text-muted" />}
              {crumb.to && !isLast ? (
                <Link to={crumb.to} className="text-link hover:underline">
                  {crumb.label}
                </Link>
              ) : (
                <span className={`font-medium ${isLast ? 'text-text font-semibold' : 'text-text-muted'}`}>
                  {crumb.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
