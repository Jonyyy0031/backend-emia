import { TaskRepository } from '../repositories/task.repository';
import { Task, CreateTaskDTO, UpdateTaskDTO } from '../types/task.types';
import { AppError } from '../middleware/errorHandler';

export class TaskService {
    constructor(private taskRepository: TaskRepository) { }

    async getAllTasks(): Promise<Task[]> {
        return await this.taskRepository.findAll();
    }

    async getTaskById(id: string): Promise<Task> {
        const task = await this.taskRepository.findById(id);
        if (!task) {
            throw new AppError(404, 'Tarea no encontrada');
        }
        return task;
    }

    async createTask(taskData: CreateTaskDTO): Promise<Task> {
        return await this.taskRepository.create(taskData);
    }

    async updateTask(id: string, taskData: UpdateTaskDTO): Promise<Task> {
        await this.getTaskById(id);
        return await this.taskRepository.update(id, taskData);
    }

    async deleteTask(id: string): Promise<void> {
        await this.getTaskById(id);
        await this.taskRepository.delete(id);
    }
}
