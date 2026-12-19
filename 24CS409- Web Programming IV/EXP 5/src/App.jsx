import { useState } from 'react';
import {
  DAYS_OF_WEEK,
  findOverlappingEntries,
  recommendFreeSlots,
  validateLogin,
  validateRegistration,
  validateTimetable,
} from './validation';

const INITIAL_CLASSES = [
  { id: 1, subjectCode: 'CS301', subjectName: 'Data Structures', facultyName: 'Dr. Ananya Rao', day: 'Monday', startTime: '09:00', endTime: '10:00', roomNumber: 'Block A - 204' },
  { id: 2, subjectCode: 'CS302', subjectName: 'Operating Systems', facultyName: 'Dr. Meena Iyer', day: 'Monday', startTime: '10:00', endTime: '11:00', roomNumber: 'Block B - 102' },
];

export default function App() {
  const [tab, setTab] = useState('timetable');

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [loginErrors, setLoginErrors] = useState({});

  const [regForm, setRegForm] = useState({ name: '', email: '', department: '', password: '', confirmPassword: '' });
  const [regErrors, setRegErrors] = useState({});

  const [ttForm, setTtForm] = useState({
    subjectCode: '',
    subjectName: '',
    facultyName: '',
    day: 'Monday',
    startTime: '09:00',
    endTime: '10:00',
    roomNumber: '',
  });
  const [ttErrors, setTtErrors] = useState({});
  const [records, setRecords] = useState(INITIAL_CLASSES);
  const [recommendedSlots, setRecommendedSlots] = useState([]);
  const [banner, setBanner] = useState({ type: '', message: '' });
  const [apiLoading, setApiLoading] = useState(false);

  const switchTab = (nextTab) => {
    setTab(nextTab);
    setBanner({ type: '', message: '' });
    setRecommendedSlots([]);
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    const errs = validateLogin(loginForm);
    setLoginErrors(errs);
    if (Object.keys(errs).length > 0) {
      setBanner({ type: 'error', message: 'Please fix the login validation errors below.' });
      return;
    }

    setApiLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.message || `API Error (${response.status}): Authentication failed.`);
      }
      setBanner({ type: 'success', message: `Login API succeeded for ${loginForm.email}!` });
    } catch (err) {
      setBanner({
        type: 'error',
        message: err.message === 'Failed to fetch'
          ? 'API Error Handled: Unable to connect to backend server (http://localhost:5000).'
          : `API Error Handled: ${err.message}`,
      });
    } finally {
      setApiLoading(false);
    }
  };

  const handleRegSubmit = (e) => {
    e.preventDefault();
    const errs = validateRegistration(regForm);
    setRegErrors(errs);
    if (Object.keys(errs).length > 0) {
      setBanner({ type: 'error', message: 'Please fix the highlighted student registration errors.' });
      return;
    }
    setBanner({ type: 'success', message: `Student registration validated for ${regForm.name} (${regForm.email})!` });
  };

  const handleTimetableSubmit = (e) => {
    e.preventDefault();
    setRecommendedSlots([]);
    const errs = validateTimetable(ttForm);
    setTtErrors(errs);
    if (Object.keys(errs).length > 0) {
      setBanner({ type: 'error', message: 'Please fix the highlighted timetable form errors.' });
      return;
    }

    const clashes = findOverlappingEntries(records, ttForm);
    if (clashes.length > 0) {
      const free = recommendFreeSlots(records, ttForm.day);
      setRecommendedSlots(free.slice(0, 5));
      setBanner({
        type: 'error',
        message: `Timetable Clash Detected: Overlaps with ${clashes[0].subjectCode} (${clashes[0].startTime}–${clashes[0].endTime}) on ${ttForm.day}. Choose a recommended free slot below.`,
      });
      return;
    }

    setRecords((prev) => [...prev, { ...ttForm, id: Date.now() }]);
    setBanner({ type: 'success', message: `Class ${ttForm.subjectCode.toUpperCase()} (${ttForm.subjectName}) validated and added to ${ttForm.day}!` });
    setTtForm({ ...ttForm, subjectCode: '', subjectName: '', facultyName: '', roomNumber: '' });
  };

  return (
    <div className="container">
      <header className="header-card">
        <h1>Experiment 5: Form Validation &amp; Error Handling in React</h1>
        <p>Field validation, timetable overlap prevention, free-slot suggestions, and API error handling</p>
        <div className="tabs">
          <button type="button" className={tab === 'timetable' ? 'active' : ''} onClick={() => switchTab('timetable')}>
            Timetable &amp; Clash Validation
          </button>
          <button type="button" className={tab === 'register' ? 'active' : ''} onClick={() => switchTab('register')}>
            Student Registration
          </button>
          <button type="button" className={tab === 'login' ? 'active' : ''} onClick={() => switchTab('login')}>
            Login &amp; API Errors
          </button>
        </div>
      </header>

      {banner.message && (
        <div className={`alert ${banner.type === 'success' ? 'alert-success' : 'alert-error'}`} role="alert">
          <div>{banner.message}</div>
          {recommendedSlots.length > 0 && (
            <div style={{ marginTop: '0.6rem', display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              {recommendedSlots.map((slot) => (
                <button
                  key={slot.label}
                  type="button"
                  className="slot-btn"
                  onClick={() => {
                    setTtForm((p) => ({ ...p, startTime: slot.startTime, endTime: slot.endTime }));
                    setBanner({ type: 'success', message: `Applied free slot ${slot.label}. Click Validate & Save to confirm.` });
                    setRecommendedSlots([]);
                  }}
                >
                  Use {slot.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'timetable' && (
        <form className="card" onSubmit={handleTimetableSubmit} noValidate>
          <h2>Validate &amp; Add Class (Overlap Protected)</h2>
          <div className="grid">
            <div className="field">
              <label htmlFor="e5-code">Subject Code *</label>
              <input id="e5-code" value={ttForm.subjectCode} onChange={(e) => setTtForm({ ...ttForm, subjectCode: e.target.value })} className={ttErrors.subjectCode ? 'invalid' : ''} placeholder="CS303" />
              {ttErrors.subjectCode && <span className="err">{ttErrors.subjectCode}</span>}
            </div>
            <div className="field">
              <label htmlFor="e5-name">Subject Name *</label>
              <input id="e5-name" value={ttForm.subjectName} onChange={(e) => setTtForm({ ...ttForm, subjectName: e.target.value })} className={ttErrors.subjectName ? 'invalid' : ''} placeholder="Database Systems" />
              {ttErrors.subjectName && <span className="err">{ttErrors.subjectName}</span>}
            </div>
            <div className="field">
              <label htmlFor="e5-faculty">Faculty Name *</label>
              <input id="e5-faculty" value={ttForm.facultyName} onChange={(e) => setTtForm({ ...ttForm, facultyName: e.target.value })} className={ttErrors.facultyName ? 'invalid' : ''} placeholder="Prof. Karthik M" />
              {ttErrors.facultyName && <span className="err">{ttErrors.facultyName}</span>}
            </div>
            <div className="field">
              <label htmlFor="e5-day">Day *</label>
              <select id="e5-day" value={ttForm.day} onChange={(e) => setTtForm({ ...ttForm, day: e.target.value })}>
                {DAYS_OF_WEEK.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="e5-start">Start Time *</label>
              <input id="e5-start" type="time" value={ttForm.startTime} onChange={(e) => setTtForm({ ...ttForm, startTime: e.target.value })} className={ttErrors.startTime ? 'invalid' : ''} />
              {ttErrors.startTime && <span className="err">{ttErrors.startTime}</span>}
            </div>
            <div className="field">
              <label htmlFor="e5-end">End Time *</label>
              <input id="e5-end" type="time" value={ttForm.endTime} onChange={(e) => setTtForm({ ...ttForm, endTime: e.target.value })} className={ttErrors.endTime ? 'invalid' : ''} />
              {ttErrors.endTime && <span className="err">{ttErrors.endTime}</span>}
            </div>
            <div className="field full">
              <label htmlFor="e5-room">Room Number *</label>
              <input id="e5-room" value={ttForm.roomNumber} onChange={(e) => setTtForm({ ...ttForm, roomNumber: e.target.value })} className={ttErrors.roomNumber ? 'invalid' : ''} placeholder="Block A - 108" />
              {ttErrors.roomNumber && <span className="err">{ttErrors.roomNumber}</span>}
            </div>
          </div>
          <button id="e5-tt-submit" type="submit" className="btn">Validate &amp; Save Timetable</button>

          <div style={{ marginTop: '1rem', fontSize: '0.85rem', color: '#475569' }}>
            <strong>Current Scheduled Classes:</strong>{' '}
            {records.map((r) => `${r.subjectCode} (${r.day} ${r.startTime}-${r.endTime})`).join(' | ')}
          </div>
        </form>
      )}

      {tab === 'register' && (
        <form className="card" onSubmit={handleRegSubmit} noValidate>
          <h2>Student Registration Validation</h2>
          <div className="field">
            <label htmlFor="e5-reg-name">Student Full Name *</label>
            <input id="e5-reg-name" value={regForm.name} onChange={(e) => setRegForm({ ...regForm, name: e.target.value })} className={regErrors.name ? 'invalid' : ''} placeholder="Subashinii R" />
            {regErrors.name && <span className="err">{regErrors.name}</span>}
          </div>
          <div className="field">
            <label htmlFor="e5-reg-email">Student Email *</label>
            <input id="e5-reg-email" type="email" value={regForm.email} onChange={(e) => setRegForm({ ...regForm, email: e.target.value })} className={regErrors.email ? 'invalid' : ''} placeholder="student@college.edu" />
            {regErrors.email && <span className="err">{regErrors.email}</span>}
          </div>
          <div className="field">
            <label htmlFor="e5-reg-dept">Department *</label>
            <input id="e5-reg-dept" value={regForm.department} onChange={(e) => setRegForm({ ...regForm, department: e.target.value })} className={regErrors.department ? 'invalid' : ''} placeholder="CSE" />
            {regErrors.department && <span className="err">{regErrors.department}</span>}
          </div>
          <div className="field">
            <label htmlFor="e5-reg-pass">Password *</label>
            <input id="e5-reg-pass" type="password" value={regForm.password} onChange={(e) => setRegForm({ ...regForm, password: e.target.value })} className={regErrors.password ? 'invalid' : ''} />
            {regErrors.password && <span className="err">{regErrors.password}</span>}
          </div>
          <div className="field">
            <label htmlFor="e5-reg-confirm">Confirm Password *</label>
            <input id="e5-reg-confirm" type="password" value={regForm.confirmPassword} onChange={(e) => setRegForm({ ...regForm, confirmPassword: e.target.value })} className={regErrors.confirmPassword ? 'invalid' : ''} />
            {regErrors.confirmPassword && <span className="err">{regErrors.confirmPassword}</span>}
          </div>
          <button id="e5-reg-submit" type="submit" className="btn">Validate Registration</button>
        </form>
      )}

      {tab === 'login' && (
        <form className="card" onSubmit={handleLoginSubmit} noValidate>
          <h2>Login Validation &amp; Backend API Error Handling</h2>
          <div className="field">
            <label htmlFor="e5-login-email">Email *</label>
            <input id="e5-login-email" type="email" value={loginForm.email} onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })} className={loginErrors.email ? 'invalid' : ''} placeholder="student@college.edu" />
            {loginErrors.email && <span className="err">{loginErrors.email}</span>}
          </div>
          <div className="field">
            <label htmlFor="e5-login-pass">Password *</label>
            <input id="e5-login-pass" type="password" value={loginForm.password} onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} className={loginErrors.password ? 'invalid' : ''} />
            {loginErrors.password && <span className="err">{loginErrors.password}</span>}
          </div>
          <button id="e5-login-submit" type="submit" className="btn" disabled={apiLoading}>
            {apiLoading ? 'Calling Login API...' : 'Validate & Submit to API'}
          </button>
        </form>
      )}
    </div>
  );
}
