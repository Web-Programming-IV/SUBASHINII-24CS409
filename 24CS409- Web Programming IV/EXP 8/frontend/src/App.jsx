import { useCallback, useEffect, useMemo, useState } from 'react';
import axios from 'axios';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export default function App() {
  const [records, setRecords] = useState([]);
  const [day, setDay] = useState('');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState('cards');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchFromMongoDB = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (day) params.day = day;
      if (search.trim()) params.search = search.trim();
      const { data } = await axios.get('/api/timetables', { params });
      setRecords(data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to fetch data from MongoDB Atlas.');
    } finally {
      setLoading(false);
    }
  }, [day, search]);

  useEffect(() => {
    fetchFromMongoDB();
  }, [fetchFromMongoDB]);

  const stats = useMemo(() => ({
    total: records.length,
    days: new Set(records.map((r) => r.day)).size,
    faculty: new Set(records.map((r) => r.facultyName)).size,
    departments: new Set(records.map((r) => r.department)).size,
  }), [records]);

  return (
    <>
      <header className="navbar">
        <div>
          <strong>Smart Timetable &bull; EXP 8 MongoDB + React Data Display</strong>
          <div style={{ fontSize: '0.82rem', color: '#dbeafe' }}>
            Live queries from MongoDB Atlas rendered dynamically in React
          </div>
        </div>
        <span className="pill">MongoDB Atlas Live Source</span>
      </header>

      <main className="container">
        {error && <div className="error-box">{error}</div>}

        <section className="stats-grid">
          <div className="stat-card"><div className="stat-label">MongoDB Documents</div><div className="stat-value">{stats.total}</div></div>
          <div className="stat-card"><div className="stat-label">Active Days</div><div className="stat-value">{stats.days} / 6</div></div>
          <div className="stat-card"><div className="stat-label">Faculty Count</div><div className="stat-value">{stats.faculty}</div></div>
          <div className="stat-card"><div className="stat-label">Departments</div><div className="stat-value">{stats.departments}</div></div>
        </section>

        <section className="toolbar">
          <div className="filters">
            <input
              id="exp8-search"
              placeholder="Filter MongoDB by subject, faculty, room..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select id="exp8-day" value={day} onChange={(e) => setDay(e.target.value)}>
              <option value="">All Days (Mon - Sat)</option>
              {DAYS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            <button type="button" className="btn btn-outline" onClick={() => { setDay(''); setSearch(''); }}>
              Reset
            </button>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button type="button" className={`btn ${viewMode === 'cards' ? '' : 'btn-outline'}`} onClick={() => setViewMode('cards')}>Cards</button>
            <button type="button" className={`btn ${viewMode === 'table' ? '' : 'btn-outline'}`} onClick={() => setViewMode('table')}>Table</button>
          </div>
        </section>

        {loading ? (
          <p style={{ textAlign: 'center', padding: '2rem', color: '#1d4ed8', fontWeight: 600 }}>Fetching MongoDB Atlas records...</p>
        ) : records.length === 0 ? (
          <p style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>No matching records found in MongoDB.</p>
        ) : viewMode === 'cards' ? (
          <section className="grid">
            {records.map((r) => (
              <article key={r._id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                  <span className="code">{r.subjectCode}</span>
                  <strong style={{ color: '#1d4ed8', fontSize: '0.84rem' }}>{r.day} &bull; {r.startTime}-{r.endTime}</strong>
                </div>
                <h3 style={{ fontSize: '1.02rem', marginBottom: '0.35rem' }}>{r.subjectName}</h3>
                <div style={{ fontSize: '0.86rem', color: '#475569' }}>Faculty: {r.facultyName}</div>
                <div style={{ fontSize: '0.86rem', color: '#475569' }}>Room: {r.roomNumber} &bull; {r.department} (Sem {r.semester})</div>
              </article>
            ))}
          </section>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Day</th>
                  <th>Time</th>
                  <th>Code</th>
                  <th>Subject</th>
                  <th>Faculty</th>
                  <th>Room</th>
                  <th>Dept / Sem</th>
                </tr>
              </thead>
              <tbody>
                {records.map((r) => (
                  <tr key={r._id}>
                    <td>{r.day}</td>
                    <td>{r.startTime} - {r.endTime}</td>
                    <td><span className="code">{r.subjectCode}</span></td>
                    <td>{r.subjectName}</td>
                    <td>{r.facultyName}</td>
                    <td>{r.roomNumber}</td>
                    <td>{r.department} &bull; Sem {r.semester}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </>
  );
}
