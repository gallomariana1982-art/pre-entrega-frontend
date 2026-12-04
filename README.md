# 🚀 Entrega Final - Proyecto Front-End JS (E-Commerce Interactivo)

**Alumna:** Mariana Gallo  
**Curso:** Desarrollo Front-End JS (Talento Tech)  
**Despliegue en vivo (GitHub Pages):** [https://gallomariana1982-art.github.io/pre-entrega-frontend/](https://gallomariana1982-art.github.io/pre-entrega-frontend/)  
**Repositorio:** [https://github.com/gallomariana1982-art/pre-entrega-frontend](https://github.com/gallomariana1982-art/pre-entrega-frontend)

---

## 📌 Descripción del Proyecto
Aplicación web e-commerce desarrollada como proyecto integrador final. Permite visualizar un catálogo de productos obtenidos de forma asíncrona desde una API REST externa, gestionar un carrito de compras interactivo con persistencia de datos en el navegador y enviar consultas mediante un formulario validado.

---

## 🛠️ Arquitectura y Tecnologías Implementadas

### 1. HTML5 Semántico, SEO y Accesibilidad (`index.html`)
* Uso de etiquetas estructurales semánticas: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>` y `<footer>`.
* Metaetiquetas SEO (`description`, `keywords`, `author`, `robots` y etiquetas Open Graph) en el `<head>`.
* Atributos de accesibilidad (`aria-label`, `aria-live`, `aria-hidden`, `alt` descriptivos en imágenes, `rel="noopener"` y cierre de modal por teclado con `Escape`).
* Integración de contenido multimedia nativo (`<video>` con pista de subtítulos `<track>` en formato WebVTT) e incrustado (`<iframe>`).

### 2. CSS3 Avanzado y Diseño Responsivo (`styles.css`)
* **Flexbox:** Utilizado en la barra de navegación (`.main-header`), en la distribución de tarjetas de productos (`.productos-container`) y en los controles internos del carrito.
* **CSS Grid:** Implementado en la sección de reseñas (`.reseñas-grid`) mediante `repeat(auto-fit, minmax(280px, 1fr))` para una adaptación automática.
* **Diseño Responsivo (Media Queries):** Adaptación fluida para dispositivos móviles y tablets (`@media (max-width: 768px)`), asegurando legibilidad y usabilidad.
* **Tipografía e Iconografía:** Integración de Google Fonts (`Poppins` y `Roboto`) y Font Awesome.

### 3. JavaScript Moderno e Interactividad (`script.js`)
* **Consumo de API REST (`fetch` + `async/await`):** Carga dinámica del catálogo desde `FakeStore API` con manejo de errores mediante bloques `try...catch` y estados de carga en pantalla.
* **Manipulación del DOM y Delegación de Eventos:** Renderizado dinámico de tarjetas de productos e ítems del carrito utilizando `document.createElement()`, `appendChild()` y delegación de eventos (`e.target.closest()`).
* **Persistencia de Datos (`localStorage`):** Sincronización automática del estado del carrito mediante `JSON.stringify()` y `JSON.parse()` para conservar los productos seleccionados al recargar o cerrar el navegador.
* **Validación de Formularios:** Verificación en tiempo real de campos obligatorios antes del envío hacia Formspree.

---

## ✅ Buenas Prácticas Aplicadas
* Separación estricta de responsabilidades (`HTML` para estructura, `CSS` para presentación y `JS` para lógica).
* Carga diferida de imágenes (`loading="lazy"`) para optimizar el rendimiento inicial.
* Código modularizado en funciones con responsabilidad única y nombres descriptivos.