const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { readData, writeData } = require('../utils/storage');
const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret_for_prod';

// GET user profile
router.get('/:userId', (req, res) => {
  try {
    const userIdParam = req.params.userId;
    const userId = parseInt(userIdParam);
    console.log(`[GET /profile] Received userId param: ${userIdParam}, parsed as: ${userId}`);
    
    const users = readData('users');
    console.log(`[GET /profile] Users in database:`, users.map(u => ({ id: u.id, idType: typeof u.id, name: u.name })));
    
    const user = users.find((u) => u.id === userId);
    
    if (!user) {
      console.log(`[GET /profile] USER NOT FOUND - Looking for id ${userId} (type: ${typeof userId})`);
      return res.status(404).json({ message: 'User not found' });
    }

    console.log(`[GET /profile] Found user:`, { id: user.id, name: user.name });
    
    // Return user profile with default empty fields for new data
    const userProfile = {
      id: user.id,
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      department: user.department || "",
      position: user.position || "",
      address: user.address || "",
      bio: user.bio || "",
    };
    res.json(userProfile);
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Failed to fetch profile' });
  }
});

// UPDATE user profile
router.put('/:userId', (req, res) => {
  try {
    const userIdParam = req.params.userId;
    const userId = parseInt(userIdParam);
    console.log(`[PUT /profile] Received userId param: ${userIdParam}, parsed as: ${userId}`);
    console.log(`[PUT /profile] Request body:`, req.body);
    
    let users = readData('users');
    console.log(`[PUT /profile] Users in database:`, users.map(u => ({ id: u.id, idType: typeof u.id, name: u.name })));
    
    const user = users.find((u) => u.id === userId);
    
    if (!user) {
      console.log(`[PUT /profile] USER NOT FOUND - Looking for id ${userId} (type: ${typeof userId})`);
      return res.status(404).json({ message: 'User not found' });
    }

    console.log(`[PUT /profile] Found user:`, { id: user.id, name: user.name });

    const { name, phone, department, position, address, bio } = req.body;
    if (name) user.name = name;
    if (phone !== undefined) user.phone = phone;
    if (department !== undefined) user.department = department;
    if (position !== undefined) user.position = position;
    if (address !== undefined) user.address = address;
    if (bio !== undefined) user.bio = bio;

    writeData('users', users);
    console.log(`[PUT /profile] Profile updated successfully for user ${userId}`);
    
    const userProfile = {
      id: user.id,
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      department: user.department || "",
      position: user.position || "",
      address: user.address || "",
      bio: user.bio || "",
    };
    res.json(userProfile);
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Failed to update profile' });
  }
});

module.exports = router;

// Helper to extract user id from Authorization token
function getUserIdFromAuthHeader(req) {
  try {
    const auth = req.headers.authorization || req.headers.Authorization;
    if (!auth) return null;
    const parts = auth.split(' ');
    if (parts.length !== 2) return null;
    const token = parts[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    return decoded && decoded.id ? decoded.id : null;
  } catch (err) {
    return null;
  }
}

// GET current user's profile (via token)
router.get('/me', (req, res) => {
  try {
    const uid = getUserIdFromAuthHeader(req);
    console.log(`[GET /profile/me] token-derived id: ${uid}`);
    if (!uid) return res.status(401).json({ message: 'Unauthorized' });
    const users = readData('users');
    const user = users.find((u) => u.id === uid);
    if (!user) return res.status(404).json({ message: 'User not found' });
    const userProfile = {
      id: user.id,
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      department: user.department || "",
      position: user.position || "",
      address: user.address || "",
      bio: user.bio || "",
    };
    res.json(userProfile);
  } catch (error) {
    console.error('Get /me profile error:', error);
    res.status(500).json({ message: 'Failed to fetch profile' });
  }
});

// UPDATE current user's profile (via token)
router.put('/me', (req, res) => {
  try {
    const uid = getUserIdFromAuthHeader(req);
    console.log(`[PUT /profile/me] token-derived id: ${uid}`);
    if (!uid) return res.status(401).json({ message: 'Unauthorized' });

    let users = readData('users');
    const user = users.find((u) => u.id === uid);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const { name, phone, department, position, address, bio } = req.body;
    if (name) user.name = name;
    if (phone !== undefined) user.phone = phone;
    if (department !== undefined) user.department = department;
    if (position !== undefined) user.position = position;
    if (address !== undefined) user.address = address;
    if (bio !== undefined) user.bio = bio;

    writeData('users', users);
    const userProfile = {
      id: user.id,
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      department: user.department || "",
      position: user.position || "",
      address: user.address || "",
      bio: user.bio || "",
    };
    res.json(userProfile);
  } catch (error) {
    console.error('Update /me profile error:', error);
    res.status(500).json({ message: 'Failed to update profile' });
  }
});

