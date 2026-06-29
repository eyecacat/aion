import { ZodError } from 'zod';
import jwt from 'jsonwebtoken';
export class AppError extends Error {
    statusCode;
    code;
    constructor(statusCode, code, message) {
        super(message);
        this.statusCode = statusCode;
        this.code = code;
        this.name = 'AppError';
    }
}
export const errorHandler = (err, req, res, next) => {
    console.error('Error:', err);
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            error: {
                message: err.message,
                code: err.code,
            },
        });
    }
    if (err instanceof ZodError) {
        return res.status(400).json({
            error: {
                message: 'Validation failed',
                code: 'VALIDATION_ERROR',
                details: err.errors,
            },
        });
    }
    if (err instanceof jwt.JsonWebTokenError) {
        return res.status(401).json({
            error: {
                message: 'Invalid or expired token',
                code: 'UNAUTHORIZED',
            },
        });
    }
    return res.status(500).json({
        error: {
            message: 'Internal server error',
            code: 'INTERNAL_SERVER_ERROR',
        },
    });
};
