import { Router } from 'express';
import taskRoutes from './task.routes';

const router = Router();


router.get('/health', (_req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'API funcionando correctamente',
        timestamp: new Date().toISOString(),
    });
});

router.use('/tasks', taskRoutes);

export default router;
