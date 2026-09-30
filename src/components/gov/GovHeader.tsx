import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { EmblemPlaceholder } from './EmblemPlaceholder';
import { useApp } from '../../lib/store';
import { useTranslation } from 'react-i18next';
import { Search, LogIn, LogOut, User, Shield, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';

export const GovHeader: React.FC = () => {
  const { currentUser, openLoginModal } = useApp();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');

  // Check if current user is logged in
  const isLoggedIn = location.pathname.startsWith('/app') || location.pathname.startsWith('/admin');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const handleSignOut = () => {
    localStorage.removeItem('bhoomi_auth');
    navigate('/');
  };

  return (
    <div className="bg-surface text-text border-b border-border py-3.5 px-4 sm:px-6 select-none transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Left: National Emblem & Bilingual Title */}
        <div
          onClick={() => navigate('/')}
          className="flex items-center gap-4 cursor-pointer group"
        >
          <div className="text-[var(--primary)] shrink-0 transition-transform duration-200 group-hover:scale-105">
            <EmblemPlaceholder className="w-10 h-12 sm:w-12 sm:h-14 drop-shadow-xs" />
          </div>

          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl sm:text-2xl text-[var(--primary)] tracking-tight font-heading">
                भूमि हार्मोनाइज़र
              </span>
              <span className="text-sm font-semibold text-text-muted hidden sm:inline border-l border-border pl-2">
                BhoomiHarmonizer
              </span>
              <span className="hidden lg:inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live Gov Grid
              </span>
            </div>
            <p className="text-xs sm:text-sm font-medium text-text mt-0.5 leading-tight">
              एकीकृत भूमि अभिलेख व विसंगति समाधान पोर्टल
            </p>
            <p className="text-[11px] text-text-muted font-normal leading-tight hidden sm:block">
              Integrated Multi-Modal Land Record Harmonization & Verification System (SIH 2026)
            </p>
          </div>
        </div>

        {/* Right: Public Search & Login / Sign Out CTA */}
        <div className="flex items-center gap-3 self-end md:self-center">
          {/* Quick Header Search */}
          <form onSubmit={handleSearch} className="relative hidden sm:block w-52 md:w-64">
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search ULPIN / Khasra..."
              className="w-full bg-surface-2 border border-border rounded-[var(--radius)] pl-9 pr-3 py-2 text-xs text-text placeholder-text-muted transition-all focus:outline-none focus:ring-2 focus:ring-accent focus:bg-surface focus:border-accent"
            />
            <Search className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          </form>

          {/* Login / Auth Button */}
          {isLoggedIn ? (
            <div className="flex items-center gap-2 text-xs">
              <div className="text-right hidden sm:block">
                <span className="text-text font-semibold block leading-tight">
                  {currentUser.fullName}
                </span>
                <span className="text-[10px] text-accent font-mono uppercase font-bold">
                  {currentUser.role.replace('_', ' ')}
                </span>
              </div>

              <Button
                variant="secondary"
                size="sm"
                onClick={handleSignOut}
                icon={<LogOut className="w-3.5 h-3.5" />}
              >
                Sign Out
              </Button>
            </div>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-[var(--radius)] bg-gradient-to-r from-[var(--primary)] to-[var(--navy-mid)] text-white shadow-sm hover:shadow-md hover:brightness-110 active:scale-98 transition-all cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5 text-amber-300" />
              <span>Official Login</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export const TricolourRule: React.FC = () => {
  return (
    <div className="w-full h-1.5 flex shadow-xs" aria-hidden="true">
      <div className="w-1/3 bg-[#FF9933]" />
      <div className="w-1/3 bg-[#FFFFFF]" />
      <div className="w-1/3 bg-[#138808]" />
    </div>
  );
};

