# Ejercicio 4: Diseño Conceptual de un Asistente de Soporte Multi-Agente

## Objetivo del Sistema

El objetivo de este sistema es diseñar un asistente de IA que actúe como la primera línea de soporte al cliente (L1). Debe ser capaz de resolver consultas comunes de forma autónoma utilizando una base de conocimiento y, crucialmente, saber cuándo un problema supera su capacidad para escalarlo de manera eficiente a un agente humano, recopilando toda la información necesaria previamente.

## Arquitectura y Componentes (Los Agentes)

La arquitectura propuesta es un sistema multi-agente orquestado, donde un agente principal dirige el flujo de la conversación hacia agentes especializados.

*   **Agente Orquestador:**
    *   **Función:** Es el "cerebro" del sistema. Su única responsabilidad es recibir la consulta inicial del usuario y clasificar su intención.
    *   **Lógica:** Utilizando un LLM, determina si la consulta es: (a) una pregunta de información general (FAQ), (b) un reporte de un problema técnico, o (c) una consulta que no puede clasificar.
    *   **Acción:** Basado en la clasificación, enruta la conversación y el historial al agente especialista adecuado.

*   **Agente de Conocimiento (FAQ Agent):**
    *   **Función:** Especialista en responder preguntas basadas en una base de conocimiento predefinida (documentación, guías, historial de tickets).
    *   **Tecnología:** Su núcleo es un pipeline de RAG . La base de conocimiento se procesa y almacena como embeddings en una Base de Datos de Vectores. Cuando recibe una pregunta, busca los fragmentos de información más relevantes y los utiliza como contexto para generar una respuesta precisa y fundamentada, minimizando el riesgo de "alucinaciones".

*   **Agente de Escalación (Technical Agent):**
    *   **Función:** Gestionar los reportes de problemas técnicos que requieren intervención humana.
    *   **Lógica:** Su objetivo no es resolver el problema, sino recopilar información de manera estructurada para que un ingeniero humano pueda hacerlo eficientemente. Para ello, sigue un "árbol de decisiones" conversacional para obtener detalles clave.
    *   **Acción (Tool Use):** Una vez que ha recopilado toda la información, utiliza una herramienta interna (`create_support_ticket`) que se conecta a una API externa para crear un ticket de soporte automáticamente, asignarlo al equipo correcto y adjuntar toda la información.

## Flujos de Trabajo (Workflows)

A continuación se presentan los diagramas de flujo para los dos agentes especialistas principales.

### Workflow 1: Agente de Conocimiento (Flujo RAG)

Este flujo se activa cuando un usuario realiza una consulta de información general.

![Diagrama del Flujo RAG](images/workflow-rag.png)

### Workflow 2: Agente de Escalación (Flujo con Uso de Herramientas)

Este flujo se activa cuando un usuario reporta un problema técnico.

![Diagrama del Flujo de Escalación](images/Workflow-escalation.png)

## Tecnologías Propuestas

*   **Orquestación de Agentes:** Un framework como LangChain para definir los agentes, sus herramientas y las cadenas de interacción.
*   **Backend:** Una API en Node.js o Python (Creo es la mejor) para exponer el chatbot y manejar la lógica de la sesión.
*   **Base de Conocimiento:** Una Base de Datos de Vectores ya que asi se manejan los llm.
*   **LLMs:** Un modelo de alto razonamiento para el Agente Orquestador y el de Escalación. Un modelo más rápido y económico para el Agente de Conocimiento.
