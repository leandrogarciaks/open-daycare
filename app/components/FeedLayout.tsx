"use client";

import { useState, type ReactNode } from "react";
import { MobileMenuButton } from "./MobileMenuButton";
import { Sidebar } from "./Sidebar";

interface FeedLayoutProps {
  children: ReactNode;
}

export function FeedLayout({ children }: FeedLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen((current) => !current);
  };

  return (
    <div className="flex min-h-screen bg-cream">
      {isSidebarOpen && <Sidebar />}
      <main className="h-screen flex-1 min-w-0 overflow-y-auto">
        <div className="sticky top-0 z-10 flex justify-end px-6 pt-4">
          <MobileMenuButton open={isSidebarOpen} onToggle={toggleSidebar} />
        </div>
        {children}
      </main>
    </div>
  );
}
