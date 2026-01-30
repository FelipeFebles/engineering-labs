# Backend Error Handling Lab

Este laboratorio es una implementación de un sistema robusto de manejo de errores en aplicaciones elaborado en **Express (TypeScript)**.

El objetivo es demostrar cómo centralizar el manejo de errores, sin usar los `try-catch` repetidos en los controladores y distinguiendo entre errores operativos (predecibles) y bugs de programación, con respuestas diferenciadas según el entorno.

## Características

1.  **Centralización de Errores**: Un único punto (`globalErrorHandler`) donde se procesan todos los errores de la aplicación.

2.  **Clase `AppError`**: Una clase personalizada para errores operativos confiables (ej. "Usuario no encontrado", "Validación fallida") con códigos de estado HTTP correctos.

3.  **Utilidad `catchAsync`**: HOF (Higher Order Function) que envuelve las funciones asíncronas para atrapar errores automáticamente y pasarlos al middleware global `next(err)`. ¡Adiós a los bloques `try-catch` en cada controlador!

4.  **Seguridad en Producción**:
    *   **Development**: Muestra el stack trace completo y detalles del error para facilitar la depuración.
    *   **Production**: Oculta los detalles técnicos de errores desconocidos (bugs) al cliente, devolviendo un mensaje genérico "Something went very wrong!" para no filtrar vulnerabilidades. Muestra mensajes limpios solo si es un error operacional conocido (`AppError`).

5.  **Manejo de Rutas 404**: Captura automática de rutas no definidas.

## Instalación y Uso

    * Instalar dependencias:
        npm install
    * Iniciar en modo Desarrollo:
        npm run dev
        El servidor correrá en `http://localhost:3000`.
    * Simular modo Producción (en PowerShell):
        $env:NODE_ENV="production"; npm run dev

## Endpoints de Prueba (Ojo con estos endpoints, sin esto no se podra hacer nada)

Puedes probar el comportamiento del manejo de errores visitando estas rutas:

| Método | Ruta | Descripción | Comportamiento Esperado |
| :--- | :--- | :--- | :--- |
| `GET` | `/error-prueba` | Lanza un `AppError` (400). | **Siempre**: Devuelve JSON con mensaje "Prueba de fallo con AppError". |
| `GET` | `/bug-prueba` | Simula un crash (`TypeError`). | **Dev**: Muestra stack trace. <br>**Prod**: Muestra "Something went very wrong!". |
| `GET` | `/ruta-x` | Ruta inexistente. | Devuelve error 404 manejado globalmente. |

## Estructura Clave

*   `src/errors/AppError.ts`: Clase personalizada de error.
*   `src/middlewares/globalErrorHandler.ts`: Lógica central de filtrado y respuesta.
*   `src/utils/catchAsync.ts`: Wrapper para funciones asíncronas.
*   `src/server.ts`: Configuración de la app y rutas de ejemplo.
