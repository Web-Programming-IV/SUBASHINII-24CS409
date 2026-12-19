import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';

export default function App() {
  const [summary, setSummary] = useState({ totalCount: 0, byDay: [], byDepartment: [], facultyWorkload: [] });
  const [searchResult, setSearchResult] = useState({ data: [], page: 1, totalPages: 1, total: 0 });
  const [q, setQ] = useState('');
  const [sortBy, setSortBy] = useState('startTime');
  const [order, setOrder] = useState('asc');
  const [page, setPage] = useState(1);

  const loadAnalytics = useCallback(async () => {
    const { data } = await axios.get('/api/analytics/summary');
    setSummary(data);
  }, []);

  const loadSearch = useCallback(async () => {
    const { data } = await axios.get('/api/analytics/search', {
      params: { q: q.trim(), sortBy, order, page, limit: 5 },
    });
    setSearchResult(data);
  }, [q, sortBy, order, page]);

  useEffect(() => {
    loadAnalytics().catch(() => {});
  }, [loadAnalytics]);

  useEffect(() => {
    loadSearch().catch(() => {});
  }, [loadSearch]);

  const maxDayCount = Math.max(1, ...summary.byDay.map((d) => d.totalClasses));

  return (
    <>
      <header className="navbar">
        <div>
          <strong>Smart Timetable &bull; EXP 9 Advanced MongoDB Operations</strong>
          <div style={{ fontSize: '0.82rem', color: '#dbeafe' }}>
            Aggregation Pipelines ($group, $sort, $project), Compound Indexes &amp; Server Pagination
          </div>
        </div>
        <span>Total Indexed Records: <strong>{summary.totalCount}</strong></span>
      </header>

      <main className="container">
        <section className="grid-3">
          <div className="card">
            <h2>Day-Wise Aggregation ($group)</h2>
            {summary.byDay.map((item) => (
              <div key={item.day} className="bar-row">
                <div className="bar-label">
                  <span>{item.day}</span>
                  <span>{item.totalClasses} class(es)</span>
                </div>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${(item.totalClasses / maxDayCount) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="card">
            <h2>Department Breakdown</h2>
            <table>
              <thead>
                <tr><th>Department</th><th>Classes</th><th>Rooms</th></tr>
              </thead>
              <tbody>
                {summary.byDepartment.map((d) => (
                  <tr key={d.department}>
                    <td><strong>{d.department}</strong></td>
                    <td>{d.totalClasses}</td>
                    <td>{d.roomCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card">
            <h2>Faculty Workload Pipeline</h2>
            <table>
              <thead>
                <tr><th>Faculty</th><th>Classes</th><th>Subjects</th></tr>
              </thead>
              <tbody>
                {summary.facultyWorkload.map((f) => (
                  <tr key={f.facultyName}>
                    <td>{f.facultyName}</td>
                    <td>{f.totalClasses}</td>
                    <td>{(f.subjects || []).join(', ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="card">
          <h2>Paginated &amp; Sorted MongoDB Query Explorer</h2>
          <div className="controls">
            <input
              id="exp9-q"
              placeholder="Search code, subject, faculty, room..."
              value={q}
              onChange={(e) => { setQ(e.target.value); setPage(1); }}
            />
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="startTime">Sort: Start Time</option>
              <option value="subjectCode">Sort: Subject Code</option>
              <option value="day">Sort: Day</option>
              <option value="facultyName">Sort: Faculty</option>
            </select>
            <select value={order} onChange={(e) => setOrder(e.target.value)}>
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>

          <table>
            <thead>
              <tr>
                <th>Day</th>
                <th>Time</th>
                <th>Code</th>
                <th>Subject</th>
                <th>Faculty</th>
                <th>Room</th>
              </tr>
            </thead>
            <tbody>
              {searchResult.data.map((r) => (
                <tr key={r._id}>
                  <td>{r.day}</td>
                  <td>{r.startTime} - {r.endTime}</td>
                  <td><strong>{r.subjectCode}</strong></td>
                  <td>{r.subjectName}</td>
                  <td>{r.facultyName}</td>
                  <td>{r.roomNumber}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="pagination">
            <span>Showing page {searchResult.page} of {searchResult.totalPages} ({searchResult.total} matching documents)</span>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button type="button" className="btn" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Previous</button>
              <button type="button" className="btn" disabled={page >= searchResult.totalPages} onClick={() => setPage((p) => p + 1)}>Next</button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
