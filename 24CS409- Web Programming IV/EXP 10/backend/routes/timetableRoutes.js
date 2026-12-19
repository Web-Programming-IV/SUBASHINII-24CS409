const express = require('express');
const { getAllTimetables, createTimetable, updateTimetable, deleteTimetable } = require('../controllers/timetableController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();
router.use(protect);

router.route('/').get(authorize('admin', 'student'), getAllTimetables).post(authorize('admin'), createTimetable);
router.route('/:id').put(authorize('admin'), updateTimetable).delete(authorize('admin'), deleteTimetable);

module.exports = router;
