# 🐶 Dog API Gallery

Una aplicación web interactiva que consume la [Dog CEO API](https://dog.ceo/dog-api/) para mostrar una galería de diferentes razas de perros. Desarrollada con HTML, CSS y JavaScript Vanilla.

## 📋 Descripción

Este proyecto muestra un catálogo de razas de perros seleccionadas. Al hacer clic en la foto de un perro, el usuario es redirigido a una vista detallada de esa raza específica, donde puede ver más fotos aleatorias, calificar visualmente las imágenes con un sistema de estrellas y cargar nuevas fotos dinámicamente.

El objetivo principal es demostrar el manejo del DOM, consumo de APIs con `fetch`, y diseño responsive utilizando CSS Grid.

## ✨ Características

* **Galería Principal:** Muestra 9 razas de perros preseleccionadas en una cuadrícula responsive (3x3 en escritorio).
* **Generación Dinámica:** Todo el contenido de las tarjetas (imágenes y títulos) se genera mediante JavaScript.
* **Vista de Detalle:** Página específica para cada raza que carga 9 fotos nuevas de esa raza en particular.
* **Interactividad:**
    * Botón para "Buscar más imágenes" que refresca la galería con nuevas fotos aleatorias.
    * Sistema visual de calificación con estrellas (hover y click).
* **Diseño Responsive:** Adaptable a móviles (1 columna), tablets (2 columnas) y escritorio (3 columnas).
* **Sin Dependencias:** No utiliza frameworks ni librerías externas para la lógica principal.

## 🚀 Tecnologías Utilizadas

* **HTML5:** Estructura semántica.
* **CSS3:** Estilizado moderno, uso de variables, Flexbox y **CSS Grid** para el layout.
* **JavaScript (ES6+):** Lógica de la aplicación, `async/await`, manipulación del DOM y consumo de API REST.
* **API:** [Dog CEO API](https://dog.ceo/dog-api/) (Fuente de las imágenes).

## 📂 Estructura del Proyecto

```text
dog-api-project/
├── index.html          # Página principal (Galería de razas)
├── raza.html           # Página de detalle (Galería por raza específica)
├── README.md           # Documentación del proyecto
└── assets/
    ├── css/
    │   └── index_style.css # Estilos globales y responsive
    └── js/
        ├── main.js         # Lógica para index.html
        └── raza.js         # Lógica para raza.html
