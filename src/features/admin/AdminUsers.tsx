import React, { useState } from 'react';
import { useApp } from '../../lib/store';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { INITIAL_USERS } from '../../lib/mockData';
import { Users, ShieldCheck, UserPlus, Key, Lock, Check } from 'lucide-react';
import { AppRole } from '../../types';

export const AdminUsers: React.FC = () => {
  const { currentUser, switchUserRole } = useApp();
  const [usersList, setUsersList] = useState(INITIAL_USERS);

  const rolePermissions: Record<AppRole, { desc: string; perms: string[] }> = {
    citizen: {
      desc: 'Landowners and general public',
      perms: ['Read own parcels', 'Create correction requests', 'Track request progress', 'Download RoR'],
    },
    field_surveyor: {
      desc: 'DGPS rover operators & ground inspectors',
      perms: ['Read assigned parcels', 'Submit DGPS field survey points', 'Capture site photos'],
    },
    officer: {
      desc: 'Tehsildars, SDMs, and Revenue Officers',
      perms: ['Review conflict queue', 'Approve / reject boundary resolutions', 'Assign surveyors', 'Update records'],
    },
    admin: {
      desc: 'System and GIS administrators',
      perms: ['Full system access', 'Data ingestion & schema mapping', 'Manage thresholds', 'User management'],
    },
    auditor: {
      desc: 'CAG & State Compliance Officers',
      perms: ['Read-only inspection across all records', 'Inspect immutable audit log', 'Generate compliance exports'],
    },
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text flex items-center gap-2">
            <span>Users & Role-Based Access Control (RBAC)</span>
          </h1>
          <p className="text-text-muted text-sm mt-0.5">
            Manage administrative privileges, field surveyor jurisdictions, and switch active roles for live demo testing.
          </p>
        </div>
      </div>

      {/* Role Switcher Demo Bar */}
      <Card className="space-y-3 bg-accent-soft/30 border-accent/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Key className="w-4 h-4 text-accent" />
            <span className="font-semibold text-text text-xs">Live Persona / Role Simulation Switcher</span>
          </div>
          <span className="text-[11px] font-mono text-accent font-medium">Active Role: {currentUser.role.toUpperCase()}</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {(['citizen', 'field_surveyor', 'officer', 'admin', 'auditor'] as AppRole[]).map(role => (
            <button
              key={role}
              onClick={() => switchUserRole(role)}
              className={`p-2.5 rounded-[var(--radius-sm)] border text-xs text-left transition-all ${
                currentUser.role === role
                  ? 'bg-accent text-white font-bold border-accent shadow-sm'
                  : 'bg-surface text-text border-border hover:bg-surface-2'
              }`}
            >
              <span className="block font-semibold capitalize">{role.replace('_', ' ')}</span>
              <span className="text-[10px] opacity-80 block truncate">
                {role === 'citizen' ? 'Landowner' : role === 'officer' ? 'SDM / Tehsildar' : role}
              </span>
            </button>
          ))}
        </div>
      </Card>

      {/* System Users Table */}
      <Card padding="none" className="overflow-hidden">
        <div className="p-4 border-b border-border font-semibold text-xs text-text">
          Registered State Officials & Surveyors
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface-2 border-b border-border text-text-muted font-medium">
              <tr>
                <th className="py-3 px-4">User Name & ID</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Jurisdiction / Ward Scope</th>
                <th className="py-3 px-4">Phone</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {usersList.map(u => (
                <tr key={u.id} className="hover:bg-surface-2 transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-semibold text-text">{u.fullName}</div>
                    <div className="font-mono text-[10px] text-text-muted">{u.id}</div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded-[var(--radius-sm)] bg-surface-2 border border-border font-medium capitalize text-text">
                      {u.role.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-text-muted">
                    {u.wardScope.join(', ')}
                  </td>
                  <td className="py-3 px-4 font-mono text-text">
                    {u.phone}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <Button variant="secondary" size="sm" onClick={() => switchUserRole(u.role)}>
                      Assume Role
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Permissions Matrix (Section 6.8) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(rolePermissions).map(([roleKey, roleVal]) => (
          <Card key={roleKey} className="space-y-3">
            <div className="border-b border-border pb-2">
              <span className="font-bold text-text text-xs uppercase tracking-wider block">
                {roleKey.replace('_', ' ')}
              </span>
              <span className="text-[11px] text-text-muted">{roleVal.desc}</span>
            </div>

            <ul className="space-y-1.5 text-xs">
              {roleVal.perms.map((p, i) => (
                <li key={i} className="flex items-center gap-2 text-text">
                  <Check className="w-3.5 h-3.5 text-ok shrink-0" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
};
