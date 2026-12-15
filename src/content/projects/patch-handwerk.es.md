---
title: "PATCH Handwerk"
slug: "patch-handwerk-microaprendizaje"
description: "Aplicación web de microaprendizaje que enseña habilidades digitales a negocios de oficios en tareas de menos de 15 minutos. Investigación UX, diseño y liderazgo de frontend para mi tesis de maestría."
pubDate: "Sep 08 2026"
heroImage: "./assets/patch/thumbnail.png"
badge: "Destacado"
featured: true
tags: ["UX", "Next.js", "TypeScript", "Lead"]
---

> [Prueba la demo en vivo](https://thesis-frontend-app-psi.vercel.app/digitalisation) o [revisa el código del frontend en GitHub](https://github.com/Axolodev/thesis-frontend-app). El backend está apagado, así que algunos enlaces de la demo están desactivados.

## En resumen

- **El problema:** Los negocios de oficios (el *Handwerk* alemán) son casi el 30% de las empresas de Alemania, pero están entre los más lentos en digitalizarse. Tienen poco tiempo, y la mayoría de las capacitaciones digitales no encajan en su jornada.
- **Mi rol:** Investigador UX e ingeniero líder en un equipo de tres, de mayo de 2025 a agosto de 2026. Fue el proyecto de mi tesis de maestría en la Universidad de Siegen.
- **Lo que construí:** El módulo de aprendizaje de PATCH Handwerk. Es una aplicación web bilingüe (alemán e inglés) en Next.js que divide las habilidades digitales en tareas cortas que una persona del oficio puede terminar en menos de 15 minutos, por ejemplo entre trabajos o mientras una máquina está funcionando.
- **El resultado:** 9 personas la evaluaron, y cada ronda de comentarios cambió el diseño. En las pruebas con artesanos, un participante no pudo completar 2 de 3 tareas por un problema de navegación. Después de los ajustes, las dos personas de una prueba de seguimiento completaron todas las tareas.

**Stack:** Next.js 16, TypeScript, React, Material UI, MDX, Sveltia CMS, next-intl, Jest, Storybook, Vercel y Figma para el diseño.

## El problema

Las herramientas digitales pueden ahorrarle mucho tiempo a un negocio de oficios, por ejemplo al pedir materiales por correo o en línea en lugar de en papel. Pero el 99.5% de los negocios de oficios en Alemania son pequeñas o medianas empresas, y enfrentan barreras que las empresas grandes no tienen: poco tiempo y dinero, resistencia cultural al cambio y falta de habilidades digitales. Existen programas de apoyo, pero no han funcionado bien para este grupo.

Mi pregunta era si se podían enseñar habilidades digitales a artesanos en partes lo bastante pequeñas para caber en su día, y diseñar la aplicación para que la pudieran usar personas que no se sienten cómodas con la tecnología.

## Mi rol y el equipo

PATCH Handwerk fue un proyecto en equipo. Este caso de estudio cubre la parte de la que fui responsable.

**Lo que hice yo:**

- Toda la investigación con usuarios del módulo de aprendizaje: entrevistas, revisiones con expertos y pruebas de usabilidad
- La estrategia de aprendizaje y el diseño del módulo, desde los bocetos en papel hasta el prototipo de alta fidelidad en Figma
- El frontend del módulo de aprendizaje: la arquitectura, el código base y las reglas con las que trabajaban los agentes de IA
- Supervisar y revisar cada cambio, las pruebas, los despliegues y los ajustes después de cada ronda de pruebas

**Lo que hizo mi equipo:**

- Un compañero construyó el backend en NestJS.
- Otra persona del equipo lideró el diseño principal del producto, fuera del módulo de aprendizaje.

## Cómo lo abordé

Trabajé en dos fases, con un método de investigación llamado *design science research* (investigación en ciencia del diseño). En pocas palabras: construir algo, probarlo con personas reales, aprender, mejorarlo y documentar lo que funcionó para que otros lo puedan reutilizar.

![Diagrama de las dos fases del proyecto. Fase uno: investigar el problema con entrevistas y una revisión de literatura, diseñar la aplicación y la estrategia de aprendizaje, revisarla con un experto en digitalización y hacer una evaluación heurística con expertos en UX. Fase dos: rediseñar con base en los comentarios, una prueba de usabilidad de demostración con un artesano, pruebas de usabilidad con más artesanos y una reflexión final.](./assets/patch/research-process.png)

## Primero, escuchar

Antes de diseñar nada, entrevisté a tres personas del oficio sobre cómo trabajan y qué se les complica. Agrupé sus respuestas en un *diagrama de afinidad*: un tablero donde se juntan notas hasta que aparecen patrones.

Los patrones fueron claros:

- Todos mencionaron la **gestión del tiempo y de las tareas** como un área donde las herramientas digitales podrían ayudar.
- La mayoría habló de la **transferencia de conocimiento**, es decir, cómo pasa el saber hacer de un colega a otro.
- La comunicación a través de una **jerarquía vertical** les hacía más lento el trabajo.
- Los tres describieron **resistencia al cambio** en su oficio, algo que la literatura confirma.
- Dos dijeron que lo más importante de una aplicación para artesanos es una **interfaz simple e intuitiva**.

Junto con una revisión de literatura, estos hallazgos se convirtieron en ocho requisitos para el proyecto, en tres grupos:

- **Aprendizaje:** lecciones cortas, un punto de partida flexible y desarrollar las habilidades de las personas empleadas, no solo del negocio.
- **Aplicación:** fácil para personas con poca experiencia tecnológica, que funcione en celulares y computadoras, que aguante una conexión inestable y que corra en dispositivos de gama baja.
- **Primer enfoque:** la transferencia de conocimiento dentro del negocio.

## Convertir habilidades digitales en tareas de 15 minutos

*Microaprendizaje* significa enseñar en lecciones muy pequeñas e independientes, cada una con un solo objetivo. Para decidir cuáles serían esas lecciones, combiné tres cosas:

1. Un modelo que divide un negocio de servicios de oficios en sus fases (conseguir clientes, planear, hacer el trabajo y darle seguimiento), para que cada lección corresponda a trabajo real.
2. El marco europeo de competencias digitales, DigComp 3.0, para que cada lección desarrolle una habilidad digital reconocida.
3. Los *mapas de microaprendizaje*: una tabla de planeación que define la tarea de cada lección, cómo se comprueba el éxito, su objetivo, qué motiva a quien aprende y el formato.

Tomé tareas reales de esas fases, las ordené por dificultad y relacioné cada una con una habilidad digital. Después las dividí en tareas de menos de 15 minutos, cada una con un objetivo y un resultado de aprendizaje.

![Tabla de mapa de microaprendizaje para la competencia "Colaborar a través de tecnologías digitales". La tarea es comparar tres proveedores de correo, crear una cuenta, enviar un correo y responder a una cadena. El éxito se comprueba enviando un pedido de prueba a una dirección de correo dada. La motivación es ver cuánto más rápidos son los pedidos por correo. Métodos: texto informal, una tabla comparativa y una simulación. La tabla está en inglés.](./assets/patch/microlearning-map.png)

El prototipo se centró en una ruta, **Compra de materiales**. Sus primeros niveles enseñan habilidades como crear una cuenta de correo para el negocio, enviar pedidos por correo y adjuntar archivos. Estas habilidades son la base para niveles posteriores sobre pedidos en línea y automatización.

## Del papel al prototipo

Estudié cómo organizan sus cursos las plataformas de aprendizaje existentes y luego bosquejé la estructura en papel: áreas, rutas, niveles y actividades cortas.

![Prototipo en papel dibujado a mano, con cinco pantallas conectadas por flechas: elegir un área de enfoque, un área con subrutas, una ruta con requisitos y temas como correo e inventario, un proyecto con actividades de 5 a 10 minutos cada una, y una página de actividad con texto, una imagen y un cuestionario.](./assets/patch/paper-prototype.jpeg)

Tracé cómo una persona del oficio se movería por la aplicación. La pregunta clave era si alguien que regresa quiere continuar donde se quedó o elegir algo nuevo.

![Diagrama de flujo de usuario, en inglés. La persona empieza en la página principal de digitalización y elige un área. Si quiere continuar su trabajo anterior, va directo a una tarea. Si no, elige un nivel y luego una tarea. Después de cada tarea, elige la siguiente o termina.](./assets/patch/user-flow.png)

Después construí en Figma un prototipo interactivo de alta fidelidad con siete pantallas. Tres eran de navegación y cuatro probaban distintos formatos de lección: texto, imágenes, video y cuestionarios. Combinaba un sistema de diseño existente basado en Material Design con componentes que creé para el módulo de aprendizaje. Antes de probarlo con usuarios, lo recorrí con un experto en digitalización para comprobar que el enfoque de aprendizaje tenía sentido.

![Vista general del primer prototipo en Figma: siete pantallas conectadas, desde la vista general de rutas de digitalización hasta una página de ruta, una página de nivel y cuatro páginas de tareas con texto, video, un cuestionario y una infografía. Líneas azules muestran las conexiones interactivas entre ellas.](./assets/patch/prototype-v1.png)

## Lo que encontraron tres expertos en UX

Antes de mostrar el prototipo a artesanos, hice una *evaluación heurística*. Tres expertos en UX recorrieron el prototipo y señalaron todo lo que rompía reglas de usabilidad conocidas, como "muestra siempre al usuario dónde está" o "no hagas que la gente recuerde lo que la pantalla le podría mostrar".

Dejaron **38 comentarios**. Los agrupé por pantalla:

![Diagrama de afinidad de los comentarios de los expertos, en inglés, agrupados por pantalla: rutas de digitalización, compra de materiales, nivel 2, tarea 1, tarea 2 y tarea 3. Las notas rosas de resumen dicen que el mensaje no es claro, que no es obvio que los enlaces son enlaces, que hay que aclarar niveles y estados, que los bloques de texto son difíciles de leer, que hay que mejorar la navegación entre tareas y que hay que mejorar cómo regresar y terminar un nivel.](./assets/patch/expert-findings.jpeg)

El tema más grande fue la **navegación**, con 14 de los 38 comentarios. La regla que más se rompía era mostrar al usuario dónde está (6 comentarios). Dos de los tres expertos señalaron el paso de una tarea a otra como el problema más grave. Otro experto notó que estados como "completado" o "bloqueado" solo se mostraban con íconos y colores, algo difícil de leer para personas poco acostumbradas a las aplicaciones.

El rediseño respondió directamente a esos comentarios:

![Los componentes rediseñados, numerados y en inglés. 1: una tarjeta arriba que dice "Estás en el nivel 2" con un botón para continuar desde el nivel 2, tarea 3. 2: marcadores de "Empieza aquí" y "Lo que sigue" entre grupos de niveles. 3: etiquetas de estado con texto, como "Completado", "En curso" y "Desbloqueado". 4: un panel lateral con la tabla de tareas. 5: enlaces subrayados.](./assets/patch/redesign-components.png)

1. Una tarjeta para **continuar donde te quedaste**, que uno de los expertos había sugerido.
2. **Marcadores de "Empieza aquí" y "Lo que sigue"**, porque dos expertos no sabían por dónde debía empezar una persona del oficio.
3. **Etiquetas de estado con texto**, no solo un ícono o un color.
4. Una **tabla de tareas** en cada página de tarea, que muestra el estado de cada una.
5. **Enlaces subrayados**, para que los enlaces parezcan enlaces.

También hice consistentes los nombres de las tareas entre páginas, y aumenté el contraste, el interlineado y el tamaño de letra del texto de las lecciones.

![Página rediseñada de Compra de materiales en Figma, en inglés. Una tarjeta arriba muestra el nivel actual con un botón para continuar desde el nivel 2, tarea 3. Debajo, un marcador de "Empieza aquí" lleva a la sección de Aprendiz, que muestra tres niveles con etiquetas de estado: completado, en curso y desbloqueado. Después sigue un marcador de "Lo que sigue". La foto de perfil está difuminada.](./assets/patch/figma-path-redesign.png)

## Cómo lo construí

### Arquitectura

![Diagrama de arquitectura. El contenido en MDX y Markdown pasa por Sveltia CMS hacia Next.js. next-intl alimenta a Next.js con archivos de contenido en inglés y alemán. Debajo de Next.js están los logos de Jest, TypeScript, Material UI y Storybook.](./assets/patch/architecture.png)

Construí el módulo de aprendizaje en Next.js con TypeScript, alojado en Vercel.

### Decisiones y compromisos

**Las lecciones son archivos, no filas en una base de datos.** Cada lección es un archivo Markdown/MDX que se edita con Sveltia, un editor de contenido (CMS) basado en Git. Lo elegí para que las personas no técnicas del equipo pudieran escribir y editar lecciones en un editor amigable desde el primer día, sin que tuviéramos que construir un backend y un frontend para un CMS propio. MDX además permite colocar piezas interactivas, como cuestionarios, en cualquier parte de una lección. *El compromiso:* fue un primer paso deliberadamente simple. El contenido vive en el repositorio y no en el backend, lo cual funciona para pocas lecciones, pero habría que replantearlo si la plataforma crece.

**Material UI en lugar de un sistema de diseño totalmente propio.** Queríamos avanzar rápido, y Material UI nos dio componentes listos para construir encima. Los combiné con componentes propios para las piezas específicas del aprendizaje, como las tarjetas de tareas, las etiquetas de estado y la tabla de tareas.

**Primero en alemán.** El público son artesanos en Alemania, así que el alemán es el idioma por defecto y hay un selector para cambiar a inglés. Mi alemán no era lo bastante bueno para textos de producción, así que escribí los textos de la interfaz en inglés y los traduje automáticamente al alemán con Claude Code. *El compromiso:* una persona del oficio encontró errores de ortografía y de traducción durante las pruebas. Los marqué para que los revisen hablantes nativos.

**Agentes de IA con instrucciones precisas.** Construí las funcionalidades con agentes de Claude Code trabajando en ciclos. Con un esquema llamado *Loop Engineering*, los agentes toman tareas de un tablero compartido, en lugar de que yo les dé instrucciones una por una. Antes de que cualquier agente escribiera código, preparé yo mismo el código base: la arquitectura, los diseños de página, las reglas de rutas y navegación, los estándares de pruebas y las librerías preferidas. Además, a cada tarea le di criterios de aceptación específicos, para que el resultado coincidiera con el diseño que tenía en mente. Funcionó muy bien. Lo que faltaba era el pulido visual: los agentes se saltaban algunos detalles visuales, y esos los ajusté a mano.

**Cada cambio en su propia rama.** Cada cambio era un pull request con su propio despliegue de prueba en Vercel. Lo probaba por separado, lo integraba y lo volvía a probar en la rama principal. Jest cubría las pruebas automáticas y Storybook me permitía revisar componentes de forma aislada. Antes de la primera prueba con usuarios, hice una prueba manual completa de toda la aplicación.

![La página de nivel terminada en la aplicación en vivo, en inglés. El encabezado dice "Nivel 2: Gestión de pedidos por correo y servicios de archivos en línea". Debajo hay una tarjeta que dice "Estás en la tarea 2" con un botón para continuar con la tarea 1, y una tabla de tareas con el estado, la duración y el formato de cada una: artículo, video o cuestionario.](./assets/patch/app-level.png)

![Una página de tarea en la aplicación en vivo, en inglés: "Tarea 1: Crear una cuenta de correo y elegir proveedor", con duración de 5 minutos, una foto y texto paso a paso que compara proveedores de correo. A la derecha está la tabla de tareas.](./assets/patch/app-task.png)

## Pruebas con artesanos y lo que cambió

### Ronda 1: una prueba de demostración con un artesano

Primero hice una *prueba de usabilidad* con una persona del oficio: intentó completar tareas reales mientras decía en voz alta lo que pensaba, y yo observaba dónde se atoraba. Sus comentarios llevaron a cuatro cambios:

- **Texto más grande en las lecciones.** Comparé tamaños de letra en plataformas con mucho texto y usé uno similar.
- **Números de tarea en los títulos** ("Tarea 1: …"), porque algunos elementos eran difíciles de encontrar por su nombre.
- **Una pantalla de "¡Felicidades!"** al final de cada nivel. Resume las habilidades que la persona acaba de adquirir. La persona que hizo la prueba sugirió además que podría servir para mostrar a sus colegas lo que aprendió.
- **Una nota en el CMS** que recuerda a quienes escriben lecciones agregar elementos visuales a las lecciones con mucho texto, ya que el contenido de las lecciones no era parte de la prueba.

![La pantalla de "¡Felicidades!" en la aplicación en vivo, en inglés: "¡Terminaste el nivel 2 de Compra de materiales!", con un cañón de confeti. Debajo hay una lista de tres habilidades nuevas, como crear una cuenta de correo y enviar correos con archivos adjuntos, y un botón para volver a la página de Compra de materiales.](./assets/patch/celebration-screen.png)

### Ronda 2: pruebas de usabilidad con artesanos

Después probé la aplicación actualizada con dos personas más del oficio. Cada una hizo la misma serie de tres tareas que en la prueba de demostración.

Una completó las tres. La otra **no pudo completar 2 de las 3 tareas**. La aplicación le permitía pasar a la siguiente tarea sin marcar la actual como completada, y nada le avisaba. Creyó que había terminado la primera tarea y luego no pudo terminar la segunda.

Mi solución fue un diálogo de confirmación. Si intentas salir de una tarea sin completarla, la aplicación te pregunta qué quieres hacer:

![Un diálogo en inglés titulado "¿Continuar sin completar?" sobre una página de tarea. Explica que la persona está pasando a otra tarea sin marcar la actual como completada y ofrece tres opciones: completar y continuar, continuar sin completar, o cancelar.](./assets/patch/completion-modal.png)

Un participante también pidió un modo oscuro, porque la pantalla brillante le cansaba la vista. Construirlo habría costado demasiado antes de la fecha de entrega, así que lo registré para una versión futura.

## Resultados

Después de todos los ajustes, hice una prueba corta de seguimiento con dos personas más que no son del oficio. Hicieron las mismas tres tareas que los artesanos, en la versión final de la aplicación. **Las dos completaron todas las tareas.** Es una comprobación pequeña, no una prueba concluyente, pero el problema exacto que bloqueó a un artesano en la ronda 2 no volvió a aparecer.

En total, 9 personas evaluaron la aplicación: 3 expertos en UX, 1 experto en digitalización, 3 artesanos y 2 personas en la prueba de seguimiento. Cada ronda llevó a cambios concretos en el diseño.

Lo que dijeron los artesanos también respaldó la idea central:

- Uno comentó que la usaría en los ratos libres mientras una máquina está funcionando, que es justo para lo que sirven las tareas de 15 minutos.
- Cada participante quería empezar por un área distinta, lo que respalda dejar que cada negocio elija su propio punto de partida.

**Lo que pasó después:** PATCH no adoptó la plataforma. Las personas responsables del contenido educativo nunca lo crearon, así que la aplicación sigue funcionando con las lecciones de prueba que escribí.

## Qué haría diferente

**Comprometer a los responsables del contenido desde el primer día.** Los invité a participar en el proceso, pero escribir lecciones nunca fue una prioridad real para ellos. Sin lecciones reales, puedes probar si la gente puede *usar* una aplicación de aprendizaje, pero no si *aprende* con ella. Por eso tampoco se validó uno de los requisitos: un primer enfoque en la transferencia de conocimiento dentro del negocio. La próxima vez haría del contenido un entregable compartido con fechas límite, no algo para agregar después.

**Probar con más artesanos y con más hablantes de alemán.** Tres artesanos, con participantes que en su mayoría hablaban inglés, bastó para encontrar problemas serios, pero no para sacar conclusiones generales. Reclutaría antes y haría las sesiones en alemán.
