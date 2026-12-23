import { AppError } from '../errors/app.error.js';
import { StatusMessage } from '../errors/status.mapper.js';
export const validateBody = (schema) => (req, _res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
        const message = result.error.issues[0]?.message || 'Request validation failed';
        next(new AppError(StatusMessage.BAD_REQUEST, message, result.error.flatten().fieldErrors));
        return;
    }
    req.body = result.data;
    next();
};
export const validateQuery = (schema) => (req, _res, next) => {
    const result = schema.safeParse(req.query);
    if (!result.success) {
        const message = result.error.issues[0]?.message || 'Query validation failed';
        next(new AppError(StatusMessage.BAD_REQUEST, message, result.error.flatten().fieldErrors));
        return;
    }
    req.query = result.data;
    next();
};
export const validateParams = (schema) => (req, _res, next) => {
    const result = schema.safeParse(req.params);
    if (!result.success) {
        const message = result.error.issues[0]?.message || 'Route parameters validation failed';
        next(new AppError(StatusMessage.BAD_REQUEST, message, result.error.flatten().fieldErrors));
        return;
    }
    req.params = result.data;
    next();
};
export const validateRequest = (schemas) => (req, _res, next) => {
    if (schemas.params) {
        const result = schemas.params.safeParse(req.params);
        if (!result.success) {
            const message = result.error.issues[0]?.message || 'Route parameters validation failed';
            next(new AppError(StatusMessage.BAD_REQUEST, message, result.error.flatten().fieldErrors));
            return;
        }
        req.params = result.data;
    }
    if (schemas.query) {
        const result = schemas.query.safeParse(req.query);
        if (!result.success) {
            const message = result.error.issues[0]?.message || 'Query validation failed';
            next(new AppError(StatusMessage.BAD_REQUEST, message, result.error.flatten().fieldErrors));
            return;
        }
        req.query = result.data;
    }
    if (schemas.body) {
        const result = schemas.body.safeParse(req.body);
        if (!result.success) {
            const message = result.error.issues[0]?.message || 'Request validation failed';
            next(new AppError(StatusMessage.BAD_REQUEST, message, result.error.flatten().fieldErrors));
            return;
        }
        req.body = result.data;
    }
    next();
};
