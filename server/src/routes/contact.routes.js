const { Router } = require('express');
const { handleContact } = require('../controllers/contact.controller');
const { validateContact } = require('../middleware/validateContact');
const { contactLimiter } = require('../middleware/rateLimiter');

const router = Router();

router.post('/', contactLimiter, validateContact, handleContact);

module.exports = { contactRouter: router };
