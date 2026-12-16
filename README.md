# Higgs Adventure + El Higgs en CMS Open Data

Sitio educativo en español que une dos proyectos en una sola ruta de aprendizaje:

| Página | Qué contiene | Origen |
|---|---|---|
| `index.html` | Portal: presenta las dos partes y la ruta de 8 pasos | Nuevo (versión combinada) |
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
- **Análisis (`analisis.html`):** CSS pasado al tema oscuro (gráficas e ilustraciones van en láminas claras para que se lean
  igual que antes), «Fundamentos» presentado como repaso rápido con enlaces a la Aventura, fila opcional en la hoja de ruta,
  recuadro en el menú lateral y crédito a Higgs Adventure. El análisis y los cortes no cambiaron.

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
