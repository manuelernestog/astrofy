---
title: "G3co"
slug: "g3co-tarjetas-3d"
description: "Aplicación web para diseñar tarjetas de presentación imprimibles en 3D, con códigos QR y chips NFC."
pubDate: "Oct 24 2026"
heroImage: "./assets/g3co/thumbnail.png"
badge: "Destacado"
featured: true
tags: ["React", "Next.js", "TypeScript", "Three.js", "Tailwind", "Open Source"]
---

> [¡Prueba este proyecto en vivo!](https://g3co.robruizr.dev/) o [revisa el código en GitHub](https://github.com/Axolodev/g3co)

G3co (se pronuncia "Gecko" 🦎) es una aplicación web para diseñar tarjetas de presentación que puedes imprimir en 3D. Ajustas la tarjeta en un formulario, ves el resultado en 3D al instante y lo descargas como archivo `.stl`.

La creé para aprender más sobre el manejo de objetos 3D con React Three Fiber. El proyecto está en fase alfa.

## Funcionalidades

- **Tarjetas a tu medida**: Cambia el tamaño, el grosor y las esquinas redondeadas de la tarjeta, y agrega tu propio texto.
- **Código QR**: Convierte una liga o cualquier otro texto en un código QR con relieve, con control sobre su tamaño, borde y corrección de errores.
- **Espacio para NFC**: Deja un hueco dentro de la tarjeta para un chip NFC. El hueco se recorta del modelo 3D de la tarjeta.
- **Descargas**: Obtén la tarjeta completa en un solo archivo `.stl`, o un `.zip` con la tarjeta, el texto y el código QR como modelos separados.
- **Personalización**: Usa la aplicación en español o inglés y elige entre diez temas. Tu diseño se guarda en el navegador, para que puedas continuar después.

## Resultados

Más de 50 personas usaron G3co en las primeras semanas después de su lanzamiento. También la usé para diseñar e imprimir mi propia tarjeta de presentación:

![Una mano sostiene una tarjeta de presentación blanca impresa en 3D, con texto negro en relieve y un código QR. El texto, en inglés, dice: Roberto Reyes, He/him, Software Eng., UX Researcher.](./assets/g3co/printed-card.png)

Mi propia tarjeta de presentación, diseñada con G3co e impresa en 3D

## Tecnologías utilizadas

- **Frontend**: React, Next.js, TypeScript, Tailwind CSS, DaisyUI
- **3D**: Three.js, React Three Fiber
- **Gestión de estado**: Zustand
- **Traducciones**: next-intl
- **Pruebas**: Vitest, Testing Library, Storybook

## Imágenes

![Editor de G3co. A la izquierda hay un formulario con las medidas y el texto de la tarjeta, y a la derecha una vista previa de la tarjeta con un código QR.](./assets/g3co/editor-es.png)

Editor de tarjetas

![El mismo editor con la tarjeta rotada en la vista previa, donde se aprecia el relieve del texto y del código QR.](./assets/g3co/preview-3d-es.png)

La vista previa se puede rotar para ver la tarjeta desde cualquier ángulo
