// pages/ExploreGigs.jsx
// Displays all student gigs from MongoDB with SearchBar and CategoryFilter controls.

import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../services/api';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import GigCard from '../components/GigCard';

const ExploreGigs = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const initialSearch = searchParams.get('search') || '';

  const [gigs, setGigs] = useState([]);
  const [requirements, setRequirements] = useState([]);
  const [search, setSearch] = useState(initialSearch);
  const [category, setCategory] = useState(initialCategory);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchGigs = async () => {
      setLoading(true);
      setError('');
      try {
        const [gigResponse, requirementResponse] = await Promise.all([
          api.get('/gigs', {
            params: {
              search: search.trim() || undefined,
              category: category !== 'All' ? category : undefined,
            },
          }),
          api.get('/requirements', { params: { status: 'open' } }),
        ]);
        setGigs(gigResponse.data.gigs);
        const term = search.trim().toLowerCase();
        const matchingRequirements = requirementResponse.data.requirements.filter((requirement) => {
          const matchesCategory =
            category === 'All' || requirement.category === category;
          const matchesSearch =
            !term ||
            requirement.title?.toLowerCase().includes(term) ||
            requirement.description?.toLowerCase().includes(term) ||
            requirement.skills?.some((skill) => skill.toLowerCase().includes(term));
          return matchesCategory && matchesSearch;
        });
        setRequirements(matchingRequirements);
      } catch (err) {
        setError('Could not load gigs. Make sure the backend server is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchGigs();
  }, [search, category]);

  return (
    <div className="section">
      <div className="container">
        <div className="dashboard-header">
          <div>
            <h2>Explore Student Gigs</h2>
            <p className="meta-small">Discover services offered by skilled college students.</p>
          </div>
          <Link to="/gigs/create" className="btn btn-primary">
            + Post a Gig
          </Link>
        </div>

        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search gigs by title, description, or skill (e.g., Logo, React, Video)..."
        />

        <CategoryFilter selectedCategory={category} onSelect={setCategory} />

        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <p>Loading gigs...</p>
        ) : gigs.length === 0 ? (
          <div className="card" style={{ textAlign: 'center' }}>
            <p>No gigs found matching your search or category yet.</p>
          </div>
        ) : (
          <div className="cards-grid">
            {gigs.map((gig) => (
              <GigCard key={gig._id} gig={gig} />
            ))}
          </div>
        )}

        {requirements.length > 0 && (
          <div style={{ marginTop: '44px' }}>
            <div className="dashboard-header">
              <div>
                <h2>Campus Requests</h2>
                <p className="meta-small">Open work posted by students and campus clients.</p>
              </div>
              <Link to="/requirements/create" className="btn btn-outline btn-sm">
                + Post a Requirement
              </Link>
            </div>
            <div className="cards-grid">
              {requirements.map((requirement) => (
                <div key={requirement._id} className="card gig-card">
                  <div className="card-top-row">
                    <span className="badge badge-blue">{requirement.category}</span>
                    <span className="price-tag">₹{requirement.budget}</span>
                  </div>
                  <h3 className="card-title">{requirement.title}</h3>
                  <p className="card-desc">
                    {requirement.description.length > 120
                      ? `${requirement.description.slice(0, 120)}...`
                      : requirement.description}
                  </p>
                  <div className="card-footer-row">
                    <span className="meta-small">
                      {requirement.deadlineDays} day delivery
                    </span>
                    <Link
                      to={`/requirements/${requirement._id}`}
                      className="btn btn-outline btn-sm"
                    >
                      View Request
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExploreGigs;
