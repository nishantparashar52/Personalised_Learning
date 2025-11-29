require('dotenv').config();
const mongoose = require('mongoose');
const Concept = require('./models/Concept');
const Puzzle = require('./models/Puzzle');
(async ()=>{
  if(!process.env.MONGODB_URI) throw new Error('MONGODB_URI required');
  await mongoose.connect(process.env.MONGODB_URI);
  await Concept.deleteMany({});
  await Puzzle.deleteMany({});
  const concepts = [
    { title:'Addition Basics', subject:'Math', class:1, language:['en'], summary:'Adding two numbers to find the total.', examples:['2 apples + 3 apples = 5','₹5 + ₹10 = ₹15'], misconceptions:["Adding zero changes the number (it doesn't)."] },
    { title:'Subtraction Basics', subject:'Math', class:1, language:['en'], summary:'Taking away to find what remains.', examples:['5 - 2 = 3 chocolates','10 - 4 = 6'], misconceptions:['Subtraction always makes numbers small without context.'] },
  ];
  const inserted = await Concept.insertMany(concepts);
  await Puzzle.create({ conceptId: inserted[0]._id, type:'match-pairs', items:[{prompt:'2 + 3'},{prompt:'1 + 4'},{prompt:'0 + 5'}], options:[{label:'5',value:'5'},{label:'4',value:'4'},{label:'3',value:'3'}], correctMapping:['5','5','5'] });
  console.log('Seeded base concepts + puzzle');
  process.exit(0);
})();
