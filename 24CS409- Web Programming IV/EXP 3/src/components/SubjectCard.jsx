const SubjectCard = ({ entry, showDay = false }) => (
  <article className="class-card">
    <div className="class-time">
      {showDay ? `${entry.day} • ` : ''}
      {entry.startTime} - {entry.endTime}
    </div>
    <span className="class-code">{entry.subjectCode}</span>
    <div className="class-subject">{entry.subjectName}</div>
    <div className="class-meta">
      <strong>Faculty:</strong> {entry.facultyName}
    </div>
    <div className="class-meta">
      <strong>Room:</strong> {entry.roomNumber}
    </div>
    <div className="class-meta">
      <strong>Class:</strong> {entry.department} &bull; Sem {entry.semester}
    </div>
  </article>
);

export default SubjectCard;
