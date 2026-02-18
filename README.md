# Nimble Gravity Challenge

Aplicación en React creada con Vite que consume una API para:

- Obtener los datos de la candidata
- Listar los puestos disponibles
- Aplicar a un puesto enviando la URL de un repositorio de GitHub

## Tecnologías usadas

- React
- Vite
- JavaScript

## Estructura del proyecto

src/
- api/ → llamadas a la API y rutas
- components/ → componentes JobList y JobItem
- App.jsx → lógica principal

## Cómo ejecutar el proyecto

1. Instalar dependencias

npm install

2. Crear archivo `.env` en la raíz del proyecto

VITE_BA8E_URL=URL_BASE_DE_LA_API  
VITE_CANDIDATE_EMAIL=tu_email@gmail.com

3. Ejecutar el proyecto

npm run dev

## Notas

- La lógica de la API está separada de los componentes para mantener el código ordenado.
- El proyecto está dividido en componentes para facilitar su mantenimiento.

---

Proyecto realizado como parte de un challenge técnico.
