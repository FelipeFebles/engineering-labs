/**
 * Clase de Error Personalizada diseñada para manejar errores operacionales (errores de lógica de negocio predecibles)
 * vs errores de programación (bugs).
 *
 * @extends Error
 */
export class AppError extends Error {
    /** Código de estado HTTP asociado con el error (ej. 400, 404, 500) */
    public readonly statusCode: number;

    /** Estado del error: 'fail' para errores 4xx (400 ó 404 ó etc), 'error' para errores 5xx (500) */
    public readonly status: string;

    /** 
     * Bandera para distinguir errores operacionales de bugs de programación.
     * Siempre es true para esta clase.
     */
    public readonly isOperational: boolean;

    /**
     * Crea una instancia de AppError.
     *
     * @param {string} message - El mensaje de error para enviar al cliente.
     * @param {number} statusCode - El código de estado HTTP (ej. 404).
     */
    constructor(message: string, statusCode: number) {
        super(message);

        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
        this.isOperational = true;

        // Captura el stack trace excluyendo la llamada al constructor
        Error.captureStackTrace(this, this.constructor);
    }
}
