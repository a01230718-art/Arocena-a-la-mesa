/**
 * AROCENA A LA MESA — Concepto, Temporadas, Espacio y Evolución (v2.1)
 * Lenguaje claro, cercano y cultural.
 */

export const CONCEPT_FORMATS = [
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

export const SEASONAL_EXPERIENCES = [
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

export const VISION_TIMELINE = [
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

export const OPERATIONAL_PILLARS = [
  { code: 'OP·01', label: 'Espacios y aforo autorizados' },
  { code: 'OP·02', label: 'Protección de obras y colecciones' },
  { code: 'OP·03', label: 'Higiene y proveedores acreditados' },
  { code: 'OP·04', label: 'Limpieza, montaje y permisos' },
];
