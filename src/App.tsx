import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layout Shells
import { PublicLayout } from './components/layout/PublicLayout';
import { UserLayout } from './components/layout/UserLayout';
import { AdminLayout } from './components/layout/AdminLayout';
import { RequireRole } from './features/auth/RequireRole';
import { LoginPage } from './features/auth/LoginPage';

// Public Portal Views (Zone 1)
import { PortalHome } from './features/public/PortalHome';
import { PublicSearch } from './features/public/PublicSearch';
import { PublicParcelView } from './features/public/PublicParcelView';
import { PublicMap } from './features/public/PublicMap';
import { PublicStats, PublicHelp, PublicContact } from './features/public/PublicStats';

// User Tab Views (Zone 3 - role: user)
import { CitizenHome } from './features/citizen/CitizenHome';
import { CitizenParcels } from './features/citizen/CitizenParcels';
import { CitizenParcelDetail } from './features/citizen/CitizenParcelDetail';
import { CitizenRequestWizard } from './features/citizen/CitizenRequestWizard';
import { CitizenRequestsList } from './features/citizen/CitizenRequestsList';

// Admin Page Views (Zone 4 - staff roles)
import { AdminOverview } from './features/admin/AdminOverview';
import { AdminConflicts } from './features/admin/AdminConflicts';
import { AdminConflictDetail } from './features/admin/AdminConflictDetail';
import { AdminIngest } from './features/admin/AdminIngest';
import { AdminHarmonize } from './features/admin/AdminHarmonize';
import { AdminMapWorkspace } from './features/admin/AdminMapWorkspace';
import { AdminChangeDetection } from './features/admin/AdminChangeDetection';
import { AdminCitizenRequests } from './features/admin/AdminCitizenRequests';
import { AdminParcelRegistry } from './features/admin/AdminParcelRegistry';
import { AdminReports } from './features/admin/AdminReports';
import { AdminUsers } from './features/admin/AdminUsers';
import { AdminSettings } from './features/admin/AdminSettings';
import { AdminAuditLog } from './features/admin/AdminAuditLog';

export const App: React.FC = () => {
  return (
    <Routes>
      {/* 1. PUBLIC CITIZEN PORTAL (Zone 1 - No Login Required) */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<PortalHome />} />
        <Route path="/search" element={<PublicSearch />} />
        <Route path="/parcel/:ulpin" element={<PublicParcelView />} />
        <Route path="/map" element={<PublicMap />} />
        <Route path="/stats" element={<PublicStats />} />
        <Route path="/help" element={<PublicHelp />} />
        <Route path="/contact" element={<PublicContact />} />
      </Route>

      {/* Standalone Login Route */}
      <Route path="/login" element={<LoginPage />} />

      {/* 2. USER TAB (Zone 3 - Protected for role = user) */}
      <Route element={<RequireRole allow={['user', 'citizen']} />}>
        <Route element={<UserLayout />}>
          <Route path="/app" element={<CitizenHome />} />
          <Route path="/app/parcels" element={<CitizenParcels />} />
          <Route path="/app/parcels/:ulpin" element={<CitizenParcelDetail />} />
          <Route path="/app/requests" element={<CitizenRequestsList />} />
          <Route path="/app/requests/new" element={<CitizenRequestWizard />} />
        </Route>
      </Route>

      {/* 3. ADMIN PAGE (Zone 4 - Protected for staff roles) */}
      <Route element={<RequireRole allow={['admin', 'officer', 'field_surveyor', 'auditor']} />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminOverview />} />
          <Route path="/admin/map" element={<AdminMapWorkspace />} />
          <Route path="/admin/ingest" element={<AdminIngest />} />
          <Route path="/admin/harmonize" element={<AdminHarmonize />} />
          <Route path="/admin/conflicts" element={<AdminConflicts />} />
          <Route path="/admin/conflicts/:id" element={<AdminConflictDetail />} />
          <Route path="/admin/changes" element={<AdminChangeDetection />} />
          <Route path="/admin/requests" element={<AdminCitizenRequests />} />
          <Route path="/admin/parcels" element={<AdminParcelRegistry />} />
          <Route path="/admin/reports" element={<AdminReports />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
          <Route path="/admin/audit" element={<AdminAuditLog />} />
        </Route>
      </Route>

      {/* Catch-all fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
