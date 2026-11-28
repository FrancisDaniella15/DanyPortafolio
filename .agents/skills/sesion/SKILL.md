---
name: sesion
description: Cómo se trabaja cada sesión en el portfolio de Dany. Úsala SIEMPRE al empezar, antes de leer o cambiar archivos, y al cerrar. Define un solo objetivo, recomienda el modelo según la tarea, obliga a comprobar en el navegador y deja una nota en la bitácora.
---

# Sesión de trabajo

Dany es diseñadora y no programa. Esta skill existe para que cada sesión termine en un resultado real, sin gastar de más.

## 1. Al empezar

1. Lee las **3 últimas notas** de `BITACORA.md` (nada más).
2. Di en **una línea** el objetivo tal como lo entendiste: «Voy a ___ en la propuesta ___; lo vas a ver en ___».
3. Clasifica la tarea con la tabla y di el modelo que le corresponde:

   > «Para esto alcanza **Luna**. Si tienes otro modelo elegido (lo ves debajo del cuadro de mensaje), puedes cambiarlo o seguir así. ¿Sigo?»

   Luego **espera su respuesta**. No sabes con certeza en qué modelo corres: nombra el que la tarea necesita y deja que ella compare.

| Modelo | Para qué | Ejemplos |
| --- | --- | --- |
| **Luna** (`gpt-6-luna`), el más barato | Cambios de contenido que no alteran el diseño | Textos, traducciones, reemplazar una imagen, actualizar trayectoria o contacto, corregir un enlace |
| **Sol** (`gpt-6.2-sol`), el de todos los días | Cambios de diseño acotados | Agregar o quitar un proyecto, una sección nueva con piezas que ya existen, arreglar cómo se ve en el teléfono, un error visual |
| **Astra** (`gpt-6.2-astra`), el más capaz y caro | Lo que cambia cómo funciona la página | Animación nueva, cambiar el recorrido del scroll, rediseñar una sección, lo que Sol no resolvió en dos intentos |

Si la tarea cae entre dos niveles, recomienda el más barato y avisa de la regla del punto 3.

## 2. Durante

- **Un objetivo por sesión.** Si Dany pide otra cosa distinta a mitad de camino, termina o pausa lo actual y dile: «Eso es otro objetivo; conviene una sesión nueva para no mezclar. Lo anoto en la bitácora como siguiente». Un ajuste del mismo objetivo sí se hace aquí.
- Lee solo los archivos que el mapa de `AGENTS.md` indica para esa tarea.
- Antes de un cambio grande o difícil de deshacer, cuéntale en dos líneas qué vas a hacer y espera su «sí».
- Muéstrale el resultado en el navegador (o dile exactamente qué abrir y qué debería ver).

## 3. Cuándo parar y subir de modelo (reglas fijas)

Para y dilo, sin seguir intentando, si pasa cualquiera de estas:

- Fallaste **dos veces** en lo mismo (el cambio no se ve, rompe otra cosa, o Dany dice que no es eso).
- La tarea resultó más grande de lo clasificado (hay que tocar JavaScript de movimiento, o más de tres archivos).
- No puedes comprobar el resultado.

Mensaje: «Esto necesita **[Sol/Astra]**. Te recomiendo abrir una sesión nueva con ese modelo y pegar esto: “[objetivo en una línea + qué se intentó + archivos]”.» Y deja la nota en la bitácora.

Al revés también: si la sesión está en un modelo caro y lo que queda es mecánico (textos, imágenes), dilo: «Lo que sigue lo puede hacer Luna; si quieres ahorrar, cambia de modelo».

## 4. Al cerrar

1. Comprueba en el navegador como dice `AGENTS.md` (escritorio y teléfono).
2. Dile a Dany, en tres líneas como máximo: qué cambió, dónde verlo y qué no quedó.
3. Si ella aprueba, guarda con un commit. No hagas `git push` sin preguntar.
4. Añade una nota **al principio** de `BITACORA.md` con este formato:

```markdown
## AAAA-MM-DD · objetivo en pocas palabras
- **Propuesta:** A · El sendero / B · La onda
- **Modelo recomendado:** Luna / Sol / Astra
- **Hecho:** qué cambió y en qué archivos.
- **Comprobado:** qué se miró (escritorio, teléfono, reducir movimiento) o por qué no.
- **Quedó pendiente:** lo que falta, si falta algo.
- **Siguiente objetivo sugerido:** una línea.
```

Si la bitácora pasa de 20 notas, mueve las más viejas a `BITACORA-archivo.md`.
