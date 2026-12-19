import { useMemo, useState } from 'react';
import DailyTimetable from './components/DailyTimetable';
import Navbar from './components/Navbar';
import SubjectCard from './components/SubjectCard';
import TimetableTable from './components/TimetableTable';
import WeeklyGrid from './components/WeeklyGrid';
import { DAYS_OF_WEEK, INITIAL_TIMETABLE } from './data/timetableData';

function App() {
  const [activeTab, setActiveTab] = useState('weekly');
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [dayFilter, setDayFilter] = useState('');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return INITIAL_TIMETABLE.filter((item) => {
      if (dayFilter && item.day !== dayFilter) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const hit =
          item.subjectCode.toLowerCase().includes(q) ||
          item.subjectName.toLowerCase().includes(q) ||
          item.facultyName.toLowerCase().includes(q) ||
          item.roomNumber.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [dayFilter, search]);

  const stats = useMemo(() => ({
    totalSubjects: INITIAL_TIMETABLE.length,
    scheduledDays: new Set(INITIAL_TIMETABLE.map((c) => c.day)).size,
    facultyCount: new Set(INITIAL_TIMETABLE.map((c) => c.facultyName)).size,
  }), []);

  return (
    <>
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="page-container">
        <section className="dashboard-header">
          <div>
            <h1 className="dashboard-title">Student Timetable Dashboard</h1>
            <p className="dashboard-subtitle">
              CSE &bull; Semester 5 &mdash; Weekly, Daily &amp; Subject Cards Schedule (React Components &amp; Props)
            </p>
          </div>
          <span className="role-pill">STUDENT UI (NO AUTH)</span>
        </section>

        <section className="stats-row">
          <div className="stat-box"><div className="stat-label">Total Subjects</div><div className="stat-num">{stats.totalSubjects}</div></div>
          <div className="stat-box"><div className="stat-label">Active Days</div><div className="stat-num">{stats.scheduledDays} / 6</div></div>
          <div className="stat-box"><div className="stat-label">Faculty Members</div><div className="stat-num">{stats.facultyCount}</div></div>
        </section>

        <section className="toolbar-card">
          <div className="filters-group">
            <div className="filter-item">
              <label htmlFor="exp3-search">Search Subjects / Faculty</label>
              <input
                id="exp3-search"
                type="text"
                className="form-input"
                placeholder="Search subject, code, faculty..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {activeTab !== 'daily' && (
              <div className="filter-item">
                <label htmlFor="exp3-day">Filter by Day</label>
                <select
                  id="exp3-day"
                  className="form-select"
                  value={dayFilter}
                  onChange={(e) => setDayFilter(e.target.value)}
                >
                  <option value="">All Days (Mon - Sat)</option>
                  {DAYS_OF_WEEK.map((day) => (
                    <option key={day} value={day}>{day}</option>
                  ))}
                </select>
              </div>
            )}

            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                setSearch('');
                setDayFilter('');
              }}
            >
              Reset Filters
            </button>
          </div>

          <div className="view-toggle">
            {[
              { id: 'weekly', label: 'Weekly' },
              { id: 'daily', label: 'Daily' },
              { id: 'subjects', label: 'Subject Cards' },
              { id: 'table', label: 'Table' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                className={`view-toggle-btn ${activeTab === t.id ? 'active' : ''}`}
                onClick={() => setActiveTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </section>

        {activeTab === 'weekly' && <WeeklyGrid timetables={filtered} />}
        {activeTab === 'daily' && (
          <DailyTimetable
            timetables={filtered}
            selectedDay={selectedDay}
            onSelectDay={setSelectedDay}
          />
        )}
        {activeTab === 'subjects' && (
          filtered.length === 0 ? (
            <div className="empty-state">No subject cards match the search query.</div>
          ) : (
            <div className="cards-grid">
              {filtered.map((entry) => (
                <SubjectCard key={entry.id} entry={entry} showDay />
              ))}
            </div>
          )
        )}
        {activeTab === 'table' && <TimetableTable timetables={filtered} />}
      </main>
    </>
  );
}

export default App;
