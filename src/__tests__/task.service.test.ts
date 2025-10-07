import { TaskService } from '../services/task.service';
import { TaskRepository } from '../repositories/task.repository';
import { CreateTaskDTO, UpdateTaskDTO, Task } from '../types/task.types';
import { AppError } from '../middleware/errorHandler';

jest.mock('../repositories/task.repository');

describe('TaskService', () => {
    let taskService: TaskService;
    let mockTaskRepository: jest.Mocked<TaskRepository>;

    beforeEach(() => {
        mockTaskRepository = new TaskRepository() as jest.Mocked<TaskRepository>;
        taskService = new TaskService(mockTaskRepository);
        jest.clearAllMocks();
    });

    describe('getAllTasks', () => {
        it('debe retornar todas las tareas', async () => {
            const mockTasks: Task[] = [
                {
                    id: '123e4567-e89b-12d3-a456-426614174000',
                    titulo: 'Tarea 1',
                    completada: false,
                },
                {
                    id: '123e4567-e89b-12d3-a456-426614174001',
                    titulo: 'Tarea 2',
                    completada: true,
                },
            ];

            mockTaskRepository.findAll.mockResolvedValue(mockTasks);

            const result = await taskService.getAllTasks();

            expect(result).toEqual(mockTasks);
            expect(mockTaskRepository.findAll).toHaveBeenCalledTimes(1);
        });
    });

    describe('getTaskById', () => {
        it('debe retornar una tarea por ID', async () => {
            const mockTask: Task = {
                id: '123e4567-e89b-12d3-a456-426614174000',
                titulo: 'Tarea 1',
                completada: false,
            };

            mockTaskRepository.findById.mockResolvedValue(mockTask);

            const result = await taskService.getTaskById(mockTask.id);

            expect(result).toEqual(mockTask);
            expect(mockTaskRepository.findById).toHaveBeenCalledWith(mockTask.id);
        });

        it('debe lanzar error si la tarea no existe', async () => {
            mockTaskRepository.findById.mockResolvedValue(null);

            await expect(
                taskService.getTaskById('123e4567-e89b-12d3-a456-426614174000')
            ).rejects.toThrow(AppError);
        });
    });

    describe('createTask', () => {
        it('debe crear una nueva tarea', async () => {
            const createTaskDTO: CreateTaskDTO = {
                titulo: 'Nueva tarea',
                completada: false,
            };

            const mockCreatedTask: Task = {
                id: '123e4567-e89b-12d3-a456-426614174000',
                titulo: createTaskDTO.titulo,
                completada: createTaskDTO.completada ?? false,
            };

            mockTaskRepository.create.mockResolvedValue(mockCreatedTask);

            const result = await taskService.createTask(createTaskDTO);

            expect(result).toEqual(mockCreatedTask);
            expect(mockTaskRepository.create).toHaveBeenCalledWith(createTaskDTO);
        });
    });

    describe('updateTask', () => {
        it('debe actualizar una tarea existente', async () => {
            const taskId = '123e4567-e89b-12d3-a456-426614174000';
            const updateTaskDTO: UpdateTaskDTO = {
                titulo: 'Tarea actualizada',
                completada: true,
            };

            const existingTask: Task = {
                id: taskId,
                titulo: 'Tarea original',
                completada: false,
            };

            const updatedTask: Task = {
                id: taskId,
                titulo: updateTaskDTO.titulo!,
                completada: updateTaskDTO.completada!,
            };

            mockTaskRepository.findById.mockResolvedValue(existingTask);
            mockTaskRepository.update.mockResolvedValue(updatedTask);

            const result = await taskService.updateTask(taskId, updateTaskDTO);

            expect(result).toEqual(updatedTask);
            expect(mockTaskRepository.findById).toHaveBeenCalledWith(taskId);
            expect(mockTaskRepository.update).toHaveBeenCalledWith(taskId, updateTaskDTO);
        });

        it('debe lanzar error si la tarea no existe', async () => {
            mockTaskRepository.findById.mockResolvedValue(null);

            await expect(
                taskService.updateTask('123e4567-e89b-12d3-a456-426614174000', {
                    titulo: 'Test',
                })
            ).rejects.toThrow(AppError);
        });
    });

    describe('deleteTask', () => {
        it('debe eliminar una tarea existente', async () => {
            const taskId = '123e4567-e89b-12d3-a456-426614174000';
            const existingTask: Task = {
                id: taskId,
                titulo: 'Tarea a eliminar',
                completada: false,
            };

            mockTaskRepository.findById.mockResolvedValue(existingTask);
            mockTaskRepository.delete.mockResolvedValue();

            await taskService.deleteTask(taskId);

            expect(mockTaskRepository.findById).toHaveBeenCalledWith(taskId);
            expect(mockTaskRepository.delete).toHaveBeenCalledWith(taskId);
        });

        it('debe lanzar error si la tarea no existe', async () => {
            mockTaskRepository.findById.mockResolvedValue(null);

            await expect(
                taskService.deleteTask('123e4567-e89b-12d3-a456-426614174000')
            ).rejects.toThrow(AppError);
        });
    });
});
