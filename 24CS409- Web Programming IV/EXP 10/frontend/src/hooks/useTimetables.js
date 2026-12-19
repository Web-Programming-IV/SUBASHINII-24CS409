import { useCallback, useEffect, useMemo, useState } from 'react';
import axiosClient from '../api/axiosClient';

const INITIAL_FILTERS = {
  search: '',
  day: '',
  department: '',
  semester: '',
};

const useTimetables = () => {
  const [timetables, setTimetables] = useState([]);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTimetables = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axiosClient.get('/timetables');
      setTimetables(res.data.data || []);
    } catch (err) {
      setError(err.message || 'Failed to load timetable records.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTimetables();
  }, [fetchTimetables]);

  const departments = useMemo(
    () => [...new Set(timetables.map((t) => t.department).filter(Boolean))],
    [timetables]
  );

  const semesters = useMemo(
    () => [...new Set(timetables.map((t) => t.semester).filter(Boolean))],
    [timetables]
  );

  const filteredTimetables = useMemo(() => {
    return timetables.filter((item) => {
      if (filters.day && item.day !== filters.day) return false;
      if (filters.department && item.department !== filters.department) {
        return false;
      }
      if (filters.semester && item.semester !== filters.semester) return false;
      if (filters.search.trim()) {
        const q = filters.search.trim().toLowerCase();
        const matches =
          item.subjectCode?.toLowerCase().includes(q) ||
          item.subjectName?.toLowerCase().includes(q) ||
          item.facultyName?.toLowerCase().includes(q) ||
          item.roomNumber?.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [timetables, filters]);

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const resetFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  return {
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
  };
};

export default useTimetables;
