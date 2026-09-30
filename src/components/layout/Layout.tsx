import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { useApp } from '../../lib/store';

export const Layout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { currentUser } = useApp();
  const isCitizen = currentUser.role === 'citizen';

  return (
    <div className="min-h-screen bg-bg text-text flex flex-col font-sans antialiased selection:bg-accent-soft selection:text-accent">
      <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex-1 flex">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Main Content Area (offset by 220px on desktop) */}
        <main className={`flex-1 min-w-0 px-4 sm:px-6 py-6 transition-all duration-200 lg:pl-[244px] ${
          isCitizen ? 'pb-20 lg:pb-12' : 'pb-12'
        }`}>
          <div className="max-w-[1280px] mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};
