const express = require('express');
const router = express.Router();
const { readData, writeData } = require('../utils/storage');

function getNextId() {
  const employees = readData('employees');
  if (employees.length === 0) return 1;
  return Math.max(...employees.map((e) => e.id)) + 1;
}

// GET all employees
router.get('/', (req, res) => {
  const employees = readData('employees');
  res.json(employees);
});

// GET employee by ID
router.get('/:id', (req, res) => {
  const employees = readData('employees');
  const employee = employees.find((e) => e.id === parseInt(req.params.id));
  if (!employee) return res.status(404).json({ message: 'Employee not found' });
  res.json(employee);
});

// CREATE new employee
router.post('/', (req, res) => {
  try {
    const { name, email, phone, position, department, salary } = req.body;
    if (!name || !email || !position || !department) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const employees = readData('employees');
    const employee = {
      id: getNextId(),
      name,
      email,
      phone: phone || '',
      position,
      department,
      salary: salary || 0,
      createdAt: new Date(),
    };
    employees.push(employee);
    writeData('employees', employees);
    res.status(201).json(employee);
  } catch (error) {
    console.error('Create employee error:', error);
    res.status(500).json({ message: 'Failed to create employee' });
  }
});

// UPDATE employee
router.put('/:id', (req, res) => {
  try {
    const employees = readData('employees');
    const employee = employees.find((e) => e.id === parseInt(req.params.id));
    if (!employee) return res.status(404).json({ message: 'Employee not found' });

    const { name, email, phone, position, department, salary } = req.body;
    if (name) employee.name = name;
    if (email) employee.email = email;
    if (phone !== undefined) employee.phone = phone;
    if (position) employee.position = position;
    if (department) employee.department = department;
    if (salary !== undefined) employee.salary = salary;

    writeData('employees', employees);
    res.json(employee);
  } catch (error) {
    console.error('Update employee error:', error);
    res.status(500).json({ message: 'Failed to update employee' });
  }
});

// DELETE employee
router.delete('/:id', (req, res) => {
  try {
    let employees = readData('employees');
    const index = employees.findIndex((e) => e.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ message: 'Employee not found' });
    
    const deleted = employees.splice(index, 1);
    writeData('employees', employees);
    res.json(deleted[0]);
  } catch (error) {
    console.error('Delete employee error:', error);
    res.status(500).json({ message: 'Failed to delete employee' });
  }
});

module.exports = router;
