import { DAYS_OF_WEEK } from '../data/timetableData';
import SubjectCard from './SubjectCard';

const DailyTimetable = ({ timetables, selectedDay, onSelectDay }) => {
  const dayClasses = timetables.filter((item) => item.day === selectedDay);

  return (
    <div>
      <div className="daily-tabs" role="tablist" aria-label="Select Day">
        {DAYS_OF_WEEK.map((day) => {
          const count = timetables.filter((t) => t.day === day).length;
          return (
            <button
              key={day}
              type="button"
              role="tab"
              aria-selected={selectedDay === day}
              className={`daily-tab ${selectedDay === day ? 'active' : ''}`}
              onClick={() => onSelectDay(day)}
            >
              {day} ({count})
            </button>
          );
        })}
      </div>

      {dayClasses.length === 0 ? (
        <div className="empty-state">No classes scheduled on {selectedDay}.</div>
      ) : (
        <div className="cards-grid">
          {dayClasses.map((entry) => (
            <SubjectCard key={entry.id} entry={entry} showDay />
          ))}
        </div>
      )}
    </div>
  );
};

export default DailyTimetable;
