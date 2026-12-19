const TimetableTable = ({
  timetables,
  isAdmin = false,
  onEdit,
  onDelete,
}) => {
  if (timetables.length === 0) {
    return (
      <div className="empty-state">
        No timetable records match the current filters.
      </div>
    );
  }

  return (
    <div className="table-card">
      <div className="table-responsive">
        <table className="timetable-table">
          <thead>
            <tr>
              <th>Day</th>
              <th>Time Slot</th>
              <th>Subject Code</th>
              <th>Subject Name</th>
              <th>Faculty</th>
              <th>Room</th>
              <th>Department</th>
              <th>Semester</th>
              {isAdmin && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {timetables.map((entry) => (
              <tr key={entry._id}>
                <td>
                  <span className="day-badge">{entry.day}</span>
                </td>
                <td>
                  <strong>
                    {entry.startTime} - {entry.endTime}
                  </strong>
                </td>
                <td>
                  <span className="class-code">{entry.subjectCode}</span>
                </td>
                <td>{entry.subjectName}</td>
                <td>{entry.facultyName}</td>
                <td>{entry.roomNumber}</td>
                <td>{entry.department}</td>
                <td>{entry.semester}</td>
                {isAdmin && (
                  <td>
                    <div className="table-actions">
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => onEdit(entry)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => onDelete(entry)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TimetableTable;
