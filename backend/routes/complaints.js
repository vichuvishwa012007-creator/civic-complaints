const express = require('express');
const { complaints, getNextComplaintId } = require('../models/store');
const { authenticate, isAdmin } = require('../middleware/auth');

const router = express.Router();

const CATEGORIES = ['Street Lights', 'Water Supply', 'Rainwater/Drainage', 'Roads & Pavements', 'Garbage Collection', 'Parks & Public Spaces', 'Other'];
const STATUSES = ['Pending', 'In Progress', 'Resolved', 'Rejected'];
const PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];

// Get all complaints (admin sees all, citizen sees own)
router.get('/', authenticate, (req, res) => {
  if (req.user.role === 'admin') {
    return res.json(complaints.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
  }
  const userComplaints = complaints
    .filter(c => c.userId === req.user.id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json(userComplaints);
});

// Get stats (admin only)
router.get('/stats', authenticate, isAdmin, (req, res) => {
  const stats = {
    total: complaints.length,
    pending: complaints.filter(c => c.status === 'Pending').length,
    inProgress: complaints.filter(c => c.status === 'In Progress').length,
    resolved: complaints.filter(c => c.status === 'Resolved').length,
    rejected: complaints.filter(c => c.status === 'Rejected').length,
    critical: complaints.filter(c => c.priority === 'Critical').length,
    byCategory: {}
  };
  CATEGORIES.forEach(cat => {
    stats.byCategory[cat] = complaints.filter(c => c.category === cat).length;
  });
  res.json(stats);
});

// Get single complaint
router.get('/:id', authenticate, (req, res) => {
  const complaint = complaints.find(c => c.id === req.params.id);
  if (!complaint) return res.status(404).json({ error: 'Complaint not found.' });
  if (req.user.role !== 'admin' && complaint.userId !== req.user.id) {
    return res.status(403).json({ error: 'Access denied.' });
  }
  res.json(complaint);
});

// Submit new complaint
router.post('/', authenticate, (req, res) => {
  const { title, description, category, location, priority } = req.body;
  if (!title || !description || !category || !location) {
    return res.status(400).json({ error: 'Title, description, category and location are required.' });
  }
  if (!CATEGORIES.includes(category)) {
    return res.status(400).json({ error: 'Invalid category.' });
  }
  const newComplaint = {
    id: getNextComplaintId(),
    title,
    description,
    category,
    location,
    priority: PRIORITIES.includes(priority) ? priority : 'Medium',
    status: 'Pending',
    userId: req.user.id,
    userName: req.user.name,
    userEmail: req.user.email,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    updates: [{ message: 'Complaint successfully registered.', date: new Date().toISOString() }]
  };
  complaints.push(newComplaint);
  res.status(201).json(newComplaint);
});

// Update complaint status (admin only)
router.patch('/:id/status', authenticate, isAdmin, (req, res) => {
  const { status, message } = req.body;
  if (!STATUSES.includes(status)) {
    return res.status(400).json({ error: 'Invalid status.' });
  }
  const complaint = complaints.find(c => c.id === req.params.id);
  if (!complaint) return res.status(404).json({ error: 'Complaint not found.' });

  complaint.status = status;
  complaint.updatedAt = new Date().toISOString();
  if (message) {
    complaint.updates.push({ message, date: new Date().toISOString() });
  }
  res.json(complaint);
});

// Delete complaint (admin only)
router.delete('/:id', authenticate, isAdmin, (req, res) => {
  const index = complaints.findIndex(c => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Complaint not found.' });
  complaints.splice(index, 1);
  res.json({ message: 'Complaint deleted successfully.' });
});

module.exports = router;
