const { sendContactEmail } = require('../services/email.service');

const handleContact = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;
    await sendContactEmail(name, email, message);
    res.json({ success: true, message: 'Message sent' });
  } catch (err) {
    next(err);
  }
};

module.exports = { handleContact };
