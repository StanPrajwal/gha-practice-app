import express, { type Request, type Response } from 'express';
import { add, divide, multiply, subtract } from './utils/math.js';

const operations = { add, subtract, multiply, divide } as const;
type Operation = keyof typeof operations;

export function createApp() {
  const app = express();
  app.use(express.json());

  app.get('/', (_req: Request, res: Response) => {
    res.json({ message: 'Hello from GitHub Actions practice app!' });
  });

  app.get('/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', uptime: process.uptime() });
  });

  app.get('/version', (_req: Request, res: Response) => {
    res.json({
      version: process.env.APP_VERSION ?? 'dev',
      commit: process.env.GIT_SHA ?? 'unknown',
    });
  });

  // e.g. GET /calc/add?a=2&b=3
  app.get('/calc/:op', (req: Request, res: Response) => {
    const op = req.params.op as Operation;
    const a = Number(req.query.a);
    const b = Number(req.query.b);

    if (!(op in operations)) {
      res.status(400).json({ error: `Unknown operation: ${op}` });
      return;
    }
    if (Number.isNaN(a) || Number.isNaN(b)) {
      res.status(400).json({ error: 'Query params a and b must be numbers' });
      return;
    }

    try {
      res.json({ op, a, b, result: operations[op](a, b) });
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  });

  return app;
}
