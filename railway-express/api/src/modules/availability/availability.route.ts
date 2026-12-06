

import express, { type Request, type Response } from 'express';

export const availabilityRouter = express.Router();

availabilityRouter.get('/', (req: Request, res: Response) => {
  res.send('server is available!');
});

availabilityRouter.get('/check', (req: Request, res: Response) => {
  res.send('checking!');
});

// mount the router on an app
// app.use('/calendar', router);
