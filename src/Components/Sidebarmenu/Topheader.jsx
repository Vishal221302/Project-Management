import React, { useState } from "react";
import { Search, Bell, User, Moon, Sun, Monitor, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function TopHeader({ onSidebarToggle }) {
  const [theme, setTheme] = useState("light");
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    // You can add logic here to apply the theme to the document
  };
const handlelogout = () => {
  localStorage.removeItem('auth_token');
  localStorage.removeItem('user_data');
  navigate('/login');
  window.location.reload(); // 👈 Force reload
};


  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:bg-gray-900/95 dark:supports-[backdrop-filter]:bg-gray-900/60">
      <div className="flex h-16 items-center gap-4 px-6">
        {/* Sidebar Toggle */}
        <button 
          onClick={onSidebarToggle}
          className="md:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Search Bar */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input 
              placeholder="Search projects, tasks, or team members..." 
              className="pl-10 pr-4 py-2 w-full bg-gray-100/50 dark:bg-gray-800/50 rounded-md border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:focus:ring-blue-600 dark:focus:border-blue-600"
            />
          </div>
        </div>

        <div className="flex-1" />

        {/* Theme Toggle and Notifications */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <div className="flex items-center border rounded-md dark:border-gray-700">
            <button
              onClick={() => handleThemeChange("light")}
              className={`h-8 w-8 rounded-r-none flex items-center justify-center ${
                theme === "light" 
                  ? "bg-blue-600 text-white" 
                  : "bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
              }`}
            >
              <Sun className="h-4 w-4" />
            </button>
            <button
              onClick={() => handleThemeChange("dark")}
              className={`h-8 w-8 rounded-none border-x flex items-center justify-center ${
                theme === "dark" 
                  ? "bg-blue-600 text-white" 
                  : "bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
              } dark:border-gray-700`}
            >
              <Moon className="h-4 w-4" />
            </button>
            <button
              onClick={() => handleThemeChange("system")}
              className={`h-8 w-8 rounded-l-none flex items-center justify-center ${
                theme === "system" 
                  ? "bg-blue-600 text-white" 
                  : "bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
              }`}
            >
              <Monitor className="h-4 w-4" />
            </button>
          </div>

          {/* Notifications */}
          <div className="relative">
            <button 
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className="relative p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs h-5 w-5 rounded-full flex items-center justify-center">
                3
              </span>
            </button>

            {isNotificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-md shadow-lg border border-gray-200 dark:border-gray-700 z-50">
                <div className="p-3 border-b border-gray-200 dark:border-gray-700">
                  <h3 className="font-semibold">Notifications</h3>
                </div>
                <div className="divide-y divide-gray-200 dark:divide-gray-700">
                  <div className="p-3 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer">
                    <div className="flex flex-col gap-1">
                      <p className="text-sm font-medium">New task assigned</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">You have been assigned to "Update user interface"</p>
                    </div>
                  </div>
                  <div className="p-3 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer">
                    <div className="flex flex-col gap-1">
                      <p className="text-sm font-medium">Project deadline approaching</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Mobile App Redesign is due in 2 days</p>
                    </div>
                  </div>
                  <div className="p-3 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer">
                    <div className="flex flex-col gap-1">
                      <p className="text-sm font-medium">Team member joined</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Sarah Johnson joined the Design team</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="ml-4">
          {/* User Profile */}
          <div className="relative">
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="relative h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center"
            >
              <span className="text-sm font-medium text-blue-800 dark:text-blue-200">JD</span>
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-md shadow-lg border border-gray-200 dark:border-gray-700 z-50">
                <div className="p-3 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">John Doe</p>
                    <p className="text-xs leading-none text-gray-500 dark:text-gray-400">john.doe@company.com</p>
                  </div>
                </div>
                <div className="p-1">
                  <div className="flex items-center p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    <span className="text-sm">Profile</span>
                  </div>
                  <div className="flex items-center p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
                    <span className="text-sm">Settings</span>
                  </div>
                </div>
                <div className="p-1 border-t border-gray-200 dark:border-gray-700">
                  <div onClick={handlelogout} className="flex items-center p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
                    <span className="text-sm">Log out</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}