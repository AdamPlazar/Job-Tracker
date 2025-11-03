const Job = require('../models/Job');
const Session = require('../models/Session');

exports.home = async (req, res) => {
  const jobs = await Job.findByUserId(req.userId);
  res.render('home', { jobs });
};

exports.createJob = async (req, res) => {
  const { company, hourlyRate, trackMode } = req.body;
  await Job.create({
    company,
    hourlyRate: parseFloat(hourlyRate),
    trackMode,
    userId: req.userId
  });
  res.redirect('/');
};

exports.showJob = async (req, res) => {
  const job = await Job.findById(parseInt(req.params.id), req.userId);
  const sessions = await Session.findByJobId(parseInt(req.params.id));
  if (!job) return res.redirect('/');
  res.render('job', { job, sessions });
};