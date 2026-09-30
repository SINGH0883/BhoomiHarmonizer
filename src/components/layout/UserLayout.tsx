import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { ProtoStrip } from '../gov/ProtoStrip';
import { UtilityBar } from '../gov/UtilityBar';
import { GovHeader, TricolourRule } from '../gov/GovHeader';
import { Breadcrumb } from '../gov/MenuBar';
import { GovFooter } from '../gov/GovFooter';
import { useApp } from '../../lib/store';
import { 
  Home, 
  Layers, 
  FileText, 
  Bell, 
  User, 
  PlusCircle,
  ExternalLink
} from 'lucide-react';
import { LoginModal } from '../../features/auth/LoginModal';

export const UserLayout: React.FC = () => {
  const { currentUser } = useApp();
  const navigate = useNavigate();

  const navItems = [
    { to: '/app', label: 'My Land Holdings', icon: <Home className="w-4 h-4" /> },
    { to: '/app/parcels', label: 'All Registered Parcels', icon: <Layers className="w-4 h-4" /> },
    { to: '/app/requests', label: 'Dispute / Requests', icon: <FileText className="w-4 h-4" /> },
    { to: '/app/requests/new', label: 'Raise Correction', icon: <PlusCircle className="w-4 h-4" /> },
    { to: '/help', label: 'Helpdesk & FAQ', icon: <ExternalLink className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-text flex flex-col font-sans antialiased">
      <ProtoStrip />
      <UtilityBar />
      <GovHeader />
      <TricolourRule />

      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-4 flex flex-col lg:flex-row gap-6">
        {/* Desktop Sidebar (White, 1px border, active navy left border per spec 7.1) */}
        <aside className="hidden lg:block w-60 shrink-0 space-y-4">
          <div className="bg-surface border border-border rounded-[var(--radius)] p-3 space-y-1">
            <div className="px-2 py-1.5 border-b border-border text-[11px] font-bold uppercase tracking-wider text-text-muted">
              Landowner Dashboard
            </div>
            <nav className="space-y-1 pt-1">
              {navItems.map(item => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/app'}
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 px-3 py-2 rounded-[var(--radius-sm)] text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--primary-soft)] text-[var(--primary)] font-bold border-l-4 border-l-[var(--primary)]'
                        : 'text-text hover:bg-surface-2'
                    }`
                  }
                >
                  {item.icon}
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="gov-card p-3 text-xs space-y-1">
            <span className="font-semibold text-text block">Logged In Title Holder</span>
            <span className="text-text-muted block text-[11px]">{currentUser.fullName}</span>
            <span className="font-mono text-[10px] text-accent block">UID: {currentUser.phone}</span>
          </div>
        </aside>

        {/* Main Content Area */}
        <main id="main-content" className="flex-1 min-w-0 pb-16 lg:pb-0">
          <Breadcrumb />
          <Outlet />
        </main>
      </div>

      {/* Mobile Bottom Tab Bar for Users (5 Items max per spec 7.1) */}
      <nav aria-label="Mobile Navigation" className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface/95 backdrop-blur-md border-t border-border grid grid-cols-5 py-1.5 px-2 text-[10px] text-center">
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/app'}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center py-1 transition-colors ${
                isActive ? 'text-[var(--primary)] font-bold' : 'text-text-muted hover:text-text'
              }`
            }
          >
            {item.icon}
            <span className="mt-0.5 truncate max-w-[56px]">{item.label.split(' ')[0]}</span>
          </NavLink>
        ))}
      </nav>

      <GovFooter />
      <LoginModal />
    </div>
  );
};
