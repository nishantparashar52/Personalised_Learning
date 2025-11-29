const express = require('express');
const router = express.Router();
const Concept = require('../models/Concept');

// Demo classroom assignments
router.get('/classroom/:classroomId', async (req, res) => {
  res.json([
    { _id: 'DEMO1', title: 'Addition Practice', dueAt: new Date() },
    { _id: 'DEMO2', title: 'Subtraction Practice', dueAt: new Date() }
  ]);
});

// Demo assignment detail with real conceptId
router.get('/:id', async (req, res) => {
  const id = req.params.id;
  const concept = await Concept.findOne({ title: 'Addition Basics' }).lean();
  const conceptId = concept?._id;

  const questionIds = [
    { _id:'q1', type:'scenario', concept:'Addition Basics', difficulty:1, prompt:'2 + 3 = ?', options:[{label:'5',value:'5'},{label:'4',value:'4'}], correct_answer:'5' },
    { _id:'q2', type:'diagnostic', concept:'Addition Basics', difficulty:2, prompt:'Adding zero changes the number?', options:[{label:'True',value:'True'},{label:'False',value:'False'}], correct_answer:'False' },
    { _id:'q3', type:'estimation', concept:'Addition Basics', difficulty:4, prompt:'About 6 seats per row and 4 rows filled. Roughly how many seats?', options:[], correct_answer:'24', rubric:'Accept 22–26' },
    { _id:'q4', type:'data', concept:'Addition Basics', difficulty:4, prompt:'Rainfall table Mon:3 Tue:4 Wed:2. Total?', options:[{label:'9',value:'9'},{label:'7',value:'7'}], correct_answer:'9' }
  ];

  res.json({ _id: id, title: 'Demo Assignment', conceptId, questionIds });
});

module.exports = router;
