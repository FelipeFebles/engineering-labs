import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError';

/**
 * Middleware Global de Manejo de Errores.
 * Esta función intercepta todos los errores enviados vía next(err) en toda la aplicación.
 *
 * Diferencia las respuestas basadas en el entorno:
 * - DEVELOPMENT: Devuelve detalles completos del error (stack, mensaje, objeto error).
 * - PRODUCTION: Devuelve un mensaje limpio para errores confiables (AppError) o un mensaje genérico para bugs desconocidos.
 *
 * @param {any} err - El objeto de error interceptado.
 * @param {Request} req - Objeto request de Express.
 * @param {Response} res - Objeto response de Express.
 * @param {NextFunction} next - Función next de Express.
 */
export const globalErrorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || 'error';

    if (process.env.NODE_ENV === 'development') {
        res.status(err.statusCode).json({
            status: err.status,
            error: err,
            message: err.message,
            stack: err.stack
        });
    } else if (process.env.NODE_ENV === 'production') {
        if (err instanceof AppError) {
            res.status(err.statusCode).json({
                status: err.status,
                message: err.message
            });
        } else {
            // Programming or other unknown error: don't leak details
            res.status(500).json({
                status: 'error',
                message: 'Something went very wrong!'
            });
        }
    }
};
