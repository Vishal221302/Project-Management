import React, { useState, createContext, useContext } from 'react';
import { TopHeader } from '../Components/Sidebarmenu/Topheader';
import { AppSidebar } from '../Components/Sidebarmenu/SidebarMenu';
import Dashboard from './Dashboard';
import { Outlet } from 'react-router-dom';

// Create Sidebar Context
const SidebarContext = createContext();

// Custom Sidebar Provider Component
const SidebarProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(true);
  
  return (
    <SidebarContext.Provider value={{ isOpen, setIsOpen }}>
      {children}
    </SidebarContext.Provider>
  );
};

// Main Layout Component
const RootLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <SidebarProvider>
        <div className="flex min-h-screen">
          <AppSidebar />
          <div className="flex-1 flex flex-col">
            <TopHeader />
              <main className="flex-1 p-6 bg-gray-50/50">
                  <Outlet />
              </main>
          </div>
        </div>
      </SidebarProvider>
    </div>
  );
};

export default RootLayout;