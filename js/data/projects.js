/**
 * ============================================================================
 *  REGISTRO DE PROYECTOS
 * ============================================================================
 *  Cada objeto de este array genera automáticamente una tarjeta, sus filtros
 *  y la vista detallada. No hace falta tocar el HTML ni el CSS para añadir,
 *  quitar o modificar un videojuego.
 *
 *  CAMPOS
 *  ---------------------------------------------------------------------------
 *  id              Identificador único en formato slug (sin espacios).
 *  title           Nombre del videojuego.
 *  summary         Descripción breve para la tarjeta (1-2 líneas).
 *  description     Array de párrafos para la ficha completa.
 *  engine          Motor principal. Genera automáticamente un filtro.
 *  genre           Género principal. Genera automáticamente un filtro.
 *  year            Año o periodo del proyecto.
 *  status          Estado del proyecto (proyecto final, en desarrollo...).
 *  role            Tu rol en una línea.
 *  team            Contexto del equipo (opcional).
 *  technologies    Lenguajes, herramientas y software utilizados.
 *  responsibilities Array con tus responsabilidades concretas.
 *  mechanics       Array con las mecánicas o sistemas del proyecto.
 *  cover           Ruta a la portada (idealmente 1600×900).
 *  coverAlt        Texto alternativo de la portada.
 *  gallery         Array de { src, alt } para la galería (opcional).
 *  galleryNote     Nota bajo el título de la galería (opcional).
 *  videos          Array de { title, embedUrl } con URLs embebibles (opcional).
 *  links.repo      URL del repositorio. Vacío = enlace pendiente.
 *  links.play      URL para jugar o descargar. Vacía = enlace pendiente.
 *  accent          Color de acento de la tarjeta en formato HEX.
 *  provisional     true → muestra la etiqueta "Provisional" en la tarjeta.
 * ============================================================================
 */

