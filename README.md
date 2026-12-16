# Higgs Adventure + El Higgs en CMS Open Data

Sitio educativo en español que une dos proyectos en una sola ruta de aprendizaje:

| Página | Qué contiene | Origen |
|---|---|---|
| `index.html` | Inicio: **resumen único de fundamentos** (escalas de la materia, cuántica, Modelo Estándar, leptones, Z y W, Higgs) y al final la elección entre juegos o análisis | Nuevo; une la introducción de Higgs Adventure y los Fundamentos del análisis |
| `aventura.html` | **Parte 1 · Aventura del Modelo Estándar**: introducción interactiva, Modelo Estándar, minijuegos y módulo del Higgs | [Higgs Adventure](https://github.com/eslifelipe52/Higgs-Adventure) (antes `index.html`) |
| `analisis.html` | **Parte 2 · El Higgs en CMS Open Data**: LHC y CMS, masa invariante, Monte Carlo y reto de cortes con datos reales | [Pagina-higgs-cms-tutorial](https://github.com/valeriachga/Pagina-higgs-cms-tutorial) (antes `index.html`) |

## Qué se cambió para combinarlos

- **Diseño común:** las tres páginas usan los colores y tipografías de Higgs Adventure (fondo espacial, Orbitron + Exo 2,
  cian para la Aventura y dorado para el Análisis CMS). Lo compartido está en `css/comun.css`.
- **Navegación compartida:** misma barra superior en las tres páginas (Inicio · Aventura · Análisis CMS); el logo regresa al portal.
- **Aventura (`aventura.html`):** botón «Análisis CMS» en la barra, atajo en la portada, nota en el mapa de etapas y una
  tarjeta al final de «Historia y Descubrimiento» del módulo Higgs que lleva al reto con datos de CMS.
  Los añadidos están en `css/puente.css`, `js/higgs-screen.js` y `js/intro.js` (marcados con «Sitio combinado»).
  La lógica de juego, progreso y desbloqueos no se tocó.
- **Sin contenido repetido:** la teoría básica vive solo en el resumen de `index.html`. Se quitó la sección «Fundamentos»
  de `analisis.html` (su contenido pasó al resumen) y al entrar a los juegos desde el inicio se marca como vista la
  introducción de la Aventura (clave `higgs_intro_completada` de `js/intro.js`), que sigue disponible desde su menú.
- **Análisis (`analisis.html`):** CSS pasado al tema oscuro (gráficas e ilustraciones van en láminas claras para que se lean
  igual que antes), aviso que remite al resumen, menú lateral y hoja de ruta ajustados y crédito a Higgs Adventure.
  El análisis y los cortes no cambiaron.

## Estructura

```
index.html  aventura.html  analisis.html
css/  js/  assets/  minijuegos/      ← Higgs Adventure (+ css/comun.css y css/puente.css nuevos)
imagenes/  web_data/  scripts/       ← El Higgs en CMS Open Data
```

## Cómo verlo en tu computadora

El análisis lee `web_data/muestra_eventos.csv.gz`, así que hay que usar un servidor local (con doble clic no funciona):

```bash
python -m http.server 8000
```

y entrar a http://localhost:8000

Los README originales de cada proyecto están en `README-aventura.md` y `README-analisis.md`.

## Créditos

- Aventura del Modelo Estándar: proyecto Higgs Adventure.
- El Higgs en CMS Open Data: Valeria Rocha Garcia, producto de sus prácticas profesionales con la asesoría de Isabel Pedraza.
- Datos: colaboración CMS, [CERN Open Data](https://opendata.cern.ch/record/12360), licencia CC0.
