const express = require('express');
const router = express.Router();
const { readData, writeData } = require('../utils/storage');

function getNextId() {
  const payroll = readData('payroll');
  if (payroll.length === 0) return 1;
  return Math.max(...payroll.map((p) => p.id)) + 1;
}

// GET all payroll records
router.get('/', (req, res) => {
  const payroll = readData('payroll');
  res.json(payroll);
});

// GET payroll by ID
router.get('/:id', (req, res) => {
  const payroll = readData('payroll');
  const record = payroll.find((p) => p.id === parseInt(req.params.id));
  if (!record) return res.status(404).json({ message: 'Payroll record not found' });
  res.json(record);
});

// CREATE new payroll record
router.post('/', (req, res) => {
  try {
    const { employeeId, month, year, baseSalary, deductions, bonus } = req.body;
    if (!employeeId || !month || !year || baseSalary === undefined) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const payroll = readData('payroll');
    const netSalary = baseSalary - (deductions || 0) + (bonus || 0);
    const record = {
      id: getNextId(),
      employeeId,
      month,
      year,
      baseSalary,
      deductions: deductions || 0,
      bonus: bonus || 0,
      netSalary,
      createdAt: new Date(),
    };
    payroll.push(record);
    writeData('payroll', payroll);
    res.status(201).json(record);
  } catch (error) {
    console.error('Create payroll error:', error);
    res.status(500).json({ message: 'Failed to create payroll record' });
  }
});

// UPDATE payroll record
router.put('/:id', (req, res) => {
  try {
    let payroll = readData('payroll');
    const record = payroll.find((p) => p.id === parseInt(req.params.id));
    if (!record) return res.status(404).json({ message: 'Payroll record not found' });

    const { baseSalary, deductions, bonus } = req.body;
    if (baseSalary !== undefined) record.baseSalary = baseSalary;
    if (deductions !== undefined) record.deductions = deductions;
    if (bonus !== undefined) record.bonus = bonus;

    record.netSalary = record.baseSalary - record.deductions + record.bonus;
    writeData('payroll', payroll);
    res.json(record);
  } catch (error) {
    console.error('Update payroll error:', error);
    res.status(500).json({ message: 'Failed to update payroll record' });
  }
});

// GENERATE payroll slip
router.get('/:id/slip', (req, res) => {
  try {
    const payroll = readData('payroll');
    const record = payroll.find((p) => p.id === parseInt(req.params.id));
    if (!record) return res.status(404).json({ message: 'Payroll record not found' });

    const slip = {
      ...record,
      slipGeneratedAt: new Date(),
    };
    res.json(slip);
  } catch (error) {
    console.error('Generate slip error:', error);
    res.status(500).json({ message: 'Failed to generate payroll slip' });
  }
});

// DELETE payroll record
router.delete('/:id', (req, res) => {
  try {
    let payroll = readData('payroll');
    const index = payroll.findIndex((p) => p.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ message: 'Payroll record not found' });
    
    const deleted = payroll.splice(index, 1);
    writeData('payroll', payroll);
    res.json(deleted[0]);
  } catch (error) {
    console.error('Delete payroll error:', error);
    res.status(500).json({ message: 'Failed to delete payroll record' });
  }
});

module.exports = router;
