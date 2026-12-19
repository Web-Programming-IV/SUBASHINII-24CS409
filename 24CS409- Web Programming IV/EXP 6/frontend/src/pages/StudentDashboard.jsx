import { useState } from 'react';
import AlertBanner from '../components/AlertBanner';
import TimetableTable from '../components/TimetableTable';
import TimetableToolbar from '../components/TimetableToolbar';
import WeeklyTimetableGrid from '../components/WeeklyTimetableGrid';
import { useAuth } from '../context/AuthContext';
import useTimetables from '../hooks/useTimetables';

const StudentDashboard = () => {
  const { user } = useAuth();
  const {
    filteredTimetables,
    departments,
    semesters,
    filters,
    handleFilterChange,
    resetFilters,
    loading,
    error,
    setError,
    fetchTimetables,
  } = useTimetables();

  const [viewMode, setViewMode] = useState('weekly');

  return (
    <main className="page-container">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Student Timetable Dashboard</h1>
          <p className="dashboard-subtitle">
            Welcome, {user?.name} ({user?.department || 'General'}
            {user?.semester ? ` • Semester ${user.semester}` : ''}) — Weekly
            Schedule from Monday to Saturday
          </p>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-outline"
            onClick={fetchTimetables}
          >
            Refresh Timetable
          </button>
        </div>
      </div>

      <AlertBanner
        type="error"
        message={error}
        onClose={() => setError('')}
      />

      <TimetableToolbar
        filters={filters}
        onFilterChange={handleFilterChange}
        onResetFilters={resetFilters}
        departments={departments}
        semesters={semesters}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {loading ? (
        <div className="loading-state">Loading your weekly timetable...</div>
      ) : viewMode === 'weekly' ? (
        <WeeklyTimetableGrid timetables={filteredTimetables} isAdmin={false} />
      ) : (
        <TimetableTable timetables={filteredTimetables} isAdmin={false} />
      )}
    </main>
  );
};

export default StudentDashboard;
