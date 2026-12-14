---
title: "Rotaract Sarape Saltillo"
slug: "sitio-rotaract-sarape-saltillo"
description: "Sitio web que diseñé y desarrollé para un club de servicio comunitario en Saltillo, México."
pubDate: "Dec 11 2026"
heroImage: "./assets/rotaract/thumbnail.png"
badge: "Destacado"
featured: true
tags: ["UX", "Astro", "TypeScript", "Tailwind", "Figma"]
---

> [Visita el sitio en vivo](https://rotaract-sarape.netlify.app/) o [revisa el código en GitHub](https://github.com/Axolodev/rotaract)

Rotaract Club Sarape Saltillo organiza actividades de voluntariado en Saltillo, México. Este es el sitio web del club: una sola página, en español, que presenta al club, muestra sus proyectos e invita a más personas a unirse.

Soy miembro del club, y crear un sitio web para él fue idea mía. Lo diseñé en Figma y después lo desarrollé. El diseño tiene un estilo de álbum de recortes, donde las fotos están pegadas con cinta sobre hojas de colores rotadas.

## Aspectos destacados

- **Fotos tipo recorte**: Todas las fotos del sitio usan un mismo componente reutilizable, que se encarga del papel, la cinta y un marco opcional tipo polaroid con texto.
- **Collage animado**: Las siete fotos del encabezado cambian de forma independiente, cada una después de una espera aleatoria de tres a cinco segundos.
- **Control de animaciones**: Los visitantes pueden desactivar las animaciones desde la página, y el sitio también respeta la preferencia de movimiento reducido de su dispositivo.
- **Listo para crecer**: Todo el texto vive fuera de los componentes, por lo que se pueden agregar más idiomas. También está configurado Sveltia CMS, aunque todavía no está en uso. El siguiente paso es conectarlo con el contenido, para que el club pueda editar el sitio por su cuenta.

## Tecnologías utilizadas

- Astro
- TypeScript
- Tailwind CSS
- DaisyUI
- Sveltia CMS
- Figma
- Netlify

## Imágenes

![Página de inicio. Un collage de fotos de voluntariado, pegadas con cinta sobre papel de colores, rodea una tarjeta morada con el nombre del club y un botón para tomar acción.](./assets/rotaract/home.png)

Página de inicio

![Sección de proyectos. Tiene una tarjeta grande para el proyecto actual y una más pequeña para un proyecto pasado.](./assets/rotaract/projects.png)

Sección de proyectos
