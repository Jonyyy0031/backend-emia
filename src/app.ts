import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import routes from './routes';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import { config } from './config/environment';

export const createApp = (): Application => {
    const app = express();

    app.use(helmet());
    app.use(cors());

    if (config.nodeEnv !== 'test') {
        app.use(morgan('dev'));
    }

    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    app.get('/', (_req, res) => {
        res.send('Bienvenido a mi API');
    });
    app.use('/api', routes);

    app.use(notFoundHandler);
    app.use(errorHandler);

    return app;
};
