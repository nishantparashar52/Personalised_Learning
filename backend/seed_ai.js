require('dotenv').config();
const mongoose = require('mongoose');
const AIQuestion = require('./models/AIQuestion');
const { generateQuestions } = require('./services/aiGen');
(async ()=>{
  if(!process.env.MONGODB_URI) throw new Error('MONGODB_URI required');
  await mongoose.connect(process.env.MONGODB_URI);
  await AIQuestion.deleteMany({});
  const concepts = [
    { subject:'Math', klass:1, concept:'Addition' },
    { subject:'Math', klass:1, concept:'Subtraction' },
    { subject:'Math', klass:2, concept:'Multiplication' },
    { subject:'Math', klass:2, concept:'Division' },
    { subject:'Science', klass:3, concept:'States of Matter' },
  ];
  let total=0; for(const c of concepts){ const items = generateQuestions({ subject:c.subject, klass:c.klass, concept:c.concept, lang:'en' }); const docs = await AIQuestion.insertMany(items); console.log(`Inserted ${docs.length} for ${c.concept}`); total += docs.length; }
  await AIQuestion.updateMany({}, { $set: { approved: true } });
  console.log(`Approved all ${total} items`);
  process.exit(0);
})();
