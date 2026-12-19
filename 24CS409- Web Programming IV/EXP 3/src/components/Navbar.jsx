const Navbar = ({ activeTab, onTabChange }) => (
  <header className="navbar">
    <div className="navbar-inner">
      <div className="brand">
        <div className="brand-icon">ST</div>
        <div>
          <div className="brand-title">Smart Class Timetable</div>
          <div className="brand-subtitle">Experiment 3: Student Frontend Dashboard (React + Vite)</div>
        </div>
      </div>

      <nav className="nav-links" aria-label="Timetable views">
        {[
          { id: 'weekly', label: 'Weekly Timetable' },
          { id: 'daily', label: 'Daily Timetable' },
          { id: 'subjects', label: 'Subject Cards' },
          { id: 'table', label: 'Table View' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`nav-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  </header>
);

export default Navbar;
