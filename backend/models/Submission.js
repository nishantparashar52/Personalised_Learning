const mongoose = require('mongoose');

// AFTER (demo-friendly)
const AnswerSchema = new mongoose.Schema({
  questionId: { type: String, required: true },   // 'q1', 'q2', ...
  value: String,
  timeTakenSec: Number,
  difficulty: Number,
  skipped: Boolean,
}, { _id: false });

const SubmissionSchema = new mongoose.Schema({
  assignmentId: { type: String, required: true }, // 'DEMO1'
  studentId: { type: String, required: true },    // demo student id if string
  answers: [AnswerSchema],
  autoScore: Number,
  totalTimeSec: Number,
  submittedAt: Date,
}, { timestamps: true });

module.exports = mongoose.model('Submission', SubmissionSchema);
