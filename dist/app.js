import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { env } from './config/environment.config.js';
import { LoggerMiddleware } from './shared/middlewares/logger.middleware.js';
import { NotFoundMiddleware } from './shared/middlewares/notFound.middleware.js';
import { createRootRouter } from './routes.js';
import { buildComposition } from './infrastructure/composition/index.js';
export function createApp(config, routeDependencies, errorMiddleware) {
    const app = express();
    app.use(cors({
        origin: config.corsOrigin === '*' ? '*' : config.corsOrigin.split(','),
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization'],
    }));
    app.use(express.json({ limit: '10mb' }));
    app.use(express.urlencoded({ extended: true, limit: '10mb' }));
    app.use(cookieParser(config.cookieSecret));
    app.use(LoggerMiddleware.handle);
    if (routeDependencies.healthRoutes) {
        app.use('/health', routeDependencies.healthRoutes);
    }
    const rootRouter = createRootRouter(routeDependencies);
    app.use('/api', rootRouter);
    app.use(NotFoundMiddleware.handle);
    app.use(errorMiddleware.handle);
    return app;
}
export class App {
    config;
    routeDependencies;
    errorMiddleware;
    app;
    constructor(config, routeDependencies, errorMiddleware) {
        this.config = config;
        this.routeDependencies = routeDependencies;
        this.errorMiddleware = errorMiddleware;
        this.app = createApp(this.config, this.routeDependencies, this.errorMiddleware);
    }
    static create(config = env) {
        const composition = buildComposition(config);
        return new App(config, composition.routeDependencies, composition.errorMiddleware);
    }
}
