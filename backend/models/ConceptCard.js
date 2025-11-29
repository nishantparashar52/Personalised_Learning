const mongoose = require('mongoose');
const ConceptCardSchema = new mongoose.Schema({
  conceptId: { type: mongoose.Schema.Types.ObjectId, ref: 'Concept', required: true },
  subject: String,
  class: Number,
  title: String,
  summary: String,
  mnemonic: String,
  examples: [String],
  misconceptionFix: String,
  tips: [String],
  imageUrl: String,
  lang: { type: String, default: 'en' }
}, { timestamps: true });
module.exports = mongoose.model('ConceptCard', ConceptCardSchema);
