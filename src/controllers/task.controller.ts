import { Request, Response, NextFunction } from 'express';
import { TaskService } from '../services/task.service';
import { CreateTaskDTO, UpdateTaskDTO } from '../types/task.types';
import { taskIdSchema } from '../validators/task.validator';

export class TaskController {
    constructor(private taskService: TaskService) { }

    getAllTasks = async (_req: Request, res: Response, next: NextFunction) => {
        try {
            const tasks = await this.taskService.getAllTasks();
            res.status(200).json({
                status: 'success',
                data: tasks,
            });
        } catch (error) {
            next(error);
        }
    };

    getTaskById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = req.params;
            taskIdSchema.parse(id);

            const task = await this.taskService.getTaskById(id);
            res.status(200).json({
                status: 'success',
                data: task,
            });
        } catch (error) {
            next(error);
        }
    };

    createTask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const taskData: CreateTaskDTO = req.body;
            const task = await this.taskService.createTask(taskData);

            res.status(201).json({
                status: 'success',
                data: task,
            });
        } catch (error) {
            next(error);
        }
    };

    updateTask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = req.params;
            taskIdSchema.parse(id);

            const taskData: UpdateTaskDTO = req.body;
            const task = await this.taskService.updateTask(id, taskData);

            res.status(200).json({
                status: 'success',
                data: task,
            });
        } catch (error) {
            next(error);
        }
    };

    deleteTask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = req.params;
            taskIdSchema.parse(id);

            await this.taskService.deleteTask(id);

            res.status(204).send();
        } catch (error) {
            next(error);
        }
    };
}
