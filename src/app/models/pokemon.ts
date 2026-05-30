export class Pokemon {

  // Identificador único numérico del Pokémon en la Pokédex
  id: number = 0;

  // Nombre del Pokémon en minúsculas (ej: "ditto")
  name: string = '';

  // Altura del Pokémon en decímetros (dm)
  height: number = 0;

  // Peso del Pokémon en hectogramos (hg). Dividir por 10 para obtener kg.
  weight: number = 0;

  // Experiencia base otorgada al derrotarlo
  base_experience: number = 0;

  // Estadísticas base del Pokémon (HP, ataque, defensa, etc.)
  stats: StatEntry[] = [];

  // Tipos del Pokémon (ej: normal, fuego, agua). Cada tipo ocupa un "slot"
  types: TypeEntry[] = [];

  // Lista de habilidades que puede tener el Pokémon
  abilities: AbilitySlot[] = [];

  // Índices del Pokémon en diferentes juegos (número de identificación por versión)
  game_indices: GameIndex[] = [];

  // Indica si esta es la forma predeterminada del Pokémon (true) o una variante (false)
  is_default: boolean = true;

  // Objeto con todas las URL de los sprites (imágenes) del Pokémon en distintas generaciones y variantes
  sprites: Sprites = {
    back_default: null,
    back_female: null,
    back_shiny: null,
    back_shiny_female: null,
    front_default: null,
    front_female: null,
    front_shiny: null,
    front_shiny_female: null,
    other: {
      dream_world: { front_default: null, front_female: null },
      home: { front_default: null, front_female: null, front_shiny: null, front_shiny_female: null },
      "official-artwork": { front_default: null, front_shiny: null },
      showdown: {
        back_default: null, back_female: null, back_shiny: null, back_shiny_female: null,
        front_default: null, front_female: null, front_shiny: null, front_shiny_female: null
      }
    }
  };;

}

// ==================== Interfaces para estructuras anidadas ====================

/** Representa una habilidad con su nivel de ocultamiento y posición */
interface AbilitySlot {
  ability: Ability;      // Objeto con nombre y URL de la habilidad
  is_hidden: boolean;    // true si es habilidad oculta, false si es normal
  slot: number;          // Posición de la habilidad (1, 2, 3...)
}

/** Información básica de una habilidad */
interface Ability {
  name: string;   // Nombre de la habilidad (ej: "limber")
  url: string;    // URL con detalles en la API
}

/** Gritos del Pokémon (sonidos) */
interface Cries {
  latest: string;  // URL del grito más reciente
  legacy: string;  // URL del grito de versiones antiguas
}

/** Forma del Pokémon */
interface Form {
  name: string;  // Nombre de la forma (ej: "ditto")
  url: string;   // URL con detalles de la forma
}

/** Índice de juego: relación entre número interno y versión */
interface GameIndex {
  game_index: number;   // Número que identifica al Pokémon en esa versión
  version: Version;     // Versión del juego (nombre y URL)
}

/** Versión de un juego Pokémon */
interface Version {
  name: string;  // Nombre de la versión (ej: "red", "blue")
  url: string;   // URL con detalles de la versión
}

/** Objeto que el Pokémon puede llevar */
interface HeldItem {
  item: Item;                     // Objeto base (nombre y URL)
  version_details: VersionDetail[]; // Detalle por cada versión/juego
}

/** Objeto que puede ser llevado */
interface Item {
  name: string;  // Nombre del objeto (ej: "metal-powder")
  url: string;   // URL con detalles del objeto
}

/** Detalle del objeto por versión: rareza y versión específica */
interface VersionDetail {
  rarity: number;   // Probabilidad de que el Pokémon lleve el objeto (en porcentaje o escala)
  version: Version; // Versión del juego donde aplica
}

/** Movimiento que el Pokémon puede aprender */
interface MoveEntry {
  move: Move;                       // Datos básicos del movimiento
  version_group_details: VersionGroupDetail[]; // Cómo aprende el movimiento por grupo de versiones
}

