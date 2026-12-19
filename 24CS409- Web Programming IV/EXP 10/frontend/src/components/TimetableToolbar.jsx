import { DAYS_OF_WEEK } from '../utils/validation';

const TimetableToolbar = ({
  filters,
  onFilterChange,
  onResetFilters,
  departments,
  semesters,
  viewMode,
  onViewModeChange,
}) => {
  return (
    <div className="toolbar-card">
      <div className="filters-group">
        <div className="filter-item">
          <label htmlFor="filter-search">Search</label>
          <input
            id="filter-search"
            type="text"
            className="form-input"
            placeholder="Subject, code, faculty, room..."
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
          />
        </div>

        <div className="filter-item">
          <label htmlFor="filter-day">Day (Mon - Sat)</label>
          <select
            id="filter-day"
            className="form-select"
            value={filters.day}
            onChange={(e) => onFilterChange('day', e.target.value)}
          >
            <option value="">All Days</option>
            {DAYS_OF_WEEK.map((day) => (
              <option key={day} value={day}>
                {day}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-item">
          <label htmlFor="filter-dept">Department</label>
          <select
            id="filter-dept"
            className="form-select"
            value={filters.department}
            onChange={(e) => onFilterChange('department', e.target.value)}
          >
            <option value="">All Departments</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-item">
          <label htmlFor="filter-sem">Semester</label>
          <select
            id="filter-sem"
            className="form-select"
            value={filters.semester}
            onChange={(e) => onFilterChange('semester', e.target.value)}
          >
            <option value="">All Semesters</option>
            {semesters.map((sem) => (
              <option key={sem} value={sem}>
                Semester {sem}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={onResetFilters}
        >
          Reset
        </button>
      </div>

      <div className="view-toggle" role="group" aria-label="View mode">
        <button
          type="button"
          className={`view-toggle-btn ${viewMode === 'weekly' ? 'active' : ''}`}
          onClick={() => onViewModeChange('weekly')}
        >
          Weekly View
        </button>
        <button
          type="button"
          className={`view-toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
          onClick={() => onViewModeChange('table')}
        >
          Table View
        </button>
      </div>
    </div>
  );
};

export default TimetableToolbar;
