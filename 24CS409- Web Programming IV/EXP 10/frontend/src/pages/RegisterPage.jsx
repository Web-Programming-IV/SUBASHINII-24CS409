import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import AlertBanner from '../components/AlertBanner';
import { useAuth } from '../context/AuthContext';
import { validateRegisterForm } from '../utils/validation';

const RegisterPage = () => {
  const { isAuthenticated, user, register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student',
    department: '',
    semester: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return (
      <Navigate
        to={user?.role === 'admin' ? '/admin' : '/student'}
        replace
      />
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (apiError) setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateRegisterForm(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    setApiError('');
    try {
      const data = await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        role: form.role,
        department: form.department.trim(),
        semester: form.semester.trim(),
      });
      navigate(data.user.role === 'admin' ? '/admin' : '/student', {
        replace: true,
      });
    } catch (err) {
      setApiError(err.message || 'Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card" style={{ maxWidth: '520px' }}>
        <div className="auth-header">
          <span className="auth-badge">Create Account</span>
          <h1>Register</h1>
          <p>Register as an Admin or Student to manage or view timetables</p>
        </div>

        <AlertBanner
          type="error"
          message={apiError}
          onClose={() => setApiError('')}
        />

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="form-group full-width">
              <label className="form-label" htmlFor="reg-name">
                Full Name <span className="required-star">*</span>
              </label>
              <input
                id="reg-name"
                name="name"
                type="text"
                placeholder="e.g., Rahul Sharma"
                value={form.name}
                onChange={handleChange}
                className={`form-input ${fieldErrors.name ? 'input-error' : ''}`}
              />
              {fieldErrors.name && (
                <span className="field-error">{fieldErrors.name}</span>
              )}
            </div>

            <div className="form-group full-width">
              <label className="form-label" htmlFor="reg-email">
                Email Address <span className="required-star">*</span>
              </label>
              <input
                id="reg-email"
                name="email"
                type="email"
                placeholder="name@college.edu"
                value={form.email}
                onChange={handleChange}
                className={`form-input ${fieldErrors.email ? 'input-error' : ''}`}
              />
              {fieldErrors.email && (
                <span className="field-error">{fieldErrors.email}</span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="reg-role">
                Account Role <span className="required-star">*</span>
              </label>
              <select
                id="reg-role"
                name="role"
                value={form.role}
                onChange={handleChange}
                className={`form-select ${fieldErrors.role ? 'input-error' : ''}`}
              >
                <option value="student">Student</option>
                <option value="admin">Admin</option>
              </select>
              {fieldErrors.role && (
                <span className="field-error">{fieldErrors.role}</span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="reg-dept">
                Department <span className="required-star">*</span>
              </label>
              <input
                id="reg-dept"
                name="department"
                type="text"
                placeholder="e.g., CSE"
                value={form.department}
                onChange={handleChange}
                className={`form-input ${
                  fieldErrors.department ? 'input-error' : ''
                }`}
              />
              {fieldErrors.department && (
                <span className="field-error">{fieldErrors.department}</span>
              )}
            </div>

            <div className="form-group full-width">
              <label className="form-label" htmlFor="reg-semester">
                Semester (optional for Admin)
              </label>
              <input
                id="reg-semester"
                name="semester"
                type="text"
                placeholder="e.g., 5"
                value={form.semester}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="reg-password">
                Password <span className="required-star">*</span>
              </label>
              <input
                id="reg-password"
                name="password"
                type="password"
                placeholder="Min 6 characters"
                value={form.password}
                onChange={handleChange}
                className={`form-input ${
                  fieldErrors.password ? 'input-error' : ''
                }`}
              />
              {fieldErrors.password && (
                <span className="field-error">{fieldErrors.password}</span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="reg-confirm">
                Confirm Password <span className="required-star">*</span>
              </label>
              <input
                id="reg-confirm"
                name="confirmPassword"
                type="password"
                placeholder="Re-enter password"
                value={form.confirmPassword}
                onChange={handleChange}
                className={`form-input ${
                  fieldErrors.confirmPassword ? 'input-error' : ''
                }`}
              />
              {fieldErrors.confirmPassword && (
                <span className="field-error">
                  {fieldErrors.confirmPassword}
                </span>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-full"
            style={{ marginTop: '1rem' }}
            disabled={submitting}
          >
            {submitting ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        <div className="auth-footer">
          Already registered? <Link to="/login">Sign in here</Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
