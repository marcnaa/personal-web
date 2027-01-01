# Escribir un post

1. Crea una carpeta con el nombre que tendrá en la dirección, sin espacios ni acentos: `src/posts/mi-post/`.
2. Dentro, un archivo por idioma: `es.md`, `en.md`, `ca.md`. Con uno basta.
3. Empieza así:

```
---
title: El título
description: Una o dos frases. Es lo que sale debajo del título, en Google y en LinkedIn.
date: 2027-01-31
kicker: Jibo
cover: /jibo.jpeg
---
```

`kicker` y `cover` son opcionales. La foto va en `public/`.

- `coverPosition: 10%` elige qué trozo de una foto vertical se ve en la lista: `0%` es la parte de arriba.
- `draft: true` lo esconde de la web publicada; en tu ordenador se sigue viendo.
- `linkedin: https://…` pone al final un enlace a tu publicación, para que la gente comente allí.
- `updated: 2027-02-15` si lo cambias más adelante.

## El texto

Es Markdown normal. Con el estilo de la web salen así:

- `## Título` abre un apartado.
- Una lista numerada se ve como los pasos de la página de Jibo. El principio en `**negrita**` es el título del paso.
- Una tabla de dos columnas se ve como las especificaciones.
- `![descripción](/foto.jpeg "Pie de foto")` pone una foto. Sin pie es una captura de pantalla, y se ve entera. Dos en la misma línea salen una al lado de la otra.
- `::dark` en una línea sola pone en oscuro lo que viene después, y `::light` vuelve al claro.
- `::clip /voice/archivo.m4a | Nombre | Detalle` pone un audio corto. Varias líneas seguidas forman una lista para compararlos.
- `::diagram jibo` pone el esquema de las piezas de Jibo Harness; `::diagram tools`, el de cómo llama a las herramientas; `::diagram hotel`, el modo de hotel. Van a todo lo ancho.
- `::voice es` pone el audio de Jibo en español; `::voice en`, en inglés.

## LinkedIn

La tarjeta con el título y la foto se crea sola al publicar la web. Pega en LinkedIn la dirección del post, por ejemplo `https://www.marcnoguera.dev/es/blog/mi-post`.

LinkedIn guarda la tarjeta unos días. Si cambias el título después de compartirlo, pasa la dirección por https://www.linkedin.com/post-inspector/ para que la lea otra vez.
