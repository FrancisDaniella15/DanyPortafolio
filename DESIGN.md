# Diseño del portfolio

Reglas visuales para las dos propuestas. Los valores exactos viven en un solo archivo por propuesta: `propuesta-sendero/css/tokens.css` (El sendero) y `propuesta-musica/design-system/tokens.css` (La onda). **Usa siempre esas variables; no escribas colores ni medidas sueltas.** Los nuevos valores se agregan ahí; los existentes no se cambian sin que Dany lo pida.

## Carácter

Sobrio, limpio y luminoso. El color y el movimiento viven en la escena (el paisaje o la onda); la interfaz se queda neutra para que el trabajo de Dany sea lo que destaca.

## Color

| Uso | Variable | Valor |
| --- | --- | --- |
| Títulos y texto principal | `--text-heading` | `#171717` |
| Texto de párrafo | `--ink` | `#4c4c4c` |
| Texto secundario | `--text-secondary` | `#707070` |
| Fondo de piezas (botones, menú) | `--paper` | `#ffffff` |
| Líneas | `--border`, `--border-soft` | `#dededc`, `#e9e9e7` |
| Punto de «disponible» | `--accent` | `#83d49a` |
| Foco de teclado | `--control-focus` | `#2458aa` |
| Cielo del sendero | `--cielo-video`, `--cielo-claro` | `#7fbcf8`, `#dcebfd` |

El texto oscuro va sobre fondos claros. Antes de poner texto sobre una imagen, comprueba que se lee; si no, va en un panel de vidrio.

## Tipografía

- **Manrope** para títulos y párrafos (`--font-display`, `--font-body`), peso 500 en títulos y 400 en texto.
- **Anek Bangla** para etiquetas y datos pequeños (`--font-label`).
- Tamaños: `--type-title` 60, `--type-section` 38, `--type-card` 20, `--type-body` 16, `--type-caption` 14, `--type-micro` 12. Los títulos grandes llevan el espaciado apretado (`letter-spacing` negativo) que ya usan los existentes.

## Piezas que ya existen (reutilízalas)

- **Botón doble** (`.button-pair`): texto + flecha. **Botón pequeño** (`.small-button`).
- **Menú flotante** (`.nav-pill`) y **cambio de idioma** (`.language-switch`).
- **Panel de vidrio** (`.vidrio`, en el sendero): translúcido, para párrafos encima del paisaje.
- **Etiquetas con punto** (`.parada__etiquetas`): áreas de un proyecto, en texto, separadas por un punto.
- **Aro de proyectos**: `propuesta-sendero/js/secciones/aro.js` y `propuesta-musica/main.js`.

Radios: 10 px en controles, 12 px en menú, 18–24 px en imágenes y paneles. Sombra de tarjetas: `--shadow-card`.

## Lo que no se hace

- Franjas o bordes de color para marcar estado (nada de `border-left` o `border-top` de color). Un estado se distingue con un punto pequeño, texto o una etiqueta neutra.
- Degradados decorativos, brillos (glow) o sombras de color.
- Tarjetas blancas grandes tapando la escena del sendero: Dany y Roiner las descartaron.
- Colores nuevos fuera de `tokens.css`.

## Movimiento

- Curva única: `--ease-control` (`cubic-bezier(.22, 1, .36, 1)`). Entradas de 400 ms (`--duration-enter`), respuestas de 200 ms.
- El scroll manda: lo que se mueve con el scroll avanza y retrocede con él, sin secuestrarlo.
- Solo se animan posición, escala y opacidad.
- **Todo movimiento tiene versión quieta.** Con «reducir movimiento» o sin JavaScript, el contenido se ve completo y nada depende de una animación para leerse.
- En el sendero, nada debe temblar: un video «quieto» se revisa antes de usarlo (`referencias/sendero/preparar-bucle.py`).

## Pantallas

Se diseña y se revisa en 1440 × 900 (escritorio) y 390 × 844 (teléfono). Sin scroll horizontal. Lo táctil mide al menos 44 px.
