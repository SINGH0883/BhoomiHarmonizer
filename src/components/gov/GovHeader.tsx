import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { EmblemPlaceholder } from './EmblemPlaceholder';
import { useApp } from '../../lib/store';
import { useTranslation } from 'react-i18next';
import { Search, LogIn, LogOut, User, Shield, ExternalLink } from 'lucide-react';
import { Button } from '../ui/Button';

export const GovHeader: React.FC = () => {
  const { currentUser, openLoginModal } = useApp();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');

  // Check if current user is logged in (i.e. not in anonymous public portal mode)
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
    <div className="bg-surface text-text border-b border-border py-3 px-4 sm:px-6 select-none">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Left: National Emblem & Bilingual Title */}
        <div
          onClick={() => navigate('/')}
          className="flex items-center gap-3.5 cursor-pointer group"
        >
          <div className="text-[var(--primary)] shrink-0 group-hover:scale-105 transition-transform">
            <EmblemPlaceholder className="w-10 h-12 sm:w-12 sm:h-14" />
          </div>

          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-bold text-lg sm:text-xl text-[var(--primary)] tracking-tight">
                भूमि हार्मोनाइज़र
              </span>
              <span className="text-sm font-semibold text-text-muted hidden sm:inline">
                / BhoomiHarmonizer
              </span>
            </div>
            <p className="text-xs sm:text-sm font-medium text-text mt-0.5 leading-tight">
              एकीकृत भूमि अभिलेख व विसंगति समाधान पोर्टल
            </p>
            <p className="text-[11px] text-text-muted font-normal leading-tight hidden sm:block">
              Integrated Land Record Harmonization & Verification System (SIH 2026)
            </p>
          </div>
        </div>

        {/* Right: Public Search & Login / Sign Out CTA */}
        <div className="flex items-center gap-3 self-end md:self-center">
          {/* Quick Header Search (Public) */}
          <form onSubmit={handleSearch} className="relative hidden sm:block w-52 md:w-64">
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search ULPIN / Khasra..."
              className="w-full bg-surface-2 border border-border rounded-[var(--radius-sm)] pl-8 pr-3 py-1.5 text-xs text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <Search className="w-3.5 h-3.5 text-text-muted absolute left-2.5 top-1/2 -translate-y-1/2" />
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
            <Button
              variant="primary"
              size="sm"
              onClick={openLoginModal}
              icon={<LogIn className="w-3.5 h-3.5" />}
            >
              Sign In / Login
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export const TricolourRule: React.FC = () => {
  return (
    <div className="w-full h-1 flex" aria-hidden="true">
      <div className="w-1/3 bg-[#FF9933]" />
      <div className="w-1/3 bg-[#FFFFFF]" />
      <div className="w-1/3 bg-[#138808]" />
    </div>
  );
};
