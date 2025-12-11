import React, { useState } from "react";
import { 
  LayoutDashboard, 
  FolderKanban, 
  CheckSquare, 
  Users, 
  BarChart3, 
  Settings, 
  Building2,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const navigationItems = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Projects",
    url:"/dashboard/project-list",
    icon: FolderKanban,
    // children: [
    //   { title: "All Projects", url: "/dashboard/project-list" },
    //   { title: "Project Details", url: "/dashboard/project-details" }
    // ]
  },
  {
    title: "Tasks",
    url: "/dashboard/tasks",
    icon: CheckSquare,
  },
  {
    title: "Team",
    url: "/dashboard/teams",
    icon: Users,
  },
  {
    title: "Reports",
    url: "/dashboard/reports",
    icon: BarChart3,
  },
  {
    title: "Settings",
    url: "/dashboard/settings",
    icon: Settings,
  },
];

export function AppSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const location = useLocation();

  const toggleSidebar = () => setIsCollapsed(!isCollapsed);

  const toggleMenu = (title) => {
    setOpenMenu(openMenu === title ? null : title);
  };

  return (
    <div
      className={`flex fixed inset-y-0 z-10 h-svh w-(--sidebar-width) flex-col h-full bg-gray-900 text-white 
      ${isCollapsed ? "w-16" : "w-64"} transition-all sticky duration-300`}
    >
      {/* Sidebar Header */}
      <div className="border-b border-gray-700 p-4">
        <div className="flex items-center gap-2">
          <div className="flex aspect-square w-8 items-center justify-center rounded-lg bg-orange-600">
            <Building2 className="w-4 h-4 text-white" />
          </div>

          {!isCollapsed && (
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-semibold">ProjectHub</span>
              <span className="truncate text-xs text-gray-400">
                Management Portal
              </span>
            </div>
          )}

          <button
            onClick={toggleSidebar}
            className="p-1 rounded-md hover:bg-gray-800 transition-colors"
          >
            {isCollapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 p-4">
        {!isCollapsed && (
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Navigation
          </h3>
        )}

        <nav className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const hasChildren = item.children && item.children.length > 0;

            // FIX: Dashboard active ONLY on exact URL
            const isParentActive =
              item.url && location.pathname === item.url;

            // Child active logic
            const isChildActive =
              hasChildren &&
              item.children.some((child) =>
                location.pathname.startsWith(child.url)
              );

            // Parent active when child active OR itself active
            const isActive = isParentActive || isChildActive;

            // Auto open submenu if child active
            const isOpen = openMenu === item.title || isChildActive;

            return (
              <div key={item.title}>
                {/* If parent has children → button */}
                {hasChildren ? (
                  <button
                    type="button"
                    onClick={() => toggleMenu(item.title)}
                    className={`flex items-center w-full p-2 rounded-md transition-colors
                      ${
                        isActive
                          ? "bg-gray-800 text-white"
                          : "text-gray-300 hover:bg-gray-800"
                      }
                      ${isCollapsed ? "justify-center" : ""}
                    `}
                  >
                    <Icon className="w-5 h-5" />
                    {!isCollapsed && (
                      <span className="ml-3 flex-1 text-left">{item.title}</span>
                    )}

                    {!isCollapsed && (
                      <ChevronRight
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isOpen ? "rotate-90" : ""
                        }`}
                      />
                    )}
                  </button>
                ) : (
                  // Normal link (no children)
                  <Link
                    to={item.url}
                    className={`flex items-center w-full p-2 rounded-md transition-colors
                      ${
                        isActive
                          ? "bg-gray-800 text-white"
                          : "text-gray-300 hover:bg-gray-800"
                      }
                      ${isCollapsed ? "justify-center" : ""}
                    `}
                  >
                    <Icon className="w-5 h-5" />
                    {!isCollapsed && (
                      <span className="ml-3 flex-1 text-left">{item.title}</span>
                    )}
                  </Link>
                )}

                {/* Submenu */}
                {hasChildren && isOpen && !isCollapsed && (
                  <div className="ml-10 mt-1 space-y-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.title}
                        to={child.url}
                        className={`block p-2 rounded-md text-sm transition-colors
                          ${
                            location.pathname.startsWith(child.url)
                              ? "bg-gray-800 text-white"
                              : "text-gray-400 hover:bg-gray-700"
                          }
                        `}
                      >
                        {child.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