export const projects = [
  {
    id: "subway-extraction-line-1-relic",
    title: "Subway Extraction: Line 1 — Relic",
    summary:
      "Shooter de extracción en primera persona en Unreal Engine 5.7: zombis, gas tóxico y una línea de metro abandonada.",
    description: [
      "Subway Extraction: Line 1 — Relic es un shooter de extracción en primera persona desarrollado en Unreal Engine 5.7 con C++. La acción transcurre en una línea de metro abandonada, donde el jugador debe avanzar, sobrevivir a los enemigos y completar la extracción.",
      "El proyecto incluye enemigos con comportamiento propio (común, rápido, tanque y mutante), árboles de comportamiento, daño y vida, botiquines, zonas de gas tóxico con máscara antigás, interacción con palancas, pantalla de game over y condición de victoria.",
      "Mi trabajo se centró en la IA y las variantes de enemigos, el sistema de daño y vida, las zonas de peligro y la máscara de gas, los botiquines, la interfaz de game over, el disparador de victoria y la construcción y el bloqueo de la escena.",
    ],
    engine: "Unreal Engine",
    genre: "Shooter de extracción · Zombis",
    year: "2026",
    status: "Proyecto final",
    role: "Programador de gameplay e IA",
    team: "Proyecto colaborativo · repositorio de wassup-999",
    technologies: ["Unreal Engine 5.7", "C++", "Blueprints", "Behavior Trees", "UMG", "Git"],
    responsibilities: [
      "IA de enemigos con Behavior Trees: común, rápido, tanque y mutante.",
      "Sistema de daño, vida del jugador y botiquines.",
      "Zonas de gas tóxico y recogida/uso de la máscara antigás.",
      "Pantalla de Game Over, fundido rojo y retorno al menú.",
      "Disparador de victoria, interacción con palancas y bloqueo de la escena.",
      "Ajustes de animación y comportamiento de los enemigos.",
    ],
    mechanics: [
      "Combate en primera persona contra oleadas de zombis.",
      "Variantes de enemigo con velocidades, resistencia y ataques distintos.",
      "Gas tóxico que obliga a encontrar y equipar una máscara.",
      "Botiquines para recuperar vida y gestionar el riesgo.",
      "Extracción: activar el objetivo y sobrevivir para ganar.",
      "Game over con fundido rojo y vuelta al menú.",
    ],
    cover: "assets/images/projects/subway-extraction/cover.jpg",
    coverAlt: "Portada pixel art de Subway Extraction con un tren, un superviviente con máscara de gas y zombis",
    gallery: [],
    videos: [],
    links: {
      repo: "https://github.com/wassup-999/SUBWAY_EXTRACTION_LINE_1_RELIC",
      play: "",
    },
    accent: "#ff5b5b",
    provisional: false,
  },

  {
    id: "valey-trip",
    title: "Valey Trip",
    summary:
      "Paseo en primera persona por una aldea medieval en Unity 6.3: ciclo día/noche, VFX, postprocesado y menús con UI Toolkit.",
    description: [
      "Valey Trip es un proyecto de exploración en primera persona ambientado en una aldea medieval, desarrollado en Unity 6.3 (6000.3.25f1) con C# y URP.",
      "El escenario combina edificios, vegetación, agua y un ciclo de día/noche con iluminación y VFX. Incluye un menú principal con panorama 360º, opciones de resolución y sensibilidad, y un menú de pausa integrado con UI Toolkit.",
      "Mi trabajo incluyó la construcción y organización de la aldea, el controlador en primera persona, el ciclo día/noche, la iluminación, los sistemas de VFX, el postprocesado y los menús de UI Toolkit con guardado de ajustes en PlayerPrefs.",
    ],
    engine: "Unity",
    genre: "Exploración 3D · Primera persona",
    year: "2026",
    status: "Proyecto final",
    role: "Programador y diseñador de nivel",
    team: "Proyecto académico · repositorio de wassup-999",
    technologies: ["Unity 6.3", "C#", "URP", "UI Toolkit", "VFX Graph", "Git"],
    responsibilities: [
      "Construcción y organización de la aldea medieval y sus escenas.",
      "Controlador en primera persona y recorrido por el escenario.",
      "Ciclo de día/noche, iluminación y ajustes de postprocesado.",
      "Sistemas de partículas y VFX ambientales.",
      "Menú principal y menú de pausa con UI Toolkit.",
      "Opciones de resolución y sensibilidad guardadas en PlayerPrefs.",
    ],
    mechanics: [
      "Recorrido libre en primera persona por una aldea medieval.",
      "Ciclo día/noche con cambios de iluminación.",
      "Efectos ambientales como luciérnagas, humo, hojas y viento.",
      "Menú principal con panorama 360º y cámara en movimiento.",
      "Pausa, opciones y persistencia de ajustes con PlayerPrefs.",
    ],
    cover: "assets/images/projects/valey-trip/cover.jpg",
    coverAlt: "Vista general de la aldea medieval de Valey Trip con casas, puente y río",
    gallery: [
      {
        src: "assets/images/projects/valey-trip/gallery-01.jpg",
        alt: "Vista nocturna de la aldea de Valey Trip con el estanque y las casas iluminadas",
      },
      {
        src: "assets/images/projects/valey-trip/gallery-02.jpg",
        alt: "Calle nocturna de Valey Trip con farolas, pozo y casas iluminadas",
      },
    ],
    galleryNote: "Capturas del proyecto en Unity.",
    videos: [],
    links: {
      repo: "https://github.com/wassup-999/Valey_Trip",
      play: "",
    },
    accent: "#58c9ff",
    provisional: false,
  },

  {
    id: "microbe-ops",
    title: "Microbe OPS",
    summary:
      "Estrategia por turnos 2D en Unity 6: glóbulos blancos contra bacterias, modo online autoritativo y UI Toolkit.",
    description: [
      "Microbe OPS es un juego 2D de estrategia por turnos con temática biológica, desarrollado en Unity 6 (6000.3.23f1). Glóbulos blancos y bacterias se enfrentan en un tablero de 12×6; cada jugador esconde cinco organismos y un dado de 9 caras decide la acción de cada turno.",
      "El proyecto incluye modos contra la IA, local y online 1 contra 1. En el modo online la partida se resuelve con autoridad en el servidor mediante un módulo de Unity Cloud Code: el dado, los turnos, el reloj y el tablero rival los controla el servidor para evitar trampas.",
      "Mi participación se centró en el modo online, la pantalla «Cómo jugar» con UI Toolkit, el despliegue del módulo en Unity Gaming Services con integración continua, y en la corrección de errores y ajustes de las reglas del núcleo y del gameplay.",
    ],
    engine: "Unity",
    genre: "Estrategia por turnos 2D",
    year: "2026",
    status: "En desarrollo",
    role: "Programador de sistemas online y UI",
    team: "Proyecto colaborativo · repositorio de Diego27SEN",
    technologies: [
      "Unity 6",
      "C#",
      "UI Toolkit",
      "Unity Gaming Services",
      "Cloud Code",
      "GitHub Actions",
    ],
    responsibilities: [
      "Implementación del modo online 1 contra 1: cliente, lobby y sincronización de la partida.",
      "Conexión del juego con Unity Gaming Services y el módulo de Cloud Code.",
      "Pantalla «Cómo jugar» con UI Toolkit: UXML/USS, controlador y escena.",
      "Despliegue del módulo en UGS y flujo de integración continua con GitHub Actions.",
      "Corrección de errores y ajustes en las reglas del núcleo, el tablero, el dado, la IA y el Gamemanager.",
    ],
    mechanics: [
      "Tablero de 12×6 con cinco organismos ocultos por jugador.",
      "Dado de 9 caras: disparos, misil de 2×2 o reubicación con curación.",
      "Turnos de 30 segundos y victoria al eliminar todos los organismos rivales.",
      "Modos contra IA, local y online 1 contra 1 con autoridad del servidor.",
      "Lobby online y pantalla «Cómo jugar» construidos con UI Toolkit.",
    ],
    cover: "assets/images/projects/microbe-ops/cover.jpg",
    coverAlt: "Portada pixel art de Microbe OPS con un glóbulo blanco y una bacteria enfrentados",
    gallery: [
      {
        src: "assets/images/projects/microbe-ops/gallery-01.jpg",
        alt: "Fondo de batalla del tablero de Microbe OPS",
      },
      {
        src: "assets/images/projects/microbe-ops/gallery-02.jpg",
        alt: "Pantalla de carga pixel art con glóbulos blancos y bacterias",
      },
    ],
    galleryNote: "Arte y pantallas oficiales del repositorio del proyecto.",
    videos: [],
    links: {
      repo: "https://github.com/Diego27SEN/Microbe_OPS",
      play: "",
    },
    accent: "#5fd99a",
    provisional: false,
  },

  {
    id: "the-angels-of-the-road",
    title: "The Angels of the Road",
    summary:
      "Proyecto final 2D en Unity: avance automático, saltos sobre tablones y objetos interactivos.",
    description: [
      "The Angels of the Road —cuyo repositorio mantiene el nombre TheAngelOfTheRoad— es un proyecto final desarrollado en Unity con C#. El personaje avanza automáticamente por un escenario 2D y el jugador debe superar obstáculos con saltos, mientras los tablones y los objetos del entorno condicionan el ritmo de la partida.",
      "El repositorio incluye un menú principal, una escena de gameplay, generación de tablones, objetos arrastrables y destructibles, y una barra de despertar que reacciona al daño. Mi trabajo se centró en el movimiento y el salto del jugador, la detección de superficies, la segunda mecánica del proyecto y la organización de datos y escenas.",
      "La ficha enlaza al repositorio público para consultar el código, los scripts y los recursos del proyecto.",
    ],
    engine: "Unity",
    genre: "Plataformas 2D",
    year: "2025",
    status: "Proyecto final",
    role: "Programador de gameplay e interacción",
    team: "Proyecto final colaborativo · repositorio de sowTecsup",
    technologies: ["Unity", "C#", "URP 2D", "ScriptableObjects", "Git"],
    responsibilities: [
      "Programación del movimiento automático y del salto del jugador.",
      "Detección de tablones y superficies con BoxCastAll/Raycast para habilitar el salto.",
      "Implementación y ajuste de la segunda mecánica del proyecto.",
      "Datos del jugador configurables mediante ScriptableObjects.",
      "Gestión del GameManager y organización de escenas.",
    ],
    mechanics: [
      "Avance automático del personaje en un escenario 2D.",
      "Salto activado al detectar tablones con BoxCastAll.",
      "Generación de tablones con el ratón a través del GameManager.",
      "Barra de despertar que disminuye al recibir daño.",
      "Datos de jugador configurables con ScriptableObjects.",
    ],
    cover: "assets/images/projects/the-angels-of-the-road/cover.webp",
    coverAlt: "Portada de The Angels of the Road con arte oficial del proyecto",
    gallery: [
      {
        src: "assets/images/projects/the-angels-of-the-road/gallery-01.webp",
        alt: "Arte promocional pixel art de The Angels of the Road",
      },
      {
        src: "assets/images/projects/the-angels-of-the-road/gallery-02.webp",
        alt: "Detalle del arte oficial de The Angels of the Road",
      },
    ],
    galleryNote: "Arte oficial del repositorio del proyecto; no son capturas de gameplay.",
    videos: [],
    links: {
      repo: "https://github.com/sowTecsup/TheAngelOfTheRoad",
      play: "",
    },
    accent: "#45e0c8",
    provisional: false,
  },

  {
    id: "ecos-de-tinta",
    title: "Ecos de Tinta",
    summary:
      "Juego de acción beat 'em up en Unity 6 con combate, enemigos y cámara Cinemachine.",
    description: [
      "Ecos de Tinta es un juego de acción 2D/2.5D desarrollado en Unity 6 con C#. La propuesta combina combate cuerpo a cuerpo, enemigos y escenarios con una dirección artística inspirada en la tinta.",
      "El proyecto utiliza Cinemachine para la cámara, el Input System para los controles y URP para el renderizado. Incluye sistemas de combate, enemigos, habilidades y gestión de escenas, desarrollados por el equipo del proyecto.",
      "Mi participación se centró en el controlador de movimiento del jugador, la cámara beat 'em up y la organización de escenas y scripts. Esta ficha separa esas aportaciones del resto de sistemas del juego para no atribuirme trabajo que no realicé.",
    ],
    engine: "Unity",
    genre: "Beat 'em up 2.5D",
    year: "2026",
    status: "En desarrollo",
    role: "Programador de movimiento y cámara",
    team: "Proyecto colaborativo · repositorio de HaxBv",
    technologies: ["Unity 6", "C#", "Cinemachine", "Input System", "URP", "Git"],
    responsibilities: [
      "Programación del controlador de movimiento del jugador.",
      "Implementación de la cámara beat 'em up con Cinemachine.",
      "Organización de escenas y estructura de scripts.",
      "Colaboración en la escena principal del proyecto.",
    ],
    mechanics: [
      "Movimiento con CharacterController: desplazamiento, salto, gravedad y sprint.",
      "Cámara beat 'em up con seguimiento, bloqueo de ejes y límites de nivel.",
      "Entrada mediante el Input System de Unity.",
      "Orientación visual del personaje y eventos de velocidad y salto para animación.",
    ],
    cover: "assets/images/projects/ecos-de-tinta/cover.webp",
    coverAlt: "Portada de Ecos de Tinta con el logotipo y arte oficial del proyecto",
    gallery: [
      {
        src: "assets/images/projects/ecos-de-tinta/gallery-01.webp",
        alt: "Escenario oficial de Ecos de Tinta",
      },
      {
        src: "assets/images/projects/ecos-de-tinta/gallery-02.webp",
        alt: "Selección de personajes del arte oficial de Ecos de Tinta",
      },
    ],
    galleryNote: "Arte oficial del repositorio del proyecto; no son capturas de gameplay.",
    videos: [],
    links: {
      repo: "https://github.com/HaxBv/EcosDeTinta",
      play: "",
    },
    accent: "#f08bd4",
    provisional: false,
  },
];

/** Devuelve un proyecto por su id o null si no existe. */
export function getProjectById(id) {
  return projects.find((project) => project.id === id) ?? null;
}
