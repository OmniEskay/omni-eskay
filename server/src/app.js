const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const { CLIENT_URL } = require('./config/env');
const { healthRouter } = require('./routes/health.routes');
const { contactRouter } = require('./routes/contact.routes');
const { projectsRouter } = require('./routes/projects.routes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');
const { generalLimiter } = require('./middleware/rateLimiter');

const app = express();

app.use(helmet());
app.use(cors({ origin: CLIENT_URL }));
app.use(express.json({ limit: '10kb' }));
app.use(generalLimiter);

app.use('/api/health', healthRouter);
app.use('/api/contact', contactRouter);
app.use('/api/projects', projectsRouter);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = { app };
