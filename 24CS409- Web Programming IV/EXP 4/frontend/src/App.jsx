import { useEffect, useState } from 'react';
import axios from 'axios';
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';

const api = axios.create({ baseURL: '/api' });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('exp4_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const decodeJwtPayload = (token) => {
  try {
    const part = token.split('.')[1];
    const json = atob(part.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(json);
  } catch {
    return null;
  }
};

function ProtectedRoute({ user, justLoggedOut, allowedRoles, children }) {
  const location = useLocation();
  if (!user) {
    if (justLoggedOut) return <Navigate to="/login" replace />;
    return <Navigate to="/unauthorized" state={{ from: location.pathname, reason: '401 Unauthorized: You must sign in with a valid JWT token to view protected timetable pages.' }} replace />;
  }
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" state={{ from: location.pathname, reason: `403 Forbidden: Role "${user.role}" cannot access "${location.pathname}".` }} replace />;
  }
  return children;
}

function UnauthorizedPage({ user }) {
  const location = useLocation();
  const reason =
    location.state?.reason ||
    '401 Unauthorized: Authentication with a valid JWT token is required to access this protected page.';

  return (
    <div className="unauth-card">
      <span className="role-pill" style={{ background: '#fee2e2', color: '#991b1b' }}>ACCESS BLOCKED</span>
      <h1 style={{ margin: '0.8rem 0 0.5rem', color: '#991b1b' }}>Protected Route Access Denied</h1>
      <p style={{ color: '#475569', marginBottom: '1.25rem' }}>{reason}</p>
      <div className="action-row" style={{ justifyContent: 'center' }}>
        {!user ? (
          <>
            <Link to="/login" className="btn" style={{ width: 'auto', textDecoration: 'none' }}>Go to Student Login</Link>
            <Link to="/register" className="btn btn-outline" style={{ textDecoration: 'none' }}>Register Account</Link>
          </>
        ) : (
          <Link to={user.role === 'admin' ? '/admin' : '/student'} className="btn" style={{ width: 'auto', textDecoration: 'none' }}>
            Return to My Protected Portal
          </Link>
        )}
      </div>
    </div>
  );
}

function Login({ onAuth }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('exp4_token', data.token);
      onAuth(data.user);
      navigate(data.user.role === 'admin' ? '/admin' : '/student');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="auth-box">
      <span className="badge-sec">Experiment 4 &bull; JWT Authentication</span>
      <h1>Student / Admin Sign In</h1>
      <p>Verifies hashed password via bcrypt and issues a signed JWT</p>
      {error && <div className="alert-error">{error}</div>}
      <form onSubmit={submit}>
        <div className="form-group">
          <label htmlFor="exp4-login-email">Email Address</label>
          <input id="exp4-login-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="student@college.edu" required />
        </div>
        <div className="form-group">
          <label htmlFor="exp4-login-pass">Password</label>
          <input id="exp4-login-pass" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" required />
        </div>
        <button className="btn" type="submit">Authenticate &amp; Issue JWT</button>
      </form>
      <p style={{ marginTop: '1rem' }}>
        New user? <Link to="/register">Register Student / Admin</Link> &bull;{' '}
        <Link to="/student">Try Protected Page</Link>
      </p>
    </div>
  );
}

function Register({ onAuth }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student', department: 'CSE' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/auth/register', form);
      localStorage.setItem('exp4_token', data.token);
      onAuth(data.user);
      navigate(data.user.role === 'admin' ? '/admin' : '/student');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="auth-box">
      <span className="badge-sec">Experiment 4 &bull; bcrypt + JWT Registration</span>
      <h1>Create Protected Account</h1>
      <p>Password is salted &amp; hashed with bcryptjs before saving to MongoDB</p>
      {error && <div className="alert-error">{error}</div>}
      <form onSubmit={submit}>
        <div className="form-group"><label htmlFor="exp4-reg-name">Full Name</label><input id="exp4-reg-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Student Name" required /></div>
        <div className="form-group"><label htmlFor="exp4-reg-email">Email Address</label><input id="exp4-reg-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="student@college.edu" required /></div>
        <div className="form-group">
          <label htmlFor="exp4-reg-role">Role</label>
          <select id="exp4-reg-role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <div className="form-group"><label htmlFor="exp4-reg-dept">Department</label><input id="exp4-reg-dept" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} required /></div>
        <div className="form-group"><label htmlFor="exp4-reg-pass">Password (min 6 chars)</label><input id="exp4-reg-pass" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} minLength={6} required /></div>
        <button className="btn" type="submit">Register &amp; Sign In</button>
      </form>
      <p style={{ marginTop: '1rem' }}>Already registered? <Link to="/login">Sign In</Link></p>
    </div>
  );
}

