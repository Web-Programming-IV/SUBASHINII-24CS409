import { useEffect, useState } from 'react';
import AlertBanner from './AlertBanner';
import { DAYS_OF_WEEK, validateTimetableForm } from '../utils/validation';

const EMPTY_FORM = {
  subjectCode: '',
  subjectName: '',
  facultyName: '',
  day: 'Monday',
  startTime: '09:00',
  endTime: '10:00',
  roomNumber: '',
  department: '',
  semester: '',
};

const TimetableFormModal = ({
  isOpen,
  initialData,
  submitting,
  serverError,
  onClose,
  onSubmit,
}) => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm({
        subjectCode: initialData.subjectCode || '',
        subjectName: initialData.subjectName || '',
        facultyName: initialData.facultyName || '',
        day: initialData.day || 'Monday',
        startTime: initialData.startTime || '09:00',
        endTime: initialData.endTime || '10:00',
        roomNumber: initialData.roomNumber || '',
        department: initialData.department || '',
        semester: initialData.semester || '',
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setFieldErrors({});
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const errors = validateTimetableForm(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    onSubmit(form);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-header">
          <h2>
            {initialData ? 'Update Timetable Entry' : 'Add New Timetable Entry'}
          </h2>
          <button
            type="button"
            className="alert-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            &times;
          </button>
        </div>

        <form className="modal-body" onSubmit={handleFormSubmit} noValidate>
          <AlertBanner type="error" message={serverError} />

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="subjectCode">
                Subject Code <span className="required-star">*</span>
              </label>
              <input
                id="subjectCode"
                name="subjectCode"
                type="text"
                placeholder="e.g., CS301"
                value={form.subjectCode}
                onChange={handleChange}
                className={`form-input ${
                  fieldErrors.subjectCode ? 'input-error' : ''
                }`}
              />
              {fieldErrors.subjectCode && (
                <span className="field-error">{fieldErrors.subjectCode}</span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="subjectName">
                Subject Name <span className="required-star">*</span>
              </label>
              <input
                id="subjectName"
                name="subjectName"
                type="text"
                placeholder="e.g., Data Structures"
                value={form.subjectName}
                onChange={handleChange}
                className={`form-input ${
                  fieldErrors.subjectName ? 'input-error' : ''
                }`}
              />
              {fieldErrors.subjectName && (
                <span className="field-error">{fieldErrors.subjectName}</span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="facultyName">
                Faculty Name <span className="required-star">*</span>
              </label>
              <input
                id="facultyName"
                name="facultyName"
                type="text"
                placeholder="e.g., Dr. Ananya Rao"
                value={form.facultyName}
                onChange={handleChange}
                className={`form-input ${
                  fieldErrors.facultyName ? 'input-error' : ''
                }`}
              />
              {fieldErrors.facultyName && (
                <span className="field-error">{fieldErrors.facultyName}</span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="day">
                Day (Mon - Sat) <span className="required-star">*</span>
              </label>
              <select
                id="day"
                name="day"
                value={form.day}
                onChange={handleChange}
                className={`form-select ${fieldErrors.day ? 'input-error' : ''}`}
              >
                {DAYS_OF_WEEK.map((day) => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </select>
              {fieldErrors.day && (
                <span className="field-error">{fieldErrors.day}</span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="startTime">
                Start Time <span className="required-star">*</span>
              </label>
              <input
                id="startTime"
                name="startTime"
                type="time"
                value={form.startTime}
                onChange={handleChange}
                className={`form-input ${
                  fieldErrors.startTime ? 'input-error' : ''
                }`}
              />
              {fieldErrors.startTime && (
                <span className="field-error">{fieldErrors.startTime}</span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="endTime">
                End Time <span className="required-star">*</span>
              </label>
              <input
                id="endTime"
                name="endTime"
                type="time"
                value={form.endTime}
                onChange={handleChange}
                className={`form-input ${
                  fieldErrors.endTime ? 'input-error' : ''
                }`}
              />
              {fieldErrors.endTime && (
                <span className="field-error">{fieldErrors.endTime}</span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="roomNumber">
                Room Number <span className="required-star">*</span>
              </label>
              <input
                id="roomNumber"
                name="roomNumber"
                type="text"
                placeholder="e.g., Block A - 204"
                value={form.roomNumber}
                onChange={handleChange}
                className={`form-input ${
                  fieldErrors.roomNumber ? 'input-error' : ''
                }`}
              />
              {fieldErrors.roomNumber && (
                <span className="field-error">{fieldErrors.roomNumber}</span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="department">
                Department <span className="required-star">*</span>
              </label>
              <input
                id="department"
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
              <label className="form-label" htmlFor="semester">
                Semester <span className="required-star">*</span>
              </label>
              <input
                id="semester"
                name="semester"
                type="text"
                placeholder="e.g., 5"
                value={form.semester}
                onChange={handleChange}
                className={`form-input ${
                  fieldErrors.semester ? 'input-error' : ''
                }`}
              />
              {fieldErrors.semester && (
                <span className="field-error">{fieldErrors.semester}</span>
              )}
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-outline"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting
                ? 'Saving...'
                : initialData
                  ? 'Update Class'
                  : 'Add Class'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TimetableFormModal;
