const TimetableTable = ({ timetables }) => {
  if (timetables.length === 0) {
    return <div className="empty-state">No classes match the selected filters.</div>;
  }

  return (
    <div className="table-card">
      <div className="table-responsive">
        <table className="timetable-table">
          <thead>
            <tr>
              <th>Day</th>
              <th>Time Slot</th>
              <th>Code</th>
              <th>Subject Name</th>
              <th>Faculty</th>
              <th>Room</th>
              <th>Department</th>
              <th>Semester</th>
            </tr>
          </thead>
          <tbody>
            {timetables.map((entry) => (
              <tr key={entry.id}>
                <td><span className="day-badge">{entry.day}</span></td>
                <td><strong>{entry.startTime} - {entry.endTime}</strong></td>
                <td><span className="class-code">{entry.subjectCode}</span></td>
                <td>{entry.subjectName}</td>
                <td>{entry.facultyName}</td>
                <td>{entry.roomNumber}</td>
                <td>{entry.department}</td>
                <td>{entry.semester}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TimetableTable;
