import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useApp } from '../../lib/store';
import { useTranslation } from 'react-i18next';
import { 
  Home, 
  Layers, 
  Search, 
  FileText, 
  PlusCircle, 
  BarChart3, 
  Map, 
  UploadCloud, 
  Cpu, 
  ShieldAlert, 
  Sparkles, 
  Users, 
  Settings, 
  History, 
  Database,
  FileCheck2,
  Lock
} from 'lucide-react';

export const Sidebar: React.FC<{ isOpen?: boolean; onClose?: () => void }> = ({ isOpen, onClose }) => {
  const { currentUser, conflicts } = useApp();
  const { t } = useTranslation();
  const location = useLocation();

  const isCitizen = currentUser.role === 'citizen';
  const openConflictCount = conflicts.filter(c => c.status === 'open').length;

  interface NavItem {
    to: string;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }

  const citizenNavItems: NavItem[] = [
    { to: '/app', label: t('nav.home'), icon: <Home className="w-4 h-4" /> },
    { to: '/app/parcels', label: t('nav.myParcels'), icon: <Layers className="w-4 h-4" /> },
    { to: '/app/search', label: t('nav.publicSearch'), icon: <Search className="w-4 h-4" /> },
    { to: '/app/requests', label: t('nav.myRequests'), icon: <FileText className="w-4 h-4" /> },
    { to: '/app/requests/new', label: t('nav.newRequest'), icon: <PlusCircle className="w-4 h-4" /> },
  ];

  const adminNavItems: NavItem[] = [
    { to: '/admin', label: t('nav.overview'), icon: <BarChart3 className="w-4 h-4" /> },
    { to: '/admin/map', label: t('nav.mapWorkspace'), icon: <Map className="w-4 h-4" /> },
    { to: '/admin/conflicts', label: t('nav.conflictQueue'), icon: <ShieldAlert className="w-4 h-4" />, badge: openConflictCount },
    { to: '/admin/harmonize', label: t('nav.harmonize'), icon: <Cpu className="w-4 h-4" /> },
    { to: '/admin/ingest', label: t('nav.ingestion'), icon: <UploadCloud className="w-4 h-4" /> },
    { to: '/admin/changes', label: t('nav.changeDetection'), icon: <Sparkles className="w-4 h-4" /> },
    { to: '/admin/requests', label: t('nav.citizenRequests'), icon: <FileText className="w-4 h-4" /> },
    { to: '/admin/parcels', label: t('nav.parcelRegistry'), icon: <Database className="w-4 h-4" /> },
    { to: '/admin/reports', label: t('nav.reports'), icon: <FileCheck2 className="w-4 h-4" /> },
    { to: '/admin/users', label: t('nav.users'), icon: <Users className="w-4 h-4" /> },
    { to: '/admin/settings', label: t('nav.settings'), icon: <Settings className="w-4 h-4" /> },
    { to: '/admin/audit', label: t('nav.audit'), icon: <History className="w-4 h-4" /> },
  ];

  const navItems = isCitizen ? citizenNavItems : adminNavItems;

  return (
    <>
      {/* Desktop & Tablet Sidebar (220px on desktop, collapsible) */}
      <aside
        className={`fixed inset-y-0 left-0 top-14 z-30 w-[220px] bg-surface border-r border-border flex flex-col justify-between py-4 px-3 transition-transform duration-200 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="space-y-1">
          <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-text-muted">
            {isCitizen ? 'Citizen Navigation' : 'Governance & GIS'}
          </div>

          <nav className="space-y-1">
            {navItems.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/app' || item.to === '/admin'}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2 rounded-[var(--radius-sm)] text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-accent-soft text-accent font-semibold'
                      : 'text-text hover:bg-surface-2'
                  }`
                }
              >
                <div className="flex items-center gap-2.5">
                  <span className="shrink-0">{item.icon}</span>
                  <span className="truncate">{item.label}</span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="font-mono text-[10px] px-1.5 py-0.2 rounded-full bg-danger text-white font-bold">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Bottom User Persona Snippet */}
        <div className="p-2.5 rounded-[var(--radius-sm)] bg-surface-2 border border-border text-xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-medium text-text truncate">{currentUser.fullName}</span>
          </div>
          <div className="text-[10px] font-mono text-accent uppercase font-semibold">
            Role: {currentUser.role.replace('_', ' ')}
          </div>
        </div>
      </aside>

      {/* Backdrop for mobile drawer */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 top-14 z-20 bg-black/40 lg:hidden"
          aria-hidden="true"
        />
      )}

      {/* Mobile Bottom Tab Bar for Citizens (Section 4: 5 items max) */}
      {isCitizen && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface/95 backdrop-blur-md border-t border-border grid grid-cols-5 py-1 px-2 text-[10px] text-center">
          {citizenNavItems.map(item => {
            const isActive = location.pathname === item.to;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`flex flex-col items-center justify-center py-1 rounded-[var(--radius-sm)] transition-colors ${
                  isActive ? 'text-accent font-bold' : 'text-text-muted hover:text-text'
                }`}
              >
                {item.icon}
                <span className="mt-0.5 truncate max-w-[56px]">{item.label.split(' ')[0]}</span>
              </NavLink>
            );
          })}
        </div>
      )}
    </>
  );
};
