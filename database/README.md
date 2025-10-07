# Configuración de la Base de Datos

Esta carpeta contiene los scripts SQL necesarios para configurar la base de datos en Supabase.

## Archivo

- **setup.sql**: Script principal de configuración que crea la tabla `tasks`, índices, triggers y políticas de seguridad.

## Cómo usar

1. Ve a tu proyecto en [Supabase](https://app.supabase.com)
2. Navega a **SQL Editor**
3. Crea una nueva consulta
4. Copia y pega el contenido de `setup.sql`
5. Ejecuta el script

## Esquema de la tabla `tasks`

```sql
tasks (
    id UUID PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    completada BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
)
```


## Actualización automática

El campo `updated_at` se actualiza automáticamente mediante un trigger cada vez que se modifica un registro.
