// components/ProfileCard.jsx
// Reusable component displaying full student details, skills, bio, and average rating.

const ProfileCard = ({ student, averageRating = 0, totalReviews = 0 }) => {
  if (!student) return null;

  return (
    <div className="card profile-card">
      <div className="student-header">
        <div className="avatar-circle avatar-lg">
          {student.profilePicture ? (
            <img src={student.profilePicture} alt={student.name} className="avatar-img" />
          ) : (
            student.name?.charAt(0).toUpperCase()
          )}
        </div>

        <div>
          <h2>{student.name}</h2>
          <p className="meta-small">{student.college}</p>
          <p className="meta-small">
            {student.department || 'Department not set'}
            {student.year ? ` • ${student.year}` : ''}
          </p>
          {totalReviews > 0 ? (
            <p className="rating-text">
              ★ {averageRating} / 5 ({totalReviews} review{totalReviews > 1 ? 's' : ''})
            </p>
          ) : (
            <p className="meta-small">No reviews yet</p>
          )}
        </div>
      </div>

      {student.bio && (
        <p style={{ marginTop: '16px', color: 'var(--text-main)' }}>{student.bio}</p>
      )}

      {student.skills && student.skills.length > 0 && (
        <div className="tag-list" style={{ marginTop: '14px' }}>
          {student.skills.map((skill) => (
            <span key={skill} className="tag-chip">
              {skill}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProfileCard;
