import { createApp } from './app';
import { config } from './config/environment';

const app = createApp();

if (process.env.NODE_ENV !== 'production') {
    const server = app.listen(config.port, () => {
        console.log(`Servidor corriendo en puerto ${config.port}`);
        console.log(`Entorno: ${config.nodeEnv}`);
        console.log(`API disponible en: http://localhost:${config.port}/api`);
    });

    process.on('unhandledRejection', (err: Error) => {
        console.error('Cerrando servidor...');
        console.error(err.name, err.message);
        server.close(() => {
            process.exit(1);
        });
    });

    process.on('SIGTERM', () => {
        console.log('SIGTERM recibido. Cerrando servidor');
        server.close(() => {
            console.log('Proceso terminado');
        });
    });
}

export default app;