function AuthPortal({ user, endpoint, onLogout }) {
  const [apiStatus, setApiStatus] = useState({ type: 'success', text: 'Verifying JWT middleware...' });
  const [unauthTest, setUnauthTest] = useState('');
  const navigate = useNavigate();

  const token = localStorage.getItem('exp4_token') || '';
  const decoded = decodeJwtPayload(token);

  useEffect(() => {
    api.get(endpoint)
      .then((res) => setApiStatus({ type: 'success', text: `JWT Middleware Verified (200 OK): ${res.data.message}` }))
      .catch((err) => setApiStatus({ type: 'error', text: err.response?.data?.message || 'Unauthorized' }));
  }, [endpoint]);

  const testNoToken = async () => {
    try {
      await axios.get('/api/auth/me');
    } catch (err) {
      setUnauthTest(`Blocked as expected (${err.response?.status || 401}): ${err.response?.data?.message}`);
    }
  };

  return (
    <div className="dashboard-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <span className="role-pill">Authenticated Role: {user.role}</span>
        <button type="button" className="btn btn-danger" onClick={() => { onLogout(); navigate('/login'); }}>
          Logout &amp; Clear JWT
        </button>
      </div>

      <h1 style={{ marginTop: '0.8rem', color: '#0b1f4b' }}>
        {user.role === 'admin' ? 'Protected Admin Auth Portal' : 'Protected Student Timetable Access Portal'}
      </h1>
      <p style={{ marginTop: '0.4rem', color: '#475569' }}>
        Signed in as <strong>{user.name}</strong> ({user.email}) &bull; Dept: {user.department}
      </p>

      <div className={apiStatus.type === 'success' ? 'alert-success' : 'alert-error'} style={{ marginTop: '1rem' }}>
        {apiStatus.text}
      </div>

      <div className="claims-box">
        <div style={{ color: '#93c5fd', marginBottom: '0.4rem' }}>Verified JWT Payload Claims (Signature Verified on Express Server):</div>
        <pre>{JSON.stringify({
          userId: decoded?.id,
          role: decoded?.role,
          issuedAt: decoded?.iat ? new Date(decoded.iat * 1000).toLocaleString() : 'N/A',
          expiresAt: decoded?.exp ? new Date(decoded.exp * 1000).toLocaleString() : 'N/A',
        }, null, 2)}</pre>
      </div>

      <div className="action-row">
        <button type="button" className="btn btn-outline" onClick={testNoToken}>
          Test Unauthenticated Request (No JWT)
        </button>
        {user.role === 'student' && (
          <Link to="/admin" className="btn btn-outline" style={{ textDecoration: 'none' }}>
            Test Role Guard (/admin &rarr; 403)
          </Link>
        )}
      </div>

      {unauthTest && <div className="alert-error" style={{ marginTop: '0.9rem' }}>{unauthTest}</div>}
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [justLoggedOut, setJustLoggedOut] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('exp4_token');
    if (!token) return setChecking(false);
    api.get('/auth/me')
      .then((res) => setUser(res.data.user))
      .catch(() => localStorage.removeItem('exp4_token'))
      .finally(() => setChecking(false));
  }, []);

  const handleAuthSuccess = (nextUser) => {
    setJustLoggedOut(false);
    setUser(nextUser);
  };

  const logout = () => {
    localStorage.removeItem('exp4_token');
    setJustLoggedOut(true);
    setUser(null);
  };

  if (checking) return <p style={{ padding: '2rem', textAlign: 'center' }}>Verifying JWT session...</p>;

  return (
    <BrowserRouter>
      <header className="navbar">
        <strong>Smart Timetable &bull; EXP 4 JWT Authentication &amp; Route Protection</strong>
        <nav className="nav-right">
          {user ? (
            <>
              <Link to={user.role === 'admin' ? '/admin' : '/student'}>My Portal</Link>
              <button type="button" className="btn btn-sm" onClick={logout}>Logout ({user.role})</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
              <Link to="/student">Protected Route</Link>
            </>
          )}
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Navigate to={user ? (user.role === 'admin' ? '/admin' : '/student') : '/login'} replace />} />
        <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login onAuth={handleAuthSuccess} />} />
        <Route path="/register" element={user ? <Navigate to="/" replace /> : <Register onAuth={handleAuthSuccess} />} />
        <Route path="/unauthorized" element={<UnauthorizedPage user={user} />} />
        <Route path="/admin" element={<ProtectedRoute user={user} justLoggedOut={justLoggedOut} allowedRoles={['admin']}><AuthPortal user={user} endpoint="/auth/admin-only" onLogout={logout} /></ProtectedRoute>} />
        <Route path="/student" element={<ProtectedRoute user={user} justLoggedOut={justLoggedOut} allowedRoles={['admin', 'student']}><AuthPortal user={user} endpoint="/auth/student-portal" onLogout={logout} /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