/** Datos básicos de un movimiento */
interface Move {
  name: string;  // Nombre del movimiento (ej: "transform")
  url: string;   // URL con detalles del movimiento
}

/** Detalle de aprendizaje del movimiento en un grupo de versiones */
interface VersionGroupDetail {
  level_learned_at: number;          // Nivel en que aprende el movimiento (1 si es desde el inicio)
  move_learn_method: MoveLearnMethod; // Método de aprendizaje (nivel-up, huevo, máquina, etc.)
  order: number | null;               // Orden de aprendizaje (puede ser null)
  version_group: VersionGroup;        // Grupo de versiones donde aplica
}

/** Método de aprendizaje de un movimiento */
interface MoveLearnMethod {
  name: string;  // Nombre del método (ej: "level-up")
  url: string;   // URL con detalles del método
}

/** Grupo de versiones (conjunto de juegos) */
interface VersionGroup {
  name: string;  // Nombre del grupo (ej: "red-blue", "gold-silver")
  url: string;   // URL con detalles del grupo
}

/** Habilidad en generaciones pasadas (puede tener datos antiguos) */
interface PastAbility {
  abilities: AbilitySlot[];   // Lista de habilidades que tenía en esa generación
  generation: Generation;     // Generación a la que se refieren estos datos históricos
}

/** Generación Pokémon (I, II, III, etc.) */
interface Generation {
  name: string;  // Nombre de la generación (ej: "generation-iv")
  url: string;   // URL con detalles de la generación
}

/** Estadísticas en generaciones pasadas */
interface PastStat {
  generation: Generation;   // Generación a la que corresponden estos valores históricos
  stats: StatEntry[];       // Lista de estadísticas que tenía en esa generación
}

/** Entrada de estadística base */
interface StatEntry {
  base_stat: number;   // Valor base de la estadística
  effort: number;      // Puntos de esfuerzo (EV) que otorga al derrotarlo
  stat: Stat;          // Objeto con nombre y URL de la estadística
}

/** Estadística individual (HP, Attack, Defense, etc.) */
interface Stat {
  name: string;  // Nombre de la estadística (ej: "hp", "attack")
  url: string;   // URL con detalles de la estadística
}

/** Tipo del Pokémon */
interface TypeEntry {
  slot: number;   // Posición del tipo (1 = principal, 2 = secundario)
  type: Type;     // Objeto con nombre y URL del tipo
}

/** Tipo elemental (normal, fuego, agua, etc.) */
interface Type {
  name: string;  // Nombre del tipo (ej: "normal")
  url: string;   // URL con detalles del tipo
}

/** Sprites (imágenes) del Pokémon en distintas variantes y generaciones */
interface Sprites {
  back_default: string | null;          // Vista trasera por defecto
  back_female: string | null;           // Vista trasera femenina (si aplica)
  back_shiny: string | null;            // Vista trasera shiny
  back_shiny_female: string | null;     // Vista trasera shiny femenina
  front_default: string | null;         // Vista frontal por defecto
  front_female: string | null;          // Vista frontal femenina
  front_shiny: string | null;           // Vista frontal shiny
  front_shiny_female: string | null;    // Vista frontal shiny femenina
  other: OtherSprites;                  // Sprites de otras representaciones (dream world, home, etc.)
  versions?: Versions;                   // Sprites organizados por generación y versión
}

/** Sprites alternativos (dream world, home, official artwork, showdown) */
interface OtherSprites {
  dream_world: DreamWorld;          // Sprites de Dream World
  home: Home;                       // Sprites de Pokémon Home
  "official-artwork": OfficialArtwork; // Arte oficial
  showdown: Showdown;               // Sprites estilo Showdown
}

/** Sprites de Dream World */
interface DreamWorld {
  front_default: string | null;   // Frontal por defecto
  front_female: string | null;    // Frontal femenino (si existe)
}

/** Sprites de Pokémon Home */
interface Home {
  front_default: string | null;        // Frontal por defecto
  front_female: string | null;         // Frontal femenino
  front_shiny: string | null;          // Frontal shiny
  front_shiny_female: string | null;   // Frontal shiny femenino
}

