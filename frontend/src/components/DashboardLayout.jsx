// components/DashboardLayout.jsx
// Consistent sidebar layout shared across all student dashboard pages.
// Groups sidebar items into calm, readable sections matching modern marketplace dashboards.

import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  BellIcon,
  BookmarkIcon,
  BriefcaseIcon,
  CompassIcon,
  FileTextIcon,
  HomeIcon,
  LogoutIcon,
  MenuIcon,
  PackageIcon,
  PlusCircleIcon,
  SettingsIcon,
  UserIcon,
} from './Icons';

const SIDEBAR_GROUPS = [
  {
    heading: 'Workspace',
    items: [
      { label: 'Overview', to: '/dashboard', icon: HomeIcon, end: true },
      { label: 'My Profile', to: '/profile', icon: UserIcon, end: false },
      { label: 'Notifications', to: '/notifications', icon: BellIcon, end: true },
      { label: 'Saved Gigs', to: '/saved-gigs', icon: BookmarkIcon, end: true },
    ],
  },
  {
    heading: 'As a Freelancer',
    items: [
      { label: 'Explore Gigs', to: '/gigs', icon: CompassIcon, end: true },
      { label: 'My Gigs', to: '/dashboard/gigs', icon: BriefcaseIcon, end: true },
      { label: 'Post a Gig', to: '/gigs/create', icon: PlusCircleIcon, end: true },
    ],
  },
  {
    heading: 'Client & Projects',
    items: [
      { label: 'Post a Requirement', to: '/requirements/create', icon: PlusCircleIcon, end: true },
      { label: 'My Proposals', to: '/proposals', icon: FileTextIcon, end: false },
      { label: 'My Orders', to: '/orders', icon: PackageIcon, end: false },
    ],
  },
];

const DashboardLayout = ({ children }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    setSidebarOpen(false);
    await logout();
    navigate('/');
  };

  return (
    <div className="container dashboard-shell">
      {/* Mobile Sidebar Toggle */}
      <div className="mobile-sidebar-bar">
        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={() => setSidebarOpen((prev) => !prev)}
        >
          <MenuIcon />
          <span style={{ marginLeft: '8px' }}>
            {sidebarOpen ? 'Hide Dashboard Menu' : 'Dashboard Menu'}
          </span>
        </button>
      </div>

      {/* Persistent Grouped Dashboard Sidebar */}
      <aside className={`dashboard-sidebar ${sidebarOpen ? 'dashboard-sidebar-open' : ''}`}>
        <nav className="sidebar-nav" aria-label="Dashboard Navigation">
          {SIDEBAR_GROUPS.map((group) => (
            <div key={group.heading} className="sidebar-group">
              <div className="sidebar-heading">{group.heading}</div>
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                      `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`
                    }
                  >
                    <Icon />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          ))}

          <div className="sidebar-group">
            <div className="sidebar-heading">Account</div>
            <NavLink
              to="/settings"
              end
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`
              }
            >
              <SettingsIcon />
              <span>Settings</span>
            </NavLink>

            <button
              type="button"
              onClick={handleLogout}
              className="sidebar-link sidebar-logout"
            >
              <LogoutIcon />
              <span>Logout</span>
            </button>
          </div>
        </nav>
      </aside>

      {/* Active Dashboard Page Content */}
      <section className="dashboard-main">{children}</section>
    </div>
  );
};

export default DashboardLayout;
