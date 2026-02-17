const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '../data');

// Ensure data directory exists
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dataFiles = {
  users: path.join(dataDir, 'users.json'),
  employees: path.join(dataDir, 'employees.json'),
  leaves: path.join(dataDir, 'leaves.json'),
  payroll: path.join(dataDir, 'payroll.json'),
};

// Initialize files with empty arrays if they don't exist
Object.values(dataFiles).forEach((file) => {
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, JSON.stringify([], null, 2));
  }
});

function readData(type) {
  try {
    const data = fs.readFileSync(dataFiles[type], 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading ${type} data:`, error);
    return [];
  }
}

function writeData(type, data) {
  try {
    fs.writeFileSync(dataFiles[type], JSON.stringify(data, null, 2));
  } catch (error) {
    console.error(`Error writing ${type} data:`, error);
  }
}

module.exports = {
  readData,
  writeData,
};
