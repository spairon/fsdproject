// pages/BrowseStudents.jsx
// Lets clients search for skilled students by skill, name, college, or department.
// Uses SearchBar and StudentCard to display matching student profiles from MongoDB.

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import SearchBar from '../components/SearchBar';
import StudentCard from '../components/StudentCard';

const QUICK_SKILLS = [
  'All',
  'React',
  'Figma',
  'Canva',
  'Video Editing',
  'Python',
  'PowerPoint',
  'Content Writing',
];

const BrowseStudents = () => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedSkill, setSelectedSkill] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStudents = async () => {
      setLoading(true);
      setError('');
      try {
        const effectiveQuery =
          search.trim() || (selectedSkill !== 'All' ? selectedSkill : undefined);
        const response = await api.get('/users', {
          params: { search: effectiveQuery },
        });
        setStudents(response.data.students);
      } catch (err) {
        setError('Could not load students. Make sure the backend server is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, [search, selectedSkill]);

  const handleSkillClick = (skill) => {
    setSelectedSkill(skill);
    if (skill !== 'All') {
      setSearch(skill);
    } else {
      setSearch('');
    }
  };

  return (
    <div className="section">
      <div className="container">
        <div className="dashboard-header">
          <div>
            <h2>Find Talent &amp; Skills</h2>
            <p className="meta-small">
              Looking for a specific skill or student freelancer on campus? Search below.
            </p>
          </div>
        </div>

        <SearchBar
          value={search}
          onChange={(val) => {
            setSearch(val);
            if (!val) setSelectedSkill('All');
          }}
          placeholder="Search by skill (e.g., React, Figma, Video Editing), student name, or college..."
        />

        <div className="filter-pills">
          {QUICK_SKILLS.map((skill) => (
            <button
              key={skill}
              type="button"
              onClick={() => handleSkillClick(skill)}
              className={`filter-pill ${selectedSkill === skill ? 'active' : ''}`}
            >
              {skill}
            </button>
          ))}
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <p>Loading students...</p>
        ) : students.length === 0 ? (
          <div className="card" style={{ textAlign: 'center' }}>
            <p>No students found matching &quot;{search}&quot;.</p>
          </div>
        ) : (
          <div className="student-list-grid">
            {students.map((student) => (
              <StudentCard key={student._id} student={student} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BrowseStudents;
