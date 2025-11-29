const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();
const connectDb = require('./config/db');

const submissions = require('./routes/submissions');
const assignments = require('./routes/assignments');
const cards = require('./routes/cards');

const app = express();
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(rateLimit({ windowMs: 60 * 1000, max: 60 }));

app.get('/', (req, res) => res.json({ status: 'ok' }));
app.use('/submissions', submissions);
app.use('/assignments', assignments);
app.use('/cards', cards);

const PORT = process.env.PORT || 4000;
connectDb().then(() => app.listen(PORT, () => console.log('API listening on ' + PORT)));
