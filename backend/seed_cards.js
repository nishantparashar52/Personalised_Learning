require('dotenv').config();
const mongoose = require('mongoose');
const Concept = require('./models/Concept');
const ConceptCard = require('./models/ConceptCard');

(async () => {
  try {
    if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI required');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected');

    const title = 'Addition Basics';
    let concept = await Concept.findOne({ title });
    if (!concept) {
      concept = await Concept.create({
        title,
        subject: 'Math',
        class: 1,
        language: ['en'],
        summary: 'Adding puts things together to make a bigger total.',
        examples: ['2 apples + 3 apples = 5 apples', 'Rs 5 + Rs 10 = Rs 15'],
        misconceptions: ['Adding zero does not change the number.']
      });
      console.log('Seeded Concept:', concept._id.toString());
    }

    await ConceptCard.deleteMany({ conceptId: concept._id });

    await ConceptCard.create({
      conceptId: concept._id,
      subject: 'Math',
      class: 1,
      title: 'Addition Basics',
      summary: 'Adding puts things together to make a bigger total.',
      mnemonic: 'Add = All together',
      examples: ['2 apples + 3 apples = 5 apples', 'Rs 5 + Rs 10 = Rs 15'],
      misconceptionFix: 'Adding zero does not change the number.',
      tips: ['Count on fingers', 'Group items into sets'],
      imageUrl: '',
      lang: 'en'
    });

    console.log('Concept card seeded for conceptId:', concept._id.toString());
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
