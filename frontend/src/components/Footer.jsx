// components/Footer.jsx
// Reusable footer shown at the bottom of every page.
// Keeps core browse links clean; Login/Sign Up are kept in the Navbar and auth pages.

import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong>CampusGigs</strong> — Your Campus. Your Skills. Your Earnings.
        </div>
        <div className="footer-links">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/gigs" className="nav-link">
            Explore Gigs
          </Link>
          <Link to="/talent" className="nav-link">
            Find Talent
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
