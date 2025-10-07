import { Router } from 'express';
import { TaskController } from '../controllers/task.controller';
import { TaskService } from '../services/task.service';
import { TaskRepository } from '../repositories/task.repository';
import { validateRequest } from '../middleware/validator';
import { createTaskSchema, updateTaskSchema } from '../validators/task.validator';

const router = Router();

const taskRepository = new TaskRepository();
const taskService = new TaskService(taskRepository);
const taskController = new TaskController(taskService);

/**
 * @route   GET /api/tasks
 * @desc    Obtener todas las tareas
 * @access  Public
 */
router.get('/', taskController.getAllTasks);

/**
 * @route   GET /api/tasks/:id
 * @desc    Obtener una tarea por ID
 * @access  Public
 */
router.get('/:id', taskController.getTaskById);

/**
 * @route   POST /api/tasks
 * @desc    Crear una nueva tarea
 * @access  Public
 */
router.post('/', validateRequest(createTaskSchema), taskController.createTask);

/**
 * @route   PUT /api/tasks/:id
 * @desc    Actualizar una tarea
 * @access  Public
 */
router.put('/:id', validateRequest(updateTaskSchema), taskController.updateTask);

/**
 * @route   DELETE /api/tasks/:id
 * @desc    Eliminar una tarea
 * @access  Public
 */
router.delete('/:id', taskController.deleteTask);

export default router;
