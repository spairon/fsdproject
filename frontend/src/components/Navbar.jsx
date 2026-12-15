// components/Navbar.jsx
// Clean, marketplace-style top navigation bar with minimal clutter.
// Top bar focuses on core discovery + Dashboard; secondary links live in the Profile dropdown and Sidebar.

import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CloseIcon, LogoutIcon, MenuIcon, UserIcon } from './Icons';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  // Close menus automatically whenever the route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setProfileMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = async () => {
    setMobileMenuOpen(false);
    setProfileMenuOpen(false);
    await logout();
    navigate('/');
  };

  const getNavLinkClass = ({ isActive }) =>
    `nav-link ${isActive ? 'nav-link-active' : ''}`;

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo">
          <img
            src="/images/campusgigs-logo.png"
            alt="CampusGigs"
            className="brand-logo-image"
          />
        </Link>

        {/* Hamburger toggle visible on mobile screens */}
        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>

        {/* Clean Desktop Horizontal Nav + Mobile Drawer */}
        <nav className={`nav-links ${mobileMenuOpen ? 'nav-links-open' : ''}`}>
          <NavLink to="/" end className={getNavLinkClass}>
            Home
          </NavLink>
          <NavLink to="/gigs" className={getNavLinkClass}>
            Explore Gigs
          </NavLink>
          <NavLink to="/talent" className={getNavLinkClass}>
            Find Talent
          </NavLink>

          {!user ? (
            <div className="nav-auth-group">
              <Link to="/register/student" className="btn btn-primary btn-sm">
                Join as Student
              </Link>
              <Link to="/register/client" className="btn btn-outline btn-sm">
                Join as Client
              </Link>
            </div>
          ) : (
            <>
              {/* Desktop Profile Dropdown */}
              <div className="profile-dropdown-wrapper">
                <button
                  type="button"
                  className="btn btn-outline btn-sm profile-trigger"
                  onClick={() => setProfileMenuOpen((prev) => !prev)}
                  aria-expanded={profileMenuOpen}
                >
                  <UserIcon />
                  <span>{user.name.split(' ')[0]}</span>
                </button>

                {profileMenuOpen && (
                  <div className="profile-dropdown-menu">
                    <Link to="/profile" className="dropdown-item">
                      My Profile
                    </Link>
                    <Link to="/proposals" className="dropdown-item">
                      Proposals &amp; Requests
                    </Link>
                    <Link to="/orders" className="dropdown-item">
                      My Orders
                    </Link>
                    <Link to="/notifications" className="dropdown-item">
                      Notifications
                    </Link>
                    <Link to="/saved-gigs" className="dropdown-item">
                      Saved Gigs
                    </Link>
                    <Link to="/settings" className="dropdown-item">
                      Settings
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="dropdown-item dropdown-item-danger"
                    >
                      <LogoutIcon />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Mobile-only account links */}
              <div className="mobile-only-links">
                <NavLink to="/profile" className={getNavLinkClass}>
                  My Profile
                </NavLink>
                <NavLink to="/proposals" className={getNavLinkClass}>
                  Proposals &amp; Requests
                </NavLink>
                <NavLink to="/orders" className={getNavLinkClass}>
                  My Orders
                </NavLink>
                <NavLink to="/notifications" className={getNavLinkClass}>
                  Notifications
                </NavLink>
                <button type="button" onClick={handleLogout} className="btn btn-outline btn-sm">
                  Logout
                </button>
              </div>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
