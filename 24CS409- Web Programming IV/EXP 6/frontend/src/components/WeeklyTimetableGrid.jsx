import { DAYS_OF_WEEK } from '../utils/validation';

const WeeklyTimetableGrid = ({
  timetables,
  isAdmin = false,
  onEdit,
  onDelete,
}) => {
  const groupedByDay = DAYS_OF_WEEK.reduce((acc, day) => {
    acc[day] = timetables.filter((item) => item.day === day);
    return acc;
  }, {});

  return (
    <div className="weekly-grid">
      {DAYS_OF_WEEK.map((day) => {
        const dayEntries = groupedByDay[day] || [];

        return (
          <section key={day} className="day-column">
            <div className="day-column-header">
              <span className="day-name">{day}</span>
              <span className="day-count">{dayEntries.length}</span>
            </div>

            <div className="day-classes">
              {dayEntries.length === 0 ? (
                <div className="empty-day">No classes scheduled</div>
              ) : (
                dayEntries.map((entry) => (
                  <article key={entry._id} className="class-card">
                    <div className="class-time">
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
                      <strong>Class:</strong> {entry.department} &bull; Sem{' '}
                      {entry.semester}
                    </div>

                    {isAdmin && (
                      <div className="class-actions">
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
                    )}
                  </article>
                ))
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
};

export default WeeklyTimetableGrid;
