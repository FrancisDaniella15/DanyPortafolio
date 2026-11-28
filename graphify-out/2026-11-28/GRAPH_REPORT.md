# Graph Report - DanyPortafolio  (2026-11-28)

## Corpus Check
- 24 files · ~24,993 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: .css 17, (none) 3, .zip 1)

## Summary
- 183 nodes · 185 edges · 18 communities (15 shown, 3 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6353932a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- manifest.json
- Portfolio de Francis Daniella (Dany Cova)
- movimiento.js
- Sistema de diseño de Francis Daniella
- Actualización · 27 de noviembre de 2026
- Guía para trabajar tu portfolio con Codex
- Diseño del portfolio
- onda.js
- js/main.js
- propuesta-musica/main.js
- Portfolio de Dany Cova
- cabeceras.js
- idioma.js
- guide.js
- estudios-de-luz.js
- globe
- linkedin

## God Nodes (most connected - your core abstractions)
1. `Sistema de diseño de Francis Daniella` - 14 edges
2. `Portfolio de Francis Daniella (Dany Cova)` - 12 edges
3. `Guía para trabajar tu portfolio con Codex` - 11 edges
4. `Actualización · 27 de noviembre de 2026` - 8 edges
5. `Diseño del portfolio` - 8 edges
6. `Qué se hizo` - 7 edges
7. `Portfolio de Dany Cova` - 7 edges
8. `sync()` - 6 edges
9. `conMovimiento()` - 6 edges
10. `animate()` - 5 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (18 total, 3 thin omitted)

### Community 0 - "manifest.json"
Cohesion: 0.05
Nodes (36): arrow-down, file, label, arrow-left, file, label, arrow-right, file (+28 more)

### Community 1 - "Portfolio de Francis Daniella (Dany Cova)"
Cohesion: 0.10
Nodes (14): Comprobar antes de decir «listo», Cuidar el gasto, Cómo abrirlo, Cómo hablarle a Dany, Guardar el trabajo, Las dos propuestas, Mapa (lee solo lo que la tarea necesita), Portfolio de Francis Daniella (Dany Cova) (+6 more)

### Community 2 - "movimiento.js"
Cohesion: 0.13
Nodes (10): conMovimiento(), CURVA, reducido, tactil, barra, mapa, proyectos, mundo (+2 more)

### Community 3 - "Sistema de diseño de Francis Daniella"
Cohesion: 0.12
Nodes (15): Archivos, Composición y componentes, Contraste y legibilidad, Controles e iconos, Detalle de proyectos · 24 de noviembre de 2026, Distribución tipográfica corregida, Header rectangular · 18 noviembre 2026, Hover y switch EN/ES (+7 more)

### Community 4 - "Actualización · 27 de noviembre de 2026"
Cohesion: 0.14
Nodes (14): 1. Orden del proyecto, 2. La web nueva (`web/`), 3 de noviembre de 2026 · Estructura de información con el sistema actual, 3. Intro HELLO (elegida: «E3 · Y sobre la tecla»), 4. Del hero a Proyectos (elegida: «3 · Pausa»), 4b. Resoluciones, 5. En paralelo: `exploracion-hero/`, Actualización · 27 de noviembre de 2026 (+6 more)

### Community 5 - "Guía para trabajar tu portfolio con Codex"
Cohesion: 0.18
Nodes (11): Al terminar cada sesión, Antes de empezar, Cosas que Codex no debe hacer (y si lo hace, dile que no), Cuando elijas una propuesta, Cómo pedir, Ejemplos para copiar, El modelo: cuál usar, Guía para trabajar tu portfolio con Codex (+3 more)

### Community 6 - "Diseño del portfolio"
Cohesion: 0.25
Nodes (8): Carácter, Color, Diseño del portfolio, Lo que no se hace, Movimiento, Pantallas, Piezas que ya existen (reutilízalas), Tipografía

### Community 7 - "onda.js"
Cohesion: 0.57
Nodes (7): animate(), apply(), arrange(), fit(), paint(), score(), sync()

### Community 8 - "js/main.js"
Cohesion: 0.25
Nodes (7): ref_idioma_js_v_sendero_8, ref_secciones_aro_js_v_sendero_8, ref_secciones_cumbre_js_v_sendero_8, ref_secciones_paradas_js_v_sendero_8, ref_sendero_mapa_js_v_sendero_8, ref_sendero_mundo_js_v_sendero_8, ref_sendero_valle_js_v_sendero_8

### Community 9 - "propuesta-musica/main.js"
Cohesion: 0.29
Nodes (5): labels, languageSwitches, orbitSection, pageLinks, preferences

### Community 10 - "Portfolio de Dany Cova"
Cohesion: 0.29
Nodes (7): Contenido, Estrategia, Estructura, Exploración del hero, Pendiente importante, Por dónde empezar, Portfolio de Dany Cova

### Community 11 - "cabeceras.js"
Cohesion: 0.33
Nodes (3): glass, previews, tiles

### Community 12 - "idioma.js"
Cohesion: 0.33
Nodes (4): labels, languageSwitches, pageLinks, preferences

### Community 15 - "globe"
Cohesion: 0.67
Nodes (3): globe, file, label

### Community 16 - "linkedin"
Cohesion: 0.67
Nodes (3): linkedin, file, label

## Knowledge Gaps
- **113 isolated node(s):** `previews`, `tiles`, `glass`, `languageSwitches`, `translatedLabels` (+108 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 132 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Actualización · 27 de noviembre de 2026` connect `Actualización · 27 de noviembre de 2026` to `Portfolio de Francis Daniella (Dany Cova)`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Why does `Guía para trabajar tu portfolio con Codex` connect `Guía para trabajar tu portfolio con Codex` to `Portfolio de Francis Daniella (Dany Cova)`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **What connects `previews`, `tiles`, `glass` to the rest of the system?**
  _113 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `manifest.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05405405405405406 - nodes in this community are weakly interconnected._
- **Should `Portfolio de Francis Daniella (Dany Cova)` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `movimiento.js` be split into smaller, more focused modules?**
  _Cohesion score 0.13450292397660818 - nodes in this community are weakly interconnected._
- **Should `Sistema de diseño de Francis Daniella` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._