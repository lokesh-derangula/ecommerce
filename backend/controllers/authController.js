const User = require('../models/User');
const jwt = require('jsonwebtoken');

const createToken = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

exports.register = async (req, res) => {
  const { name, email, password } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: 'User exists' });
  const user = await User.create({ name, email, password });
  const token = createToken(user._id);
  res.cookie('token', token, { httpOnly: true, sameSite: 'lax' });
  res.status(201).json({ id: user._id, name: user.name, email: user.email });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  const token = createToken(user._id);
  res.cookie('token', token, { httpOnly: true, sameSite: 'lax' });
  res.json({ id: user._id, name: user.name, email: user.email, role: user.role });
};

exports.profile = async (req, res) => {
  res.json(req.user);
};
