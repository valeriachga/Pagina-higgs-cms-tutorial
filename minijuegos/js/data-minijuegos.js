/* ══════════════════════════════════════════
   minijuegos/js/data-minijuegos.js
   Definición de todas las secciones y
   minijuegos. Para agregar uno nuevo:
   1. Añade un objeto al array `juegos` de
      la sección correspondiente.
   2. Pon su asset en minijuegos/assets/
   3. Crea su archivo js/minijuego-NOMBRE.js
      con una función global iniciar_NOMBRE()
      (los guiones del id se vuelven guiones
      bajos: id 'rayos-cosmicos' → iniciar_rayos_cosmicos).

   Campos de cada juego:
     id        → identificador único (string).
                 DEBE coincidir con el nombre de la
                 función iniciar_<id> del minijuego.
     nombre    → título visible
     asset     → ruta relativa al asset (desde index.html)
     propKey   → clave de prop en detail.js que lo enlaza
                 (null si no se muestra en panel de partícula)
     desc      → descripción corta que aparece antes de JUGAR
     disponible → true = jugable, false = "próximamente"

   La sección `fase` (1–4) se corresponde con la
   etapa del proyecto y controla el desbloqueo
   progresivo (ver js/progreso.js).
   ══════════════════════════════════════════ */

const MINIJUEGOS_DATA = [

  /* ════════════════════════════════════
     FASE 1 — Sección Propiedades
     Etapa 1: Gen 1 de quarks y leptones.
     Minijuegos sobre las 4 propiedades
     fundamentales de las partículas.
     Desbloqueada desde el inicio.
     ════════════════════════════════════ */
  {
    id: 'propiedades',
    label: 'Sección Propiedades',
    fase: 1,
    color: '#00e5ff',
    juegos: [
      {
        id: 'carga-color',
        nombre: 'Carga de Color',
        asset: 'minijuegos/assets/cargacolor.png',
        propKey: 'color',
        desc: 'Los quarks llevan una "carga de color": rojo, verde o azul. Para formar partículas estables (hadrones) los colores deben combinarse en blanco. ¡Arrastra los quarks y forma tríos o pares color-anticolor! 9 niveles + Modo Libre puntuado.',
        disponible: true
      },
      {
        id: 'carga-electrica',
        nombre: 'Carga Eléctrica',
        asset: 'minijuegos/assets/cargaelectrica.png',
        propKey: 'charge',
        desc: 'Todo lo que se atrae o se repele lo hace por su carga eléctrica. Arrastra cargas, enciende el cable y descubre cómo nacen los campos y las ondas que hacen funcionar tu móvil. ¡Pon a prueba tu intuición!',
        disponible: true
      },
      {
        id: 'spin',
        nombre: 'Espín',
        asset: 'minijuegos/assets/spin.png',
        propKey: 'spin',
        desc: 'Las partículas parecen girar sobre sí mismas sin girar de verdad: eso es el espín. Compruébalo con brújulas, imanes y el experimento que hizo temblar a la física clásica. ¡Descubre por qué dos electrones no caben en el mismo estado!',
        disponible: true
      },
      {
        id: 'masa',
        nombre: 'Masa',
        asset: 'minijuegos/assets/masa.png',
        propKey: 'mass',
        desc: '¿Cuánta fuerza hace falta para mover una pluma? ¿Y una jirafa? Calcula, lanza y comprueba por qué los objetos se resisten a moverse… y de dónde sale realmente su masa. ¡A ver si aciertas la fuerza exacta!',
        disponible: true
      }
    ]
  },

  /* ════════════════════════════════════
     FASE 2 — Sección Gen II y III
     Etapa 2: generaciones 2 y 3 de quarks
     y leptones, y sus fenómenos propios.
     ════════════════════════════════════ */
  {
    id: 'generaciones',
    label: 'Sección Gen II y III',
    fase: 2,
    color: '#7c4dff',
    juegos: [
      {
        id: 'decaimiento',
        nombre: 'Decaimiento',
        asset: 'minijuegos/assets/desintegracion.png',
        propKey: null,
        desc: 'Las partículas más pesadas no duran: se rompen en otras más ligeras en fracciones de segundo. Elige el canal correcto, lee los espectros y ordena las vidas medias. ¡Juega a ser detective de partículas inestables!',
        disponible: true
      },
      {
        id: 'rayos-cosmicos',
        nombre: 'Rayos Cósmicos',
        asset: 'minijuegos/assets/muon.png',
        propKey: null,
        desc: 'Un protón llega del espacio a casi la velocidad de la luz y estalla contra la atmósfera. Sigue la cascada de partículas que desata y opera tu propio detector. ¡Verás cómo el tiempo se estira a esa velocidad!',
        disponible: true
      }
    ]
  },

  /* ════════════════════════════════════
     FASE 3 — Sección Interacción de Campos
     Etapa 3: bosones gauge y diagramas
     de Feynman.
     ════════════════════════════════════ */
  {
    id: 'interacciones',
    label: 'Sección Interacción de Campos',
    fase: 3,
    color: '#ff6d00',
    juegos: [
      {
        id: 'foton',
        nombre: 'Fotón',
        asset: 'minijuegos/assets/foton.png',
        propKey: null,
        desc: 'La luz está hecha de fotones, los mensajeros del electromagnetismo. Dibuja sus diagramas, aniquila pares y caza lo que parece imposible. ¡6 niveles con modos Detective y Desafío!',
        disponible: true
      },
      {
        id: 'gluon',
        nombre: 'Gluón',
        asset: 'minijuegos/assets/gluon.png',
        propKey: 'fuerza',
        desc: 'El gluón es el mediador de la fuerza fuerte. En este minijuego, mantén los quarks confinados dentro del hadrón intercambiando gluones de los colores correctos.',
        disponible: false
      },
      {
        id: 'boson-z',
        nombre: 'Bosón Z',
        asset: 'minijuegos/assets/z.png',
        propKey: null,
        desc: 'El bosón Z media corrientes neutras débiles. Completa los diagramas de dispersión neutrino-electrón intercambiando bosones Z en los vértices correctos.',
        disponible: false
      },
      {
        id: 'bosones-w',
        nombre: 'Bosones W±',
        asset: 'minijuegos/assets/w.png',
        propKey: null,
        desc: 'Los bosones W± cambian el sabor de los quarks. Reconstruye el proceso de desintegración beta usando el diagrama de Feynman correcto con bosones W.',
        disponible: false
      }
    ]
  },

  /* ════════════════════════════════════
     FASE 4 — Sección Higgs
     Etapa 4: bosón de Higgs y campo
     de Higgs.
     ════════════════════════════════════ */
  {
    id: 'higgs-juegos',
    label: 'Sección Higgs',
    fase: 4,
    color: '#ffd740',
    juegos: [
      {
        id: 'campo-higgs',
        nombre: 'Campo de Higgs',
        asset: 'minijuegos/assets/higgsfield.png',
        propKey: null,
        desc: 'El campo de Higgs permea todo el espacio. Las partículas que más interactúan con él adquieren más masa. Arrastra partículas a través del campo y observa cómo se "frenan" según su masa.',
        disponible: false
      },
      {
        id: 'diagramas-higgs',
        nombre: 'Diagramas de Feynman',
        asset: 'minijuegos/assets/higgs.png',
        propKey: null,
        desc: 'Construye los diagramas de Feynman de producción del bosón de Higgs en el LHC: fusión de gluones, fusión de bosones vectoriales y producción asociada.',
        disponible: false
      }
    ]
  }

];

/* Auxiliar: todos los juegos en una sola lista plana */
const MINIJUEGOS_TODOS = MINIJUEGOS_DATA.reduce((acc, s) => acc.concat(s.juegos), []);
