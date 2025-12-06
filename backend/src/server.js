require('dotenv').config();
const { app, initDb } = require('./app');
const { startSyncJob } = require('./jobs/syncJob');

const PORT = process.env.PORT || 4000;

(async () => {
  try {
    await initDb();
    startSyncJob();

    app.listen(PORT, () => {
      console.log(`Backend listening on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server', err);
    process.exit(1);
  }
})();
