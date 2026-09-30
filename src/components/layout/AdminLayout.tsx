import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { ProtoStrip } from '../gov/ProtoStrip';
import { UtilityBar } from '../gov/UtilityBar';
import { GovHeader, TricolourRule } from '../gov/GovHeader';
import { Breadcrumb } from '../gov/MenuBar';
import { GovFooter } from '../gov/GovFooter';
import { useApp } from '../../lib/store';
import { 
  BarChart3, 
  Map, 
  UploadCloud, 
  Cpu, 
  ShieldAlert, 
  Sparkles, 
  FileText, 
  Database, 
  FileCheck2, 
  Users, 
  Settings, 
  History 
} from 'lucide-react';
import { LoginModal } from '../../features/auth/LoginModal';

export const AdminLayout: React.FC = () => {
  const { currentUser, conflicts } = useApp();
  const openConflicts = conflicts.filter(c => c.status === 'open').length;

  const allAdminNav = [
    { to: '/admin', label: 'Executive Overview', icon: <BarChart3 className="w-4 h-4" />, roles: ['all'] },
    { to: '/admin/map', label: 'GIS Map Workspace', icon: <Map className="w-4 h-4" />, roles: ['all'] },
    { to: '/admin/conflicts', label: 'Conflict Queue', icon: <ShieldAlert className="w-4 h-4" />, badge: openConflicts, roles: ['admin', 'officer', 'field_surveyor'] },
    { to: '/admin/harmonize', label: 'Harmonization Jobs', icon: <Cpu className="w-4 h-4" />, roles: ['admin', 'officer'] },
    { to: '/admin/ingest', label: 'Data Ingestion ETL', icon: <UploadCloud className="w-4 h-4" />, roles: ['admin'] },
    { to: '/admin/changes', label: 'AI Change Detection', icon: <Sparkles className="w-4 h-4" />, roles: ['admin', 'officer'] },
    { to: '/admin/requests', label: 'Citizen Requests', icon: <FileText className="w-4 h-4" />, roles: ['admin', 'officer'] },
    { to: '/admin/parcels', label: 'Parcel Registry', icon: <Database className="w-4 h-4" />, roles: ['all'] },
    { to: '/admin/reports', label: 'Reports & Export', icon: <FileCheck2 className="w-4 h-4" />, roles: ['admin', 'officer', 'auditor'] },
    { to: '/admin/users', label: 'Users & Roles (RBAC)', icon: <Users className="w-4 h-4" />, roles: ['admin'] },
    { to: '/admin/settings', label: 'Thresholds & Config', icon: <Settings className="w-4 h-4" />, roles: ['admin'] },
    { to: '/admin/audit', label: 'Compliance Audit Log', icon: <History className="w-4 h-4" />, roles: ['admin', 'auditor'] },
  ];

  // Filter allowed items for the logged-in staff role (Section 8.1)
  const allowedNav = allAdminNav.filter(
    item => item.roles.includes('all') || item.roles.includes(currentUser.role) || currentUser.role === 'admin'
  );

  return (
    <div className="min-h-screen bg-[var(--bg)] text-text flex flex-col font-sans antialiased">
      <ProtoStrip />
      <UtilityBar />
      <GovHeader />
      <TricolourRule />

      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-4 flex flex-col lg:flex-row gap-6">
        {/* Dark Navy Sidebar (Section 8: 240px, --navy-deep, saffron active left bar) */}
        <aside className="w-full lg:w-60 shrink-0">
          <div className="bg-[var(--navy-deep)] text-white rounded-[var(--radius)] p-3 space-y-1 shadow-md">
            <div className="px-3 py-2 border-b border-white/10 text-[11px] font-bold uppercase tracking-wider text-[#FF9933]">
              State Survey Console
            </div>

            <nav className="space-y-1 pt-1">
              {allowedNav.map(item => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/admin'}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2 rounded-[var(--radius-sm)] text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-white/15 text-white font-bold border-l-4 border-l-[#FF9933]'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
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

            <div className="pt-3 border-t border-white/10 px-2 text-[10px] text-white/60 font-mono">
              Staff Role: {currentUser.role.toUpperCase()}
            </div>
          </div>
        </aside>

        {/* Main Admin Content Area */}
        <main id="main-content" className="flex-1 min-w-0 pb-12">
          <Breadcrumb />
          <Outlet />
        </main>
      </div>

      <GovFooter />
      <LoginModal />
    </div>
  );
};
