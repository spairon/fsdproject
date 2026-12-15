// pages/Login.jsx
// Student login page.
// Sends email and password to POST /api/auth/login, stores the JWT token,
// and redirects to the Dashboard.

import { useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { role: routeRole } = useParams();
  const role = routeRole === 'client' ? 'client' : 'student';
  const redirectTarget = location.state?.from?.pathname || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handles form submission and sends login credentials to the backend
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await login({ email, password, role });
      navigate(redirectTarget, { replace: true });
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || 'Login failed. Please check your email and password.';
      setError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="filter-pills" style={{ marginBottom: '18px' }}>
          <Link
            to="/login/student"
            className={`filter-pill ${role === 'student' ? 'active' : ''}`}
          >
            Student Login
          </Link>
          <Link
            to="/login/client"
            className={`filter-pill ${role === 'client' ? 'active' : ''}`}
          >
            Client Login
          </Link>
        </div>
        <h2>{role === 'student' ? 'Student Login' : 'Client Login'}</h2>
        <p className="auth-subtitle">
          {role === 'student'
            ? 'Log in to offer gigs, find work, and manage projects.'
            : 'Log in to post requirements and hire student talent.'}
        </p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              className="form-input"
              placeholder="Enter your registered email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="form-input"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%' }}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="auth-footer">
          New to CampusGigs? <Link to={`/register/${role}`}>Create an account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
