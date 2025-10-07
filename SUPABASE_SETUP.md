# Guía de Configuración de Supabase

Esta guía te llevará paso a paso para configurar Supabase para este proyecto.


## Paso 1: Crear una cuenta en Supabase

1. Ve a [https://supabase.com](https://supabase.com)
2. Haz clic en "Start your project"
3. Regístrate con:
   - GitHub
   - Google
   - Email

## Paso 2: Crear un nuevo proyecto

1. Una vez dentro, haz clic en **"New Project"**
2. Completa los datos:

   - **Name**: `tasks-api` (o el nombre que prefieras)
   - **Database Password**: Genera una contraseña segura (guárdala en un lugar seguro)
   - **Region**: Elige la región más cercana a tu ubicación
     - `South America (São Paulo)` para Latinoamérica
     - `US East (N. Virginia)` para Estados Unidos
     - `Europe (Frankfurt)` para Europa
   - **Pricing Plan**: Free (gratis hasta 500MB de BD)

3. Haz clic en **"Create new project"**
4. Espera 1-2 minutos mientras Supabase configura tu base de datos

## Paso 3: Obtener las credenciales

Una vez creado el proyecto:

1. Ve a **Settings** (⚙️ en el menú lateral)
2. Haz clic en **API** en el menú de configuración
3. Encontrarás:

### Project URL

```
https://[tu-proyecto-id].supabase.co
```



### API Keys

Verás dos claves:

#### anon (public)

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```


Esta clave es segura para usar en el cliente.

#### service_role (secret) - OPCIONAL

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Copia esto y guárdalo como `SUPABASE_SERVICE_ROLE_KEY`** (opcional)

**IMPORTANTE**: Esta clave tiene acceso completo a tu base de datos. Nunca la expongas en el frontend.

## Paso 4: Configurar la base de datos

### Opción A: Usando el Editor SQL (Recomendado)

1. En el menú lateral, haz clic en **SQL Editor** 
2. Haz clic en **"New query"**
3. Copia y pega el contenido completo del archivo `database/setup.sql`
4. Haz clic en **"Run"** o presiona `Ctrl+Enter` (Windows/Linux) o `Cmd+Enter` (Mac)
5. Deberías ver el mensaje "Success. No rows returned"

### Opción B: Paso a paso manual

Si prefieres crear la tabla manualmente:

1. Ve a **Table Editor** en el menú lateral
2. Haz clic en **"Create a new table"**
3. Configura:

   - **Name**: `tasks`
   - **Description**: "Tabla de tareas"
   - Habilita **RLS** (Row Level Security)

4. Agrega las columnas:

| Column     | Type         | Default Value     | Primary | Nullable |
| ---------- | ------------ | ----------------- | ------- | -------- |
| id         | uuid         | gen_random_uuid() | ✅      | ❌       |
| titulo     | varchar(255) | -                 | ❌      | ❌       |
| completada | boolean      | false             | ❌      | ❌       |
| created_at | timestamptz  | now()             | ❌      | ❌       |
| updated_at | timestamptz  | now()             | ❌      | ❌       |

5. Después, ve al **SQL Editor** y ejecuta:

```sql
-- Crear índices
CREATE INDEX IF NOT EXISTS idx_tasks_completada ON tasks(completada);
CREATE INDEX IF NOT EXISTS idx_tasks_created_at ON tasks(created_at DESC);

-- Crear función y trigger para updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_tasks_updated_at
    BEFORE UPDATE ON tasks
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();


## Paso 5: Verificar la configuración

1. Ve a **Table Editor**
2. Selecciona la tabla `tasks`
3. Deberías ver la estructura de la tabla con las 5 columnas

### Insertar datos de prueba (Opcional)

Puedes insertar algunas tareas de prueba:

1. En **Table Editor**, con la tabla `tasks` seleccionada
2. Haz clic en **"Insert row"**
3. Agrega:
   - titulo: "Tarea de prueba"
   - completada: false
   - (id, created_at, updated_at se generan automáticamente)
4. Haz clic en **"Save"**

## Paso 6: Configurar el archivo .env

Ahora configura tu aplicación:

1. En la raíz del proyecto, copia el archivo de ejemplo:

   ```bash
   cp .env.example .env
   ```

2. Abre `.env` y reemplaza con tus credenciales:

   ```env
   PORT=3000
   NODE_ENV=development

   SUPABASE_URL=https://tu-proyecto-id.supabase.co
   SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.tu-clave-aqui
   SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.tu-service-key-aqui
   ```

3. Guarda el archivo

## Paso 7: Probar la conexión

1. Inicia la aplicación:

   ```bash
   npm run dev
   ```

2. Deberías ver:

   ```
   Servidor corriendo en puerto 3000
   Entorno: development
   API disponible en: http://localhost:3000/api
   ```

3. Prueba crear una tarea:

   ```bash
   curl -X POST http://localhost:3000/api/tasks \
     -H "Content-Type: application/json" \
     -d '{"titulo":"Mi primera tarea","completada":false}'
   ```


## Verificar en Supabase

1. Ve de nuevo a **Table Editor** en Supabase
2. Selecciona la tabla `tasks`
3. Deberías ver la tarea que acabas de crear

##  Solución de Problemas

### Error: "Invalid API key"

- Verifica que copiaste correctamente las claves de Supabase
- Asegúrate de no haber agregado espacios al inicio o final
- Revisa que estés usando la URL y claves del proyecto correcto

### Error: "relation 'tasks' does not exist"

- La tabla no fue creada correctamente
- Ejecuta nuevamente el script SQL del Paso 4

### Error: "permission denied"

- Verifica que las políticas RLS estén configuradas
- Ejecuta la parte de políticas del script SQL:
  ```sql
  CREATE POLICY "Permitir todas las operaciones en tasks"
      ON tasks FOR ALL USING (true) WITH CHECK (true);
  ```

### No puedo ver los datos en Supabase

- Asegúrate de estar viendo la tabla correcta
- Verifica que la aplicación esté usando las credenciales correctas
- Revisa los logs de la aplicación para errores
