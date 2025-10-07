import request from 'supertest';
import { createApp } from '../app';
import { Application } from 'express';

describe('API Health Check', () => {
    let app: Application;

    beforeAll(() => {
        app = createApp();
    });

    it('GET /api/health - debe retornar status 200 y mensaje de éxito', async () => {
        const response = await request(app).get('/api/health');

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('status', 'success');
        expect(response.body).toHaveProperty('message');
        expect(response.body).toHaveProperty('timestamp');
    });

    it('GET /ruta-inexistente - debe retornar 404', async () => {
        const response = await request(app).get('/ruta-inexistente');

        expect(response.status).toBe(404);
        expect(response.body).toHaveProperty('status', 'error');
        expect(response.body).toHaveProperty('message', 'Ruta no encontrada');
    });
});
