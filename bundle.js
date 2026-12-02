/* AROCENA A LA MESA — Bundle autogenerado (compatible con file:// y HTTP) */
(function () {
  'use strict';

// --- js/data/editions.js ---
/**
 * AROCENA A LA MESA — Catálogo de Ediciones y Menús de Degustación (v2.1)
 * Compatible con tablas `editions` y `menu_items` de Supabase.
 * Cada uno de los 35 platillos y bebidas cuenta con fotografía propia sin repeticiones,
 * y redacción en español natural, elegante y claro.
 */

const COURSE_TYPES = [
  'Entradas',
  'Platos principales',
  'Postres',
  'Bebidas y coctelería',
  'Maridajes',
];

const EDITION_CATEGORIES = [
  'Todas',
  'Arte',
  'Temporada',
  'Chefs invitados',
  'Exposiciones',
];

const STATUS_LABELS = {
  conceptual: 'Conceptual',
  proxima: 'Próxima',
  disponible: 'Piloto · Simulación',
  finalizada: 'Finalizada',
};

const EDITIONS = [
  {
    id: 'ed-02-contemporaneo',
    slug: 'arte-contemporaneo-experiencia-sensorial',
    editionNumber: 'ED·01',
    title: 'Arte contemporáneo: experiencia sensorial',
    subtitle: 'Colores vibrantes, texturas contrastantes y creación en mesa',
    category: 'Arte',
    status: 'disponible',
    layoutSpan: 'hero-wide',
    accentColor: '#8B263B',
    surfaceTint: '#251418',
    artisticTheme: 'Arte contemporáneo y participación',
    shortDescription:
      'Cinco tiempos creativos que acercan al invitado al proceso artístico, cerrando con la actividad para diseñar tu propio postre.',
    story:
      'Inspirada en el arte contemporáneo donde el público forma parte de la obra, esta cena piloto reúne cinco tiempos llenos de contrastes de color, temperatura y textura. Al final, cada invitado diseña su propio postre en la mesa.',
    artisticInspiration:
      'Arte contemporáneo, formas geométricas, colores naturales y creación participativa.',
    chefLabel: 'Perfil demostrativo 01',
    chefNote: 'Perfil demostrativo de referencia hasta confirmación oficial',
    eventDate: 'Piloto por confirmar',
    eventSchedule: '20:00 h · 2 h 30 min aprox.',
    accessInfo: 'Espacio cultural autorizado por definir con el museo',
    priceMxn: 2100,
    coursesCount: 5,
    maxCapacity: 28,
    hasDessertActivity: true,
    dessertActivityContext:
      'El último tiempo se convierte en un espacio creativo: combina sabores, colores y texturas sobre tu propio plato.',
    image: 'assets/images/edition-contemporaneo.jpg',
    includes: [
      'Menú de 5 tiempos diseñado exclusivamente para esta edición',
      'Actividad interactiva en mesa: «Crea tu propia obra»',
      'Bebida botánica de bienvenida',
      'Ficha impresa de la edición con notas de arte y cocina',
    ],
    menu: [
      {
        id: 'con-e1',
        course: 'Entradas',
        name: 'Trazos de Betabel, Hibisco y Carbón Vegetal',
        artisticTag: 'Expresionismo Abstracto',
        priceLabel: 'Incluido en el menú',
        ingredients:
          'Betabel curado en jamaica, crujiente geométrico de carbón vegetal, aceite de oliva verde y brotes frescos.',
        story:
          'Una pincelada borgoña de jamaica cruza el plato de piedra natural para combinar el color intenso del betabel con notas frescas y terrosas.',
        pairingNote: 'Espumoso seco o agua tónica con cáscara de toronja.',
        chefCredit: 'Perfil demostrativo 01 · Cocina de autor',
        image: 'assets/images/edition-contemporaneo.jpg',
      },
      {
        id: 'con-p1',
        course: 'Platos principales',
        name: 'Arquitectura de Robalo, Azafrán y Poro Tatemado',
        artisticTag: 'Escultura Minimalista',
        priceLabel: 'Incluido en el menú',
        ingredients:
          'Pesca sellada con piel crujiente, poro asado al carbón, salsa suave de azafrán y aceite de hierbas.',
        story:
          'Formas limpias y contrastes suaves inspirados en la sencillez de la escultura moderna.',
        pairingNote: 'Chardonnay fresco o té blanco frío con cítricos.',
        chefCredit: 'Perfil demostrativo 01 · Cocina de autor',
        image: 'assets/images/edition-exposiciones.jpg',
      },
      {
        id: 'con-po1',
        course: 'Postres',
        name: 'Lienzo Abierto · Crea tu Propia Obra',
        artisticTag: 'Arte Participativo',
        priceLabel: 'Incluido en el menú',
        ingredients:
          'Base artesanal elegida en mesa, frutas de temporada, salsas naturales, flores comestibles y crocantes.',
        story:
          'Cada comensal decora su propio postre, jugando con colores, formas y combinaciones de sabor.',
        pairingNote: 'Espresso suave o licor herbal ligero.',
        chefCredit: 'Perfil demostrativo 02 · Repostería creativa',
        image: 'assets/images/chef-demo-2.jpg',
      },
      {
        id: 'con-b1',
        course: 'Bebidas y coctelería',
        name: 'Monocromo Borgoña (Sotol / Sin alcohol)',
        artisticTag: 'Estudio de Color',
        priceLabel: '$210 MXN · Opcional',
        ingredients:
          'Infusión fría de jamaica, zarzamora asada, pimienta rosa y romero ahumado; opción con sotol artesanal.',
        story:
          'Retoma el tono borgoña de la marca en una bebida fresca, aromática y equilibrada.',
        pairingNote: 'Servido en copa fría durante la bienvenida.',
        chefCredit: 'Barra conceptual · Edición piloto',
        image: 'assets/images/dish-cocktail.jpg',
      },
      {
        id: 'con-m1',
        course: 'Maridajes',
        name: 'Maridaje Sensorial Botánico y Vinícola',
        artisticTag: 'Selección de Bebidas',
        priceLabel: '$720 MXN · 4 tiempos',
        ingredients:
          'Vinos mexicanos y bebidas botánicas elegidas para acompañar cada tiempo del menú.',
        story:
          'Una selección pensada para realzar los sabores y aromas de cada platillo.',
        pairingNote: 'Disponible en versión 100 % sin alcohol.',
        chefCredit: 'Selección de bebidas demostrativa',
        image: 'assets/images/menu/con-maridaje.jpg',
      },
    ],
  },
  {
    id: 'ed-01-renacimiento',
    slug: 'una-noche-en-el-renacimiento',
    editionNumber: 'ED·02',
    title: 'Una noche en el Renacimiento',
    subtitle: 'Luz, sombra, higos rostizados y sabores clásicos en cuatro actos',
    category: 'Arte',
    status: 'proxima',
    layoutSpan: 'tall',
    accentColor: '#6E2231',
    surfaceTint: '#1F1517',
    artisticTheme: 'Claroscuro y bodegones clásicos',
    shortDescription:
      'Contrastes de luz y sombra, reducciones de vino tinto y bodegones reinterpretados con ingredientes del norte de México.',
    story:
      'Una velada inspirada en los grandes bodegones europeos de los siglos XVI y XVII. Higos en miel de mezquite, vino tinto de Coahuila y vajilla oscura dan vida a cuatro tiempos llenos de calidez.',
    artisticInspiration:
      'Bodegones europeos, pintura renacentista y el contraste de luz y sombra en la colección del museo.',
    chefLabel: null,
    chefNote: 'Diseño de la experiencia gastronómica en convocatoria con talento local',
    eventDate: 'Otoño 2026 (Tentativa)',
    eventSchedule: '19:30 h · Recorrido previo sujeto a autorización',
    accessInfo: 'Área de convivencia autorizada (separada de salas de obra)',
    priceMxn: 1850,
    coursesCount: 4,
    maxCapacity: 32,
    hasDessertActivity: false,
    image: 'assets/images/edition-renacimiento.jpg',
    includes: [
      'Recorrido guiado previo en área de exhibición independiente',
      'Menú de 4 tiempos diseñado exclusivamente para esta edición',
      'Copa de bienvenida y cuadernillo impreso de la cena',
    ],
    menu: [
      {
        id: 'ren-e1',
        course: 'Entradas',
        name: 'Bodegón de Higo Negro y Burrata Ahumada',
        artisticTag: 'Claroscuro',
        priceLabel: 'Incluido en el menú',
        ingredients:
          'Higos en miel de mezquite lagunero, queso cremoso artesanal, aceite de hierbas y pan tostado.',
        story:
          'Combina el dulzor profundo del higo con la suavidad del queso y notas ligeramente tostadas.',
        pairingNote: 'Chenin Blanc seco con paso suave por barrica.',
        chefCredit: 'Propuesta demostrativa · Ed. 02',
        image: 'assets/images/menu/ren-entrada.jpg',
      },
      {
        id: 'ren-p1',
        course: 'Platos principales',
        name: 'Pato en Reducción Borgoña y Chalote Dorado',
        artisticTag: 'Pintura al Óleo',
        priceLabel: 'Incluido en el menú',
        ingredients:
          'Pechuga de pato sellada, salsa de vino tinto coahuilense y ciruela pasa, puré de coliflor tostada y chalote.',
        story:
          'El color profundo del vino sobre cerámica mate recuerda los tonos intensos de la pintura renacentista.',
        pairingNote: 'Cabernet Sauvignon o Syrah del Valle de Parras.',
        chefCredit: 'Propuesta demostrativa · Ed. 02',
        image: 'assets/images/edition-renacimiento.jpg',
      },
      {
        id: 'ren-po1',
        course: 'Postres',
        name: 'Pera Especiada al Vino y Oro Comestible',
        artisticTag: 'Proporción Clásica',
        priceLabel: 'Incluido en el menú',
        ingredients:
          'Pera cocida lentamente en vino tinto y cardamomo, base especiada de cacao, granada fresca y detalle dorado.',
        story:
          'Un cierre aromático y elegante inspirado en los detalles dorados de los retablos históricos.',
        pairingNote: 'Vino dulce o infusión caliente de especias.',
        chefCredit: 'Propuesta demostrativa · Ed. 02',
        image: 'assets/images/menu/ren-postre.jpg',
      },
      {
        id: 'ren-b1',
        course: 'Bebidas y coctelería',
        name: 'Elixir de Granada y Romero Ahumado',
        artisticTag: 'Notas Botánicas',
        priceLabel: '$220 MXN · Opcional',
        ingredients:
          'Destilado de agave, jugo reducido de granada, cítricos deshidratados y aroma de romero fresco.',
        story:
          'Una bebida intensa de color rojo profundo con aromas herbales pensada para abrir la noche.',
        pairingNote: 'Ideal como aperitivo antes de pasar a la mesa.',
        chefCredit: 'Barra conceptual · Ed. 02',
        image: 'assets/images/menu/ren-bebida.jpg',
      },
      {
        id: 'ren-m1',
        course: 'Maridajes',
        name: 'Secuencia Coahuila & Mediterráneo',
        artisticTag: 'Selección de Vinos',
        priceLabel: '$650 MXN · Maridaje completo',
        ingredients:
          'Tres copas seleccionadas (blanco seco, tinto reserva de Parras y vino de postre) con notas de cata.',
        story:
          'Un puente entre los viñedos de Coahuila y la tradición vinícola del Mediterráneo.',
        pairingNote: 'Disponible también en maridaje sin alcohol.',
        chefCredit: 'Sommelier por confirmar',
        image: 'assets/images/menu/ren-maridaje.jpg',
      },
    ],
  },
  {
    id: 'ed-03-mexico',
    slug: 'mexico-arte-y-tradicion',
    editionNumber: 'ED·03',
    title: 'México: arte y tradición',
    subtitle: 'Maíz nativo, mole negro y cocina de La Laguna',
    category: 'Chefs invitados',
    status: 'conceptual',
    layoutSpan: 'tall',
    accentColor: '#B85A28',
    surfaceTint: '#231812',
    artisticTheme: 'Patrimonio y cocina regional',
    shortDescription:
      'Técnicas tradicionales, cerámica artesanal y cocina actual a cargo de chefs invitados de la Comarca Lagunera.',
    story:
      'Un encuentro entre el arte popular mexicano y la cocina regional: maíz criollo, moles de cocción lenta y sabores del semidesierto presentados por talento culinario de La Laguna.',
    artisticInspiration:
      'Arte popular mexicano, cerámica tradicional, textiles geométricos y colores del norte de México.',
    chefLabel: 'Perfil demostrativo 03',
    chefNote: 'Ejemplo ilustrativo para colaboraciones con chefs laguneros',
    eventDate: null,
    eventSchedule: null,
    accessInfo: null,
    priceMxn: null,
    coursesCount: 4,
    maxCapacity: 36,
    hasDessertActivity: false,
    image: 'assets/images/edition-mexico.jpg',
    includes: [
      'Menú de 4 tiempos firmado por talento invitado de La Laguna',
      'Charla breve sobre los ingredientes y la inspiración artística',
      'Presentación en cerámica artesanal mexicana',
    ],
    menu: [
      {
        id: 'mex-e1',
        course: 'Entradas',
        name: 'Tetela de Maíz Azul y Queso Añejo',
        artisticTag: 'Herencia del Maíz',
        priceLabel: 'Incluido en el menú',
        ingredients:
          'Maíz criollo nixtamalizado, frijol con hoja santa, queso madurado de la región y toque de limón.',
        story:
          'Un homenaje a las formas geométricas del arte popular mexicano a través del maíz.',
        pairingNote: 'Sotol blanco artesanal servido solo.',
        chefCredit: 'Perfil demostrativo 03 · Cocina de raíz',
        image: 'assets/images/menu/mex-entrada.jpg',
      },
      {
        id: 'mex-p1',
        course: 'Platos principales',
        name: 'Costilla en Mole Negro y Cempasúchil',
        artisticTag: 'Tradición y Fuego Lento',
        priceLabel: 'Incluido en el menú',
        ingredients:
          'Costilla braseada 14 horas, mole negro tradicional con cacao tostado, crujiente de maíz azul y flor de cempasúchil.',
        story:
          'Profundo y aromático, celebra el tiempo y la dedicación de las cocinas mexicanas.',
        pairingNote: 'Vino tinto con cuerpo de Coahuila.',
        chefCredit: 'Perfil demostrativo 03 · Cocina de raíz',
        image: 'assets/images/edition-mexico.jpg',
      },
      {
        id: 'mex-po1',
        course: 'Postres',
        name: 'Cremoso de Pinole, Nuez Pecana y Aguamiel',
        artisticTag: 'Sabores del Norte',
        priceLabel: 'Incluido en el menú',
        ingredients:
          'Mousse de maíz tostado y cacao, glaseado oscuro brillante, nuez pecana lagunera y miel de maguey.',
        story:
          'Reúne aromas tradicionales de la Comarca Lagunera en un postre cálido y reconfortante.',
        pairingNote: 'Café de olla claro o licor de nuez.',
        chefCredit: 'Perfil demostrativo 03 · Cocina de raíz',
        image: 'assets/images/menu/mex-postre.jpg',
      },
      {
        id: 'mex-b1',
        course: 'Bebidas y coctelería',
        name: 'Bruma de Sotol y Tuna Roja',
        artisticTag: 'Paisaje del Norte',
        priceLabel: 'Por definir',
        ingredients:
          'Sotol artesanal, esencia ligera de fruta regional, limón real y hierbabuena fresca.',
        story:
          'Una copa limpia y aromática inspirada en los sabores frescos del norte.',
        pairingNote: 'Disponible en versión sin alcohol.',
        chefCredit: 'Barra invitada · Demostrativo',
        image: 'assets/images/menu/mex-bebida.jpg',
      },
      {
        id: 'mex-m1',
        course: 'Maridajes',
        name: 'Ruta Líquida del Norte de México',
        artisticTag: 'Productores Regionales',
        priceLabel: 'Por definir',
        ingredients:
          'Selección de vinos de Coahuila, destilados regionales y aguas frescas gastronómicas.',
        story:
          'Un recorrido por bodegas y productores locales que acompaña cada tiempo.',
        pairingNote: 'Sujeto a permisos de alimentos y bebidas.',
        chefCredit: 'Selección de bebidas demostrativa',
        image: 'assets/images/menu/mex-maridaje.jpg',
      },
    ],
  },
  {
    id: 'ed-04-impresionismo',
    slug: 'sabores-del-impresionismo',
    editionNumber: 'ED·04',
    title: 'Sabores del Impresionismo',
    subtitle: 'Luz suave, notas cítricas y jardín de flores comestibles',
    category: 'Arte',
    status: 'proxima',
    layoutSpan: 'wide',
    accentColor: '#78845B',
    surfaceTint: '#1D2118',
    artisticTheme: 'Impresionismo, luz y naturaleza',
    shortDescription:
      'Sabores frescos y ligeros con flores comestibles, toques cítricos y un postre participativo inspirado en jardines impresionistas.',
    story:
      'Pensada para disfrutarse al atardecer, esta edición lleva la frescura y los colores suaves del impresionismo a la mesa mediante preparaciones ligeras, hierbas aromáticas y un taller dulce floral.',
    artisticInspiration:
      'Pintura impresionista, jardines al aire libre y colores luminosos.',
    chefLabel: null,
    chefNote: 'Diseño de la experiencia gastronómica por asignar',
    eventDate: 'Primavera 2027 (Tentativa)',
    eventSchedule: '18:30 h · Atardecer',
    accessInfo: 'Espacio abierto autorizado por el museo',
    priceMxn: 1750,
    coursesCount: 4,
    maxCapacity: 30,
    hasDessertActivity: true,
    dessertActivityContext:
      'Combina frutas frescas, lavanda y flores comestibles sobre un postre ligero inspirado en los jardines impresionistas.',
    image: 'assets/images/edition-impresionismo.jpg',
    includes: [
      'Menú fresco de 4 tiempos inspirado en el impresionismo',
      'Actividad «Crea tu propia obra» en versión jardín floral',
      'Copa de bienvenida espumosa o infusión floral',
    ],
    menu: [
      {
        id: 'imp-e1',
        course: 'Entradas',
        name: 'Nenúfar de Callo de Hacha y Gelée de Cítricos',
        artisticTag: 'Luz y Agua',
        priceLabel: 'Incluido en el menú',
        ingredients:
          'Callo de hacha en láminas finas, gelatina ligera de cítricos, perlas de aceite de oliva y flores silvestres.',
        story:
          'Inspirado en los estanques y flores de la pintura impresionista, con frescura cítrica y textura delicada.',
        pairingNote: 'Sauvignon Blanc frío o té verde con jazmín.',
        chefCredit: 'Propuesta demostrativa · Ed. 04',
        image: 'assets/images/edition-impresionismo.jpg',
      },
      {
        id: 'imp-p1',
        course: 'Platos principales',
        name: 'Ave Confitada en Emulsión de Estragón',
        artisticTag: 'Jardín de Primavera',
        priceLabel: 'Incluido en el menú',
        ingredients:
          'Pechuga jugosa asada con romero y limón, salsa suave de estragón y vegetales tiernos a la parrilla.',
        story:
          'Un plato balanceado que combina técnica francesa con hierbas frescas de temporada.',
        pairingNote: 'Vino rosado seco y ligero.',
        chefCredit: 'Propuesta demostrativa · Ed. 04',
        image: 'assets/images/menu/imp-principal.jpg',
      },
      {
        id: 'imp-po1',
        course: 'Postres',
        name: 'Jardín de Pinceladas (Crea tu Propia Obra)',
        artisticTag: 'Paleta Floral',
        priceLabel: 'Incluido en el menú',
        ingredients:
          'Base ligera de repostería con crema suave, frambuesas frescas, menta y flores comestibles.',
        story:
          'Un postre luminoso donde cada invitado termina su propia composición dulce en mesa.',
        pairingNote: 'Infusión tibia de manzanilla y lavanda.',
        chefCredit: 'Propuesta demostrativa · Ed. 04',
        image: 'assets/images/menu/imp-postre.jpg',
      },
      {
        id: 'imp-b1',
        course: 'Bebidas y coctelería',
        name: 'Spritz de Flor de Saúco y Lavanda',
        artisticTag: 'Aire y Luz',
        priceLabel: '$195 MXN · Opcional',
        ingredients:
          'Cordial de flor de saúco, vino espumoso seco, rodajas de naranja y toque aromático floral.',
        story:
          'Ligero, burbujeante y fresco para acompañar el cambio de luz del atardecer.',
        pairingNote: 'Disponible en versión sin alcohol.',
        chefCredit: 'Barra conceptual · Ed. 04',
        image: 'assets/images/menu/imp-bebida.jpg',
      },
      {
        id: 'imp-m1',
        course: 'Maridajes',
        name: 'Trilogía de Blancos, Rosados y Botánicos',
        artisticTag: 'Armonía Fresca',
        priceLabel: '$590 MXN · Maridaje sugerido',
        ingredients:
          'Tres copas con notas florales, frutales y minerales seleccionadas para este menú.',
        story:
          'Acompaña la delicadeza de cada platillo sin opacarlo.',
        pairingNote: 'Incluye guía sencilla de aromas y sabores.',
        chefCredit: 'Sommelier por confirmar',
        image: 'assets/images/menu/imp-maridaje.jpg',
      },
    ],
  },
  {
    id: 'ed-05-muertos',
    slug: 'dia-de-muertos-sabores-y-memoria',
    editionNumber: 'ED·05',
    title: 'Día de Muertos: sabores y memoria',
    subtitle: 'Cacao ahumado, cempasúchil y tradición en clave actual',
    category: 'Temporada',
    status: 'conceptual',
    layoutSpan: 'standard',
    accentColor: '#CC6B24',
    surfaceTint: '#251811',
    artisticTheme: 'Tradición de Día de Muertos',
    shortDescription:
      'Una cena conmemorativa sobria y emotiva: crema de calabaza, recado negro, cacao tostado y pétalos de cempasúchil.',
    story:
      'Pensada desde el respeto y la calidez de esta fecha, la cena retoma los ingredientes más simbólicos de la ofrenda mexicana —calabaza, maíz, cacao y flor— en una experiencia íntima.',
    artisticInspiration:
      'Altares contemporáneos, iluminación cálida y símbolos tradicionales de noviembre.',
    chefLabel: null,
    chefNote: 'Formato de temporada (propuesta del museo o chef invitado)',
    eventDate: 'Noviembre (Temporada)',
    eventSchedule: null,
    accessInfo: null,
    priceMxn: 1900,
    coursesCount: 4,
    maxCapacity: 34,
    hasDessertActivity: false,
    image: 'assets/images/edition-muertos.jpg',
    includes: [
      'Menú conmemorativo de 4 tiempos',
      'Montaje de mesa inspirado en la ofrenda contemporánea',
      'Bebida tibia de bienvenida con cacao y especias',
    ],
    menu: [
      {
        id: 'mue-e1',
        course: 'Entradas',
        name: 'Crema de Calabaza de Castilla y Pepita Negra',
        artisticTag: 'Ofrenda de Otoño',
        priceLabel: 'Incluido en el menú',
        ingredients:
          'Calabaza rostizada suavemente especiada, queso desmoronado, pepitas tostadas y un toque de aceite.',
        story: 'Un comienzo cálido y aterciopelado que evoca la cocina mexicana de otoño.',
        pairingNote: 'Vino naranja o infusión especiada de guayaba.',
        chefCredit: 'Propuesta de temporada · Ed. 05',
        image: 'assets/images/menu/mue-entrada.jpg',
      },
      {
        id: 'mue-p1',
        course: 'Platos principales',
        name: 'Corte al Carbón en Recado Negro y Camote Morado',
        artisticTag: 'Humo y Memoria',
        priceLabel: 'Incluido en el menú',
        ingredients:
          'Corte sellado al carbón en láminas jugosas, salsa de recado negro suave y puré de camote morado.',
        story: 'Sabores profundos y ligeramente ahumados en homenaje a la cocina tradicional.',
        pairingNote: 'Vino tinto reserva con notas de cacao.',
        chefCredit: 'Propuesta de temporada · Ed. 05',
        image: 'assets/images/menu/mue-principal.jpg',
      },
      {
        id: 'mue-po1',
        course: 'Postres',
        name: 'Domo de Cacao Ahumado, Azahar y Cempasúchil',
        artisticTag: 'Ritual Dulce',
        priceLabel: 'Incluido en el menú',
        ingredients:
          'Ganache de chocolate mexicano 70 %, notas de pan tradicional con azahar y pétalos frescos de cempasúchil.',
        story: 'Reúne los aromas más queridos del pan de muerto y el chocolate en un postre artístico.',
        pairingNote: 'Chocolate de agua artesanal o mezcal reposado.',
        chefCredit: 'Propuesta de temporada · Ed. 05',
        image: 'assets/images/edition-muertos.jpg',
      },
      {
        id: 'mue-b1',
        course: 'Bebidas y coctelería',
        name: 'Copal Nocturno (Mezcal y Naranja Tatemada)',
        artisticTag: 'Aroma de Temporada',
        priceLabel: '$230 MXN · Opcional',
        ingredients: 'Mezcal artesanal, notas ahumadas suaves, romero fresco y piel de naranja.',
        story: 'Una copa aromática pensada para disfrutarse con calma en sobremesa.',
        pairingNote: 'Disponible en versión sin alcohol con té negro ahumado.',
        chefCredit: 'Barra conceptual · Ed. 05',
        image: 'assets/images/menu/mue-bebida.jpg',
      },
      {
        id: 'mue-m1',
        course: 'Maridajes',
        name: 'Maridaje de Otoño y Destilados Mexicanos',
        artisticTag: 'Selección de Temporada',
        priceLabel: '$640 MXN · Completo',
        ingredients: 'Vino mexicano de guarda, destilado artesanal y cierre tibio de cacao.',
        story: 'Acompaña el recorrido de la cena desde aromas ligeros hasta notas intensas.',
        pairingNote: 'Sujeto a autorizaciones del recinto.',
        chefCredit: 'Selección de bebidas demostrativa',
        image: 'assets/images/menu/mue-maridaje.jpg',
      },
    ],
  },
  {
    id: 'ed-06-navidad',
    slug: 'navidad-entre-obras',
    editionNumber: 'ED·06',
    title: 'Navidad entre obras',
    subtitle: 'Velada invernal, especias cálidas y hospitalidad cultural',
    category: 'Temporada',
    status: 'conceptual',
    layoutSpan: 'standard',
    accentColor: '#692535',
    surfaceTint: '#221418',
    artisticTheme: 'Temporada invernal y arte clásico',
    shortDescription:
      'Una celebración de fin de año distinta a lo tradicional: sabores especiados, ponche clarificado y sobremesa cultural.',
    story:
      'Una noche de invierno donde el cardamomo, el vino borgoña, la pera pochada y un ambiente tranquilo transforman las cenas decembrinas en un encuentro especial alrededor del arte.',
    artisticInspiration:
      'Arte invernal y una paleta cálida de borgoña, marfil y pistache.',
    chefLabel: null,
    chefNote: 'Diseño del museo o colaboración con chef invitado',
    eventDate: 'Diciembre (Temporada)',
    eventSchedule: null,
    accessInfo: null,
    priceMxn: null,
    coursesCount: 4,
    maxCapacity: 40,
    hasDessertActivity: false,
    image: 'assets/images/edition-navidad.jpg',
    includes: [
      'Menú de invierno de 4 tiempos',
      'Brindis conceptual de fin de año',
      'Ambientación sobria de temporada',
    ],
    menu: [
      {
        id: 'nav-e1',
        course: 'Entradas',
        name: 'Endivias Tibias, Pera Asada y Nuez Garapiñada',
        artisticTag: 'Solsticio de Invierno',
        priceLabel: 'Incluido en el menú',
        ingredients: 'Hojas frescas de temporada, vegetales crujientes, pera asada, nuez pecana y vinagreta ligera.',
        story: 'Una entrada fresca y crujiente que prepara el paladar para los sabores cálidos del menú.',
        pairingNote: 'Vino espumoso seco.',
        chefCredit: 'Propuesta de temporada · Ed. 06',
        image: 'assets/images/menu/nav-entrada.jpg',
      },
      {
        id: 'nav-p1',
        course: 'Platos principales',
        name: 'Medallón en Salsa de Ciruela y Oporto',
        artisticTag: 'Mesa Invernal',
        priceLabel: 'Incluido en el menú',
        ingredients: 'Corte tierno braseado lentamente, reducción de ciruela y oporto, y guarnición de invierno.',
        story: 'Reinterpreta los clásicos sabores navideños con precisión y elegancia.',
        pairingNote: 'Merlot o mezcla tinta de Coahuila.',
        chefCredit: 'Propuesta de temporada · Ed. 06',
        image: 'assets/images/menu/nav-principal.jpg',
      },
      {
        id: 'nav-po1',
        course: 'Postres',
        name: 'Pera al Borgoña, Cardamomo y Pistache',
        artisticTag: 'Postre de Invierno',
        priceLabel: 'Incluido en el menú',
        ingredients: 'Pera entera pochada en vino especiado, crema de cardamomo, polvo de pistache y detalle dorado.',
        story: 'Reúne los aromas y colores más cálidos del invierno en una presentación inolvidable.',
        pairingNote: 'Vino dulce o ponche clarificado.',
        chefCredit: 'Propuesta de temporada · Ed. 06',
        image: 'assets/images/edition-navidad.jpg',
      },
      {
        id: 'nav-b1',
        course: 'Bebidas y coctelería',
        name: 'Ponche Clarificado de Tejocote e Hibisco',
        artisticTag: 'Tradición Clara',
        priceLabel: 'Por definir',
        ingredients: 'Infusión cristalina de frutas de invierno, canela, piel de naranja y hielo tallado.',
        story: 'Todos los aromas del ponche tradicional mexicano en una presentación moderna y limpia.',
        pairingNote: 'Disponible con destilado o sin alcohol.',
        chefCredit: 'Barra conceptual · Ed. 06',
        image: 'assets/images/menu/nav-bebida.jpg',
      },
      {
        id: 'nav-m1',
        course: 'Maridajes',
        name: 'Selección de Brindis Invernal',
        artisticTag: 'Brindis de Fin de Año',
        priceLabel: 'Por definir',
        ingredients: 'Vino espumoso de bienvenida, tinto de guarda y copa de cierre.',
        story: 'Pensado para celebrar y conversar sin prisas al cierre del año.',
        pairingNote: 'Disponible versión sin alcohol.',
        chefCredit: 'Por definir',
        image: 'assets/images/menu/nav-maridaje.jpg',
      },
    ],
  },
  {
    id: 'ed-07-exposiciones',
    slug: 'dialogos-de-exposicion-temporal',
    editionNumber: 'ED·07',
    title: 'Diálogos de exposición temporal',
    subtitle: 'Menús únicos que nacen y concluyen con cada muestra',
    category: 'Exposiciones',
    status: 'conceptual',
    layoutSpan: 'standard',
    accentColor: '#A68A56',
    surfaceTint: '#1E1B16',
    artisticTheme: 'Exposiciones vigentes del Museo Arocena',
    shortDescription:
      'Formato adaptable en el que cada exposición temporal del museo inspira una cena irrepetible vinculada a sus obras.',
    story:
      'La programación del museo guía la cocina: el equipo del museo y chefs invitados colaboran para crear platillos temporales que existen solo mientras la exposición permanece abierta.',
    artisticInspiration:
      'Escultura, fotografía, arquitectura y exposiciones temporales del Museo Arocena.',
    chefLabel: null,
    chefNote: 'Asignado según cada exposición temporal',
    eventDate: null,
    eventSchedule: null,
    accessInfo: 'Sujeto al calendario y a espacios autorizados del museo',
    priceMxn: null,
    coursesCount: 4,
    maxCapacity: 30,
    hasDessertActivity: false,
    image: 'assets/images/edition-exposiciones.jpg',
    includes: [
      'Menú temporal creado a partir de la exposición vigente',
      'Introducción artística previa a la cena',
      'Edición única de cupo limitado',
    ],
    menu: [
      {
        id: 'exp-e1',
        course: 'Entradas',
        name: 'Volumen en Piedra: Tartar de Betabel y Ajo Negro',
        artisticTag: 'Inspiración Escultórica',
        priceLabel: 'Incluido en el menú',
        ingredients: 'Betabel rostizado, crema suave de ajo negro, brotes frescos y semillas tostadas sobre plato oscuro.',
        story: 'Un contraste de colores y texturas pensado para abrir el diálogo con la obra expuesta.',
        pairingNote: 'Vino blanco fresco.',
        chefCredit: 'Diseño de experiencia · Exposiciones',
        image: 'assets/images/menu/exp-entrada.jpg',
      },
      {
        id: 'exp-p1',
        course: 'Platos principales',
        name: 'Bronce y Arena: Pesca con Glaseado de Azafrán',
        artisticTag: 'Color y Textura',
        priceLabel: 'Incluido en el menú',
        ingredients: 'Filete de pesca sellado, caldo aromático, salsa fresca de hierbas y notas suaves de azafrán.',
        story: 'Un plato limpio y equilibrado inspirado en los tonos cálidos del bronce y la cantera.',
        pairingNote: 'Vino blanco con buena estructura.',
        chefCredit: 'Diseño de experiencia · Exposiciones',
        image: 'assets/images/menu/exp-principal.jpg',
      },
      {
        id: 'exp-po1',
        course: 'Postres',
        name: 'Monolito de Vainilla, Oliva y Caramelo Salado',
        artisticTag: 'Forma Sencilla',
        priceLabel: 'Incluido en el menú',
        ingredients: 'Cremoso de vainilla natural, galleta fina crujiente y caramelo salado artesanal.',
        story: 'Un postre sencillo en forma pero lleno de matices dulces y tostados.',
        pairingNote: 'Té tibio o café de especialidad.',
        chefCredit: 'Diseño de experiencia · Exposiciones',
        image: 'assets/images/menu/exp-postre.jpg',
      },
      {
        id: 'exp-b1',
        course: 'Bebidas y coctelería',
        name: 'Infusión de Galería',
        artisticTag: 'Bebida de Temporada',
        priceLabel: 'Por definir',
        ingredients: 'Destilado o base sin alcohol con limón fresco, menta y botánicos aromáticos sobre hielo.',
        story: 'Refrescante y herbal, diseñada para armonizar con cada exposición temporal.',
        pairingNote: 'Adaptada a la temática de cada muestra.',
        chefCredit: 'Barra conceptual',
        image: 'assets/images/menu/exp-bebida.jpg',
      },
      {
        id: 'exp-m1',
        course: 'Maridajes',
        name: 'Maridaje de Colección Temporal',
        artisticTag: 'Selección Especial',
        priceLabel: 'Por definir',
        ingredients: 'Selección cambiante de etiquetas y bebidas alineadas a la temática de la exposición.',
        story: 'Cada muestra estrena su propia selección de copas y bebidas.',
        pairingNote: 'Se anuncia con cada edición confirmada.',
        chefCredit: 'Selección de bebidas',
        image: 'assets/images/menu/exp-maridaje.jpg',
      },
    ],
  },
];

// --- js/data/chefs.js ---
/**
 * AROCENA A LA MESA — Perfiles Demostrativos de Chefs Invitados
 * Ejemplos conceptuales de colaboradores gastronómicos (sin nombres ni alianzas reales).
 */

const DEMO_CHEFS = [
  {
    id: 'chef-demo-01',
    isDemo: true,
    badge: 'Perfil demostrativo',
    name: 'Chef invitado',
    project: 'Proyecto gastronómico local · Comarca Lagunera (Ejemplo)',
    specialty: 'Cocina contemporánea de autor y creatividad en el plato',
    philosophy:
      'Combina técnicas actuales con ingredientes del norte de México para crear platillos llenos de color, textura y personalidad.',
    featuredMenus: [
      'ED·01 — Arte contemporáneo: experiencia sensorial',
      'Trazos de Betabel, Hibisco y Carbón Vegetal',
    ],
    image: 'assets/images/menu/chef-emplatado-pinzas.jpg',
  },
  {
    id: 'chef-demo-02',
    isDemo: true,
    badge: 'Perfil demostrativo',
    name: 'Chef repostero(a)',
    project: 'Taller dulce y botánico · La Laguna (Ejemplo)',
    specialty: 'Repostería creativa, flores comestibles y postres participativos',
    philosophy:
      'Convierte el postre en un momento divertido y visual, combinando frutas de temporada, salsas naturales y flores comestibles.',
    featuredMenus: [
      'Actividad «Crea tu propia obra»',
      'Domo de Cacao Ahumado, Azahar y Cempasúchil',
    ],
    image: 'assets/images/chef-demo-2.jpg',
  },
  {
    id: 'chef-demo-03',
    isDemo: true,
    badge: 'Perfil demostrativo',
    name: 'Cocina de raíz',
    project: 'Restaurante invitado · Región Lagunera (Ejemplo)',
    specialty: 'Cocina mexicana tradicional, fuego lento e ingredientes regionales',
    philosophy:
      'Celebra los maíces nativos, la nuez pecana y los sabores tradicionales de La Laguna con una presentación actual.',
    featuredMenus: [
      'ED·03 — México: arte y tradición',
      'Costilla en Mole Negro y Cempasúchil',
    ],
    image: 'assets/images/edition-mexico.jpg',
  },
];

// --- js/data/dessertBuilder.js ---
/**
 * AROCENA A LA MESA — Configurador Interactivo "Crea tu propia obra" (PRD §4.6)
 * Demostración visual interactiva (no constituye un pedido real).
 * Disponible únicamente para las cenas que contemplan esta actividad.
 */

const DESSERT_OPTIONS = {
  base: {
    label: 'Base de postre',
    hint: 'Elige 1 soporte estructural',
    multi: false,
    items: [
      {
        id: 'panna-cotta',
        name: 'Panna cotta de vainilla',
        note: 'Superficie marfil sedosa',
        color: '#EFE9DC',
        rim: '#D7C5A5',
        shape: 'dome',
        artTerm: 'un volumen monocromo en marfil',
      },
      {
        id: 'cacao-mousse',
        name: 'Domo de cacao 70%',
        note: 'Oscuridad aterciopelada',
        color: '#2B1F1D',
        rim: '#54242C',
        shape: 'obsidian',
        artTerm: 'un monolito oscuro de cacao',
      },
      {
        id: 'pavlova',
        name: 'Pavlova crujiente',
        note: 'Nube escultórica ligera',
        color: '#F6F2EA',
        rim: '#D8CFC0',
        shape: 'cloud',
        artTerm: 'una escultura aérea de merengue',
      },
      {
        id: 'bizcocho-oliva',
        name: 'Bizcocho de oliva y cítricos',
        note: 'Miga cálida en tono arena',
        color: '#C8B489',
        rim: '#8F8962',
        shape: 'rectangle',
        artTerm: 'un plano arquitectónico en tono arena',
      },
    ],
  },
  fruits: {
    label: 'Frutas de estación',
    hint: 'Puedes combinar varias',
    multi: true,
    items: [
      {
        id: 'higos',
        name: 'Higos negros rostizados',
        note: 'Profundidad borgoña',
        color: '#632635',
        accent: '#B55D6E',
        artTerm: 'acentos oscuros de higo',
      },
      {
        id: 'frutos-rojos',
        name: 'Zarzamoras y frambuesas',
        note: 'Contraste carmín',
        color: '#7A1F33',
        accent: '#B53852',
        artTerm: 'puntos vibrantes de frutos rojos',
      },
      {
        id: 'citricos',
        name: 'Supremas de naranja sanguina',
        note: 'Luminosidad translúcida',
        color: '#C8523B',
        accent: '#E5955D',
        artTerm: 'destellos cítricos cálidos',
      },
      {
        id: 'pera-dorada',
        name: 'Láminas de pera pochada',
        note: 'Delicadeza ámbar',
        color: '#D5B278',
        accent: '#F0DCB3',
        artTerm: 'láminas traslúcidas de pera',
      },
    ],
  },
  sauces: {
    label: 'Salsas y pinceladas',
    hint: 'Elige 1 trazo principal',
    multi: false,
    items: [
      {
        id: 'jamaica-vino',
        name: 'Reducción de jamaica y borgoña',
        note: 'Pincelada expresiva #54242C',
        color: '#54242C',
        artTerm: 'una pincelada borgoña de jamaica',
      },
      {
        id: 'maracuya',
        name: 'Coulis de maracuyá y azafrán',
        note: 'Trazo dorado luminoso',
        color: '#D29A38',
        artTerm: 'un trazo luminoso de maracuyá',
      },
      {
        id: 'oliva-hierbas',
        name: 'Aceite verde de hierbas y pistache',
        note: 'Gotas botánicas oliva',
        color: '#7E8457',
        artTerm: 'gotas botánicas en clave oliva',
      },
      {
        id: 'cacao-mezquite',
        name: 'Salsa tibia de cacao y mezquite',
        note: 'Trazo profundo carbón',
        color: '#2F211D',
        artTerm: 'un gesto lineal de cacao ahumado',
      },
    ],
  },
  flowers: {
    label: 'Flores comestibles',
    hint: 'Puedes combinar varias',
    multi: true,
    items: [
      {
        id: 'cempasuchil',
        name: 'Pétalos de cempasúchil',
        note: 'Matiz ocre y memoria',
        color: '#DE822C',
        artTerm: 'pétalos de cempasúchil',
      },
      {
        id: 'pensamiento',
        name: 'Flores de pensamiento',
        note: 'Toque pictórico violeta-marfil',
        color: '#7A5B82',
        artTerm: 'flores de pensamiento',
      },
      {
        id: 'lavanda',
        name: 'Brotes de lavanda fresca',
        note: 'Aroma impresionista',
        color: '#9C8BB8',
        artTerm: 'brotes aromáticos de lavanda',
      },
      {
        id: 'azahar',
        name: 'Flor blanca de azahar',
        note: 'Pureza luminosa',
        color: '#F4F1EA',
        artTerm: 'delicadas flores de azahar',
      },
    ],
  },
  textures: {
    label: 'Texturas',
    hint: 'Puedes combinar varias',
    multi: true,
    items: [
      {
        id: 'tierra-cacao',
        name: 'Tierra crujiente de cacao',
        note: 'Contraste mineral oscuro',
        color: '#3A2E2A',
        artTerm: 'tierra mineral de cacao',
      },
      {
        id: 'praline-nuez',
        name: 'Praliné de nuez lagunera',
        note: 'Crocante regional',
        color: '#B88D5A',
        artTerm: 'crocante de nuez de La Laguna',
      },
      {
        id: 'polvo-pistache',
        name: 'Polvo de pistache verde oliva',
        note: 'Textura aterciopelada',
        color: '#999768',
        artTerm: 'polvo aterciopelado de pistache',
      },
      {
        id: 'perlas-citricas',
        name: 'Perlas cítricas translúcidas',
        note: 'Estallido fresco',
        color: '#E7CA74',
        artTerm: 'esferificaciones cítricas',
      },
    ],
  },
  decor: {
    label: 'Elementos decorativos',
    hint: 'Elige 1 remate escultórico',
    multi: false,
    items: [
      {
        id: 'tuile-carbon',
        name: 'Tuile geométrica de carbón',
        note: 'Arista arquitectónica negra',
        color: '#1F1E1E',
        artTerm: 'una lámina geométrica de carbón vegetal',
      },
      {
        id: 'oro-comestible',
        name: 'Lámina de oro comestible',
        note: 'Destello dorado sutil',
        color: '#D4AF37',
        artTerm: 'un destello contenido de hoja de oro',
      },
      {
        id: 'cristal-azucar',
        name: 'Velo de azúcar soplada',
        note: 'Transparencia de vidrio',
        color: '#E9E5DC',
        artTerm: 'un velo translúcido de caramelo cristal',
      },
      {
        id: 'ramita-romero',
        name: 'Brote minimalista de romero',
        note: 'Línea orgánica aromática',
        color: '#6E7A56',
        artTerm: 'un trazo orgánico de romero fresco',
      },
    ],
  },
};

const DEFAULT_DESSERT_STATE = {
  editionId: 'ed-02-contemporaneo',
  base: 'panna-cotta',
  fruits: ['higos', 'citricos'],
  sauce: 'jamaica-vino',
  flowers: ['azahar'],
  textures: ['praline-nuez'],
  decor: 'tuile-carbon',
};

// --- js/data/seasonsAndSpace.js ---
/**
 * AROCENA A LA MESA — Concepto, Temporadas, Espacio y Evolución (v2.1)
 * Lenguaje claro, cercano y cultural.
 */

const CONCEPT_FORMATS = [
  {
    number: '01',
    tag: 'Talento de La Laguna',
    title: 'Chefs invitados',
    categoryFilter: 'Chefs invitados',
    description:
      'Chefs y restaurantes de la Comarca Lagunera crean menús especiales pensados únicamente para cada edición.',
    image: 'assets/images/chef-demo-2.jpg',
  },
  {
    number: '02',
    tag: 'Calendario cultural',
    title: 'Cenas de temporada',
    categoryFilter: 'Temporada',
    description:
      'Día de Muertos, Navidad, San Valentín y fechas regionales celebradas con menús temáticos.',
    image: 'assets/images/edition-muertos.jpg',
  },
  {
    number: '03',
    tag: 'Inspiradas en el museo',
    title: 'Exposiciones temporales',
    categoryFilter: 'Exposiciones',
    description:
      'Experiencias que nacen de las muestras del museo y llevan sus historias y colores a la mesa.',
    image: 'assets/images/edition-exposiciones.jpg',
  },
];

const SEASONAL_EXPERIENCES = [
  {
    id: 'season-muertos',
    calendar: 'Noviembre',
    format: 'Museo + Chefs invitados',
    title: 'Día de Muertos',
    tagline: 'Cacao, cempasúchil y memoria en la mesa.',
    description:
      'Una cena inspirada en los ingredientes tradicionales de la ofrenda mexicana: maíz, calabaza, cacao y flor de cempasúchil.',
    bgHex: '#2C1810',
    accentHex: '#E07A2F',
    image: 'assets/images/edition-muertos.jpg',
    editionSlug: 'dia-de-muertos-sabores-y-memoria',
  },
  {
    id: 'season-navidad',
    calendar: 'Diciembre',
    format: 'Propuesta del museo',
    title: 'Navidad entre obras',
    tagline: 'Sabores de invierno, especias y sobremesa cultural.',
    description:
      'Peras al vino, cardamomo y ponche clarificado en una celebración íntima y distinta a las cenas tradicionales.',
    bgHex: '#33141C',
    accentHex: '#D7C5A5',
    image: 'assets/images/edition-navidad.jpg',
    editionSlug: 'navidad-entre-obras',
  },
  {
    id: 'season-sanvalentin',
    calendar: 'Febrero',
    format: 'Formato íntimo',
    title: 'San Valentín',
    tagline: 'Luz cálida, flores comestibles y maridaje especial.',
    description:
      'Una velada de cupo reducido pensada para disfrutar con calma el arte, la buena comida y la conversación.',
    bgHex: '#461C26',
    accentHex: '#E9B4B8',
    image: 'assets/images/dish-cocktail.jpg',
    editionSlug: 'sabores-del-impresionismo',
  },
  {
    id: 'season-regionales',
    calendar: 'Todo el año',
    format: 'Chefs laguneros',
    title: 'Celebraciones regionales',
    tagline: 'Vinos de Coahuila, nuez pecana y cocina del norte.',
    description:
      'Homenajes gastronómicos a los ingredientes, productores y tradiciones culinarias de La Laguna.',
    bgHex: '#262319',
    accentHex: '#C7A972',
    image: 'assets/images/edition-mexico.jpg',
    editionSlug: 'mexico-arte-y-tradicion',
  },
  {
    id: 'season-exposiciones',
    calendar: 'Según cartelera',
    format: 'Selección vigente',
    title: 'Exposiciones temporales',
    tagline: 'Menús temporales que viven lo que dura cada muestra.',
    description:
      'Cada exposición del Museo Arocena puede inspirar una cena única con identidad y platillos propios.',
    bgHex: '#1A1C1E',
    accentHex: '#A6A078',
    image: 'assets/images/edition-exposiciones.jpg',
    editionSlug: 'dialogos-de-exposicion-temporal',
  },
  {
    id: 'season-especiales',
    calendar: 'Fechas clave',
    format: 'Alianza creativa',
    title: 'Fechas culturales especiales',
    tagline: 'Noche de Museos, aniversarios y veladas creativas.',
    description:
      'Cenas especiales acompañadas de música, arte contemporáneo y actividades interactivas en mesa.',
    bgHex: '#221720',
    accentHex: '#D7C5A5',
    image: 'assets/images/edition-contemporaneo.jpg',
    editionSlug: 'arte-contemporaneo-experiencia-sensorial',
  },
];

const VISION_TIMELINE = [
  {
    step: '01',
    phase: 'Etapa 1 · Inicio',
    title: 'Cenas temáticas piloto',
    description:
      'Organizar primeras ediciones temporales con chefs de La Laguna, menús especiales y cupo limitado en espacios autorizados.',
  },
  {
    step: '02',
    phase: 'Etapa 2 · Aprendizaje',
    title: 'Validación del modelo',
    description:
      'Evaluar la respuesta del público, los costos, el servicio y los procesos operativos junto con el museo.',
  },
  {
    step: '03',
    phase: 'Etapa 3 · Futuro',
    title: 'Posible restaurante permanente',
    description:
      'Con base en los resultados de las cenas piloto, valorar la apertura de un restaurante dentro del museo.',
  },
];

const OPERATIONAL_PILLARS = [
  { code: 'OP·01', label: 'Espacios y aforo autorizados' },
  { code: 'OP·02', label: 'Protección de obras y colecciones' },
  { code: 'OP·03', label: 'Higiene y proveedores acreditados' },
  { code: 'OP·04', label: 'Limpieza, montaje y permisos' },
];

// --- js/repositories/arocenaRepo.js ---
/**
 * AROCENA A LA MESA — Capa de Repositorio conectada a Supabase
 * Proyecto: arocena-a-la-mesa (https://trlkjfhgizpdhwyrzemr.supabase.co)
 *
 * Lee ediciones, menús y perfiles desde Supabase con respaldo automático local
 * (para funcionar también sin conexión), y guarda los registros de interés
 * directamente en `public.interest_registrations` (RLS: inserción pública,
 * sin lectura pública para proteger los datos de los asistentes).
 */


const SUPABASE_CONFIG = {
  enabled: true,
  url: 'https://trlkjfhgizpdhwyrzemr.supabase.co',
  publishableKey: 'sb_publishable_BmhA0gHVKQE3AAK5jgpyWQ_d9LgtiDh',
};

const STORAGE_KEY = 'arocena_mesa_interest_simulations_v1';

function buildHeaders(extra = {}) {
  return {
    apikey: SUPABASE_CONFIG.publishableKey,
    ...extra,
  };
}

function mapEditionRow(row) {
  const menuRows = Array.isArray(row.menu_items)
    ? [...row.menu_items].sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0))
    : [];

  return {
    id: row.id,
    slug: row.slug,
    editionNumber: row.edition_number,
    title: row.title,
    subtitle: row.subtitle,
    category: row.category,
    status: row.status,
    layoutSpan: row.layout_span || 'standard',
    accentColor: row.accent_color || '#54242C',
    surfaceTint: row.surface_tint || '#171717',
    artisticTheme: row.artistic_theme,
    shortDescription: row.short_description,
    story: row.story,
    artisticInspiration: row.artistic_inspiration,
    chefLabel: row.chef_label,
    chefNote: row.chef_note,
    eventDate: row.event_date,
    eventSchedule: row.event_schedule,
    accessInfo: row.access_info,
    priceMxn: row.price_mxn != null ? Number(row.price_mxn) : null,
    coursesCount: row.courses_count || 4,
    maxCapacity: row.max_capacity || 30,
    hasDessertActivity: Boolean(row.has_dessert_activity),
    dessertActivityContext: row.dessert_activity_context,
    image: row.hero_image_url,
    includes: Array.isArray(row.includes) ? row.includes : [],
    menu: menuRows.map((m) => ({
      id: m.id,
      course: m.course_type,
      name: m.name,
      artisticTag: m.artistic_tag,
      priceLabel: m.price_label,
      ingredients: m.ingredients_description,
      story: m.curatorial_story,
      pairingNote: m.pairing_note,
      chefCredit: m.chef_credit,
      image: m.image_url,
    })),
  };
}

