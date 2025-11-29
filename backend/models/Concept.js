const mongoose = require('mongoose');
const ConceptSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subject: { type: String, enum: ['Math','Science'], required: true },
  class: { type: Number, min: 1, max: 12, required: true },
  language: { type: [String], default: ['en'] },
  summary: String,
  examples: [String],
  misconceptions: [String],
}, { timestamps: true });
module.exports = mongoose.model('Concept', ConceptSchema);
