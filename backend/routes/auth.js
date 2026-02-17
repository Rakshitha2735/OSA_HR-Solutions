const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { readData, writeData } = require('../utils/storage');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret_for_prod';

function sanitizeUser(user) {
  const { password, ...rest } = user;
  return rest;
}

function getNextUserId() {
  const users = readData('users');
  if (users.length === 0) return 1;
  return Math.max(...users.map((u) => u.id)) + 1;
}

router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body || {};
    if (!name || !email || !password) return res.status(400).json({ message: 'Missing name, email or password' });

    const users = readData('users');
    const exists = users.find((u) => u.email === email.toLowerCase());
    if (exists) return res.status(409).json({ message: 'Email already registered' });

    const hash = await bcrypt.hash(password, 10);
    const user = { id: getNextUserId(), name, email: email.toLowerCase(), password: hash };
    users.push(user);
    writeData('users', users);

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
    return res.status(201).json({ user: sanitizeUser(user), token });
  } catch (error) {
    console.error('Signup error:', error);
    return res.status(500).json({ message: 'Signup failed. Try again.' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) return res.status(400).json({ message: 'Missing email or password' });

    const users = readData('users');
    const user = users.find((u) => u.email === email.toLowerCase());
    if (!user) return res.status(404).json({ message: 'User not found' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
    return res.json({ user: sanitizeUser(user), token });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ message: 'Login failed. Try again.' });
  }
});

module.exports = router;
