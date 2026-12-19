import { useMemo, useState } from 'react';
import axiosClient from '../api/axiosClient';
import AlertBanner from '../components/AlertBanner';
import TimetableFormModal from '../components/TimetableFormModal';
import TimetableTable from '../components/TimetableTable';
import TimetableToolbar from '../components/TimetableToolbar';
import WeeklyTimetableGrid from '../components/WeeklyTimetableGrid';
import useTimetables from '../hooks/useTimetables';

const AdminDashboard = () => {
  const {
    timetables,
    filteredTimetables,
    departments,
    semesters,
    filters,
    handleFilterChange,
    resetFilters,
    loading,
    error,
    setError,
    fetchTimetables,
  } = useTimetables();

  const [viewMode, setViewMode] = useState('weekly');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [modalError, setModalError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const stats = useMemo(() => {
    const activeDays = new Set(timetables.map((t) => t.day)).size;
    const uniqueFaculty = new Set(timetables.map((t) => t.facultyName)).size;
    const uniqueRooms = new Set(timetables.map((t) => t.roomNumber)).size;
    return {
      totalClasses: timetables.length,
      activeDays,
      uniqueFaculty,
      uniqueRooms,
    };
  }, [timetables]);

  const openCreateModal = () => {
    setEditingEntry(null);
    setModalError('');
    setModalOpen(true);
  };

  const openEditModal = (entry) => {
    setEditingEntry(entry);
    setModalError('');
    setModalOpen(true);
  };

  const handleSaveTimetable = async (formData) => {
    setSubmitting(true);
    setModalError('');
    setSuccessMessage('');

    try {
      if (editingEntry) {
        const res = await axiosClient.put(
          `/timetables/${editingEntry._id}`,
          formData
        );
        setSuccessMessage(
          res.data.message || 'Timetable entry updated successfully.'
        );
      } else {
        const res = await axiosClient.post('/timetables', formData);
        setSuccessMessage(
          res.data.message || 'Timetable entry added successfully.'
        );
      }
      setModalOpen(false);
      setEditingEntry(null);
      await fetchTimetables();
    } catch (err) {
      setModalError(err.message || 'Unable to save timetable entry.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteTimetable = async (entry) => {
    const confirmed = window.confirm(
      `Delete ${entry.subjectCode} (${entry.subjectName}) on ${entry.day} ${entry.startTime}-${entry.endTime}?`
    );
    if (!confirmed) return;

    setError('');
    setSuccessMessage('');
    try {
      const res = await axiosClient.delete(`/timetables/${entry._id}`);
      setSuccessMessage(
        res.data.message || 'Timetable entry deleted successfully.'
      );
      await fetchTimetables();
    } catch (err) {
      setError(err.message || 'Failed to delete timetable entry.');
    }
  };

  return (
    <main className="page-container">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Admin Timetable Dashboard</h1>
          <p className="dashboard-subtitle">
            Create, update, and manage weekly class schedules (Monday to
            Saturday)
          </p>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-outline"
            onClick={fetchTimetables}
          >
            Refresh
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={openCreateModal}
          >
            + Add Class Schedule
          </button>
        </div>
      </div>

      <AlertBanner
        type="success"
        message={successMessage}
        onClose={() => setSuccessMessage('')}
      />
      <AlertBanner
        type="error"
        message={error}
        onClose={() => setError('')}
      />

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Classes</div>
          <div className="stat-value">{stats.totalClasses}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Scheduled Days</div>
          <div className="stat-value">{stats.activeDays} / 6</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Faculty Members</div>
          <div className="stat-value">{stats.uniqueFaculty}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Classrooms Used</div>
          <div className="stat-value">{stats.uniqueRooms}</div>
        </div>
      </div>

      <TimetableToolbar
        filters={filters}
        onFilterChange={handleFilterChange}
        onResetFilters={resetFilters}
        departments={departments}
        semesters={semesters}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {loading ? (
        <div className="loading-state">Loading class timetables...</div>
      ) : viewMode === 'weekly' ? (
        <WeeklyTimetableGrid
          timetables={filteredTimetables}
          isAdmin
          onEdit={openEditModal}
          onDelete={handleDeleteTimetable}
        />
      ) : (
        <TimetableTable
          timetables={filteredTimetables}
          isAdmin
          onEdit={openEditModal}
          onDelete={handleDeleteTimetable}
        />
      )}

      <TimetableFormModal
        isOpen={modalOpen}
        initialData={editingEntry}
        submitting={submitting}
        serverError={modalError}
        onClose={() => {
          setModalOpen(false);
          setEditingEntry(null);
          setModalError('');
        }}
        onSubmit={handleSaveTimetable}
      />
    </main>
  );
};

export default AdminDashboard;