function mapChefRow(row) {
  return {
    id: row.id,
    slug: row.slug,
    isDemo: Boolean(row.is_demo),
    badge: row.badge || 'Perfil demostrativo',
    name: row.display_name,
    project: row.project_name,
    specialty: row.specialty,
    philosophy: row.culinary_philosophy,
    featuredMenus: Array.isArray(row.featured_concepts) ? row.featured_concepts : [],
    image: row.image_url,
  };
}

async function fetchEditions() {
  if (SUPABASE_CONFIG.enabled && SUPABASE_CONFIG.url && SUPABASE_CONFIG.publishableKey) {
    try {
      const response = await fetch(
        `${SUPABASE_CONFIG.url}/rest/v1/editions?select=*,menu_items(*)&is_published=eq.true&order=sort_order.asc`,
        { headers: buildHeaders() }
      );
      if (response.ok) {
        const rows = await response.json();
        if (Array.isArray(rows) && rows.length > 0) {
          return rows.map(mapEditionRow);
        }
      }
    } catch {
      // Respaldo silencioso a datos locales si se abre sin internet
    }
  }
  return EDITIONS;
}

async function fetchEditionById(id) {
  const editions = await fetchEditions();
  return editions.find((item) => item.id === id || item.slug === id) || null;
}

async function fetchChefs() {
  if (SUPABASE_CONFIG.enabled && SUPABASE_CONFIG.url && SUPABASE_CONFIG.publishableKey) {
    try {
      const response = await fetch(
        `${SUPABASE_CONFIG.url}/rest/v1/chefs?select=*&is_published=eq.true&order=sort_order.asc`,
        { headers: buildHeaders() }
      );
      if (response.ok) {
        const rows = await response.json();
        if (Array.isArray(rows) && rows.length > 0) {
          return rows.map(mapChefRow);
        }
      }
    } catch {
      // Respaldo silencioso a datos locales
    }
  }
  return DEMO_CHEFS;
}

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function submitInterestRegistration(payload) {
  const record = {
    id: `SIM-${Date.now().toString(36).toUpperCase()}`,
    ...payload,
    isSimulation: true,
    syncedToSupabase: false,
    createdAt: new Date().toISOString(),
  };

  if (SUPABASE_CONFIG.enabled && SUPABASE_CONFIG.url && SUPABASE_CONFIG.publishableKey) {
    try {
      const response = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/interest_registrations`, {
        method: 'POST',
        headers: buildHeaders({
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        }),
        body: JSON.stringify({
          edition_id: UUID_REGEX.test(String(record.editionId || '')) ? record.editionId : null,
          edition_slug: record.editionSlug || null,
          edition_title: record.editionTitle,
          full_name: record.fullName,
          email: record.email,
          phone: record.phone || null,
          guests_count: record.guestsCount,
          preferred_date_note: record.preferredDateNote || null,
          special_requests: record.specialRequests || null,
          estimated_total_mxn: record.estimatedTotalMxn ?? null,
          is_simulation: true,
        }),
      });
      if (response.ok) {
        record.syncedToSupabase = true;
      }
    } catch {
      // Si falla red, se guarda localmente para no interrumpir al visitante
    }
  }

  const existing = getSavedRegistrations();
  existing.unshift(record);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing.slice(0, 12)));
  } catch {
    // Silencioso si el almacenamiento local no está disponible
  }
  return record;
}

function getSavedRegistrations() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

// --- js/components/dessertCanvas.js ---
/**
 * AROCENA A LA MESA — Laboratorio Creativo Gastronómico: «Crea tu propia obra» (v2)
 * Interacción táctil por pestañas de ingredientes, barra cromática viva y plato
 * multicapa con iluminación de galería. Demostración interactiva (no pedido real).
 */

const TAB_ORDER = [
  { key: 'base', stateKey: 'base', short: 'Base' },
  { key: 'sauces', stateKey: 'sauce', short: 'Salsas' },
  { key: 'fruits', stateKey: 'fruits', short: 'Frutas' },
  { key: 'flowers', stateKey: 'flowers', short: 'Flores' },
  { key: 'textures', stateKey: 'textures', short: 'Texturas' },
  { key: 'decor', stateKey: 'decor', short: 'Remate' },
];

function initDessertStudio({ container, editions, onOpenEdition }) {
  if (!container) return null;

  const compatibleEditions = editions.filter((ed) => ed.hasDessertActivity);
  let activeTab = 'base';
  let state = {
    ...DEFAULT_DESSERT_STATE,
    fruits: [...DEFAULT_DESSERT_STATE.fruits],
    flowers: [...DEFAULT_DESSERT_STATE.flowers],
    textures: [...DEFAULT_DESSERT_STATE.textures],
  };

  if (compatibleEditions.length && !compatibleEditions.some((e) => e.id === state.editionId)) {
    state.editionId = compatibleEditions[0].id;
  }

  function findOption(groupKey, id) {
    return DESSERT_OPTIONS[groupKey].items.find((item) => item.id === id);
  }

  function renderPlateSvg() {
    const base = findOption('base', state.base) || DESSERT_OPTIONS.base.items[0];
    const sauce = findOption('sauces', state.sauce) || DESSERT_OPTIONS.sauces.items[0];
    const decor = findOption('decor', state.decor) || DESSERT_OPTIONS.decor.items[0];
    const fruits = state.fruits.map((id) => findOption('fruits', id)).filter(Boolean);
    const flowers = state.flowers.map((id) => findOption('flowers', id)).filter(Boolean);
    const textures = state.textures.map((id) => findOption('textures', id)).filter(Boolean);

    let baseShape = '';
    if (base.shape === 'dome') {
      baseShape = `
        <ellipse cx="216" cy="226" rx="78" ry="68" fill="rgba(0,0,0,0.34)" />
        <circle cx="210" cy="212" r="74" fill="${base.color}" stroke="${base.rim}" stroke-width="1.8" />
        <ellipse cx="188" cy="188" rx="30" ry="18" fill="rgba(255,255,255,0.38)" transform="rotate(-28 188 188)" />
      `;
    } else if (base.shape === 'obsidian') {
      baseShape = `
        <ellipse cx="218" cy="226" rx="76" ry="68" fill="rgba(0,0,0,0.48)" />
        <circle cx="210" cy="212" r="72" fill="url(#cacaoDomeGrad)" stroke="${base.rim}" stroke-width="1.4" />
        <path d="M164 180 Q210 150 254 184" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="5" stroke-linecap="round" />
      `;
    } else if (base.shape === 'cloud') {
      baseShape = `
        <g fill="${base.color}" stroke="${base.rim}" stroke-width="1.4">
          <circle cx="210" cy="212" r="58" />
          <circle cx="174" cy="204" r="35" />
          <circle cx="246" cy="208" r="37" />
          <circle cx="212" cy="174" r="35" />
          <circle cx="206" cy="244" r="34" />
        </g>
        <circle cx="206" cy="208" r="34" fill="rgba(215,197,165,0.2)" />
      `;
    } else {
      baseShape = `
        <rect x="138" y="172" width="152" height="90" rx="10" fill="rgba(0,0,0,0.3)" transform="rotate(-8 214 217)" />
        <rect x="134" y="166" width="152" height="90" rx="10" fill="${base.color}" stroke="${base.rim}" stroke-width="1.8" transform="rotate(-8 210 211)" />
        <line x1="152" y1="194" x2="266" y2="177" stroke="rgba(255,255,255,0.28)" stroke-width="2" />
      `;
    }

    const sauceLayer = `
      <g class="plate-layer">
        <path d="M82 264 C126 160, 260 120, 342 158 C306 198, 198 218, 124 296 Z"
          fill="${sauce.color}" opacity="0.92" />
        <path d="M112 246 C158 178, 250 148, 314 166" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="3" stroke-linecap="round" />
        <circle cx="326" cy="248" r="10" fill="${sauce.color}" opacity="0.9" />
        <circle cx="304" cy="274" r="5.5" fill="${sauce.color}" opacity="0.78" />
        <circle cx="108" cy="176" r="6.5" fill="${sauce.color}" opacity="0.82" />
      </g>
    `;

    const textureElements = textures
      .map((tex, idx) => {
        if (tex.id === 'tierra-cacao') {
          return `
            <g fill="${tex.color}" opacity="0.92">
              <circle cx="140" cy="252" r="5" /><circle cx="154" cy="262" r="3.5" />
              <circle cx="164" cy="246" r="5.2" /><circle cx="270" cy="248" r="4.8" />
              <circle cx="282" cy="236" r="3.8" /><circle cx="256" cy="264" r="4.2" />
              <circle cx="130" cy="238" r="3.2" /><circle cx="288" cy="254" r="3" />
            </g>`;
        }
        if (tex.id === 'praline-nuez') {
          return `
            <g fill="${tex.color}" stroke="#F4F1EA" stroke-width="0.6">
              <polygon points="148,235 162,227 169,242 154,247" />
              <polygon points="256,182 272,176 276,193 260,196" />
              <polygon points="236,264 252,258 255,273 240,275" />
            </g>`;
        }
        if (tex.id === 'polvo-pistache') {
          return `
            <g fill="${tex.color}" opacity="0.88">
              <circle cx="182" cy="266" r="3.2" /><circle cx="194" cy="274" r="2.4" />
              <circle cx="204" cy="264" r="3.6" /><circle cx="216" cy="276" r="2.8" />
              <circle cx="228" cy="268" r="3.2" /><circle cx="174" cy="154" r="3" />
              <circle cx="188" cy="146" r="2.5" /><circle cx="200" cy="152" r="3.2" />
            </g>`;
        }
        return `
          <g fill="${tex.color}" stroke="rgba(255,255,255,0.72)" stroke-width="0.9">
            <circle cx="${132 + idx * 14}" cy="214" r="6.5" opacity="0.94" />
            <circle cx="284" cy="204" r="6" opacity="0.94" />
            <circle cx="268" cy="224" r="4.8" opacity="0.9" />
          </g>`;
      })
      .join('');

    const fruitElements = fruits
      .map((fruit) => {
        if (fruit.id === 'higos') {
          return `
            <g>
              <circle cx="174" cy="196" r="18" fill="${fruit.color}" stroke="#E9E5DC" stroke-width="1.2" />
              <circle cx="174" cy="196" r="12" fill="${fruit.accent}" />
              <circle cx="174" cy="196" r="4.5" fill="#F2DEC6" opacity="0.78" />
              <circle cx="248" cy="236" r="15" fill="${fruit.color}" stroke="#E9E5DC" stroke-width="1" />
              <circle cx="248" cy="236" r="9" fill="${fruit.accent}" />
            </g>`;
        }
        if (fruit.id === 'frutos-rojos') {
          return `
            <g>
              <circle cx="234" cy="186" r="10" fill="${fruit.color}" />
              <circle cx="248" cy="196" r="8.5" fill="${fruit.accent}" />
              <circle cx="164" cy="234" r="9" fill="${fruit.color}" />
              <circle cx="231" cy="182" r="2.8" fill="rgba(255,255,255,0.42)" />
            </g>`;
        }
        if (fruit.id === 'citricos') {
          return `
            <g>
              <path d="M186 238 Q210 216 238 234 Q212 260 186 238 Z" fill="${fruit.color}" stroke="${fruit.accent}" stroke-width="1.5" />
              <path d="M140 184 Q160 164 182 178 Q162 200 140 184 Z" fill="${fruit.accent}" stroke="${fruit.color}" stroke-width="1.2" />
            </g>`;
        }
        return `
          <g>
            <ellipse cx="226" cy="222" rx="23" ry="11.5" fill="${fruit.color}" stroke="${fruit.accent}" stroke-width="1.2" transform="rotate(24 226 222)" />
            <ellipse cx="186" cy="172" rx="19" ry="9.5" fill="${fruit.accent}" stroke="${fruit.color}" stroke-width="1" transform="rotate(-18 186 172)" />
          </g>`;
      })
      .join('');

    const flowerElements = flowers
      .map((flower) => {
        if (flower.id === 'cempasuchil') {
          return `
            <g fill="${flower.color}">
              <ellipse cx="150" cy="212" rx="7.5" ry="3.8" transform="rotate(-30 150 212)" />
              <ellipse cx="268" cy="176" rx="8.5" ry="4" transform="rotate(36 268 176)" />
              <ellipse cx="204" cy="156" rx="7.5" ry="3.6" transform="rotate(14 204 156)" />
              <ellipse cx="232" cy="260" rx="7" ry="3.4" transform="rotate(-22 232 260)" />
            </g>`;
        }
        if (flower.id === 'pensamiento') {
          return `
            <g transform="translate(242 212)">
              <circle cx="-6" cy="-5" r="7.5" fill="${flower.color}" />
              <circle cx="6" cy="-5" r="7.5" fill="${flower.color}" />
              <circle cx="0" cy="6.5" r="8" fill="#F4F1EA" stroke="${flower.color}" stroke-width="1.2" />
              <circle cx="0" cy="0" r="3.2" fill="#D4AF37" />
            </g>`;
        }
        if (flower.id === 'lavanda') {
          return `
            <g stroke="#7B8660" stroke-width="1.6" fill="${flower.color}">
              <path d="M146 258 Q174 236 196 204" fill="none" />
              <ellipse cx="184" cy="220" rx="5" ry="2.6" transform="rotate(-40 184 220)" />
              <ellipse cx="192" cy="210" rx="5" ry="2.6" transform="rotate(-40 192 210)" />
              <ellipse cx="176" cy="228" rx="5" ry="2.6" transform="rotate(-40 176 228)" />
            </g>`;
        }
        return `
          <g transform="translate(194 186)" fill="${flower.color}" stroke="#D7C5A5" stroke-width="0.75">
            <circle cx="0" cy="-6.5" r="4.8" />
            <circle cx="6.5" cy="0" r="4.8" />
            <circle cx="0" cy="6.5" r="4.8" />
            <circle cx="-6.5" cy="0" r="4.8" />
            <circle cx="0" cy="0" r="2.4" fill="#D29A38" />
          </g>`;
      })
      .join('');

    let decorLayer = '';
    if (decor.id === 'tuile-carbon') {
      decorLayer = `
        <polygon points="184,152 254,165 238,209 174,192"
          fill="#171616" stroke="rgba(215,197,165,0.45)" stroke-width="1" opacity="0.94" />
        <circle cx="204" cy="176" r="5" fill="${base.color}" opacity="0.78" />
        <circle cx="228" cy="184" r="3.6" fill="${base.color}" opacity="0.78" />
      `;
    } else if (decor.id === 'oro-comestible') {
      decorLayer = `
        <polygon points="204,190 224,182 230,202 212,212" fill="#D4AF37" opacity="0.95" />
        <polygon points="194,214 205,210 208,220 198,222" fill="#F0D27A" opacity="0.9" />
      `;
    } else if (decor.id === 'cristal-azucar') {
      decorLayer = `
        <path d="M160 184 Q212 128 270 178 Q232 230 160 184 Z"
          fill="rgba(244,241,234,0.22)" stroke="rgba(244,241,234,0.85)" stroke-width="1.5" />
      `;
    } else {
      decorLayer = `
        <g stroke="#6E7A56" stroke-width="2.2" stroke-linecap="round">
          <path d="M188 228 Q226 196 268 152" fill="none" />
          <line x1="212" y1="208" x2="208" y2="195" />
          <line x1="224" y1="197" x2="238" y2="194" />
          <line x1="238" y1="183" x2="234" y2="170" />
          <line x1="250" y1="170" x2="264" y2="167" />
        </g>`;
    }

    return `
      <svg class="dessert-plate-svg" viewBox="0 0 420 420" role="img" aria-label="Composición visual interactiva de tu postre">
        <defs>
          <radialGradient id="porcelainGrad" cx="34%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#FAF8F3" />
            <stop offset="65%" stop-color="#EAE4D8" />
            <stop offset="100%" stop-color="#C9BFA9" />
          </radialGradient>
          <radialGradient id="cacaoDomeGrad" cx="34%" cy="28%" r="70%">
            <stop offset="0%" stop-color="#523B36" />
            <stop offset="58%" stop-color="#291D1B" />
            <stop offset="100%" stop-color="#150F0E" />
          </radialGradient>
        </defs>

        <!-- Plato artesanal de galería -->
        <circle cx="210" cy="210" r="186" fill="url(#porcelainGrad)" stroke="rgba(244,241,234,0.4)" stroke-width="2" />
        <circle cx="210" cy="210" r="144" fill="none" stroke="rgba(23,23,23,0.1)" stroke-width="1.2" />

        ${sauceLayer}
        <g class="plate-layer">${baseShape}</g>
        <g class="plate-layer">${textureElements}</g>
        <g class="plate-layer">${fruitElements}</g>
        <g class="plate-layer">${flowerElements}</g>
        <g class="plate-layer">${decorLayer}</g>
      </svg>
    `;
  }

  function buildReading() {
    const activeEdition =
      compatibleEditions.find((e) => e.id === state.editionId) || compatibleEditions[0];
    const base = findOption('base', state.base);
    const sauce = findOption('sauces', state.sauce);
    const decor = findOption('decor', state.decor);
    const fruits = state.fruits.map((id) => findOption('fruits', id)).filter(Boolean);
    const flowers = state.flowers.map((id) => findOption('flowers', id)).filter(Boolean);
    const textures = state.textures.map((id) => findOption('textures', id)).filter(Boolean);

    const palette = [
      base.color,
      sauce.color,
      ...fruits.map((f) => f.color),
      ...flowers.map((f) => f.color),
      ...textures.map((t) => t.color),
      decor.color,
    ].slice(0, 6);

    const fragments = [];
    if (fruits.length) fragments.push(fruits.map((f) => f.artTerm).join(' y '));
    if (flowers.length) fragments.push(flowers.map((f) => f.artTerm).join(' con '));
    if (textures.length) fragments.push(textures.map((t) => t.artTerm).join(', '));

    const title =
      activeEdition?.slug === 'sabores-del-impresionismo'
        ? 'Estudio Impresionista en Plato'
        : 'Composición Contemporánea de Autor';

    const story = `Parte de ${base.artTerm}, atravesado por ${sauce.artTerm} y coronado con ${decor.artTerm}${
      fragments.length ? `, integrando ${fragments.join('; ')}.` : '.'
    }`;

    const chips = [
      base.name,
      sauce.name,
      ...fruits.map((f) => f.name),
      ...flowers.map((f) => f.name),
      ...textures.map((t) => t.name),
      decor.name,
    ];

    return { activeEdition, sauceColor: sauce.color, title, story, palette, chips };
  }

  function render() {
    const { activeEdition, sauceColor, title, story, palette, chips } = buildReading();
    const activeTabMeta = TAB_ORDER.find((t) => t.key === activeTab) || TAB_ORDER[0];
    const activeGroup = DESSERT_OPTIONS[activeTabMeta.key];

    container.innerHTML = `
      <div class="lab-shell">
        <div class="lab-stage" style="--lab-glow: ${sauceColor};">
          <div class="lab-stage__head">
            <span class="pill-badge pill-badge--dark">Demostración interactiva · Sin pedido real</span>
            <span class="kicker" style="color: var(--color-sand);">${activeEdition ? activeEdition.editionNumber : 'LAB'}</span>
          </div>

          <div class="lab-edition-pills" role="group" aria-label="Cenas compatibles con esta actividad">
            ${compatibleEditions
              .map(
                (ed) => `
                <button
                  type="button"
                  class="lab-edition-pill ${ed.id === state.editionId ? 'is-active' : ''}"
                  data-studio-edition="${ed.id}"
                >
                  ${ed.editionNumber} · ${ed.title}
                </button>
              `
              )
              .join('')}
          </div>

          <div class="lab-plate-wrap">
            ${renderPlateSvg()}
          </div>

          <div class="lab-palette-bar">
            <span class="lab-palette-bar__label">Paleta viva de tu creación</span>
            <div class="lab-palette-swatches">
              ${palette.map((hex) => `<span class="lab-palette-dot" style="background-color:${hex};" title="${hex}"></span>`).join('')}
            </div>
          </div>

          <div>
            <span class="kicker" style="font-size:0.78rem;">Ficha de tu postre · ${activeEdition ? activeEdition.artisticTheme : ''}</span>
            <h3 class="lab-placard__title">${title}</h3>
            <p class="lab-placard__story">${story}</p>
          </div>
        </div>

        <div class="lab-controls">
          <div class="lab-tabs" role="tablist" aria-label="Capas del postre">
            ${TAB_ORDER.map((tab) => {
              const val = state[tab.stateKey];
              const count = Array.isArray(val) ? val.length : val ? 1 : 0;
              return `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${activeTab === tab.key}"
                  class="lab-tab ${activeTab === tab.key ? 'is-active' : ''}"
                  data-lab-tab="${tab.key}"
                >
                  ${tab.short}
                  <span class="lab-tab__count">${count}</span>
                </button>
              `;
            }).join('')}
          </div>

          <div class="lab-tray">
            <div class="lab-tray__head">
              <h3 class="lab-tray__title">${activeGroup.label}</h3>
              <span class="lab-tray__hint">${activeGroup.hint}</span>
            </div>

            <div class="lab-options-grid">
              ${activeGroup.items
                .map((item) => {
                  const isSelected = activeGroup.multi
                    ? state[activeTabMeta.stateKey].includes(item.id)
                    : state[activeTabMeta.stateKey] === item.id;
                  return `
                    <button
                      type="button"
                      class="lab-tile ${isSelected ? 'is-selected' : ''}"
                      data-state-key="${activeTabMeta.stateKey}"
                      data-multi="${activeGroup.multi}"
                      data-item-id="${item.id}"
                      aria-pressed="${isSelected}"
                    >
                      <span class="lab-droplet" style="background-color:${item.color};"></span>
                      <span>
                        <span class="lab-tile__name">${item.name}</span>
                        <span class="lab-tile__note">${item.note}</span>
                      </span>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>

          <div class="lab-active-chips" aria-label="Elementos activos en tu plato">
            ${chips.map((chip) => `<span class="lab-chip">${chip}</span>`).join('')}
          </div>

          <div class="lab-actions">
            <button type="button" class="btn btn-dark btn-sm" data-studio-action="randomize">
              Sorpréndeme
            </button>
            <button type="button" class="btn btn-ghost-dark btn-sm" data-studio-action="reset">
              Reiniciar
            </button>
            ${
              activeEdition
                ? `<button type="button" class="btn btn-burgundy btn-sm" data-studio-action="open-edition" data-edition-id="${activeEdition.id}">
                    Ver menú de ${activeEdition.editionNumber} →
                  </button>`
                : ''
            }
          </div>

          <p class="micro-disclaimer" style="margin:0;">
            <span><strong>Actividad exclusiva:</strong> disponible únicamente en cenas participativas (${compatibleEditions
              .map((e) => e.editionNumber)
              .join(' y ')}). Exploración visual conceptual.</span>
          </p>
        </div>
      </div>
    `;
  }

  container.addEventListener('click', (event) => {
    const tabBtn = event.target.closest('[data-lab-tab]');
    if (tabBtn) {
      activeTab = tabBtn.dataset.labTab;
      render();
      return;
    }

    const editionBtn = event.target.closest('[data-studio-edition]');
    if (editionBtn) {
      state.editionId = editionBtn.dataset.studioEdition;
      render();
      return;
    }

    const tileBtn = event.target.closest('.lab-tile');
    if (tileBtn) {
      const stateKey = tileBtn.dataset.stateKey;
      const isMulti = tileBtn.dataset.multi === 'true';
      const itemId = tileBtn.dataset.itemId;

      if (isMulti) {
        const current = state[stateKey];
        state[stateKey] = current.includes(itemId)
          ? current.filter((x) => x !== itemId)
          : [...current, itemId];
      } else {
        state[stateKey] = itemId;
      }
      render();
      return;
    }

    const actionBtn = event.target.closest('[data-studio-action]');
    if (actionBtn) {
      const action = actionBtn.dataset.studioAction;
      if (action === 'reset') {
        state = {
          ...DEFAULT_DESSERT_STATE,
          editionId: state.editionId,
          fruits: [...DEFAULT_DESSERT_STATE.fruits],
          flowers: [...DEFAULT_DESSERT_STATE.flowers],
          textures: [...DEFAULT_DESSERT_STATE.textures],
        };
        render();
      } else if (action === 'randomize') {
        const pick = (arr) => arr[Math.floor(Math.random() * arr.length)].id;
        const pickMany = (arr) => {
          const shuffled = [...arr].sort(() => Math.random() - 0.5);
          return shuffled.slice(0, Math.random() > 0.4 ? 2 : 1).map((i) => i.id);
        };
        state = {
          editionId: state.editionId,
          base: pick(DESSERT_OPTIONS.base.items),
          sauce: pick(DESSERT_OPTIONS.sauces.items),
          decor: pick(DESSERT_OPTIONS.decor.items),
          fruits: pickMany(DESSERT_OPTIONS.fruits.items),
          flowers: pickMany(DESSERT_OPTIONS.flowers.items),
          textures: pickMany(DESSERT_OPTIONS.textures.items),
        };
        render();
      } else if (action === 'open-edition' && onOpenEdition) {
        onOpenEdition(actionBtn.dataset.editionId);
      }
    }
  });

  render();

  return {
    selectEdition(editionId) {
      if (compatibleEditions.some((e) => e.id === editionId)) {
        state.editionId = editionId;
        render();
      }
    },
  };
}

// --- js/components/editionModal.js ---
/**
 * AROCENA A LA MESA — Visor de Exposición por Edición y Menú de Degustación (v2)
 */

function createEditionModal({ onSelectForBooking, onLaunchDessertStudio }) {
  const backdrop = document.getElementById('edition-modal-backdrop');
  const contentEl = document.getElementById('edition-modal-content');
  const dishBackdrop = document.getElementById('dish-detail-backdrop');
  const dishContentEl = document.getElementById('dish-detail-content');

  let currentEdition = null;
  let activeCourse = 'Todos';

  function formatPrice(priceMxn) {
    if (priceMxn == null) return 'Por definir';
    return `$${Number(priceMxn).toLocaleString('es-MX')} MXN / persona`;
  }

  function renderDishCards() {
    if (!currentEdition) return '';
    const filtered =
      activeCourse === 'Todos'
        ? currentEdition.menu
        : currentEdition.menu.filter((item) => item.course === activeCourse);

    return filtered
      .map(
        (dish) => `
        <article class="dish-card">
          <div class="dish-card__media">
            <img src="${dish.image}" alt="${dish.name}" loading="lazy" />
            <span class="pill-badge pill-badge--dark dish-card__art-tag">${dish.artisticTag}</span>
            <span class="pill-badge pill-badge--light dish-card__price-pill">${dish.priceLabel}</span>
          </div>
          <div class="dish-card__body">
            <span class="dish-card__course">${dish.course}</span>
            <h4 class="dish-card__title">${dish.name}</h4>
            <p class="dish-card__ingredients">${dish.ingredients}</p>
            <div class="dish-card__footer">
              <div class="dish-card__chef">
                <span>Propuesta</span>
                <strong>${dish.chefCredit}</strong>
              </div>
              <button
                type="button"
                class="btn btn-dark btn-sm"
                data-discover-dish="${dish.id}"
              >
                Descubrir platillo
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join('');
  }

  function renderEditionModal() {
    if (!currentEdition) return;
    const ed = currentEdition;
    const statusText = STATUS_LABELS[ed.status] || ed.status;
    const availableTabs = ['Todos', ...COURSE_TYPES.filter((c) => ed.menu.some((m) => m.course === c))];

    contentEl.style.setProperty('--edition-accent', ed.accentColor || '#54242C');
    contentEl.style.setProperty('--edition-surface', ed.surfaceTint || '#171717');

    contentEl.innerHTML = `
      <div class="edition-modal__hero">
        <img class="edition-modal__hero-img" src="${ed.image}" alt="${ed.title}" />
        <div class="edition-modal__hero-scrim"></div>
        <button type="button" class="edition-modal__close" data-close-edition aria-label="Cerrar detalle de experiencia">
          Cerrar ✕
        </button>
        <div class="edition-modal__hero-content">
          <div class="edition-modal__badges">
            <span class="pill-badge pill-badge--accent">${ed.editionNumber} · ${ed.category}</span>
            <span class="pill-badge pill-badge--dark">${statusText}</span>
          </div>
          <h2 class="edition-modal__title" id="edition-modal-heading">${ed.title}</h2>
          <p class="edition-modal__subtitle">${ed.subtitle}</p>
        </div>
      </div>

      <div class="edition-modal__body">
        <div class="edition-modal__overview">
          <div class="edition-modal__story">
            <span class="kicker" style="color: var(--edition-accent);">Historia y concepto</span>
            <h3>La exposición en la mesa</h3>
            <p>${ed.story}</p>
            <div class="edition-modal__inspiration">
              <span>Inspiración artística</span>
              <strong>${ed.artisticInspiration}</strong>
            </div>
          </div>

          <aside class="edition-modal__specs">
            <div class="spec-row">
              <span>Tiempos</span>
              <strong>${ed.coursesCount} tiempos + maridaje opcional</strong>
            </div>
            <div class="spec-row">
              <span>Chef responsable</span>
              <strong>${ed.chefLabel || ed.chefNote}</strong>
            </div>
            ${ed.eventDate ? `<div class="spec-row"><span>Fecha</span><strong>${ed.eventDate}</strong></div>` : ''}
            ${ed.eventSchedule ? `<div class="spec-row"><span>Horario</span><strong>${ed.eventSchedule}</strong></div>` : ''}
            ${ed.accessInfo ? `<div class="spec-row"><span>Espacio</span><strong>${ed.accessInfo}</strong></div>` : ''}
            <div class="spec-row">
              <span>Referencia</span>
              <strong>${formatPrice(ed.priceMxn)}</strong>
            </div>

            <div>
              <span class="kicker" style="font-size:0.76rem; margin-bottom:0.45rem;">Incluye</span>
              <ul class="edition-modal__includes">
                ${ed.includes.map((inc) => `<li>${inc}</li>`).join('')}
              </ul>
            </div>

            <div class="edition-modal__cta-stack">
              <button type="button" class="btn btn-light" data-book-edition="${ed.id}">
                Simular pase / Registrar interés
              </button>
              ${
                ed.hasDessertActivity
                  ? `<button type="button" class="btn btn-ghost-light btn-sm" data-open-dessert="${ed.id}">
                      Abrir laboratorio: Crea tu propia obra
                    </button>`
                  : ''
              }
            </div>
          </aside>
        </div>

        <div class="edition-modal__menu-head">
          <div>
            <span class="kicker" style="color: var(--edition-accent);">Menú exclusivo · ${ed.editionNumber}</span>
            <h3>Carta de degustación</h3>
          </div>
          <p class="lead-copy" style="margin:0; font-size:0.9rem; color:var(--text-dark-muted);">
            Menú temporal diseñado solo para esta cena. Explora cada platillo para conocer su historia e ingredientes.
          </p>
        </div>

        <div class="course-tabs" role="tablist" aria-label="Categorías del menú">
          ${availableTabs
            .map(
              (tab) => `
              <button
                type="button"
                role="tab"
                aria-selected="${activeCourse === tab}"
                class="course-tab ${activeCourse === tab ? 'is-active' : ''}"
                data-course-tab="${tab}"
              >
                ${tab}
              </button>
            `
            )
            .join('')}
        </div>

        <div class="dish-grid" id="edition-dish-grid">
          ${renderDishCards()}
        </div>
      </div>
    `;
  }

  function openDishDetail(dishId) {
    if (!currentEdition) return;
    const dish = currentEdition.menu.find((d) => d.id === dishId);
    if (!dish) return;

    dishContentEl.innerHTML = `
      <div class="dish-detail-modal__media">
        <img src="${dish.image}" alt="${dish.name}" />
        <button type="button" class="edition-modal__close" data-close-dish aria-label="Cerrar ficha de platillo">
          Cerrar ✕
        </button>
      </div>
      <div class="dish-detail-modal__body">
        <span class="kicker">${currentEdition.editionNumber} · ${dish.course} · ${dish.artisticTag}</span>
        <h3 class="dish-detail-modal__title">${dish.name}</h3>
        <p class="dish-detail-modal__story">${dish.story}</p>

        <div class="dish-detail-modal__grid">
          <div class="dish-detail-modal__meta">
            <span>Ingredientes</span>
            <p>${dish.ingredients}</p>
          </div>
          <div class="dish-detail-modal__meta">
            <span>Maridaje sugerido</span>
            <p>${dish.pairingNote || 'Selección de bebidas sujeta a la edición.'}</p>
          </div>
          <div class="dish-detail-modal__meta">
            <span>Crédito culinario</span>
            <p>${dish.chefCredit}</p>
          </div>
          <div class="dish-detail-modal__meta">
            <span>Modalidad</span>
            <p>${dish.priceLabel}</p>
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
          <span class="kicker" style="font-size:0.76rem; color: var(--text-light-muted);">Menú conceptual · Sujeto a temporada</span>
          <button type="button" class="btn btn-light btn-sm" data-close-dish>
            Volver al menú
          </button>
        </div>
      </div>
    `;
    dishBackdrop.classList.add('is-open');
    dishBackdrop.setAttribute('aria-hidden', 'false');
  }

  function closeDishDetail() {
    dishBackdrop.classList.remove('is-open');
    dishBackdrop.setAttribute('aria-hidden', 'true');
  }

  function open(edition) {
    currentEdition = edition;
    activeCourse = 'Todos';
    renderEditionModal();
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    backdrop.scrollTop = 0;
    document.body.classList.add('modal-open');
  }

  function close() {
    closeDishDetail();
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop || event.target.closest('[data-close-edition]')) {
      close();
      return;
    }

    const tabBtn = event.target.closest('[data-course-tab]');
    if (tabBtn) {
      activeCourse = tabBtn.dataset.courseTab;
      backdrop.querySelectorAll('.course-tab').forEach((btn) => {
        const selected = btn.dataset.courseTab === activeCourse;
        btn.classList.toggle('is-active', selected);
        btn.setAttribute('aria-selected', String(selected));
      });
      const grid = document.getElementById('edition-dish-grid');
      if (grid) grid.innerHTML = renderDishCards();
      return;
    }

    const discoverBtn = event.target.closest('[data-discover-dish]');
    if (discoverBtn) {
      openDishDetail(discoverBtn.dataset.discoverDish);
      return;
    }

    const bookBtn = event.target.closest('[data-book-edition]');
    if (bookBtn) {
      const id = bookBtn.dataset.bookEdition;
      close();
      if (onSelectForBooking) onSelectForBooking(id);
      return;
    }

    const dessertBtn = event.target.closest('[data-open-dessert]');
    if (dessertBtn) {
      const id = dessertBtn.dataset.openDessert;
      close();
      if (onLaunchDessertStudio) onLaunchDessertStudio(id);
    }
  });

  dishBackdrop.addEventListener('click', (event) => {
    if (event.target === dishBackdrop || event.target.closest('[data-close-dish]')) {
      closeDishDetail();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (dishBackdrop.classList.contains('is-open')) {
        closeDishDetail();
      } else if (backdrop.classList.contains('is-open')) {
        close();
      }
    }
  });

  return { open, close };
}

// --- js/components/bookingSimulator.js ---
/**
 * AROCENA A LA MESA — Registro de Interés Minimalista y Pase Cultural (v2)
 * Conserva intacta la capa `arocenaRepo.js` preparada para Supabase.
 * No procesa pagos ni confirma reservaciones reales.
 */


function initBookingSimulator({ container, editions, onOpenEdition, onToast }) {
  if (!container) return null;

  let selectedEditionId = editions[0]?.id || '';
  let guestsCount = 2;
  let lastSubmission = null;

  function getSelectedEdition() {
    return editions.find((e) => e.id === selectedEditionId) || editions[0];
  }

  function renderPass() {
    const ed = getSelectedEdition();
    const passEl = container.querySelector('#booking-summary-panel');
    if (!passEl || !ed) return;

    const unitPrice = ed.priceMxn;
    const totalEstimated = unitPrice != null ? unitPrice * guestsCount : null;

    passEl.innerHTML = `
      <div class="exhibition-pass">
        <div class="exhibition-pass__banner">
          <img src="${ed.image}" alt="${ed.title}" />
        </div>

        <div class="exhibition-pass__head">
          <div>
            <span class="pill-badge pill-badge--accent" style="--edition-accent:${ed.accentColor};">
              ${ed.editionNumber} · ${STATUS_LABELS[ed.status] || ed.status}
            </span>
            <h3 class="exhibition-pass__title">${ed.title}</h3>
          </div>
          <button type="button" class="btn btn-ghost-light btn-sm" data-preview-menu="${ed.id}">
            Ver menú
          </button>
        </div>

        <div class="exhibition-pass__body">
          <div class="pass-rows">
            <div class="pass-row">
              <span>Fecha</span>
              <strong>${ed.eventDate || 'Por definir (Conceptual)'}</strong>
            </div>
            <div class="pass-row">
              <span>Horario</span>
              <strong>${ed.eventSchedule || 'Por confirmar con el museo'}</strong>
            </div>
            <div class="pass-row">
              <span>Asistentes</span>
              <strong>${guestsCount} ${guestsCount === 1 ? 'lugar' : 'lugares'} (simulación)</strong>
            </div>
            <div class="pass-row">
              <span>Referencia</span>
              <strong>${unitPrice != null ? `$${unitPrice.toLocaleString('es-MX')} MXN / persona` : 'Por establecer'}</strong>
            </div>
            <div class="pass-row">
              <span>Aforo máximo</span>
              <strong>${ed.maxCapacity} invitados (sujeto a autorización)</strong>
            </div>
          </div>

          <div class="pass-total">
            <span class="pass-total__label">Estimado referencial (Sin cobro)</span>
            <span class="pass-total__val">
              ${totalEstimated != null ? `$${totalEstimated.toLocaleString('es-MX')} MXN` : 'Por definir'}
            </span>
          </div>

          <ul class="pass-includes">
            ${ed.includes.map((inc) => `<li>${inc}</li>`).join('')}
          </ul>

          <p class="micro-disclaimer" style="margin:1.15rem 0 0; width:100%;">
            <span><strong>Simulación sin pago:</strong> no confirma reservaciones reales. Arquitectura preparada para futura integración con Supabase y boletaje.</span>
          </p>
        </div>
      </div>
    `;
  }

  function renderConfirmation() {
    const holder = container.querySelector('#booking-confirmation-holder');
    if (!holder) return;

    const saved = getSavedRegistrations();
    if (!lastSubmission && !saved.length) {
      holder.innerHTML = '';
      return;
    }

    const current = lastSubmission || saved[0];
    holder.innerHTML = `
      <div class="booking-confirmation" role="status" aria-live="polite">
        <h4>Interés registrado · Folio ${current.id}</h4>
        <p>
          Gracias, <strong>${current.fullName}</strong>. Guardamos tu simulación para
          <strong>${current.editionTitle}</strong> (${current.guestsCount} ${
            current.guestsCount === 1 ? 'asistente' : 'asistentes'
          }). Esta acción no realiza cobros ni reservas vinculantes.
        </p>
      </div>
    `;
  }

  function renderBase() {
    container.innerHTML = `
      <div class="booking-modern">
        <div>
          <form id="interest-form" class="minimal-form" novalidate>
            <div class="m-field is-full">
              <label for="sim-edition">Experiencia que te interesa</label>
              <select id="sim-edition" name="editionId" required>
                ${editions
                  .map(
                    (ed) => `
                    <option value="${ed.id}" ${ed.id === selectedEditionId ? 'selected' : ''}>
                      ${ed.editionNumber} — ${ed.title}
                    </option>
                  `
                  )
                  .join('')}
              </select>
            </div>

            <div class="m-field">
              <label>Asistentes</label>
              <div class="guest-stepper">
                <button type="button" data-guest-delta="-1" aria-label="Reducir asistentes">−</button>
                <span id="sim-guest-count">${guestsCount}</span>
                <button type="button" data-guest-delta="1" aria-label="Aumentar asistentes">+</button>
              </div>
            </div>

            <div class="m-field">
              <label for="sim-date-pref">Horario preferido</label>
              <input
                id="sim-date-pref"
                name="preferredDateNote"
                type="text"
                placeholder="Ej. Viernes noche / Piloto"
              />
            </div>

            <div class="m-field">
              <label for="sim-name">Nombre completo *</label>
              <input id="sim-name" name="fullName" type="text" required placeholder="Tu nombre" />
            </div>

            <div class="m-field">
              <label for="sim-email">Correo electrónico *</label>
              <input id="sim-email" name="email" type="email" required placeholder="nombre@correo.com" />
            </div>

            <div class="m-field is-full">
              <label for="sim-phone">Teléfono / WhatsApp (opcional)</label>
              <input id="sim-phone" name="phone" type="tel" placeholder="871 000 0000" />
            </div>

            <div class="m-field is-full">
              <label for="sim-requests">Alergias, maridaje sin alcohol o comentarios</label>
              <textarea
                id="sim-requests"
                name="specialRequests"
                rows="2"
                placeholder="Cuéntanos cualquier preferencia..."
              ></textarea>
            </div>

            <div class="m-field is-full" style="margin-top:0.5rem;">
              <button type="submit" class="btn btn-light" style="width:100%;">
                Registrar interés (Simulación sin pago)
              </button>
            </div>
          </form>

          <div id="booking-confirmation-holder"></div>
        </div>

        <aside id="booking-summary-panel"></aside>
      </div>
    `;

    renderPass();
    renderConfirmation();
  }

  container.addEventListener('change', (event) => {
    if (event.target.id === 'sim-edition') {
      selectedEditionId = event.target.value;
      renderPass();
    }
  });

  container.addEventListener('click', (event) => {
    const deltaBtn = event.target.closest('[data-guest-delta]');
    if (deltaBtn) {
      const delta = Number(deltaBtn.dataset.guestDelta);
      guestsCount = Math.max(1, Math.min(8, guestsCount + delta));
      const countEl = container.querySelector('#sim-guest-count');
      if (countEl) countEl.textContent = String(guestsCount);
      renderPass();
      return;
    }

    const previewBtn = event.target.closest('[data-preview-menu]');
    if (previewBtn && onOpenEdition) {
      onOpenEdition(previewBtn.dataset.previewMenu);
    }
  });

  container.addEventListener('submit', async (event) => {
    if (event.target.id !== 'interest-form') return;
    event.preventDefault();

    const form = event.target;
    const formData = new FormData(form);
    const fullName = String(formData.get('fullName') || '').trim();
    const email = String(formData.get('email') || '').trim();

    if (!fullName || !email || !email.includes('@')) {
      if (onToast) onToast('Ingresa tu nombre y un correo válido para registrar tu interés.');
      return;
    }

    const ed = getSelectedEdition();
    const estimatedTotalMxn = ed.priceMxn != null ? ed.priceMxn * guestsCount : null;

    lastSubmission = await submitInterestRegistration({
      editionId: ed.id,
      editionSlug: ed.slug,
      editionTitle: `${ed.editionNumber} — ${ed.title}`,
      fullName,
      email,
      phone: String(formData.get('phone') || '').trim(),
      guestsCount,
      preferredDateNote: String(formData.get('preferredDateNote') || '').trim(),
      specialRequests: String(formData.get('specialRequests') || '').trim(),
      estimatedTotalMxn,
    });

    form.reset();
    const select = container.querySelector('#sim-edition');
    if (select) select.value = selectedEditionId;
    renderConfirmation();
    if (onToast) onToast(`Registro simulado guardado para «${ed.title}».`);
  });

  renderBase();

  return {
    selectEdition(editionId) {
      if (editions.some((e) => e.id === editionId)) {
        selectedEditionId = editionId;
        const select = container.querySelector('#sim-edition');
        if (select) select.value = editionId;
        renderPass();
      }
    },
  };
}

// --- js/app.js ---
/**
 * AROCENA A LA MESA — Motor Editorial y Scrollytelling (v2)
 * Hero fluido por escenas (Apple × 7 Paintings), Tríptico del Concepto,
 * Muro Asimétrico de Exposiciones, Laboratorio Dulce, Temporadas Cromáticas,
 * Espacio Conceptual, Línea de Tiempo y Simulador de Pase Cultural.
 */






let allEditions = [];
let allChefs = [];
let activeCategory = 'Todas';
let activeSeasonId = SEASONAL_EXPERIENCES[0].id;
let toastTimer = null;

function showToast(message) {
  const toastEl = document.getElementById('editorial-toast');
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 4000);
}

/* ----------------------------------------------------------------------------
   MOTOR DE SCROLLYTELLING DEL HERO (FLUIDO, SIN BLOQUEO DE SCROLL)
   ---------------------------------------------------------------------------- */
function initHeroScrollytelling() {
  const storyEl = document.getElementById('inicio');
  if (!storyEl) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dishLayer = storyEl.querySelector('.hero-layer--dish');
  const gestureLayer = storyEl.querySelector('.hero-layer--gesture');
  const hotspots = storyEl.querySelector('.hero-hotspots');
  const beats = Array.from(storyEl.querySelectorAll('.hero-beat'));
  const dots = Array.from(storyEl.querySelectorAll('.hero-scene-dot'));

  if (prefersReduced) {
    beats[0]?.classList.add('is-active');
    dots[0]?.classList.add('is-active');
    return;
  }

  let ticking = false;

  function applyProgress() {
    ticking = false;
    const rect = storyEl.getBoundingClientRect();
    const scrollable = Math.max(1, storyEl.offsetHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, -rect.top / scrollable));

    // Escala y perspectiva sutil del platillo protagonista
    if (dishLayer) {
      const scale = 1.03 + p * 0.16;
      const translateY = p * -24;
      const dishOpacity = p < 0.56 ? 1 : Math.max(0, 1 - (p - 0.56) / 0.28);
      dishLayer.style.transform = `scale(${scale.toFixed(4)}) translate3d(0, ${translateY.toFixed(1)}px, 0)`;
      dishLayer.style.opacity = dishOpacity.toFixed(3);
    }

    // Transición suave al gesto del chef terminando el platillo
    if (gestureLayer) {
      const gestureOpacity = p < 0.48 ? 0 : Math.min(1, (p - 0.48) / 0.3);
      const gScale = 1.12 - gestureOpacity * 0.09;
      gestureLayer.style.opacity = gestureOpacity.toFixed(3);
      gestureLayer.style.transform = `scale(${gScale.toFixed(4)})`;
    }

    // Hotspots de ingredientes en la escena intermedia
    if (hotspots) {
      const showHotspots = p >= 0.28 && p <= 0.72;
      hotspots.style.opacity = showHotspots ? '1' : '0';
      hotspots.classList.toggle('is-active', showHotspots);
    }

    // Determinar escena narrativa activa (0, 1 o 2)
    const activeBeatIdx = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
    beats.forEach((beat, i) => beat.classList.toggle('is-active', i === activeBeatIdx));
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === activeBeatIdx));
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(applyProgress);
    }
  }

  // Permitir saltar a cualquier escena haciendo clic en 01 / 02 / 03
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.sceneIndex);
      const scrollable = Math.max(1, storyEl.offsetHeight - window.innerHeight);
      const targets = [0, 0.48, 0.92];
      const top = storyEl.offsetTop + scrollable * (targets[idx] ?? 0);
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  applyProgress();
}

/* ----------------------------------------------------------------------------
   01 · TRÍPTICO FOTOGRÁFICO DEL CONCEPTO
   ---------------------------------------------------------------------------- */
function renderConceptTriptych() {
  const el = document.getElementById('concept-triptych');
  if (!el) return;

  el.innerHTML = CONCEPT_FORMATS.map(
    (fmt, idx) => `
      <article
        class="triptych-panel ${idx === 0 ? 'is-expanded' : ''}"
        data-triptych-filter="${fmt.categoryFilter}"
        tabindex="0"
        role="button"
        aria-label="Explorar formato: ${fmt.title}"
      >
        <img class="triptych-panel__img" src="${fmt.image}" alt="${fmt.title}" loading="lazy" />
        <div class="triptych-panel__scrim"></div>
        <div class="triptych-panel__top">
          <span class="triptych-panel__num">${fmt.number}</span>
          <span class="pill-badge pill-badge--dark">${fmt.tag}</span>
        </div>
        <div class="triptych-panel__content">
          <h3 class="triptych-panel__title">${fmt.title}</h3>
          <p class="triptych-panel__desc">${fmt.description}</p>
          <span class="triptych-panel__action">Ver ediciones →</span>
        </div>
      </article>
    `
  ).join('');

  el.addEventListener('mouseenter', (event) => {
    const panel = event.target.closest('.triptych-panel');
    if (!panel) return;
    el.querySelectorAll('.triptych-panel').forEach((p) => p.classList.toggle('is-expanded', p === panel));
  }, true);
}

/* ----------------------------------------------------------------------------
   02 · MURO ASIMÉTRICO DE EDICIONES
   ---------------------------------------------------------------------------- */
function renderFilterBar() {
  const bar = document.getElementById('editions-filter-pills');
  if (!bar) return;

  bar.innerHTML = EDITION_CATEGORIES.map(
    (cat) => `
      <button
        type="button"
        class="filter-pill ${activeCategory === cat ? 'is-active' : ''}"
        data-filter-category="${cat}"
        aria-pressed="${activeCategory === cat}"
      >
        ${cat}
      </button>
    `
  ).join('');
}

function renderExhibitionWall() {
  const grid = document.getElementById('editions-grid');
  const counter = document.getElementById('editions-filter-count');
  if (!grid) return;

  const filtered =
    activeCategory === 'Todas'
      ? allEditions
      : allEditions.filter((ed) => ed.category === activeCategory);

  if (counter) {
    counter.textContent = `${filtered.length} ${
      filtered.length === 1 ? 'exposición' : 'exposiciones'
    }`;
  }

  grid.innerHTML = filtered
    .map((ed) => {
      const spanClass = activeCategory === 'Todas' ? `span-${ed.layoutSpan}` : '';
      const statusText = STATUS_LABELS[ed.status] || ed.status;

      const metaBits = [`${ed.coursesCount} tiempos`];
      if (ed.eventDate) metaBits.push(ed.eventDate);
      if (ed.priceMxn != null) metaBits.push(`$${Number(ed.priceMxn).toLocaleString('es-MX')} MXN`);
      if (ed.chefLabel) metaBits.push(ed.chefLabel);

      return `
        <article
          class="exhibition-poster ${spanClass}"
          style="--edition-accent:${ed.accentColor}; --edition-surface:${ed.surfaceTint};"
          data-poster-open="${ed.id}"
        >
          <div class="exhibition-poster__media">
            <img src="${ed.image}" alt="${ed.title}" loading="lazy" />
          </div>
          <div class="exhibition-poster__scrim"></div>

          <div class="exhibition-poster__top">
            <span class="exhibition-poster__num">${ed.editionNumber} · ${ed.category}</span>
            <div style="display:flex; gap:0.45rem; flex-wrap:wrap; justify-content:flex-end;">
              ${ed.hasDessertActivity ? '<span class="pill-badge pill-badge--light">Incluye laboratorio dulce</span>' : ''}
              <span class="pill-badge pill-badge--dark">${statusText}</span>
            </div>
          </div>

          <div class="exhibition-poster__body">
            <span class="exhibition-poster__theme">${ed.artisticTheme}</span>
            <h3 class="exhibition-poster__title">${ed.title}</h3>
            <p class="exhibition-poster__desc">${ed.shortDescription}</p>
            <div class="exhibition-poster__meta">
              ${metaBits.map((b) => `<span>${b}</span>`).join('')}
            </div>
            <div class="exhibition-poster__actions">
              <button type="button" class="btn btn-light btn-sm" data-open-edition="${ed.id}">
                Explorar exposición y menú →
              </button>
              <button type="button" class="btn btn-ghost-light btn-sm" data-simulate-edition="${ed.id}">
                Registrar interés
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

/* ----------------------------------------------------------------------------
   04 · LOOKBOOK DE CHEFS INVITADOS (PERFILES DEMOSTRATIVOS)
   ---------------------------------------------------------------------------- */
function renderChefsLookbook() {
  const el = document.getElementById('chefs-grid');
  if (!el) return;

  el.innerHTML = allChefs
    .map(
      (chef, idx) => `
      <article class="chef-feature reveal reveal-delay-${idx + 1}">
        <div class="chef-feature__frame">
          <img src="${chef.image}" alt="${chef.name}" loading="lazy" />
          <span class="pill-badge pill-badge--dark chef-feature__stamp">${chef.badge}</span>
        </div>
        <div class="chef-feature__meta">
          <span class="chef-feature__project">${chef.project}</span>
          <h3 class="chef-feature__name">${chef.name}</h3>
          <p class="chef-feature__specialty">${chef.specialty}</p>
          <p class="chef-feature__quote">${chef.philosophy}</p>
          <div class="chef-feature__tags">
            ${chef.featuredMenus.map((m) => `<span class="chef-feature__tag">${m}</span>`).join('')}
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

/* ----------------------------------------------------------------------------
   05 · ESCENARIO CROMÁTICO DE TEMPORADAS (FAENA × SKETCH)
   ---------------------------------------------------------------------------- */
function renderSeasonsStage() {
  const section = document.getElementById('temporadas');
  const root = document.getElementById('seasons-interactive-root');
  if (!section || !root) return;

  const active = SEASONAL_EXPERIENCES.find((s) => s.id === activeSeasonId) || SEASONAL_EXPERIENCES[0];
  section.style.setProperty('--season-bg', active.bgHex);
  section.style.setProperty('--season-accent', active.accentHex);

  root.innerHTML = `
    <div class="seasons-interactive">
      <div class="seasons-list" role="tablist" aria-label="Temporadas culturales">
        ${SEASONAL_EXPERIENCES.map(
          (season) => `
          <button
            type="button"
            role="tab"
            aria-selected="${season.id === active.id}"
            class="season-row ${season.id === active.id ? 'is-active' : ''}"
            data-season-id="${season.id}"
          >
            <span class="season-row__title">${season.title}</span>
            <span class="season-row__calendar">${season.calendar}</span>
          </button>
        `
        ).join('')}
      </div>

      <article class="season-showcase">
        <div class="season-showcase__media">
          <img src="${active.image}" alt="${active.title}" />
        </div>
        <div class="season-showcase__body">
          <span class="pill-badge pill-badge--dark">${active.calendar} · ${active.format}</span>
          <h3 class="season-showcase__tagline">${active.tagline}</h3>
          <p class="season-showcase__desc">${active.description}</p>
          <button
            type="button"
            class="btn btn-light btn-sm"
            data-open-edition-slug="${active.editionSlug}"
          >
            Ver edición conceptual →
          </button>
        </div>
      </article>
    </div>
  `;
}

/* ----------------------------------------------------------------------------
   06 · LÍNEA DE TIEMPO DE EVOLUCIÓN DEL PROYECTO
   ---------------------------------------------------------------------------- */
function renderVision() {
  const timelineEl = document.getElementById('vision-timeline');
  if (timelineEl) {
    timelineEl.innerHTML = `
      <div class="vision-timeline__track" aria-hidden="true">
        <div class="vision-timeline__fill"></div>
      </div>
      ${VISION_TIMELINE.map(
        (item, idx) => `
          <article class="timeline-node" data-step-index="${idx}">
            <span class="timeline-node__dot"></span>
            <span class="timeline-node__step">${item.step}</span>
            <span class="timeline-node__phase">${item.phase}</span>
            <h3 class="timeline-node__title">${item.title}</h3>
            <p class="timeline-node__desc">${item.description}</p>
          </article>
        `
      ).join('')}
    `;
    initVisionProgressLine(timelineEl);
  }

  const opsEl = document.getElementById('ops-ribbon');
  if (opsEl) {
    opsEl.innerHTML = OPERATIONAL_PILLARS.map(
      (op) => `<div class="ops-pill"><span>${op.code}</span>${op.label}</div>`
    ).join('');
  }
}

function initVisionProgressLine(timelineEl) {
  const section = document.getElementById('vision');
  const nodes = Array.from(timelineEl.querySelectorAll('.timeline-node'));
  if (!section || !nodes.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    timelineEl.style.setProperty('--vision-p', '1');
    nodes.forEach((n) => n.classList.add('is-reached'));
    return;
  }

  let ticking = false;

  function update() {
    ticking = false;
    const rect = timelineEl.getBoundingClientRect();
    const vh = window.innerHeight;
    // Comienza a dibujarse al entrar en el tercio inferior del viewport y llega a 100% al cruzar el centro-alto
    const startY = vh * 0.86;
    const endY = vh * 0.28;
    const raw = (startY - rect.top) / Math.max(1, startY - endY + rect.height * 0.35);
    const p = Math.min(1, Math.max(0, raw));

    timelineEl.style.setProperty('--vision-p', p.toFixed(4));

    const thresholds = [0.06, 0.48, 0.88];
    nodes.forEach((node, idx) => {
      node.classList.toggle('is-reached', p >= thresholds[idx]);
    });
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
}

/* ----------------------------------------------------------------------------
   NAVEGACIÓN Y REVELACIÓN SUAVE AL SCROLL
   ---------------------------------------------------------------------------- */
function initNavAndReveal() {
  const header = document.getElementById('site-header');
  const toggleBtn = document.getElementById('nav-toggle');
  const closeDrawerBtn = document.getElementById('mobile-drawer-close');
  const drawer = document.getElementById('mobile-drawer');

  function updateHeader() {
    header?.classList.toggle('is-scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('modal-open', open);
  }

  toggleBtn?.addEventListener('click', () => setDrawer(true));
  closeDrawerBtn?.addEventListener('click', () => setDrawer(false));
  drawer?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setDrawer(false)));

  document.documentElement.classList.add('has-reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -16px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

/* ----------------------------------------------------------------------------
   BOOTSTRAP
   ---------------------------------------------------------------------------- */
async function bootstrap() {
  [allEditions, allChefs] = await Promise.all([fetchEditions(), fetchChefs()]);

  initHeroScrollytelling();
  renderConceptTriptych();
  renderFilterBar();
  renderExhibitionWall();
  renderChefsLookbook();
  renderSeasonsStage();
  renderVision();

  let bookingApi = null;
  let dessertStudioApi = null;

  const editionModal = createEditionModal({
    onSelectForBooking(editionId) {
      bookingApi?.selectEdition(editionId);
      document.getElementById('reservaciones')?.scrollIntoView({ behavior: 'smooth' });
    },
    onLaunchDessertStudio(editionId) {
      dessertStudioApi?.selectEdition(editionId);
      document.getElementById('crea-tu-obra')?.scrollIntoView({ behavior: 'smooth' });
    },
  });

  function openEdition(idOrSlug) {
    const edition = allEditions.find((e) => e.id === idOrSlug || e.slug === idOrSlug);
    if (edition) editionModal.open(edition);
  }

  dessertStudioApi = initDessertStudio({
    container: document.getElementById('dessert-studio-root'),
    editions: allEditions,
    onOpenEdition: openEdition,
  });

  bookingApi = initBookingSimulator({
    container: document.getElementById('booking-simulator-root'),
    editions: allEditions,
    onOpenEdition: openEdition,
    onToast: showToast,
  });

  // Cambio cromático al pasar el cursor o hacer clic en Temporadas
  const seasonsRoot = document.getElementById('seasons-interactive-root');
  seasonsRoot?.addEventListener('mouseover', (event) => {
    const row = event.target.closest('[data-season-id]');
    if (row && row.dataset.seasonId !== activeSeasonId) {
      activeSeasonId = row.dataset.seasonId;
      renderSeasonsStage();
    }
  });

  document.addEventListener('click', (event) => {
    const seasonRow = event.target.closest('[data-season-id]');
    if (seasonRow) {
      activeSeasonId = seasonRow.dataset.seasonId;
      renderSeasonsStage();
      return;
    }

    const triptychPanel = event.target.closest('[data-triptych-filter]');
    if (triptychPanel) {
      activeCategory = triptychPanel.dataset.triptychFilter;
      renderFilterBar();
      renderExhibitionWall();
      document.getElementById('ediciones')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const filterBtn = event.target.closest('[data-filter-category]');
    if (filterBtn) {
      activeCategory = filterBtn.dataset.filterCategory;
      renderFilterBar();
      renderExhibitionWall();
      return;
    }

    const simBtn = event.target.closest('[data-simulate-edition]');
    if (simBtn) {
      bookingApi?.selectEdition(simBtn.dataset.simulateEdition);
      document.getElementById('reservaciones')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const openBtn = event.target.closest('[data-open-edition]');
    if (openBtn) {
      openEdition(openBtn.dataset.openEdition);
      return;
    }

    const openSlugBtn = event.target.closest('[data-open-edition-slug]');
    if (openSlugBtn) {
      openEdition(openSlugBtn.dataset.openEditionSlug);
      return;
    }

    const poster = event.target.closest('[data-poster-open]');
    if (poster && !event.target.closest('button')) {
      openEdition(poster.dataset.posterOpen);
    }
  });

  initNavAndReveal();
}

bootstrap();

})();