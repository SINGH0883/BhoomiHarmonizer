import React, { useState } from 'react';
import { useApp } from '../../lib/store';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { 
  Globe, 
  Sun, 
  Moon, 
  Layers, 
  User, 
  Search, 
  Shield, 
  ChevronDown,
  Menu,
  X
} from 'lucide-react';
import { AppRole } from '../../types';

export const Navbar: React.FC<{ onToggleSidebar?: () => void }> = ({ onToggleSidebar }) => {
  const { currentUser, switchUserRole, theme, toggleTheme } = useApp();
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'en' ? 'hi' : 'en';
    i18n.changeLanguage(nextLang);
    localStorage.setItem('bhoomi_lang', nextLang);
  };

  const isCitizenSurface = currentUser.role === 'citizen';

  return (
    <header className="sticky top-0 z-40 w-full bg-surface/95 backdrop-blur-md border-b border-border transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        {/* Left: Brand Logo & Title */}
        <div className="flex items-center gap-3">
          {onToggleSidebar && (
            <button
              onClick={onToggleSidebar}
              className="lg:hidden p-1.5 rounded-[var(--radius-sm)] text-text-muted hover:text-text hover:bg-surface-2 transition-colors"
              aria-label="Toggle navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}

          <div
            onClick={() => navigate(isCitizenSurface ? '/app' : '/admin')}
            className="flex items-center gap-2 cursor-pointer select-none group"
          >
            <div className="w-8 h-8 rounded-[var(--radius-sm)] bg-accent text-accent-fg flex items-center justify-center font-bold font-mono shadow-sm group-hover:scale-105 transition-transform">
              BH
            </div>
            <div>
              <span className="font-bold text-text text-sm tracking-tight leading-none block">
                {t('appName')}
              </span>
              <span className="text-[10px] text-text-muted font-mono leading-none block mt-0.5">
                {isCitizenSurface ? 'Citizen Portal' : 'Admin & Survey Workbench'}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Language, Theme, Role Simulation Switcher & User Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Toggle (EN / HI) */}
          <button
            onClick={toggleLanguage}
            className="px-2.5 py-1 rounded-[var(--radius-sm)] bg-surface border border-border hover:bg-surface-2 text-text text-xs font-medium flex items-center gap-1.5 transition-colors"
            title="Toggle Language (English / Hindi)"
          >
            <Globe className="w-3.5 h-3.5 text-accent" />
            <span className="font-semibold">{i18n.language === 'en' ? 'हिन्दी' : 'English'}</span>
          </button>

          {/* Theme Toggle (Light / Dark) */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-[var(--radius-sm)] bg-surface border border-border hover:bg-surface-2 text-text transition-colors"
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4 text-text-muted" />
            ) : (
              <Sun className="w-4 h-4 text-warn" />
            )}
          </button>

          {/* Role Persona Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className="flex items-center gap-2 px-2.5 py-1 rounded-[var(--radius-sm)] bg-surface-2 border border-border hover:border-accent/40 text-xs font-medium text-text transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="hidden sm:inline capitalize">{currentUser.role.replace('_', ' ')}</span>
              <span className="font-mono text-[11px] text-text-muted hidden md:inline">
                ({currentUser.fullName.split(' ')[0]})
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-text-muted" />
            </button>

            {roleDropdownOpen && (
              <div
                className="absolute right-0 mt-2 w-56 rounded-[var(--radius)] bg-surface border border-border shadow-xl p-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                onClick={() => setRoleDropdownOpen(false)}
              >
                <div className="p-2 border-b border-border mb-1">
                  <span className="text-[10px] uppercase font-bold text-text-muted tracking-wider block">
                    Switch Active Persona (Demo)
                  </span>
                  <span className="text-xs font-medium text-text block truncate">{currentUser.fullName}</span>
                </div>

                {(['citizen', 'field_surveyor', 'officer', 'admin', 'auditor'] as AppRole[]).map(r => (
                  <button
                    key={r}
                    onClick={() => {
                      switchUserRole(r);
                      if (r === 'citizen') navigate('/app');
                      else navigate('/admin');
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-[var(--radius-sm)] text-xs transition-colors flex items-center justify-between ${
                      currentUser.role === r
                        ? 'bg-accent-soft text-accent font-semibold'
                        : 'text-text hover:bg-surface-2'
                    }`}
                  >
                    <span className="capitalize">{r.replace('_', ' ')}</span>
                    {currentUser.role === r && <span className="w-1.5 h-1.5 rounded-full bg-accent" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
