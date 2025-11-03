// models/Job.js
const prisma = require('../config/database'); // ✅ keep this

module.exports = {
  // Get all jobs for the user
  findByUserId: (userId) => prisma.job.findMany({
    where: { userId },
    include: { sessions: true }
  }),

  // Create a new job
  create: (data) => prisma.job.create({ data }),

  // Find one job by ID for a user
  findById: (id, userId) => {
    console.log('findById →', { id, userId });
    return prisma.job.findFirst({
      where: { id, userId },
      include: { sessions: true }
    });
  },

  // ✅ NEW: Update an existing job (only if it belongs to the user)
  update: (id, userId, data) =>
    prisma.job.updateMany({
      where: { id, userId },
      data
    }),

  // ✅ NEW: Delete a job (only if it belongs to the user)
  delete: (id, userId) =>
    prisma.job.deleteMany({
      where: { id, userId }
    })
};
