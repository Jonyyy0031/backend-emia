# API REST de Gestión de Tareas

API REST para gestión de tareas construida con Node.js, TypeScript, Express y PostgreSQL (Supabase).

## Requisitos Previos

- Node.js 18+
- npm o yarn
- Cuenta en [Supabase](https://supabase.com)

## Instalación y Configuración

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

Copia el archivo de ejemplo y edita con tus credenciales:

```bash
cp .env.example .env
```

Edita `.env` con tus credenciales de Supabase:

```env
PORT=3000
NODE_ENV=development

SUPABASE_URL=https://tu-proyecto.supabase.co
SUPABASE_ANON_KEY=tu-anon-key
```

### 3. Configurar base de datos en Supabase

1. Ve a tu proyecto en [Supabase](https://app.supabase.com)
2. Navega a **SQL Editor**
3. Ejecuta el contenido del archivo `database/setup.sql`

## Ejecución

### Modo desarrollo (con hot-reload)

```bash
npm run dev
```

El servidor estará disponible en `http://localhost:3000`

### Modo producción

```bash
npm run build
npm start
```
Ejecutar Pruebas

```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests en modo watch
npm run test:watch

# Solo tests sin cobertura
npm test -- --no-coverage
```

## Endpoints Disponibles

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/tasks` | Listar todas las tareas |
| GET | `/api/tasks/:id` | Obtener una tarea por ID |
| POST | `/api/tasks` | Crear nueva tarea |
| PUT | `/api/tasks/:id` | Actualizar tarea |
| DELETE | `/api/tasks/:id` | Eliminar tarea |

### Ejemplo de uso

```bash
# Crear una tarea
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Mi tarea","completada":false}'

# Listar tareas
curl http://localhost:3000/api/tasks
```

## Decisiones Técnicas

### Arquitectura en Capas

Se implementó una arquitectura limpia separada en capas para mantener el código organizado, testeable y escalable:

- **Routes**: Define endpoints HTTP y aplica middlewares
- **Controllers**: Maneja peticiones HTTP y respuestas
- **Services**: Contiene la lógica de negocio
- **Repositories**: Acceso a datos (única capa que interactúa con Supabase)
- **Middlewares**: Validación y manejo de errores centralizado

**Ventajas**:
- Separación de responsabilidades (SoC)
- Fácil de testear
- Escalable y mantenible
- Sigue principios SOLID

### TypeScript con Strict Mode

Configurado con opciones estrictas para prevenir errores en tiempo de compilación y mejorar la calidad del código.

### Validación con Zod

Elegido sobre otras alternativas por:
- Inferencia automática de tipos TypeScript
- API más simple y declarativa
- Mensajes de error claros y personalizables
- Menor boilerplate que class-validator

### Supabase como Base de Datos

Se optó por Supabase en lugar de PostgreSQL local porque:
- Setup más rápido y sencillo
- Interfaz web para administración
- API REST generada automáticamente

### Testing con Jest

- Tests unitarios de servicios usando mocks
- Tests de validación con esquemas Zod
- Tests de integración de endpoints HTTP

### Seguridad

- **Helmet**: Protección de headers HTTP
- **CORS**: Control de acceso entre orígenes
- **Validación estricta**: Rechaza datos inválidos antes de procesarlos
- **Manejo de errores**: No expone detalles internos del sistema
- **Variables de entorno**: Credenciales separadas del código

## Estructura del Proyecto

```
src/
├── __tests__/          # Tests
├── config/             # Configuraciones (DB, env)
├── controllers/        # Controladores HTTP
├── middleware/         # Middlewares (validación, errores)
├── repositories/       # Acceso a datos
├── routes/             # Definición de rutas
├── services/           # Lógica de negocio
├── types/              # Tipos TypeScript
├── validators/         # Esquemas Zod
├── app.ts              # Configuración Express
└── index.ts            # Punto de entrada
```

## Scripts Disponibles

```bash
npm run dev         # Desarrollo con hot-reload
npm run build       # Compilar TypeScript
npm start           # Ejecutar en producción
npm test            # Tests
npm run test:watch  # Tests en modo watch
npm run lint        # Verificar código
npm run lint:fix    # Corregir errores automáticamente
```


## Documentación Adicional

- [SUPABASE_SETUP.md](SUPABASE_SETUP.md) - Configuración paso a paso de Supabase
- [database/setup.sql](database/setup.sql) - Script SQL de la base de datos



Jonathan Hernandez
