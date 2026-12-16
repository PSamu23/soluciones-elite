/**
 * ============================================================
 *  GRUPO SOLUCIONES ÉLITE — Archivo de Configuración
 *  Edita este archivo para actualizar todo el contenido
 *  del sitio sin tocar el código fuente.
 * ============================================================
 */

const GSE = {

    /* ── DOMINIO DEL SITIO ───────────────────────────────────── */
  // ← EDITAR AQUÍ cuando tengas tu dominio definitivo.
  //   Ahora en Netlify será algo como: "https://grupoelit.netlify.app"
  //   Cuando compres dominio propio: "https://www.gruposoluciones.hn"
  //   (sin barra al final)
  siteUrl: "https://www.solucioneselite.com",

  /* ── DRON FLOTANTE ───────────────────────────────────────── */
  // DJI Mini 5 Pro (equipo propio de GSE): en teléfono acompaña al
  // bajar por la página; en computadora reemplaza al mouse.
  droneImage: "img/mini-5-pro.png",
  /* ── EMPRESA ─────────────────────────────────────────── */
  empresa: {
    nombre:            "Grupo Soluciones Élite",
    slogan:            "Nos elevamos juntos",
    descripcion:       "Empresa hondureña de limpieza e inspección con drones, con sede en San Pedro Sula y cobertura en todo Honduras: limpieza de fachadas, techos y paneles solares, inspección termográfica, fumigación agrícola y Tours 360 interactivos, con piloto RPAS certificado y operaciones conforme a la normativa de la AHAC.",
    whatsapp:          "+50489775763",          // ← EDITAR: número con código de país
    whatsappMensaje:   "Hola! Me interesa conocer más sobre sus servicios de drones. ¿Me pueden dar información?",
    email:             "ventas@solucioneselite.com",  // ← EDITAR
    telefono:          "+504 8977-5763",             // ← EDITAR
    ubicacion:         "San Pedro Sula, Cortés, Honduras", // ← EDITAR
    instagram:         "https://www.instagram.com/gruposolucioneselite/",  // ← URL completa
    facebook:          "https://www.facebook.com/profile.php?id=61582240800999", // ← URL completa
    tiktok:            "https://www.tiktok.com/@gruposolucioneselite",  // ← EDITAR: URL completa de TikTok (ej: "https://www.tiktok.com/@gruposolucioneselite")
    logoUrl:           "",  // ← EDITAR: ruta a logo PNG/SVG (dejar vacío para usar texto)
  },

  
  /* ── COLORES (deben coincidir con style.css) ─────────── */
  colores: {
    principal:  "#012C3C",
    secundario: "#0A4A63",
    acento:     "#C9A84C",
    blanco:     "#FFFFFF",
    gris:       "#A8A8A8",
  },

  /* ── HERO ─────────────────────────────────────────────── */
  hero: {
    badge:          "San Pedro Sula, Honduras · Piloto RPAS certificado AHAC",
    titulo:         "Limpieza con drones en",
    tituloDestacado:"Honduras",
    subtitulo:      "Limpiamos e inspeccionamos fachadas, techos y paneles solares con drones profesionales en San Pedro Sula y todo Honduras, sin andamios y sin poner en riesgo a tu personal. Operamos conforme a la normativa de la AHAC.",
    botonPrimario:  "Contáctanos por WhatsApp",
    botonSecundario:"Ver Servicios",
  },

  /* ── SERVICIOS ────────────────────────────────────────── */
/* ── SERVICIOS ────────────────────────────────────────── */
servicios: [
  {
    icono:          "building",
    imagen:         "img/matrice-fachada.jpg",
    imagenAlt:      "Matrice de GSE lavando con chorro a presión la cornisa de una fachada",
    imagenPosicion: "center 32%",
    titulo:         "Limpieza de Fachadas y Techos con Drones",
    descripcion:    "Utilizamos drones de alta presión diseñados para la limpieza de cristales y fachadas en altura, eliminando la necesidad de andamios y reduciendo significativamente los tiempos de ejecución.",
    caracteristicas:[
      "Limpieza sin andamios",
      "Alta presión controlada",
      "Reducción de tiempo hasta 50%",
      "Seguridad para personal y transeúntes"
    ],
  },
  {
    icono:          "sun",
    imagen:         "img/matrice-paneles-solares-2.jpg",
    imagenAlt:      "DJI Matrice M400 lavando una fila de paneles solares con lanza negra, boquilla de punta naranja y manguera negra suspendida",
    imagenPosicion: "55% 30%",
    etiqueta:       "Imagen referencial · equipo GSE",
    titulo:         "Limpieza de Paneles Solares con Drones",
    descripcion:    "Nuestros drones aplican soluciones de limpieza de forma uniforme y delicada, eliminando polvo y suciedad sin riesgo de dañar las celdas solares.",
    caracteristicas:[
      "Limpieza sin contacto directo",
      "Protección contra microfisuras",
      "Aplicación uniforme",
      "Optimización del rendimiento energético"
    ],
  },
  {
    icono:          "inspect",
    imagen:         "img/control-dji-operacion.jpg",
    imagenAlt:      "Control DJI de GSE en operación, mostrando el techo en vivo durante el vuelo",
    imagenPosicion: "center 42%",
    titulo:         "Inspección Termográfica de Fachadas y Techos",
    descripcion:    "Detectamos patologías estructurales mediante cámaras de alta resolución y sensores térmicos, permitiendo mantenimiento preventivo sin infraestructura pesada.",
    caracteristicas:[
      "Cámaras de alta resolución",
      "Sensores térmicos",
      "Detección de grietas y humedades",
      "Reportes técnicos detallados"
    ],
  },
  {
    icono:          "drone",
    imagen:         "img/agras-t55-fumigacion.jpg",
    imagenAlt:      "Foto publicitaria de DJI: Agras T55 fumigando un cultivo",
    imagenPosicion: "center 46%",
    etiqueta:       "Equipo a incorporar · DJI Agras T55",
    titulo:         "Fumigación Agrícola con Drones",
    descripcion:    "Fumigación agrícola de grandes extensiones de forma rápida, precisa y eficiente, con distribución homogénea del producto. Servicio en incorporación con el DJI Agras T55.",
    caracteristicas:[
      "Tecnología ULV",
      "Cobertura de grandes áreas",
      "Distribución homogénea",
      "Reducción del impacto ambiental"
    ],
  },
],

  /* ── POR QUÉ NOSOTROS ─────────────────────────────────── */
  porQueNosotros: [
    {
      icono:       "award",
      titulo:      "Pilotos Certificados",
      descripcion: "Nuestro equipo cuenta con certificaciones oficiales de la agencia Hondureña de Aeronáutica Civil.",
    },
    {
      icono:       "rocket",
      titulo:      "Equipo Profesional Propio",
      descripcion: "Trabajamos con el DJI Matrice M400 para limpieza e inspección industrial y el DJI Mini 5 Pro para inspección, fotografía aérea y Tours 360.",
    },
    {
      icono:       "lightning",
      titulo:      "Respuesta Rápida",
      descripcion: "Disponibilidad para proyectos urgentes, movilización en 24 horas y respuesta a cotizaciones en menos de 24 horas.",
    },
  ],

  /* ── MISIÓN & VISIÓN ──────────────────────────────────── */
  misionVision: {
    mision: {
      icono:  "target",
      titulo: "Nuestra Misión",
      texto:  "Impulsar el crecimiento de nuestros clientes  mediante soluciones aéreas innovadoras, seguras y de alta precisión.",
    },
    vision: {
      icono:  "eye",
      titulo: "Nuestra Visión",
      texto:  "Ser el referente tecnológico líder en el país, transformando la eficiencia operativa a través de nuestra visión desde el aire.",
    },
  },

  /* ── FAQ ─────────────────────────────────────────────── */
preguntas: [
  {
    pregunta: "¿Qué servicios con drones ofrece Grupo Soluciones Élite en Honduras?",
    respuesta: "Limpieza de fachadas y techos, limpieza de paneles solares, inspección termográfica de fachadas y techos, fumigación agrícola (servicio en incorporación con el DJI Agras T55) y Tours 360 interactivos.",
  },
  {
    pregunta: "¿Qué tipos de drones utilizan?",
    respuesta: "Trabajamos con el DJI Matrice M400 para limpieza e inspección industrial y el DJI Mini 5 Pro para inspección, fotografía aérea y Tours 360. La fumigación se incorporará con el DJI Agras T55.",
  },
  {
    pregunta: "¿Gestionan los permisos de vuelo?",
    respuesta: "Sí, contamos con todos los permisos como operadores RPAS en Honduras. Nuestros pilotos están certificados oficialmente y cumplimos con la normativa vigente.",
  },
  {
    pregunta: "¿En qué zonas geográficas operan?",
    respuesta: "Operamos a nivel nacional, con capacidad de movilizarnos a cualquier zona del país, incluyendo áreas de difícil acceso. Nuestra sede está en San Pedro Sula, Cortés, Honduras.",
  },
  {
    pregunta: "¿Cuánto tiempo tarda un proyecto típico?",
    respuesta: "El tiempo estimado depende de varios factores, como la altura y la complejidad del proyecto. Cada servicio se planifica de forma personalizada, envianos un mensaje para darte una cotización con tiempos específicos.",
  },
  {
    pregunta: "¿Qué condiciones climáticas afectan las operaciones?",
    respuesta: "Las lluvias fuertes pueden afectar las operaciones. Sin embargo, lluvias leves no representan inconvenientes significativos para nuestros servicios.",
  },
  {
    pregunta: "¿Cómo solicito una cotización?",
    respuesta: "Puedes contactarnos por WhatsApp al +504 8977-5763, por correo a ventas@solucioneselite.com o con el formulario de esta página. Te responderemos con una propuesta personalizada en menos de 24 horas.",
  },
  {
    pregunta: "¿Cuentan con seguros o respaldo en sus operaciones?",
    respuesta: "Operamos conforme a la normativa de la AHAC, con piloto RPAS certificado, análisis de riesgo del sitio y estrictos estándares de seguridad en cada operación. Antes de cada proyecto revisamos contigo las condiciones y responsabilidades del servicio.",
  },
  {
    pregunta: "¿Los pilotos están certificados?",
    respuesta: "Sí, contamos con pilotos certificados oficialmente por RPAS, garantizando operaciones seguras y profesionales.",
  },
],

  /* ── CONTACTO ─────────────────────────────────────────── */
  contacto: {
    titulo:    "Cotizá tu servicio con drones en Honduras",
    subtitulo: "Contáctanos desde San Pedro Sula o cualquier zona de Honduras y recibe una cotización personalizada sin costo, por WhatsApp, correo o el formulario.",
    boton:     "Hablar por WhatsApp ahora",
  },

  /* ── FOOTER ───────────────────────────────────────────── */
  footer: {
    texto:  "© 2026 Grupo Soluciones Élite. Todos los derechos reservados.",
    slogan: "Nos elevamos juntos",
  },
};
