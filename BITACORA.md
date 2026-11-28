# Bitácora

Una nota por sesión, la más nueva arriba. Codex lee las tres primeras al empezar (ver `.agents/skills/sesion/SKILL.md`).

## 2026-11-28 · Las dos propuestas quedan juntas y se arma el kit de trabajo
- **Propuesta:** las dos.
- **Modelo recomendado:** no aplica (lo hizo Roiner con Claude, antes de entregar el proyecto a Dany).
- **Hecho:** `main` tiene las dos propuestas: A · El sendero en `propuesta-sendero/` y B · La onda en `propuesta-musica/`. `index.html` en la raíz es la portada para entrar a cada una. Las carpetas se llaman `propuesta-sendero/` y `propuesta-musica/`. Se agregaron `AGENTS.md`, `DESIGN.md`, `GUIA-DANY.md`, esta bitácora, la skill `sesion` y el mapa del proyecto de graphify (`graphify-out/`).
- **Comprobado:** las tres páginas abren con `python3 -m http.server 4190`. El sendero se revisó con capturas en escritorio y teléfono, y con «reducir movimiento». Nadie ha medido la fluidez en un equipo real.
- **Quedó pendiente:**
  - Dany elige propuesta.
  - El sendero: Sozialens y PortalFi no abren su caso todavía (solo Carbon Terminal); faltan las apps con IA, el historial completo de trayectoria, la línea de herramientas y el CV en PDF. No tiene verificación independiente.
  - La onda: la primera parte (la onda de fondo y el primer crescendo) está hecha y sin aprobar; falta el resto del recorrido.
  - Probar este kit con una tarea real de cada nivel (Luna, Sol, Astra) y ajustar la tabla de modelos con lo que pase.
- **Siguiente objetivo sugerido:** que Dany recorra las dos propuestas y diga con cuál se queda, o qué tomaría de cada una.
