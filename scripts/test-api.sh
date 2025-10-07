#!/bin/bash

# Script para probar los endpoints de la API
# Uso: ./test-api.sh

# Colores para output
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m'

# URL base de la API
BASE_URL="http://localhost:3000/api"

TASK_ID=""

echo -e "${BLUE}=== Pruebas de API REST - Gestión de Tareas ===${NC}\n"

# Test 1: Health Check
echo -e "${BLUE}1. Health Check${NC}"
response=$(curl -s -w "\n%{http_code}" "${BASE_URL}/health")
http_code=$(echo "$response" | tail -n 1)
body=$(echo "$response" | head -n -1)

if [ "$http_code" = "200" ]; then
    echo -e "${GREEN}Health check exitoso${NC}"
    echo "$body" | jq '.'
else
    echo -e "${RED}Health check falló (HTTP $http_code)${NC}"
fi
echo ""

# Test 2: Listar tareas
echo -e "${BLUE}2. Listar todas las tareas${NC}"
response=$(curl -s -w "\n%{http_code}" "${BASE_URL}/tasks")
http_code=$(echo "$response" | tail -n 1)
body=$(echo "$response" | head -n -1)

if [ "$http_code" = "200" ]; then
    echo -e "${GREEN}Listado exitoso${NC}"
    echo "$body" | jq '.'
else
    echo -e "${RED}Listado falló (HTTP $http_code)${NC}"
fi
echo ""

# Test 3: Crear una nueva tarea
echo -e "${BLUE}3. Crear nueva tarea${NC}"
response=$(curl -s -w "\n%{http_code}" -X POST "${BASE_URL}/tasks" \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Tarea de prueba","completada":false}')
http_code=$(echo "$response" | tail -n 1)
body=$(echo "$response" | head -n -1)

if [ "$http_code" = "201" ]; then
    echo -e "${GREEN}Tarea creada exitosamente${NC}"
    echo "$body" | jq '.'
    TASK_ID=$(echo "$body" | jq -r '.data.id')
    echo -e "ID de tarea: ${GREEN}$TASK_ID${NC}"
else
    echo -e "${RED}Creación falló (HTTP $http_code)${NC}"
    echo "$body"
fi
echo ""

# Test 4: Obtener tarea por ID
if [ -n "$TASK_ID" ]; then
    echo -e "${BLUE}4. Obtener tarea por ID${NC}"
    response=$(curl -s -w "\n%{http_code}" "${BASE_URL}/tasks/${TASK_ID}")
    http_code=$(echo "$response" | tail -n 1)
    body=$(echo "$response" | head -n -1)

    if [ "$http_code" = "200" ]; then
        echo -e "${GREEN}Tarea obtenida exitosamente${NC}"
        echo "$body" | jq '.'
    else
        echo -e "${RED}Obtención falló (HTTP $http_code)${NC}"
    fi
    echo ""
fi

# Test 5: Actualizar tarea
if [ -n "$TASK_ID" ]; then
    echo -e "${BLUE}5. Actualizar tarea${NC}"
    response=$(curl -s -w "\n%{http_code}" -X PUT "${BASE_URL}/tasks/${TASK_ID}" \
      -H "Content-Type: application/json" \
      -d '{"titulo":"Tarea actualizada","completada":true}')
    http_code=$(echo "$response" | tail -n 1)
    body=$(echo "$response" | head -n -1)

    if [ "$http_code" = "200" ]; then
        echo -e "${GREEN}Tarea actualizada exitosamente${NC}"
        echo "$body" | jq '.'
    else
        echo -e "${RED}Actualización falló (HTTP $http_code)${NC}"
    fi
    echo ""
fi

# Test 6: Crear otra tarea
echo -e "${BLUE}6. Crear segunda tarea${NC}"
response=$(curl -s -w "\n%{http_code}" -X POST "${BASE_URL}/tasks" \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Segunda tarea de prueba"}')
http_code=$(echo "$response" | tail -n 1)
body=$(echo "$response" | head -n -1)

if [ "$http_code" = "201" ]; then
    echo -e "${GREEN}Segunda tarea creada${NC}"
    echo "$body" | jq '.'
else
    echo -e "${RED}Creación falló (HTTP $http_code)${NC}"
fi
echo ""

# Test 7: Listar todas las tareas (debería tener 2)
echo -e "${BLUE}7. Listar todas las tareas${NC}"
response=$(curl -s -w "\n%{http_code}" "${BASE_URL}/tasks")
http_code=$(echo "$response" | tail -n 1)
body=$(echo "$response" | head -n -1)

if [ "$http_code" = "200" ]; then
    echo -e "${GREEN}Listado exitoso${NC}"
    echo "$body" | jq '.'
    task_count=$(echo "$body" | jq '.data | length')
    echo -e "Total de tareas: ${GREEN}$task_count${NC}"
else
    echo -e "${RED}Listado falló (HTTP $http_code)${NC}"
fi
echo ""

# Test 8: Eliminar tarea
if [ -n "$TASK_ID" ]; then
    echo -e "${BLUE}8. Eliminar tarea${NC}"
    response=$(curl -s -w "\n%{http_code}" -X DELETE "${BASE_URL}/tasks/${TASK_ID}")
    http_code=$(echo "$response" | tail -n 1)

    if [ "$http_code" = "204" ]; then
        echo -e "${GREEN}Tarea eliminada exitosamente${NC}"
    else
        echo -e "${RED}Eliminación falló (HTTP $http_code)${NC}"
    fi
    echo ""
fi

# Test 9: Intentar obtener tarea eliminada (debería dar 404)
if [ -n "$TASK_ID" ]; then
    echo -e "${BLUE}9. Intentar obtener tarea eliminada (debe fallar)${NC}"
    response=$(curl -s -w "\n%{http_code}" "${BASE_URL}/tasks/${TASK_ID}")
    http_code=$(echo "$response" | tail -n 1)
    body=$(echo "$response" | head -n -1)

    if [ "$http_code" = "404" ]; then
        echo -e "${GREEN}Error 404 esperado${NC}"
        echo "$body" | jq '.'
    else
        echo -e "${RED}Debería haber dado 404 (HTTP $http_code)${NC}"
    fi
    echo ""
fi


# Test 10: Validación - ID inválido
echo -e "${BLUE}11. Validación - ID inválido (debe fallar)${NC}"
response=$(curl -s -w "\n%{http_code}" "${BASE_URL}/tasks/invalid-id")
http_code=$(echo "$response" | tail -n 1)
body=$(echo "$response" | head -n -1)

if [ "$http_code" = "400" ] || [ "$http_code" = "500" ]; then
    echo -e "${GREEN}ID inválido manejado correctamente${NC}"
    echo "$body" | jq '.'
else
    echo -e "${RED}Respuesta inesperada (HTTP $http_code)${NC}"
fi
echo ""

echo -e "${BLUE}=== Pruebas completadas ===${NC}"
