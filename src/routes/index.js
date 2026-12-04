const express = require('express');
const createAuthRoutes = require('./authRoutes');
const createProjectRoutes = require('./projectRoutes');
const createIssueRoutes = require('./issueRoutes');
const createCommentRoutes = require('./commentRoutes');
const createUserRoutes = require('./userRoutes');

// Joins all route files into one router, mounted under /api in app.js
function createRoutes(container) {
  const router = express.Router();
  router.use('/auth', createAuthRoutes(container));
  router.use('/', createProjectRoutes(container));
  router.use('/', createIssueRoutes(container));
  router.use('/', createCommentRoutes(container));
  router.use('/', createUserRoutes(container));
  return router;
}

module.exports = createRoutes;