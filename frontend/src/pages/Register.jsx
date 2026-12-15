// pages/Register.jsx
// Student registration page.
// Lets a new student enter their academic details AND add their skills right when joining CampusGigs.

import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SUGGESTED_SKILLS = [
  'React',
  'Figma',
  'Canva',
  'Video Editing',
  'Python',
  'JavaScript',
  'Content Writing',
  'PowerPoint',
];

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const { role: routeRole } = useParams();
  const role = routeRole === 'client' ? 'client' : 'student';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    college: '',
    department: '',
    year: '',
    skills: '',
    bio: '',
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Allows students to click a suggested skill chip to quickly add it to their skills list
  const handleAddSuggestedSkill = (skill) => {
    const currentSkills = formData.skills
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (!currentSkills.some((s) => s.toLowerCase() === skill.toLowerCase())) {
      const updated = [...currentSkills, skill].join(', ');
      setFormData((prev) => ({ ...prev, skills: updated }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setIsSubmitting(true);
    try {
      await register({ ...formData, role });
      navigate('/dashboard');
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || 'Registration failed. Please check your details.';
      setError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card" style={{ maxWidth: '560px' }}>
        <div className="filter-pills" style={{ marginBottom: '18px' }}>
          <Link
            to="/register/student"
            className={`filter-pill ${role === 'student' ? 'active' : ''}`}
          >
            Join as Student
          </Link>
          <Link
            to="/register/client"
            className={`filter-pill ${role === 'client' ? 'active' : ''}`}
          >
            Join as Client
          </Link>
        </div>
        <h2>{role === 'student' ? 'Join as a Student' : 'Join as a Client'}</h2>
        <p className="auth-subtitle">
          {role === 'student'
            ? 'Create your student account and showcase skills to find work on campus.'
            : 'Create a client account to post requirements and hire student talent.'}
        </p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name" className="form-label">
              Full Name *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              className="form-input"
              placeholder="e.g., Aarav Sharma"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">
              College Email *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="form-input"
              placeholder="e.g., aarav@college.edu"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password *
            </label>
            <input
              id="password"
              name="password"
              type="password"
              className="form-input"
              placeholder="Minimum 6 characters"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {role === 'student' && (
            <>
              <div className="form-group">
                <label htmlFor="college" className="form-label">
                  College / University *
                </label>
                <input
                  id="college"
                  name="college"
                  type="text"
                  className="form-input"
                  placeholder="e.g., National Institute of Technology"
                  value={formData.college}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="department" className="form-label">
                    Department
                  </label>
                  <input
                    id="department"
                    name="department"
                    type="text"
                    className="form-input"
                    placeholder="e.g., Computer Science"
                    value={formData.department}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="year" className="form-label">
                    Year of Study
                  </label>
                  <select
                    id="year"
                    name="year"
                    className="form-input"
                    value={formData.year}
                    onChange={handleChange}
                  >
                    <option value="">Select year</option>
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                    <option value="Postgraduate">Postgraduate</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="skills" className="form-label">
                  Your Skills (comma separated — click below to quick-add)
                </label>
                <input
                  id="skills"
                  name="skills"
                  type="text"
                  className="form-input"
                  placeholder="e.g., React, Figma, Video Editing, Python"
                  value={formData.skills}
                  onChange={handleChange}
                />
                <div className="filter-pills" style={{ marginTop: '8px', marginBottom: 0 }}>
                  {SUGGESTED_SKILLS.map((skill) => (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => handleAddSuggestedSkill(skill)}
                      className="filter-pill"
                      style={{ padding: '4px 10px', fontSize: '0.8rem' }}
                    >
                      + {skill}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          <div className="form-group">
            <label htmlFor="bio" className="form-label">
              Short Bio (optional)
            </label>
            <textarea
              id="bio"
              name="bio"
              rows="2"
              className="form-input"
              placeholder="Tell fellow students what kind of projects you can help with..."
              value={formData.bio}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%' }}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Creating Account...' : 'Join CampusGigs'}
          </button>
        </form>

        <div className="auth-footer">
          <p>Already have an account?</p>
          <div className="auth-role-links">
            <Link to="/login/student">Student Login</Link>
            <Link to="/login/client">Client Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
