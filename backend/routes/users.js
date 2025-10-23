const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { verify } = require('../middleware/auth');

const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' });
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Email already registered' });
    const user = new User({ name, email, password });
    await user.save();
    res.json({ message: 'Registered' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const ok = await user.comparePassword(password);
    if (!ok) return res.status(400).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user._id, isAdmin: user.isAdmin, email: user.email, name: user.name }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ access: token, user: { id: user._id, email: user.email, isAdmin: user.isAdmin, name: user.name } });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/me', verify, async (req, res) => {
  try {
    res.json({ id: req.user.id, email: req.user.email, isAdmin: req.user.isAdmin, name: req.user.name });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
