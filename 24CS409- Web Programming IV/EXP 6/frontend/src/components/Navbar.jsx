import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link
          to={
            isAuthenticated
              ? user?.role === 'admin'
                ? '/admin'
                : '/student'
              : '/login'
          }
          className="brand"
        >
          <div className="brand-icon">ST</div>
          <div>
            <div className="brand-title">Smart Class Timetable</div>
            <div className="brand-subtitle">Academic Schedule Management</div>
          </div>
        </Link>

        <nav className="nav-links">
          {isAuthenticated ? (
            <>
              {user?.role === 'admin' && (
                <NavLink
                  to="/admin"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? 'active' : ''}`
                  }
                >
                  Admin Dashboard
                </NavLink>
              )}
              <NavLink
                to="/student"
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                {user?.role === 'admin' ? 'Student Preview' : 'Student Dashboard'}
              </NavLink>

              <div className="user-chip">
                <span>{user?.name}</span>
                <span className="role-pill">{user?.role}</span>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="btn btn-ghost btn-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                Login
              </NavLink>
              <NavLink
                to="/register"
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                Register
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
