// models/Session.js
const prisma = require('../config/database');

module.exports = {
  create: (data) => prisma.session.create({ data }),
  findByJobId: (jobId) => prisma.session.findMany({
    where: { jobId },
    orderBy: { date: 'desc' }
  })
};