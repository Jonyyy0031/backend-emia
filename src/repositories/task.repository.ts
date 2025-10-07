import { getSupabaseClient } from '../config/database';
import { Task, CreateTaskDTO, UpdateTaskDTO } from '../types/task.types';
import { AppError } from '../middleware/errorHandler';

export class TaskRepository {
    private supabase = getSupabaseClient();
    private tableName = 'tasks';

    async findAll(): Promise<Task[]> {
        const { data, error } = await this.supabase
            .from(this.tableName)
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            throw new AppError(500, `Error al obtener tareas: ${error.message}`);
        }

        return data || [];
    }

    async findById(id: string): Promise<Task | null> {
        const { data, error } = await this.supabase
            .from(this.tableName)
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            if (error.code === 'PGRST116') {
                return null;
            }
            throw new AppError(500, `Error al obtener tarea: ${error.message}`);
        }

        return data;
    }

    async create(taskData: CreateTaskDTO): Promise<Task> {
        const { data, error } = await this.supabase
            .from(this.tableName)
            .insert([
                {
                    titulo: taskData.titulo,
                    completada: taskData.completada ?? false,
                },
            ])
            .select()
            .single();

        if (error) {
            throw new AppError(500, `Error al crear tarea: ${error.message}`);
        }

        return data;
    }

    async update(id: string, taskData: UpdateTaskDTO): Promise<Task> {
        const { data, error } = await this.supabase
            .from(this.tableName)
            .update(taskData)
            .eq('id', id)
            .select()
            .single();

        if (error) {
            if (error.code === 'PGRST116') {
                throw new AppError(404, 'Tarea no encontrada');
            }
            throw new AppError(500, `Error al actualizar tarea: ${error.message}`);
        }

        return data;
    }

    async delete(id: string): Promise<void> {
        const { error } = await this.supabase
            .from(this.tableName)
            .delete()
            .eq('id', id);

        if (error) {
            throw new AppError(500, `Error al eliminar tarea: ${error.message}`);
        }
    }
}
