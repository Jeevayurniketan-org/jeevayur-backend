export class NotFoundMiddleware {
    static handle = (req, res) => {
        res.status(404).json({
            success: false,
            error: {
                message: `Route ${req.method} ${req.originalUrl} not found`,
                statusCode: 404,
                timestamp: new Date().toISOString(),
            },
        });
    };
}
