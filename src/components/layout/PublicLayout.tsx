import React from 'react';
import { Outlet } from 'react-router-dom';
import { ProtoStrip } from '../gov/ProtoStrip';
import { UtilityBar } from '../gov/UtilityBar';
import { GovHeader, TricolourRule } from '../gov/GovHeader';
import { MenuBar, NewsTicker, Breadcrumb } from '../gov/MenuBar';
import { GovFooter } from '../gov/GovFooter';
import { LoginModal } from '../../features/auth/LoginModal';

export const PublicLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-text flex flex-col font-sans antialiased">
      <ProtoStrip />
      <UtilityBar />
      <GovHeader />
      <TricolourRule />
      <MenuBar />
      <NewsTicker />

      <main id="main-content" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-4">
        <Breadcrumb />
        <Outlet />
      </main>

      <GovFooter />
      <LoginModal />
    </div>
  );
};
