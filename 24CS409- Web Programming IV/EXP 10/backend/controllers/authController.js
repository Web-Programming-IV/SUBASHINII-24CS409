const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

const formatUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  department: user.department,
  semester: user.semester,
});

const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, role, department, semester } = req.body;
    if (!name || !email || !password) {
      res.status(400);
      return next(new Error('Name, email, and password are required'));
    }
    const normalizedRole = role ? String(role).trim().toLowerCase() : 'student';
    if (!['admin', 'student'].includes(normalizedRole)) {
      res.status(400);
      return next(new Error('Role must be either admin or student'));
    }

    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      res.status(409);
      return next(new Error('An account with this email already exists'));
    }

    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password,
      role: normalizedRole,
      department: department ? department.trim() : 'General',
      semester: semester ? semester.trim() : '',
    });

    res.status(201).json({
      success: true,
      message: 'Registration successful',
      token: generateToken(user),
      user: formatUser(user),
    });
  } catch (error) {
    next(error);
  }
};

const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      res.status(400);
      return next(new Error('Please provide both email and password'));
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');
    if (!user || !(await user.matchPassword(password))) {
      res.status(401);
      return next(new Error('Invalid email or password'));
    }

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token: generateToken(user),
      user: formatUser(user),
    });
  } catch (error) {
    next(error);
  }
};

const getCurrentUser = async (req, res) => {
  res.status(200).json({ success: true, user: formatUser(req.user) });
};

module.exports = { registerUser, loginUser, getCurrentUser };
