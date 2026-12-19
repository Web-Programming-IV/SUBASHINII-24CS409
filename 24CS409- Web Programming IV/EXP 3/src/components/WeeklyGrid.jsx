import { DAYS_OF_WEEK } from '../data/timetableData';
import SubjectCard from './SubjectCard';

const WeeklyGrid = ({ timetables }) => (
  <div className="weekly-grid">
    {DAYS_OF_WEEK.map((day) => {
      const items = timetables.filter((item) => item.day === day);
      return (
        <section key={day} className="day-column">
          <div className="day-column-header">
            <span className="day-name">{day}</span>
            <span className="day-count">{items.length}</span>
          </div>
          <div className="day-classes">
            {items.length === 0 ? (
              <div className="empty-day">No classes scheduled</div>
            ) : (
              items.map((entry) => <SubjectCard key={entry.id} entry={entry} />)
            )}
          </div>
        </section>
      );
    })}
  </div>
);

export default WeeklyGrid;
