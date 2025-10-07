import {
    createTaskSchema,
    updateTaskSchema,
    taskIdSchema,
} from '../validators/task.validator';

describe('Task Validators', () => {
    describe('createTaskSchema', () => {
        it('debe validar un objeto de creación de tarea válido', () => {
            const validTask = {
                titulo: 'Nueva tarea',
                completada: false,
            };

            const result = createTaskSchema.safeParse(validTask);
            expect(result.success).toBe(true);
        });

        it('debe usar false por defecto para completada si no se proporciona', () => {
            const taskWithoutCompletada = {
                titulo: 'Nueva tarea',
            };

            const result = createTaskSchema.safeParse(taskWithoutCompletada);
            expect(result.success).toBe(true);
            if (result.success) {
                expect(result.data.completada).toBe(false);
            }
        });

        it('debe rechazar un título vacío', () => {
            const invalidTask = {
                titulo: '',
                completada: false,
            };

            const result = createTaskSchema.safeParse(invalidTask);
            expect(result.success).toBe(false);
        });

        it('debe rechazar un título muy largo', () => {
            const invalidTask = {
                titulo: 'a'.repeat(256),
                completada: false,
            };

            const result = createTaskSchema.safeParse(invalidTask);
            expect(result.success).toBe(false);
        });
    });

    describe('updateTaskSchema', () => {
        it('debe validar un objeto de actualización válido con título', () => {
            const validUpdate = {
                titulo: 'Título actualizado',
            };

            const result = updateTaskSchema.safeParse(validUpdate);
            expect(result.success).toBe(true);
        });

        it('debe validar un objeto de actualización válido con completada', () => {
            const validUpdate = {
                completada: true,
            };

            const result = updateTaskSchema.safeParse(validUpdate);
            expect(result.success).toBe(true);
        });

        it('debe validar un objeto de actualización válido con ambos campos', () => {
            const validUpdate = {
                titulo: 'Título actualizado',
                completada: true,
            };

            const result = updateTaskSchema.safeParse(validUpdate);
            expect(result.success).toBe(true);
        });

        it('debe rechazar un objeto de actualización vacío', () => {
            const invalidUpdate = {};

            const result = updateTaskSchema.safeParse(invalidUpdate);
            expect(result.success).toBe(false);
        });
    });

    describe('taskIdSchema', () => {
        it('debe validar un UUID válido', () => {
            const validUUID = '123e4567-e89b-12d3-a456-426614174000';

            const result = taskIdSchema.safeParse(validUUID);
            expect(result.success).toBe(true);
        });

        it('debe rechazar un UUID inválido', () => {
            const invalidUUID = 'not-a-uuid';

            const result = taskIdSchema.safeParse(invalidUUID);
            expect(result.success).toBe(false);
        });

        it('debe rechazar una cadena vacía', () => {
            const result = taskIdSchema.safeParse('');
            expect(result.success).toBe(false);
        });
    });
});
