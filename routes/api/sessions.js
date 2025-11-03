// routes/api/sessions.js
const express = require('express');
const router = express.Router();
const Session = require('../../models/Session');
const auth = require('../../middleware/auth');

// GET /api/sessions/:jobId
router.get('/:jobId', auth, async (req, res) => {
  const sessions = await Session.findByJobId(parseInt(req.params.jobId, 10));
  res.json(sessions);
});

// POST /api/sessions
router.post('/', auth, async (req, res) => {
  const { jobId, hours, date } = req.body;
  const data = {
    jobId: parseInt(jobId, 10),
    hours: parseFloat(hours)
  };
  if (date) {
    // accept YYYY-MM-DD (treated as local) or ISO string
    const d = new Date(date);
    if (!isNaN(d)) data.date = d;
  }
  const session = await Session.create(data);
  res.json(session);
});

module.exports = router;
