// routes/api/jobs.js
const express = require('express');
const router = express.Router();
const Job = require('../../models/Job');
const auth = require('../../middleware/auth');

// 📄 List all jobs for the logged-in user
router.get('/', auth, async (req, res) => {
  try {
    const jobs = await Job.findByUserId(req.userId);
    res.json(jobs);
  } catch (err) {
    console.error('List jobs error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// 📄 Get a single job by ID
router.get('/:id', auth, async (req, res) => {
  const jobId = parseInt(req.params.id, 10);
  try {
    const job = await Job.findById(jobId, req.userId);
    if (!job) return res.status(404).json({ error: 'Job not found' });
    res.json(job);
  } catch (err) {
    console.error('Get job error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ➕ Create a new job
router.post('/', auth, async (req, res) => {
  try {
    const { company, hourlyRate, trackMode } = req.body;
    const job = await Job.create({
      company,
      hourlyRate: parseFloat(hourlyRate),
      trackMode,
      userId: req.userId
    });
    res.status(201).json(job);
  } catch (err) {
    console.error('Create job error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ✏️ Update an existing job
router.put('/:id', auth, async (req, res) => {
  try {
    const jobId = parseInt(req.params.id, 10);
    const { company, hourlyRate, trackMode } = req.body;
    const job = await Job.update(jobId, req.userId, {
      company,
      hourlyRate: parseFloat(hourlyRate),
      trackMode
    });
    res.json(job);
  } catch (err) {
    console.error('Update job error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ❌ Delete a job
router.delete('/:id', auth, async (req, res) => {
  try {
    const jobId = parseInt(req.params.id, 10);
    await Job.delete(jobId, req.userId);
    res.json({ ok: true });
  } catch (err) {
    console.error('Delete job error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
