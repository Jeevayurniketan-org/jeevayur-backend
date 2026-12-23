export class BaseController {
    sendSuccess(res, message, data, statusCode = 200) {
        const payload = {
            success: true,
            message,
            data,
            ...(typeof data === 'object' && data !== null && !Array.isArray(data)
                ? data
                : {}),
        };
        res.status(statusCode).json(payload);
    }
    sendCreated(res, message, data) {
        this.sendSuccess(res, message, data, 201);
    }
    sendNoContent(res) {
        res.status(204).send();
    }
    sendBadRequest(res, message, errors = null) {
        const payload = {
            success: false,
            message,
            errors,
        };
        res.status(400).json(payload);
    }
}
