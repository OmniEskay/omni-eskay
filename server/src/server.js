const { app } = require('./app');
const { PORT } = require('./config/env');

app.listen(PORT, () => {
  console.error(`Server running on port ${PORT}`);
});
