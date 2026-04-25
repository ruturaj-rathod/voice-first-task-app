import { env } from './config/env.js';
import express, { Request, Response } from 'express';

const app = express();

app.use(express.json());

app.get('/api', (_req: Request, res: Response) => {
  res.json({ status: 'ok', environment: env.NODE_ENV });
});

app.listen(env.PORT, () => {
  console.log(`🚀 Server is listening on port ${env.PORT} in ${env.NODE_ENV} mode.`);
});
