import { z } from 'zod';

export const createTaskSchema = z.object({
    titulo: z.string().min(1, 'El título es requerido').max(255, 'El título es muy largo'),
    completada: z.boolean().optional().default(false),
});

export const updateTaskSchema = z.object({
    titulo: z.string().min(1, 'El título es requerido').max(255, 'El título es muy largo').optional(),
    completada: z.boolean().optional(),
}).refine((data) => data.titulo !== undefined || data.completada !== undefined, {
    message: 'Debe proporcionar al menos un campo para actualizar',
});

export const taskIdSchema = z.string().uuid('ID de tarea inválido');
