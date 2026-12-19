import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export default function App() {
  const [connected, setConnected] = useState(false);
  const [clientsCount, setClientsCount] = useState(1);
  const [timetables, setTimetables] = useState([]);
  const [events, setEvents] = useState([]);
  const [announcementText, setAnnouncementText] = useState('');
  const [socketRef, setSocketRef] = useState(null);
  const [form, setForm] = useState({
    subjectCode: '',
    subjectName: '',
    facultyName: '',
    day: 'Monday',
    startTime: '10:00',
    endTime: '11:00',
    roomNumber: '',
    department: 'CSE',
    semester: '5',
  });

  const pushEvent = (title, detail) => {
    setEvents((prev) => [
      { id: `${Date.now()}-${Math.random()}`, title, detail, time: new Date().toLocaleTimeString() },
      ...prev.slice(0, 14),
    ]);
  };

  useEffect(() => {
    fetch('/api/timetables')
      .then((r) => r.json())
      .then((d) => setTimetables(d.data || []))
      .catch(() => {});

    const socket = io();
    setSocketRef(socket);

    socket.on('connect', () => {
      setConnected(true);
      pushEvent('WebSocket Connected', `Socket ID: ${socket.id}`);
    });

    socket.on('disconnect', () => {
      setConnected(false);
      pushEvent('WebSocket Disconnected', 'Waiting for reconnection...');
    });

    socket.on('clients:count', (count) => setClientsCount(count));

    socket.on('timetable:created', ({ record }) => {
      setTimetables((prev) => (prev.some((x) => x._id === record._id) ? prev : [...prev, record]));
      pushEvent('Live Schedule Added', `${record.subjectCode} (${record.subjectName}) on ${record.day} ${record.startTime}-${record.endTime}`);
    });

    socket.on('timetable:deleted', ({ id, subjectCode, day }) => {
      setTimetables((prev) => prev.filter((item) => item._id !== id));
      pushEvent('Live Schedule Removed', `${subjectCode} on ${day} removed in real time`);
    });

    socket.on('announcement:new', (msg) => {
      pushEvent(`Live Broadcast (${msg.sender})`, msg.text);
    });

    return () => socket.disconnect();
  }, []);

  const handleAddClass = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/timetables', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setForm({ ...form, subjectCode: '', subjectName: '', facultyName: '', roomNumber: '' });
    }
  };

  const handleDelete = async (id) => {
    await fetch(`/api/timetables/${id}`, { method: 'DELETE' });
  };

  const handleBroadcast = (e) => {
    e.preventDefault();
    if (!announcementText.trim() || !socketRef) return;
    socketRef.emit('announcement:send', { sender: 'Admin', text: announcementText.trim() });
    setAnnouncementText('');
  };

  return (
    <>
      <header className="navbar">
        <div>
          <strong>Smart Timetable &bull; EXP 7 Real-Time WebSockets</strong>
          <div style={{ fontSize: '0.82rem', color: '#dbeafe' }}>
            Socket.IO bidirectional live schedule sync &amp; instant notifications
          </div>
        </div>
        <div className="status-badge">
          <span className={`dot ${connected ? '' : 'off'}`} />
          {connected ? `Live WebSocket Connected (${clientsCount} client${clientsCount === 1 ? '' : 's'})` : 'Disconnected'}
        </div>
      </header>

      <main className="container">
        <section className="card">
          <h2>Publish Live Class Schedule (Broadcasts to All Clients)</h2>
          <form onSubmit={handleAddClass}>
            <div className="form-row">
              <input id="ws-code" placeholder="Subject Code (e.g., CS401)" value={form.subjectCode} onChange={(e) => setForm({ ...form, subjectCode: e.target.value })} required />
              <input id="ws-name" placeholder="Subject Name" value={form.subjectName} onChange={(e) => setForm({ ...form, subjectName: e.target.value })} required />
            </div>
            <div className="form-row">
              <input id="ws-faculty" placeholder="Faculty Name" value={form.facultyName} onChange={(e) => setForm({ ...form, facultyName: e.target.value })} required />
              <select id="ws-day" value={form.day} onChange={(e) => setForm({ ...form, day: e.target.value })}>
                {DAYS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="form-row">
              <input id="ws-start" type="time" value={form.startTime} onChange={(e) => setForm({ ...form, startTime: e.target.value })} required />
              <input id="ws-end" type="time" value={form.endTime} onChange={(e) => setForm({ ...form, endTime: e.target.value })} required />
            </div>
            <div className="form-row">
              <input id="ws-room" placeholder="Room Number" value={form.roomNumber} onChange={(e) => setForm({ ...form, roomNumber: e.target.value })} required />
              <input id="ws-dept" placeholder="Department" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} required />
            </div>
            <button id="ws-add-btn" type="submit" className="btn">Add &amp; Broadcast Live</button>
          </form>

          <form onSubmit={handleBroadcast} style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
            <input id="ws-msg" placeholder="Send instant room/class alert via WebSocket..." value={announcementText} onChange={(e) => setAnnouncementText(e.target.value)} />
            <button id="ws-send-btn" type="submit" className="btn">Send Alert</button>
          </form>
        </section>

        <section className="card">
          <h2>Real-Time WebSocket Event Feed</h2>
          {events.length === 0 ? (
            <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Waiting for live events...</p>
          ) : (
            events.map((ev) => (
              <div key={ev.id} className="feed-item">
                <strong>{ev.title}</strong>
                <div>{ev.detail}</div>
                <div className="feed-time">{ev.time}</div>
              </div>
            ))
          )}
        </section>

        <section className="card full-span">
          <h2>Live Synchronized Timetable ({timetables.length} Classes in MongoDB Atlas)</h2>
          <table>
            <thead>
              <tr>
                <th>Day</th>
                <th>Time</th>
                <th>Code</th>
                <th>Subject</th>
                <th>Faculty</th>
                <th>Room</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {timetables.map((t) => (
                <tr key={t._id}>
                  <td>{t.day}</td>
                  <td>{t.startTime} - {t.endTime}</td>
                  <td><strong>{t.subjectCode}</strong></td>
                  <td>{t.subjectName}</td>
                  <td>{t.facultyName}</td>
                  <td>{t.roomNumber}</td>
                  <td>
                    <button type="button" className="btn btn-danger" onClick={() => handleDelete(t._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </>
  );
}
