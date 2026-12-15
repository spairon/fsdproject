// pages/Home.jsx
// Expanded landing page inspired by modern freelance marketplaces (Fiverr / Contra / Upwork).
// Features a larger Hero with search + custom campus image, live Gigs and Client Requirements from MongoDB,
// and clear 4-step workflow for both clients and student freelancers.

import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { CATEGORIES } from '../services/api';
import GigCard from '../components/GigCard';

const Home = () => {
  const navigate = useNavigate();

  const [heroSearch, setHeroSearch] = useState('');
  const [featuredGigs, setFeaturedGigs] = useState([]);
  const [openRequirements, setOpenRequirements] = useState([]);

  useEffect(() => {
    const loadHighlights = async () => {
      try {
        const [gigsRes, reqRes] = await Promise.all([
          api.get('/gigs'),
          api.get('/requirements', { params: { status: 'open' } }),
        ]);
        setFeaturedGigs(gigsRes.data.gigs.slice(0, 3));
        setOpenRequirements(reqRes.data.requirements.slice(0, 3));
      } catch (error) {
        // Keep home page clean if backend is offline
      }
    };
    loadHighlights();
  }, []);

  const handleHeroSearch = (event) => {
    event.preventDefault();
    const term = heroSearch.trim();
    navigate(term ? `/gigs?search=${encodeURIComponent(term)}` : '/gigs');
  };

  return (
    <div>
      {/* Expanded Hero Section */}
      <section className="hero hero-expanded">
        <div className="container">
          <div className="campus-hero-card">
            <div className="campus-hero-copy">
              <span className="campus-hero-tagline">
                <span aria-hidden="true"></span>
                Good things happen on campus
              </span>
            <h1 className="hero-title hero-title-lg">
              Small gigs.<br />
              <span>Big campus</span> energy.
            </h1>
            <p className="hero-description campus-hero-description">
              Get the help you need from someone who gets student life.
              Or turn your skills into your next side gig.
            </p>

            <form onSubmit={handleHeroSearch} className="hero-search-form">
              <input
                type="text"
                className="form-input hero-search-input"
                placeholder="Search tutoring, design, coding..."
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
              />
              <button type="submit" className="btn btn-primary">
                Search
              </button>
            </form>

            <div className="hero-actions">
              <Link to="/gigs" className="btn campus-hero-primary">
                Find your gig <span aria-hidden="true">↓</span>
              </Link>
              <Link to="/requirements/create" className="btn campus-hero-secondary">
                Offer a service <span aria-hidden="true">→</span>
              </Link>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Skill Categories */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Browse by Campus Skill Category</h2>
            <p>Jump straight into the services students offer most.</p>
          </div>

          <div className="category-pills">
            {CATEGORIES.filter((cat) => cat !== 'All').map((category) => (
              <Link
                key={category}
                to={`/gigs?category=${encodeURIComponent(category)}`}
                className="category-pill"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Student Gigs (Live from MongoDB) */}
      {featuredGigs.length > 0 && (
        <section className="section section-tinted">
          <div className="container">
            <div className="dashboard-header">
              <div>
                <h2>Featured Student Gigs</h2>
                <p className="meta-small">Ready-to-hire services published by classmates.</p>
              </div>
              <Link to="/gigs" className="btn btn-outline btn-sm">
                View All Gigs →
              </Link>
            </div>

            <div className="cards-grid">
              {featuredGigs.map((gig) => (
                <GigCard key={gig._id} gig={gig} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Open Client Requirements (Live from MongoDB) */}
      <section className="section">
        <div className="container">
          <div className="dashboard-header">
            <div>
              <h2>Latest Client Requirements</h2>
              <p className="meta-small">
                Clients post what they need—students submit proposals and get hired.
              </p>
            </div>
            <div className="hero-actions">
              <Link to="/requirements/create" className="btn btn-primary btn-sm">
                + Post a Requirement
              </Link>
              <Link to="/requirements" className="btn btn-outline btn-sm">
                Browse All Work →
              </Link>
            </div>
          </div>

          {openRequirements.length === 0 ? (
            <div className="card">
              <p style={{ marginBottom: '12px' }}>No open requirements posted yet.</p>
              <Link to="/requirements/create" className="btn btn-primary btn-sm">
                Post the First Requirement
              </Link>
            </div>
          ) : (
            <div className="cards-grid">
              {openRequirements.map((req) => (
                <div key={req._id} className="card gig-card">
                  <div className="card-top-row">
                    <span className="badge badge-blue">{req.category}</span>
                    <span className="price-tag">Budget: ₹{req.budget}</span>
                  </div>
                  <h3 className="card-title">{req.title}</h3>
                  <p className="card-desc">
                    {req.description.length > 105
                      ? `${req.description.slice(0, 105)}...`
                      : req.description}
                  </p>
                  <div className="card-footer-row">
                    <span className="meta-small">
                      By {req.client?.name} • {req.deadlineDays}d
                    </span>
                    <Link to={`/requirements/${req._id}`} className="btn btn-outline btn-sm">
                      View &amp; Apply
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* How CampusGigs Works */}
      <section className="section section-tinted">
        <div className="container">
          <div className="section-header">
            <h2>How CampusGigs Works</h2>
            <p>A simple 4-step workflow connecting student clients and freelancers.</p>
          </div>

          <div className="cards-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            <div className="card">
              <span className="flow-step" style={{ marginBottom: '10px' }}>1</span>
              <h3>Post Requirement or Browse Gigs</h3>
              <p>Clients describe their task and budget, or pick a ready-made gig.</p>
            </div>
            <div className="card">
              <span className="flow-step" style={{ marginBottom: '10px' }}>2</span>
              <h3>Receive Student Requests</h3>
              <p>Skilled students apply with their price, delivery time, and pitch.</p>
            </div>
            <div className="card">
              <span className="flow-step" style={{ marginBottom: '10px' }}>3</span>
              <h3>Accept &amp; Start Order</h3>
              <p>Accepting a proposal automatically creates a tracked project order.</p>
            </div>
            <div className="card">
              <span className="flow-step" style={{ marginBottom: '10px' }}>4</span>
              <h3>Deliver &amp; Rate</h3>
              <p>Freelancer submits the finished work, client completes it, and leaves a review.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