/** Arte oficial */
interface OfficialArtwork {
  front_default: string | null;   // Arte frontal por defecto
  front_shiny: string | null;     // Arte frontal shiny
}

/** Sprites estilo Showdown (simulador de batallas) */
interface Showdown {
  back_default: string | null;          // Trasero por defecto
  back_female: string | null;           // Trasero femenino
  back_shiny: string | null;            // Trasero shiny
  back_shiny_female: string | null;     // Trasero shiny femenino
  front_default: string | null;         // Frontal por defecto
  front_female: string | null;          // Frontal femenino
  front_shiny: string | null;           // Frontal shiny
  front_shiny_female: string | null;    // Frontal shiny femenino
}

/** Sprites organizados por generación */
interface Versions {
  "generation-i": GenerationI;      // Sprites de primera generación
  "generation-ii": GenerationII;    // Segunda generación
  "generation-iii": GenerationIII;  // Tercera generación
  "generation-iv": GenerationIV;    // Cuarta generación
  "generation-v": GenerationV;      // Quinta generación
  "generation-vi": GenerationVI;    // Sexta generación
  "generation-vii": GenerationVII;  // Séptima generación
  "generation-viii": GenerationVIII; // Octava generación
  "generation-ix": GenerationIX;    // Novena generación
}

/** Sprites de primera generación (Red/Blue, Yellow) */
interface GenerationI {
  "red-blue": RedBlue;   // Juegos Red y Blue
  yellow: Yellow;        // Juego Yellow
}

/** Sprites de Red y Blue */
interface RedBlue {
  back_default: string | null;       // Trasero por defecto
  back_gray: string | null;          // Trasero en escala de grises
  back_transparent: string | null;   // Trasero transparente
  front_default: string | null;      // Frontal por defecto
  front_gray: string | null;         // Frontal en grises
  front_transparent: string | null;  // Frontal transparente
}

/** Sprites de Yellow */
interface Yellow {
  back_default: string | null;
  back_gray: string | null;
  back_transparent: string | null;
  front_default: string | null;
  front_gray: string | null;
  front_transparent: string | null;
}

/** Sprites de segunda generación (Gold, Silver, Crystal) */
interface GenerationII {
  crystal: Crystal;   // Sprites de Crystal
  gold: Gold;         // Sprites de Gold
  silver: Silver;     // Sprites de Silver
}

/** Sprites de Crystal */
interface Crystal {
  back_default: string | null;
  back_shiny: string | null;
  back_shiny_transparent: string | null;
  back_transparent: string | null;
  front_default: string | null;
  front_shiny: string | null;
  front_shiny_transparent: string | null;
  front_transparent: string | null;
}

/** Sprites de Gold */
interface Gold {
  back_default: string | null;
  back_shiny: string | null;
  front_default: string | null;
  front_shiny: string | null;
  front_transparent: string | null;
}

/** Sprites de Silver */
interface Silver {
  back_default: string | null;
  back_shiny: string | null;
  front_default: string | null;
  front_shiny: string | null;
  front_transparent: string | null;
}

/** Sprites de tercera generación (Ruby/Sapphire, Emerald, FireRed/LeafGreen) */
interface GenerationIII {
  emerald: Emerald;               // Sprites de Emerald
  "firered-leafgreen": FireredLeafgreen; // FireRed y LeafGreen
  "ruby-sapphire": RubySapphire;  // Ruby y Sapphire
}

/** Sprites de Emerald */
interface Emerald {
  front_default: string | null;
  front_shiny: string | null;
}

/** Sprites de FireRed y LeafGreen */
interface FireredLeafgreen {
  back_default: string | null;
  back_shiny: string | null;
  front_default: string | null;
  front_shiny: string | null;
}

/** Sprites de Ruby y Sapphire */
interface RubySapphire {
  back_default: string | null;
  back_shiny: string | null;
  front_default: string | null;
  front_shiny: string | null;
}

