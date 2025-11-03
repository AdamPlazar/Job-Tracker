const Session = require('../models/Session');

exports.addSession = async (req, res) => {
  const { hours, date } = req.body;
  await Session.create({
    jobId: parseInt(req.params.jobId),
    hours: parseFloat(hours),
    date: date ? new Date(date) : new Date()
  });
  res.redirect(`/job/${req.params.jobId}`);
};