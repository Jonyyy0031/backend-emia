# Ejercicio 3: Diseño de Prompt de IA

## 1. Prompt Efectivo

Actúa como un Arquitecto de Bases de Datos Senior especializado en aplicaciones SaaS.

**Contexto:**
Estoy diseñando el esquema de una base de datos PostgreSQL para una aplicación de gestión de tareas colaborativa. Más allá de simples tareas ({ id, titulo, completada }), el sistema a futuro deberá soportar múltiples usuarios, proyectos, fechas de vencimiento, prioridades y comentarios en las tareas.

**Tarea:**
1.  Genera un script SQL `CREATE TABLE` para las tablas principales que necesitaría (ej. `users`, `projects`, `tasks`, `comments`). Asegúrate de usar tipos de datos adecuados, claves primarias, claves foráneas y restricciones `NOT NULL` donde sea apropiado. Incluye índices en las columnas que probablemente se usarán para búsquedas frecuentes.
2.  Propón al menos 3 reglas de negocio importantes que no se pueden capturar solo con el esquema SQL (ej. "un usuario solo puede ver las tareas de los proyectos a los que pertenece").
3.  Para cada regla de negocio, sugiere qué tipo de validaciones se necesitarían en la lógica de la API (backend) para hacerlas cumplir.

**Formato de Salida:**
La salida debe estar en formato Markdown, dividida en dos secciones claras: "Script SQL del Esquema" y "Reglas de Negocio y Validaciones".

## 2. Explicación del Diseño del Prompt y Uso del Resultado

### Cómo Diseñé el Prompt

Diseñé este prompt siguiendo varios principios clave para maximizar la calidad de la respuesta de la IA:

*   **Asignación de Rol (Persona):** Al darle el rol de "Arquitecto de Bases de Datos Senior", instruyo al modelo para que acceda a la información y patrones de diseño asociados con ese nivel de experiencia, en lugar de dar una respuesta genérica.
*   **Contexto Detallado:** No solo pido un esquema para "tareas". Doy contexto sobre el futuro de la aplicación (usuarios, proyectos, comentarios), lo que permite a la IA diseñar un esquema más escalable y realista desde el principio.
*   **Tarea Desglosada y Específica:** Divido la solicitud en tres puntos claros y accionables (script SQL, reglas de negocio, validaciones), evitando la ambigüedad y guiando al modelo hacia el resultado exacto que necesito.
*   **Formato de Salida Explícito:** Al pedir la respuesta en formato Markdown con secciones definidas, me aseguro de que el resultado sea fácil de leer, copiar y utilizar directamente en mi documentación o código.

### Cómo Usaría el Resultado

La salida de este prompt no la copiaría y pegaría ciegamente. La usaría como una **base para acelerar el desarrollo**:

1.  **Validación y Refinamiento del Esquema:** Usaría el script SQL como un punto de partida. Lo revisaría, lo adaptaría a los requisitos específicos del MVP y lo ejecutaría en mi base de datos. Esto me ahorra el tiempo de escribir el SQL inicial desde cero.
2.  **Guía para la Lógica de Negocio:** La lista de "Reglas de Negocio y Validaciones" se convertiría en mi checklist para la capa de servicios en mi backend de Express. Me aseguraría de que mi código implemente cada una de esas validaciones antes de permitir cualquier operación en la base de datos.
3.  **Documentación Inicial:** El prompt y su resultado servirían como la primera versión de la documentación de la arquitectura de mi base de datos, facilitando la colaboración con otros desarrolladores.