/** Sprites de cuarta generación (Diamond/Pearl, Platinum, HeartGold/SoulSilver) */
interface GenerationIV {
  "diamond-pearl": DiamondPearl;           // Diamond y Pearl
  "heartgold-soulsilver": HeartgoldSoulsilver; // HeartGold y SoulSilver
  platinum: Platinum;                      // Platinum
}

/** Sprites de Diamond y Pearl */
interface DiamondPearl {
  back_default: string | null;
  back_female: string | null;
  back_shiny: string | null;
  back_shiny_female: string | null;
  front_default: string | null;
  front_female: string | null;
  front_shiny: string | null;
  front_shiny_female: string | null;
}

/** Sprites de HeartGold y SoulSilver */
interface HeartgoldSoulsilver {
  back_default: string | null;
  back_female: string | null;
  back_shiny: string | null;
  back_shiny_female: string | null;
  front_default: string | null;
  front_female: string | null;
  front_shiny: string | null;
  front_shiny_female: string | null;
}

/** Sprites de Platinum */
interface Platinum {
  back_default: string | null;
  back_female: string | null;
  back_shiny: string | null;
  back_shiny_female: string | null;
  front_default: string | null;
  front_female: string | null;
  front_shiny: string | null;
  front_shiny_female: string | null;
}

/** Sprites de quinta generación (Black/White) */
interface GenerationV {
  "black-white": BlackWhite; // Sprites de Black y White
}

/** Sprites de Black y White (incluye versiones animadas) */
interface BlackWhite {
  animated: Animated;   // Sprites animados en GIF
  back_default: string | null;
  back_female: string | null;
  back_shiny: string | null;
  back_shiny_female: string | null;
  front_default: string | null;
  front_female: string | null;
  front_shiny: string | null;
  front_shiny_female: string | null;
}

/** Sprites animados de quinta generación */
interface Animated {
  back_default: string | null;
  back_female: string | null;
  back_shiny: string | null;
  back_shiny_female: string | null;
  front_default: string | null;
  front_female: string | null;
  front_shiny: string | null;
  front_shiny_female: string | null;
}

/** Sprites de sexta generación (X/Y, Omega Ruby/Alpha Sapphire) */
interface GenerationVI {
  "omegaruby-alphasapphire": OmegarubyAlphasapphire; // Omega Ruby y Alpha Sapphire
  "x-y": XY; // X e Y
}

/** Sprites de Omega Ruby y Alpha Sapphire */
interface OmegarubyAlphasapphire {
  front_default: string | null;
  front_female: string | null;
  front_shiny: string | null;
  front_shiny_female: string | null;
}

/** Sprites de X e Y */
interface XY {
  front_default: string | null;
  front_female: string | null;
  front_shiny: string | null;
  front_shiny_female: string | null;
}

/** Sprites de séptima generación (Sun/Moon, Ultra Sun/Ultra Moon, icons) */
interface GenerationVII {
  icons: Icons;                       // Íconos pequeños
  "ultra-sun-ultra-moon": UltraSunUltraMoon; // Ultra Sun y Ultra Moon
}

/** Íconos pequeños del Pokémon */
interface Icons {
  front_default: string | null;
  front_female: string | null;
}

/** Sprites de Ultra Sun y Ultra Moon */
interface UltraSunUltraMoon {
  front_default: string | null;
  front_female: string | null;
  front_shiny: string | null;
  front_shiny_female: string | null;
}

/** Sprites de octava generación (Brilliant Diamond/Shining Pearl, icons) */
interface GenerationVIII {
  "brilliant-diamond-shining-pearl": BrilliantDiamondShiningPearl; // BD/SP
  icons: Icons; // Íconos pequeños de octava generación
}

/** Sprites de Brilliant Diamond y Shining Pearl */
interface BrilliantDiamondShiningPearl {
  front_default: string | null;
  front_female: string | null;
}

/** Sprites de novena generación (Scarlet/Violet) */
interface GenerationIX {
  "scarlet-violet": ScarletViolet; // Scarlet y Violet
}

/** Sprites de Scarlet y Violet */
interface ScarletViolet {
  front_default: string | null;
  front_female: string | null;
}
