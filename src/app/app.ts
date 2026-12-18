import express from 'express';
import type { Application } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import type { EnvironmentConfig } from '../config/environment.config.js';
import { notFoundHandler } from '../shared/middlewares/not-found.js';
import { errorHandler } from '../shared/middlewares/error-handler.js';
import { Logger } from '../shared/logging/Logger.js';
import { createRateLimiter } from '../shared/middlewares/rate-limit.middleware.js';
import { createRootRouter } from './routes.js';
import type { RootRouterDependencies } from './types/root-router-dependencies.js';

export function createApp(
  config: EnvironmentConfig,
  routeDependencies: RootRouterDependencies
): Application {
  const app = express();
  app.disable('x-powered-by');

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  const configuredOrigins =
    config.corsOrigin === '*'
      ? '*'
      : config.corsOrigin.split(',').map((o) => o.trim());

  const isProduction = config.nodeEnv === 'production';

  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin) return callback(null, true);
        if (configuredOrigins === '*') return callback(null, true);
        if (configuredOrigins.includes(origin)) return callback(null, true);
        if (!isProduction) {
          if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) return callback(null, true);
          if (/^https?:\/\/.*\.ngrok(-free)?\.(app|dev|io)$/.test(origin)) return callback(null, true);
          if (/^https?:\/\/.*\.vercel\.app$/.test(origin)) return callback(null, true);
        }
        return callback(null, false);
      },
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'Origin'],
    })
  );

  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));
  app.use(cookieParser(config.cookieSecret));

  app.use('/api/auth', createRateLimiter({ windowMs: 60_000, max: 30 }));

  app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
      const duration = Date.now() - start;
      Logger.http(req.method, req.originalUrl, res.statusCode, duration);
    });
    next();
  });

  if (routeDependencies.healthRoutes) {
    app.use('/health', routeDependencies.healthRoutes);
  }

  const rootRouter = createRootRouter(routeDependencies);
  app.use('/api', rootRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

