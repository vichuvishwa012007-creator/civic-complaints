// In-memory data store (no database needed for free deployment)
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');

// Pre-seeded users
const users = [
  {
    id: uuidv4(),
    name: 'Admin User',
    email: 'admin@civic.com',
    password: bcrypt.hashSync('admin123', 10),
    role: 'admin',
    phone: '9876543210',
    createdAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    name: 'John Citizen',
    email: 'john@example.com',
    password: bcrypt.hashSync('john123', 10),
    role: 'citizen',
    phone: '9123456789',
    createdAt: new Date().toISOString()
  }
];

// Sample complaints
const complaints = [
  {
    id: 'CMP-001',
    title: 'Street Light Not Working',
    description: 'The street light near Main Street has been out for 3 days causing safety issues at night.',
    category: 'Street Lights',
    priority: 'High',
    status: 'In Progress',
    location: 'Main Street, Block 4',
    userId: users[1].id,
    userName: users[1].name,
    userEmail: users[1].email,
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
    updates: [
      { message: 'Complaint received and assigned to maintenance team.', date: new Date(Date.now() - 86400000 * 2).toISOString() },
      { message: 'Technician dispatched to the location.', date: new Date(Date.now() - 86400000).toISOString() }
    ]
  },
  {
    id: 'CMP-002',
    title: 'Water Pipe Leakage',
    description: 'Major water pipe leakage on Gandhi Road causing road damage and water wastage.',
    category: 'Water Supply',
    priority: 'Critical',
    status: 'Pending',
    location: 'Gandhi Road, Near Bus Stand',
    userId: users[1].id,
    userName: users[1].name,
    userEmail: users[1].email,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
    updates: []
  }
];

let complaintCounter = 3;

module.exports = {
  users,
  complaints,
  getNextComplaintId: () => `CMP-${String(complaintCounter++).padStart(3, '0')}`
};
