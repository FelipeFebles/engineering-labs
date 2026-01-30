import { Request, Response, NextFunction } from 'express';

/**
 * Función de Orden Superior (HOF) para envolver manejadores de rutas asíncronos y atrapar errores automáticamente.
 * Elimina la necesidad de bloques try-catch en cada controlador.
 *
 * @param {Function} fn - Una función asíncrona (middleware/controlador de Express).
 * @returns {Function} Un nuevo middleware de Express que ejecuta la función original y pasa cualquier error a next().
 *
 * @example
 * app.get('/ruta', catchAsync(async (req, res, next) => {
 *     const data = await service.getData();
 *     res.json(data);
 * }));
 */
export const catchAsync = (fn: (req: Request, res: Response, next: NextFunction) => Promise<any>) => {
    return (req: Request, res: Response, next: NextFunction) => {
        fn(req, res, next).catch(next);
    };
};
