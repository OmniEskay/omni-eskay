const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const { CLIENT_URL } = require('./config/env');

const app = express();

app.use(helmet());
app.use(cors({ origin: CLIENT_URL }));
app.use(express.json({ limit: '10kb' }));

module.exports = { app };
