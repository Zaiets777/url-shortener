import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import { checkDatabaseConnection } from './config/database.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';
import { authRouter } from './routes/auth.js';
import { linksRouter } from './routes/links.js';
import { Link } from './models/Link.js';
import { allowedCorsOrigins } from './config/cors.js';
import { parseCookies } from './middleware/cookies.js';
import { openapi, swaggerHtml } from './docs/openapi.js';

export function createApp({ dbCheck = checkDatabaseConnection } = {}) {
  const app = express();
  app.disable('x-powered-by');
  // Render terminates HTTPS at its proxy. Trust one proxy hop for req.secure.
  app.set('trust proxy', 1);
  app.use(cors({ origin: allowedCorsOrigins(env.frontendUrl), credentials: true, optionsSuccessStatus: 204 }));
  app.use(express.json({ limit: '100kb' }));
  app.use(parseCookies);
  app.get('/api/v1/openapi.json', (_req, res) => res.set('Cache-Control', 'no-store').json(openapi));
  app.get('/api/docs', (_req, res) => res.set('Cache-Control', 'no-store').type('html').send(swaggerHtml()));

  app.get('/api/v1/health', (_req, res) => {
    res.status(200).json({ status: 'ok', service: 'url-shortener-api' });
  });

  app.get('/api/v1/health/db', async (_req, res, next) => {
    try {
      await dbCheck();
      res.status(200).json({ status: 'ok', database: 'connected' });
    } catch (error) {
      // Do not reveal DB credentials or connection details in HTTP responses.
      console.error('Database health check failed:', error.message);
      res.status(503).json({ message: 'Database unavailable' });
    }
  });

  app.use('/api/v1/auth', authRouter);
  app.use('/api/v1/links', linksRouter);

  // HEAD requests must never count as visits: Express otherwise falls back to GET.
  app.head('/:shortCode', (_req, res) => {
    res.set('Allow', 'GET').set('Cache-Control', 'no-store').status(405).end();
  });

  // Browser speculative prefetches are not user clicks; do not follow or count them.
  app.get('/:shortCode', (req, res, next) => {
    const purpose = `${req.get('Sec-Purpose') || ''} ${req.get('Purpose') || ''}`;
    if (/\bprefetch\b/i.test(purpose)) {
      return res.set('Cache-Control', 'no-store').status(204).end();
    }
    next();
  });

  // Redirect mapping is cached server-side, but responses stay no-store so every GET counts.
  app.get('/:shortCode', async (req, res, next) => {
    try {
      if (!/^[A-Za-z0-9_-]{3,32}$/.test(req.params.shortCode)) return next();
      const destination = await Link.resolveAndCount(req.params.shortCode);
      if (!destination) return res.set('Cache-Control', 'no-store').status(404).json({ message: 'Short link not found or expired' });
      res.set('Cache-Control', 'no-store');
      res.redirect(302, destination);
    } catch (error) { next(error); }
  });

  app.use(notFound);
  app.use(errorHandler);
  return app;
}
