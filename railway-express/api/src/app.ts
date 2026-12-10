

import express, { type Express, type Request, type Response } from 'express';
import router from './routes/index.ts';

const app: Express = express();

app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.send('Hello Railway!');
});

app.use("/api/v1", router);


export default app;
