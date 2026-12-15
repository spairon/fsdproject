// components/StudentCard.jsx
// Reusable card showing a student summary with a link to their profile.

import { Link } from 'react-router-dom';

const StudentCard = ({ student }) => {
  return (
    <div className="card student-list-card">
      <div className="student-header">
        <div className="avatar-circle">
          {student.profilePicture ? (
            <img src={student.profilePicture} alt={student.name} className="avatar-img" />
          ) : (
            student.name?.charAt(0).toUpperCase()
          )}
        </div>
        <div>
          <h3 style={{ marginBottom: '2px' }}>{student.name}</h3>
          <p className="meta-small">{student.college}</p>
        </div>
      </div>

      <div className="student-list-info">
        <p className="meta-small">
          {student.department || 'Student'} {student.year ? `• ${student.year}` : ''}
        </p>
        {student.skills && student.skills.length > 0 && (
          <div className="tag-list">
            {student.skills.slice(0, 4).map((skill) => (
              <span key={skill} className="tag-chip">
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="student-list-action">
        <Link to={`/talent/${student._id}`} className="btn btn-outline btn-sm">
          View Profile
        </Link>
      </div>
    </div>
  );
};

export default StudentCard;
