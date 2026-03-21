const { stripTags } = require('../utils/sanitize');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateContact = (req, res, next) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'All fields are required' });
  }

  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ success: false, message: 'Invalid email address' });
  }

  req.body.name = stripTags(name);
  req.body.email = stripTags(email);
  req.body.message = stripTags(message);

  next();
};

module.exports = { validateContact };
