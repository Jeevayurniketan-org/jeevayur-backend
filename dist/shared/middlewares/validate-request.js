import { ZodError } from 'zod';
import { ApplicationError } from '../errors/applicationError.js';
export function validate(schema) {
    return (req, _res, next) => {
        try {
            const parsed = schema.parse({
                body: req.body,
                query: req.query,
                params: req.params,
            });
            if (parsed.body)
                req.body = parsed.body;
            if (parsed.query) {
                try {
                    req.query = parsed.query;
                }
                catch {
                    Object.defineProperty(req, 'query', {
                        value: parsed.query,
                        writable: true,
                        configurable: true,
                        enumerable: true,
                    });
                }
            }
            if (parsed.params) {
                try {
                    req.params = parsed.params;
                }
                catch {
                    Object.defineProperty(req, 'params', {
                        value: parsed.params,
                        writable: true,
                        configurable: true,
                        enumerable: true,
                    });
                }
            }
            next();
        }
        catch (error) {
            if (error instanceof ZodError) {
                const issues = error.issues.map((i) => ({
                    field: i.path.join('.'),
                    message: i.message,
                }));
                next(new ApplicationError('VALIDATION_ERROR', 'Invalid request data', 'VALIDATION', issues));
                return;
            }
            next(error);
        }
    };
}
export default validate;
