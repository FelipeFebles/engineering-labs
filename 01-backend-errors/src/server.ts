import express, { Request, Response, NextFunction } from 'express';
import { AppError } from './errors/AppError';
import { globalErrorHandler } from './middlewares/globalErrorHandler';
import { catchAsync } from './utils/catchAsync';

const app = express();

// Middleware para parsear JSON 
app.use(express.json());

// Ruta de prueba: Error Operacional (AppError)
// Usamos catchAsync para demostrar cómo envuelve la función async
app.get('/error-prueba', catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    // Simulamos una validación fallida
    throw new AppError('Prueba de fallo con AppError (400)', 400);
}));

// Ruta de prueba: Error de Programación (Bug)
// Este error no es un AppError, por lo que debería salir como 500 Generic en PROD
app.get('/bug-prueba', catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    // Simulamos un acceso a propiedad de undefined
    const user: any = undefined;
    console.log(user.name); // Esto lanzará TypeError

    res.status(200).json({ status: 'success' });
}));

// Ruta para cualquier URL no manejada
app.all(/(.*)/, (req: Request, res: Response, next: NextFunction) => {
    next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// 1. GLOBAL ERROR HANDLER - Debe ser el último middleware en el stack
app.use(globalErrorHandler);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
