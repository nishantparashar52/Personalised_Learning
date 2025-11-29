const express = require('express');
const ConceptCard = require('../models/ConceptCard');
const router = express.Router();

router.get('/by-concept/:conceptId', async (req, res) => {
  const card = await ConceptCard.findOne({ conceptId: req.params.conceptId });
  if (!card) return res.status(404).json({ error: 'card not found' });
  res.json(card);
});

router.get('/:id', async (req, res) => {
  const card = await ConceptCard.findById(req.params.id);
  if (!card) return res.status(404).json({ error: 'card not found' });
  res.json(card);
});

module.exports = router;
