

import express from 'express';

export const availabilityRouter = express.Router();

availabilityRouter.get('/', (req, res) => {
  res.send('server is available!');
});

// mount the router on an app
// app.use('/calendar', router);
