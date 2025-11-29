const express = require('express');
const Submission = require('../models/Submission');
const router = express.Router();

router.post('/', async (req, res) => {
  const { assignmentId, studentId, answers } = req.body;
  let total = answers?.length || 0;
  let totalTimeSec = (answers || []).reduce((s,a)=> s + (Number(a.timeTakenSec)||0), 0);

  let correct = (answers || []).filter(a => String(a.value||'').trim() !== '').length;
  const pct = total ? Math.round((correct/total)*100) : 0;
  const mastery = pct >= 80;

  let nextStep = 'Encourage more difficult questions';
  if (pct < 30) nextStep = 'Teacher intervention: concept not clear';
  else if (pct <= 70) nextStep = 'Show concept card for revision';

  const doc = await Submission.create({ assignmentId, studentId, answers, autoScore: pct, totalTimeSec, submittedAt: new Date() });
  res.json({ submissionId: doc._id, autoScore: pct, mastery, totalTimeSec, difficultyStats: {}, nextStep });
});

module.exports = router;
