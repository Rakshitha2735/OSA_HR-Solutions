const express = require('express');
const router = express.Router();
const { readData, writeData } = require('../utils/storage');

function getNextId() {
  const leaves = readData('leaves');
  if (leaves.length === 0) return 1;
  return Math.max(...leaves.map((l) => l.id)) + 1;
}

// GET all leaves
router.get('/', (req, res) => {
  const leaves = readData('leaves');
  res.json(leaves);
});

// GET leave by ID
router.get('/:id', (req, res) => {
  const leaves = readData('leaves');
  const leave = leaves.find((l) => l.id === parseInt(req.params.id));
  if (!leave) return res.status(404).json({ message: 'Leave not found' });
  res.json(leave);
});

// CREATE new leave
router.post('/', (req, res) => {
  try {
    const { leaveType, startDate, endDate, reason, employeeId } = req.body;
    if (!leaveType || !startDate || !endDate || !reason) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const leaves = readData('leaves');
    const leave = {
      id: getNextId(),
      employeeId: employeeId || null,
      leaveType,
      startDate,
      endDate,
      reason,
      status: 'pending',
      createdAt: new Date(),
    };
    leaves.push(leave);
    writeData('leaves', leaves);
    res.status(201).json(leave);
  } catch (error) {
    console.error('Create leave error:', error);
    res.status(500).json({ message: 'Failed to create leave' });
  }
});

// UPDATE leave
router.put('/:id', (req, res) => {
  try {
    const leaves = readData('leaves');
    const leave = leaves.find((l) => l.id === parseInt(req.params.id));
    if (!leave) return res.status(404).json({ message: 'Leave not found' });

    const { leaveType, startDate, endDate, reason, status } = req.body;
    if (leaveType) leave.leaveType = leaveType;
    if (startDate) leave.startDate = startDate;
    if (endDate) leave.endDate = endDate;
    if (reason) leave.reason = reason;
    if (status) leave.status = status;

    writeData('leaves', leaves);
    res.json(leave);
  } catch (error) {
    console.error('Update leave error:', error);
    res.status(500).json({ message: 'Failed to update leave' });
  }
});

// APPROVE leave
router.put('/:id/approve', (req, res) => {
  try {
    let leaves = readData('leaves');
    const leave = leaves.find((l) => l.id === parseInt(req.params.id));
    if (!leave) return res.status(404).json({ message: 'Leave not found' });
    
    leave.status = 'approved';
    writeData('leaves', leaves);
    res.json(leave);
  } catch (error) {
    console.error('Approve leave error:', error);
    res.status(500).json({ message: 'Failed to approve leave' });
  }
});

// REJECT leave
router.put('/:id/reject', (req, res) => {
  try {
    let leaves = readData('leaves');
    const leave = leaves.find((l) => l.id === parseInt(req.params.id));
    if (!leave) return res.status(404).json({ message: 'Leave not found' });
    
    leave.status = 'rejected';
    writeData('leaves', leaves);
    res.json(leave);
  } catch (error) {
    console.error('Reject leave error:', error);
    res.status(500).json({ message: 'Failed to reject leave' });
  }
});

// DELETE leave
router.delete('/:id', (req, res) => {
  try {
    let leaves = readData('leaves');
    const index = leaves.findIndex((l) => l.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ message: 'Leave not found' });
    
    const deleted = leaves.splice(index, 1);
    writeData('leaves', leaves);
    res.json(deleted[0]);
  } catch (error) {
    console.error('Delete leave error:', error);
    res.status(500).json({ message: 'Failed to delete leave' });
  }
});

module.exports = router;
