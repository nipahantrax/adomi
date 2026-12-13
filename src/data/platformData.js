/**
 * Plano Maestro Adomi — Médicos a Domicilio (Telemedicina & Atención Directa).
 * Capa de datos híbrida Local-Global (Bolivia -> Exterior). Desarrollado por Lextech Global.
 */

export const PLATFORM_WHATSAPP_NUMBER = '59176264631';
export const PLATFORM_PHONE_DISPLAY = '76264631';

export const INITIAL_GEO_CATALOG = [
  {
    id: 'bo',
    country: 'Bolivia',
    currency: 'Bs',
    currencySymbol: 'Bs.',
    paymentRail: 'QR Simple',
    paymentMethods: ['QR Simple', 'Efectivo', 'Transferencia bancaria'],
    emergencyNumbers: '160 / 911',
    founderAnnualPrice: 1000,
    eliteAnnualPrice: 1950,
    cities: [
      {
        id: 'cbba',
        name: 'Cochabamba',
        zones: [
          'Cala Cala',
          'Zona Norte',
          'Queru Queru',
          'Centro',
          'Sarco',
          'Tiquipaya',
          'Sacaba',
          'Zona Sur',
        ],
      },
      {
        id: 'lpz',
        name: 'La Paz',
        zones: [
          'Sopocachi',
          'Calacoto',
          'San Miguel',
          'Miraflores',
          'Obrajes',
          'Achumani',
          'Centro',
        ],
      },
      {
        id: 'scz',
        name: 'Santa Cruz',
        zones: [
          'Equipetrol',
          'Urbarí',
          'Zona Norte',
          'Las Palmas',
          'Centro',
          'Urubó',
          'Plan 3000',
        ],
      },
    ],
  },
  {
    id: 'cl',
    country: 'Chile',
    currency: 'CLP',
    currencySymbol: 'CLP $',
    paymentRail: 'Stripe / Tarjeta',
    paymentMethods: ['Tarjeta de crédito / Stripe', 'Transferencia', 'Efectivo'],
    emergencyNumbers: '131',
    founderAnnualPrice: 135000,
    eliteAnnualPrice: 260000,
    cities: [
      {
        id: 'scl',
        name: 'Santiago',
        zones: ['Providencia', 'Las Condes', 'Ñuñoa', 'Santiago Centro', 'Vitacura'],
      },
    ],
  },
  {
    id: 'mx',
    country: 'México',
    currency: 'MXN',
    currencySymbol: 'MXN $',
    paymentRail: 'Stripe / Tarjeta',
    paymentMethods: ['Tarjeta / Stripe', 'SPEI', 'Efectivo'],
    emergencyNumbers: '911',
    founderAnnualPrice: 2600,
    eliteAnnualPrice: 4900,
    cities: [
      {
        id: 'cdmx',
        name: 'Ciudad de México',
        zones: ['Roma Norte', 'Condesa', 'Polanco', 'Del Valle', 'Coyoacán'],
      },
    ],
  },
];

export const MODALITIES = [
  {
    id: 'domicilio',
    label: 'A Domicilio',
    shortLabel: 'Domicilio',
    helper: 'El médico va a tu casa u hotel',
  },
  {
    id: 'telemedicina',
    label: 'Telemedicina',
    shortLabel: 'Telemedicina',
    helper: 'Videoconsulta inmediata en celular',
  },
  {
    id: 'consultorio',
    label: 'En Consultorio',
    shortLabel: 'Consultorio',
    helper: 'Atención presencial programada',
  },
];

/**
 * 8 Accesos Rápidos visuales (Pantalla 1.1) para evitar escribir.
 */
export const QUICK_SPECIALTIES = [
  {
    id: 'medicina-general',
    name: 'Medicina General',
    subtitle: 'Fiebre, gripe, dolor, chequeo en casa',
    iconName: 'Stethoscope',
  },
  {
    id: 'pediatria',
    name: 'Pediatría',
    subtitle: 'Niños y bebés a domicilio',
    iconName: 'Baby',
  },
  {
    id: 'cardiologia',
    name: 'Cardiología',
    subtitle: 'Presión alta, ECG en casa, corazón',
    iconName: 'HeartPulse',
  },
  {
    id: 'ginecologia',
    name: 'Ginecología',
    subtitle: 'Control femenino y embarazo',
    iconName: 'ShieldPlus',
  },
  {
    id: 'enfermeria',
    name: 'Enfermería / Inyectables',
    subtitle: 'Sueros, curaciones, inyecciones',
    iconName: 'Syringe',
  },
  {
    id: 'fisioterapia',
    name: 'Fisioterapia',
    subtitle: 'Espalda, rehabilitación en hogar',
    iconName: 'Activity',
  },
  {
    id: 'medicina-interna',
    name: 'Medicina Interna',
    subtitle: 'Diabetes, tiroides, adultos mayores',
    iconName: 'UserCheck',
  },
  {
    id: 'otorrino',
    name: 'Otorrinolaringología',
    subtitle: 'Dolor de oído, garganta, sinusitis',
    iconName: 'Ear',
  },
];

/**
 * Diccionario de lenguaje cotidiano -> especialidad técnica (Principio 1.3).
 */
export const SYMPTOM_MAPPINGS = [
  {
    keywords: ['dolor de oido', 'oido', 'zumbido', 'garganta', 'amigdalas', 'sinusitis', 'nariz'],
    specialty: 'Otorrinolaringología',
    fallbackSpecialty: 'Medicina General',
    everydayLabel: 'Dolor de oído, garganta o vías respiratorias altas',
  },
  {
    keywords: ['fiebre en ninos', 'nino', 'bebe', 'pediatra', 'tos bebe', 'vacuna', 'diarrea nino', 'hijo'],
    specialty: 'Pediatría',
    fallbackSpecialty: 'Medicina General',
    everydayLabel: 'Fiebre o síntomas en niños y bebés',
  },
  {
    keywords: ['presion alta', 'presion', 'corazon', 'pecho', 'palpitaciones', 'electro', 'hipertension'],
    specialty: 'Cardiología',
    fallbackSpecialty: 'Medicina Interna',
    everydayLabel: 'Presión arterial alta o chequeo cardiovascular',
  },
  {
    keywords: ['azucar', 'diabetes', 'tiroides', 'colesterol', 'adulto mayor', 'abuelo', 'cronico', 'internista'],
    specialty: 'Medicina Interna',
    fallbackSpecialty: 'Medicina General',
    everydayLabel: 'Control de diabetes, adulto mayor o enfermedades crónicas',
  },
  {
    keywords: ['inyeccion', 'inyectable', 'suero', 'curacion', 'herida', 'sonda', 'enfermera', 'presion domicilio'],
    specialty: 'Enfermería / Inyectables',
    fallbackSpecialty: 'Medicina General',
    everydayLabel: 'Inyectables, sueros a domicilio o curaciones',
  },
  {
    keywords: ['espalda', 'lumbar', 'cuello', 'rodilla', 'musculo', 'rehabilitacion', 'fisio', 'contractura'],
    specialty: 'Fisioterapia',
    fallbackSpecialty: 'Medicina General',
    everydayLabel: 'Dolor muscular, espalda o rehabilitación física',
  },
  {
    keywords: ['embarazo', 'mujer', 'prenatal', 'ecografia', 'menstruacion', 'ginecologa'],
    specialty: 'Ginecología',
    fallbackSpecialty: 'Medicina General',
    everydayLabel: 'Salud femenina y control ginecológico',
  },
  {
    keywords: ['fiebre', 'gripe', 'resfrio', 'tos', 'estomago', 'dolor de cabeza', 'infeccion', 'mareo', 'malestar'],
    specialty: 'Medicina General',
    fallbackSpecialty: 'Medicina Interna',
    everydayLabel: 'Consulta médica general a domicilio',
  },
];

export function normalizeText(text = '') {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/**
 * Traduce una búsqueda libre ("dolor de oído", "fiebre en niños") a especialidad sugerida.
 */
export function translateSymptomQuery(rawQuery = '') {
  const q = normalizeText(rawQuery);
  if (!q || q.length < 3) return null;

  for (const item of SYMPTOM_MAPPINGS) {
    if (item.keywords.some((kw) => q.includes(kw) || kw.includes(q))) {
      return item;
    }
  }
  return null;
}

export const SUBSCRIPTION_PLANS = [
  {
    id: 'free',
    name: 'Plan Inicio / Prueba',
    priceBs: 0,
    periodLabel: 'Gratis',
    leadLimit: 5,
    badge: 'Sin barreras',
    features: [
      'Perfil público visible en tu ciudad',
      'Hasta 5 contactos de WhatsApp por mes',
      'Recepción de consultas básicas',
    ],
  },
  {
    id: 'founder',
    name: 'Plan Profesional Fundador',
    priceBs: 1000,
    periodLabel: '/ año',
    leadLimit: 9999,
    recommended: true,
    badge: 'Más elegido · Se paga con 4 visitas',
    features: [
      'Contactos de WhatsApp y reservas ilimitadas',
      'Insignia azul de Matrícula Verificada',
      'Termómetro de Retorno (ROI) y panel de pacientes',
      'Emisor de Recetas e Indicaciones PDF',
      'Prioridad en el carrusel "Disponible Ahora"',
    ],
  },
  {
    id: 'elite',
    name: 'Plan Élite / Clínica',
    priceBs: 1950,
    periodLabel: '/ año',
    leadLimit: 99999,
    badge: 'Máxima visibilidad + IA',
    features: [
      'Posicionamiento destacado #1 en tu ciudad y zonas',
      'Video reel promocional verificado en perfil',
      'Recordatorios automáticos sincronizados con Google Calendar',
      'Asistente IA de dictado clínico y notas médicas',
    ],
  },
];

/**
 * Red inicial de médicos ficticios verificados en Bolivia y exterior.
 */
export const INITIAL_DOCTORS = [
  {
    id: 'dra-valeria-mendoza',
    name: 'Dra. Valeria Mendoza Quispe',
    specialty: 'Medicina General',
    subspecialty: 'Medicina Familiar y Atención Domiciliaria Integral',
    licenseNumber: 'MP-31482 · Col. Méd. CBBA',
    ministryVerified: true,
    verified: true,
    suspended: false,
    planId: 'elite',
    planExpiresAt: '2027-12-13',
    experienceYears: 14,
    rating: 4.9,
    reviewsCount: 128,
    countryId: 'bo',
    cityId: 'cbba',
    zones: ['Cala Cala', 'Zona Norte', 'Queru Queru', 'Centro', 'Sarco'],
    modalities: ['domicilio', 'telemedicina', 'consultorio'],
    prices: { domicilio: 250, telemedicina: 110, consultorio: 180 },
    availableNow: true,
    availableBlock: 'Todo el día',
    statusText: 'Atiende a domicilio hoy hasta las 22:00',
    etaMinutes: 28,
    mapCoords: { x: 48, y: 34 },
    photo: '/images/doctora-valeria.jpg',
    whatsapp: PLATFORM_WHATSAPP_NUMBER,
    officeAddress: 'Av. América Oeste #482, Consultorio 402, Cala Cala',
    paymentMethods: ['Efectivo', 'QR Simple', 'Transferencia'],
    videoPresentation: {
      durationSec: 30,
      headline: 'Cómo realizo la visita médica en tu domicilio',
      transcript:
        'Hola, soy la Dra. Valeria Mendoza. Llego a tu domicilio con maletín clínico completo, oxímetro, tensiómetro y glucómetro para evaluarte sin apuros en casa y dejarte receta clara.',
    },
    symptomTags: ['fiebre', 'gripe', 'adulto mayor', 'dolor de garganta', 'malestar', 'estómago'],
    monthlyWhatsappClicks: 18,
    monthlyBookings: 6,
    calendarConnected: true,
    referralCode: 'DRA-VALERIA-BO',
    referralsCount: 3,
    reviews: [
      {
        id: 'rv-1',
        patientName: 'Mariana Quiroga',
        date: 'Hace 3 días',
        modality: 'A Domicilio · Zona Norte',
        rating: 5,
        comment:
          'Llegó en menos de media hora a las 9 de la noche para atender a mi mamá. Súper humana, paciente y con tarifa exacta a la publicada.',
      },
      {
        id: 'rv-2',
        patientName: 'Carlos Villarroel',
        date: 'Hace 1 semana',
        modality: 'A Domicilio · Cala Cala',
        rating: 5,
        comment:
          'Nos envió la receta en PDF directo al celular y explicó cada medicamento con claridad.',
      },
    ],
  },
  {
    id: 'dr-mateo-paredes',
    name: 'Dr. Mateo Paredes Rojas',
    specialty: 'Cardiología',
    subspecialty: 'Medicina Interna, Hipertensión y Electrocardiograma a Domicilio',
    licenseNumber: 'MP-28914 · Col. Méd. CBBA',
    ministryVerified: true,
    verified: true,
    suspended: false,
    planId: 'founder',
    planExpiresAt: '2027-11-20',
    experienceYears: 16,
    rating: 4.9,
    reviewsCount: 94,
    countryId: 'bo',
    cityId: 'cbba',
    zones: ['Cala Cala', 'Queru Queru', 'Centro', 'Tiquipaya', 'Zona Norte'],
    modalities: ['domicilio', 'telemedicina', 'consultorio'],
    prices: { domicilio: 340, telemedicina: 150, consultorio: 250 },
    availableNow: true,
    availableBlock: '4 h',
    statusText: 'Disponible con ECG portátil hoy hasta las 20:30',
    etaMinutes: 35,
    mapCoords: { x: 62, y: 42 },
    photo: '/images/doctor-mateo.jpg',
    whatsapp: PLATFORM_WHATSAPP_NUMBER,
    officeAddress: 'Torre Médica América, Piso 4, Cochabamba',
    paymentMethods: ['QR Simple', 'Transferencia', 'Efectivo'],
    videoPresentation: {
      durationSec: 30,
      headline: 'Chequeo de presión y corazón con electrocardiograma en casa',
      transcript:
        'Soy el Dr. Mateo Paredes. Llevo electrocardiógrafo digital portátil a tu hogar para evaluar presión alta, palpitaciones o control cardiometabólico sin traslados.',
    },
    symptomTags: ['presión alta', 'corazón', 'pecho', 'palpitaciones', 'diabetes', 'adulto mayor'],
    monthlyWhatsappClicks: 14,
    monthlyBookings: 5,
    calendarConnected: true,
    referralCode: 'DR-MATEO-BO',
    referralsCount: 1,
    reviews: [
      {
        id: 'rv-3',
        patientName: 'Jorge Gumucio',
        date: 'Hace 5 días',
        modality: 'A Domicilio · Queru Queru',
        rating: 5,
        comment:
          'Le hizo electrocardiograma en su dormitorio a mi papá de 82 años. Puntualidad impecable y pago rápido con QR Simple.',
      },
    ],
  },
  {
    id: 'dra-camila-arce',
    name: 'Dra. Camila Arce Villarroel',
    specialty: 'Pediatría',
    subspecialty: 'Urgencias Pediátricas Leves, Fiebre y Control del Niño Sano',
    licenseNumber: 'MP-34109 · Ministerio de Salud',
    ministryVerified: true,
    verified: true,
    suspended: false,
    planId: 'elite',
    planExpiresAt: '2027-10-15',
    experienceYears: 11,
    rating: 5.0,
    reviewsCount: 142,
    countryId: 'bo',
    cityId: 'cbba',
    zones: ['Zona Norte', 'Cala Cala', 'Tiquipaya', 'Sarco', 'Sacaba'],
    modalities: ['domicilio', 'telemedicina', 'consultorio'],
    prices: { domicilio: 280, telemedicina: 120, consultorio: 200 },
    availableNow: true,
    availableBlock: 'Todo el día',
    statusText: 'Atiende niños a domicilio hoy hasta las 21:30',
    etaMinutes: 25,
    mapCoords: { x: 35, y: 28 },
    photo: '/images/doctora-valeria.jpg',
    whatsapp: PLATFORM_WHATSAPP_NUMBER,
    officeAddress: 'Av. Pando #1140, Edif. Salud Infantil, Cochabamba',
    paymentMethods: ['QR Simple', 'Efectivo', 'Transferencia'],
    videoPresentation: {
      durationSec: 30,
      headline: 'Pediatría cálida en casa sin exponer a tu bebé a salas de espera',
      transcript:
        'Hola papás, soy la Dra. Camila Arce. Reviso a tus pequeños en su propio cuarto, evitando contagios en salas de espera, con seguimiento por WhatsApp durante todo el tratamiento.',
    },
    symptomTags: ['fiebre en niños', 'bebé', 'tos bebé', 'dolor de oído', 'pediatra', 'diarrea niño'],
    monthlyWhatsappClicks: 24,
    monthlyBookings: 9,
    calendarConnected: true,
    referralCode: 'DRA-CAMILA-BO',
    referralsCount: 4,
    reviews: [
      {
        id: 'rv-4',
        patientName: 'Lucía Céspedes',
        date: 'Hace 2 días',
        modality: 'A Domicilio · Tiquipaya',
        rating: 5,
        comment:
          'Mi hijo tenía 39 de fiebre en la noche. La doctora vino rapidísimo, lo revisó con una dulzura increíble y al día siguiente nos escribió para saber cómo amaneció.',
      },
    ],
  },
  {
    id: 'lic-elena-choque',
    name: 'Lic. Elena Choque Condori',
    specialty: 'Enfermería / Inyectables',
    subspecialty: 'Sueroterapia, Inyectables, Curaciones y Toma de Signos a Domicilio',
    licenseNumber: 'ME-19402 · Min. Salud Bolivia',
    ministryVerified: true,
    verified: true,
    suspended: false,
    planId: 'founder',
    planExpiresAt: '2027-09-01',
    experienceYears: 12,
    rating: 4.9,
    reviewsCount: 87,
    countryId: 'bo',
    cityId: 'cbba',
    zones: ['Centro', 'Cala Cala', 'Zona Sur', 'Zona Norte', 'Sacaba'],
    modalities: ['domicilio'],
    prices: { domicilio: 120, telemedicina: 0, consultorio: 0 },
    availableNow: true,
    availableBlock: '2 h',
    statusText: 'Disponible ahora para inyectables y sueros en casa',
    etaMinutes: 20,
    mapCoords: { x: 54, y: 64 },
    photo: '/images/red-medicos-bolivia.jpg',
    whatsapp: PLATFORM_WHATSAPP_NUMBER,
    officeAddress: 'Atención exclusiva a domicilio en Cochabamba',
    paymentMethods: ['QR Simple', 'Efectivo'],
    videoPresentation: {
      durationSec: 30,
      headline: 'Inyectables, sueros y curaciones seguras con material estéril',
      transcript:
        'Soy la Lic. Elena Choque, enfermera titulada. Aplico tratamientos con receta médica, canalización de sueros y curaciones postoperatorias con bioseguridad total en tu hogar.',
    },
    symptomTags: ['inyección', 'inyectable', 'suero', 'curación', 'herida', 'enfermera'],
    monthlyWhatsappClicks: 29,
    monthlyBookings: 11,
    calendarConnected: true,
    referralCode: 'LIC-ELENA-BO',
    referralsCount: 2,
    reviews: [
      {
        id: 'rv-5',
        patientName: 'Roberto Siles',
        date: 'Ayer',
        modality: 'A Domicilio · Centro',
        rating: 5,
        comment:
          'Excelente mano para colocar suero a mi abuelita. Todo el material sellado y muy puntual.',
      },
    ],
  },
  {
    id: 'dr-rodrigo-mamani',
    name: 'Dr. Rodrigo Mamani Flores',
    specialty: 'Medicina Interna',
    subspecialty: 'Adulto Mayor, Diabetes, Control Crónico y Otorrinolaringología Clínica',
    licenseNumber: 'MP-27650 · Col. Méd. LPZ',
    ministryVerified: true,
    verified: true,
    suspended: false,
    planId: 'founder',
    planExpiresAt: '2027-08-30',
    experienceYears: 15,
    rating: 4.9,
    reviewsCount: 110,
    countryId: 'bo',
    cityId: 'lpz',
    zones: ['Sopocachi', 'Calacoto', 'San Miguel', 'Miraflores', 'Obrajes'],
    modalities: ['domicilio', 'telemedicina', 'consultorio'],
    prices: { domicilio: 290, telemedicina: 120, consultorio: 210 },
    availableNow: true,
    availableBlock: 'Todo el día',
    statusText: 'Atiende a domicilio hoy en La Paz y Zona Sur',
    etaMinutes: 32,
    mapCoords: { x: 45, y: 48 },
    photo: '/images/doctor-mateo.jpg',
    whatsapp: PLATFORM_WHATSAPP_NUMBER,
    officeAddress: 'Av. Ballivián #1020, Calacoto, La Paz',
    paymentMethods: ['QR Simple', 'Transferencia', 'Efectivo'],
    videoPresentation: {
      durationSec: 30,
      headline: 'Medicina interna a domicilio en La Paz y telemedicina nacional',
      transcript:
        'Soy el Dr. Rodrigo Mamani. Evalúo pacientes adultos y adultos mayores en domicilio en La Paz y brindo segunda opinión por videoconsulta para los 9 departamentos.',
    },
    symptomTags: ['presión alta', 'diabetes', 'dolor de oído', 'adulto mayor', 'fiebre', 'tiroides'],
    monthlyWhatsappClicks: 19,
    monthlyBookings: 7,
    calendarConnected: true,
    referralCode: 'DR-RODRIGO-LPZ',
    referralsCount: 2,
    reviews: [
      {
        id: 'rv-6',
        patientName: 'Claudia Sanjinés',
        date: 'Hace 4 días',
        modality: 'A Domicilio · Sopocachi',
        rating: 5,
        comment:
          'Gran profesional. Atendió a mi padre en Sopocachi sin tener que sacarlo con el frío de la noche.',
      },
    ],
  },
  {
    id: 'dra-sofia-justiniano',
    name: 'Dra. Sofía Justiniano Saucedo',
    specialty: 'Ginecología',
    subspecialty: 'Salud Femenina, Control Prenatal y Teleorientación',
    licenseNumber: 'MP-36812 · Col. Méd. SCZ',
    ministryVerified: true,
    verified: true,
    suspended: false,
    planId: 'founder',
    planExpiresAt: '2027-12-01',
    experienceYears: 10,
    rating: 4.9,
    reviewsCount: 76,
    countryId: 'bo',
    cityId: 'scz',
    zones: ['Equipetrol', 'Urbarí', 'Zona Norte', 'Las Palmas', 'Urubó'],
    modalities: ['domicilio', 'telemedicina', 'consultorio'],
    prices: { domicilio: 320, telemedicina: 140, consultorio: 240 },
    availableNow: true,
    availableBlock: '4 h',
    statusText: 'Disponible hoy en Equipetrol, Norte y Urubó',
    etaMinutes: 30,
    mapCoords: { x: 58, y: 36 },
    photo: '/images/doctora-valeria.jpg',
    whatsapp: PLATFORM_WHATSAPP_NUMBER,
    officeAddress: 'Calle Dr. Víctor Pinto #210, Equipetrol, Santa Cruz',
    paymentMethods: ['QR Simple', 'Efectivo', 'Transferencia'],
    videoPresentation: {
      durationSec: 30,
      headline: 'Atención ginecológica y prenatal con privacidad y empatía',
      transcript:
        'Hola, soy la Dra. Sofía Justiniano. Te acompaño en controles femeninos y seguimiento de embarazo tanto en consultorio como en visita domiciliaria programada.',
    },
    symptomTags: ['embarazo', 'mujer', 'ginecóloga', 'prenatal'],
    monthlyWhatsappClicks: 15,
    monthlyBookings: 6,
    calendarConnected: true,
    referralCode: 'DRA-SOFIA-SCZ',
    referralsCount: 1,
    reviews: [
      {
        id: 'rv-7',
        patientName: 'Andrea Roca',
        date: 'Hace 6 días',
        modality: 'Telemedicina · Santa Cruz',
        rating: 5,
        comment:
          'Me resolvió todas las dudas con muchísima calidez y me envió orden de laboratorio en PDF.',
      },
    ],
  },
  {
    id: 'lic-marco-vargas',
    name: 'Lic. Marco Vargas Antezana',
    specialty: 'Fisioterapia',
    subspecialty: 'Rehabilitación Física, Dolor de Espalda y Adulto Mayor en Casa',
    licenseNumber: 'MF-15220 · Min. Salud Bolivia',
    ministryVerified: false,
    verified: false,
    pendingAudit: true,
    suspended: false,
    planId: 'founder',
    planExpiresAt: '2027-12-10',
    experienceYears: 8,
    rating: 4.8,
    reviewsCount: 31,
    countryId: 'bo',
    cityId: 'cbba',
    zones: ['Cala Cala', 'Centro', 'Sarco', 'Queru Queru'],
    modalities: ['domicilio', 'consultorio'],
    prices: { domicilio: 170, telemedicina: 80, consultorio: 130 },
    availableNow: false,
    availableBlock: '4 h',
    statusText: 'Sesiones de fisioterapia a domicilio con camilla portátil',
    etaMinutes: 40,
    mapCoords: { x: 28, y: 54 },
    photo: '/images/doctor-mateo.jpg',
    whatsapp: PLATFORM_WHATSAPP_NUMBER,
    officeAddress: 'Av. Libertador Bolívar #1420, Cochabamba',
    paymentMethods: ['QR Simple', 'Efectivo'],
    videoPresentation: {
      durationSec: 30,
      headline: 'Fisioterapia y alivio de dolor lumbar sin salir de casa',
      transcript:
        'Soy Marco Vargas, fisioterapeuta. Llevo camilla portátil y equipos de electroanalgesia a tu hogar.',
    },
    symptomTags: ['espalda', 'rodilla', 'lumbar', 'fisioterapia', 'rehabilitación'],
    monthlyWhatsappClicks: 7,
    monthlyBookings: 3,
    calendarConnected: false,
    referralCode: 'LIC-MARCO-BO',
    referralsCount: 0,
    reviews: [],
  },
];

/**
 * Paquetes Familiares y Corporativos (Pantalla 1.1 & Módulo 3.4 — Estilo Docmovi).
 */
export const INITIAL_FAMILY_PACKS = [
  {
    id: 'pack-familia-5',
    name: 'Pack Familiar 5 Atenciones',
    tag: 'Ahorrás 25% · Uso libre familiar',
    visitsCount: 5,
    priceBs: 980,
    regularPriceBs: 1300,
    validity: 'Válido por 12 meses para toda tu familia',
    features: [
      '5 visitas médicas a domicilio o teleconsultas para padres, hijos o abuelos',
      'Transferible a cualquier familiar en Cochabamba, La Paz o Santa Cruz',
      'Incluye emisión de recetas PDF y seguimiento post-consulta',
      'Canje directo en 1 toque por WhatsApp con código familiar',
    ],
  },
  {
    id: 'pack-abuelos-5',
    name: 'Pack Cuidado Adulto Mayor (5 Visitas)',
    tag: 'Ideal crónicos e hipertensión',
    visitsCount: 5,
    priceBs: 1120,
    regularPriceBs: 1500,
    validity: 'Válido por 12 meses · Prioridad horaria',
    features: [
      'Control en casa por Medicina Interna / General + Enfermería',
      'Toma de signos vitales, oximetría, glicemia capilar y ajuste de medicación',
      'Informe resumido por WhatsApp para los hijos o cuidadores',
    ],
  },
  {
    id: 'pack-pyme-10',
    name: 'Plan PyME / Empresa (10 Atenciones)',
    tag: 'B2B Corporativo',
    visitsCount: 10,
    priceBs: 1850,
    regularPriceBs: 2500,
    validity: 'Cobertura para colaboradores y sus hogares',
    features: [
      '10 atenciones a domicilio o telemedicina para tu equipo de trabajo',
      'Certificados e indicaciones médicas digitales verificadas',
      'Facturación y pago inmediato por QR Simple empresarial',
    ],
  },
];

/**
 * Aliados B2B: Farmacias con delivery y Laboratorios a domicilio (Pantalla 1.4 & Módulo 3.4).
 */
export const INITIAL_B2B_ALLIES = [
  {
    id: 'ally-farmacorp-express',
    type: 'Farmacia',
    name: 'Farmacia Boliviana Express 24h',
    cityName: 'Cochabamba · La Paz · Santa Cruz',
    deliveryEta: 'Envío a domicilio en 30 min',
    commissionPct: 8,
    activeOrders: 42,
    discountLabel: '10% dto. presentando Receta PDF Adomi',
  },
  {
    id: 'ally-farmacia-tunari',
    type: 'Farmacia',
    name: 'Red Farmacéutica del Valle',
    cityName: 'Cochabamba',
    deliveryEta: 'Envío en 25 min · Pago QR al recibir',
    commissionPct: 10,
    activeOrders: 27,
    discountLabel: 'Delivery sin costo en recetas desde Bs. 120',
  },
  {
    id: 'ally-lab-domicilio',
    type: 'Laboratorio',
    name: 'BioLab Bolivia — Toma de Muestras en Casa',
    cityName: 'Cochabamba · Santa Cruz',
    deliveryEta: 'Enfermera en domicilio de 06:30 a 11:00',
    commissionPct: 12,
    activeOrders: 19,
    discountLabel: 'Resultados PDF en el día directo a tu Carpeta de Salud',
  },
];

/**
 * Recetas PDF iniciales de muestra en "Mi Carpeta de Salud" (Pantalla 1.4).
 */
export const INITIAL_PRESCRIPTIONS = [
  {
    id: 'RX-2026-841',
    createdAt: '2026-12-10T20:15:00Z',
    dateDisplay: '10 dic 2026 · 20:15',
    doctorId: 'dra-valeria-mendoza',
    doctorName: 'Dra. Valeria Mendoza Quispe',
    doctorSpecialty: 'Medicina General y Familiar',
    doctorLicense: 'MP-31482 · Col. Méd. CBBA',
    patientName: 'Paciente Titular Adomi',
    diagnosis: 'Faringoamigdalitis aguda no complicada',
    medications:
      '1. Amoxicilina 500 mg — Tomar 1 cápsula cada 8 horas por 7 días.\n2. Paracetamol 500 mg — Tomar 1 comprimido cada 8 horas si hay dolor o fiebre > 38°C.\n3. Hidratación abundante con líquidos tibios y reposo relativo 48 h.',
    alarmSigns:
      'Acudir a emergencias (160) si presenta dificultad para respirar, fiebre persistente mayor a 39°C por más de 48 h o imposibilidad para tragar líquidos.',
  },
];

/**
 * Cola inicial de cobros QR / Suscripciones para Módulo 3.2 Torre de Control.
 */
export const INITIAL_SUBSCRIPTION_PAYMENTS = [
  {
    id: 'PAY-901',
    doctorId: 'dra-valeria-mendoza',
    doctorName: 'Dra. Valeria Mendoza Quispe',
    planName: 'Plan Élite / Clínica',
    amount: 1950,
    currency: 'Bs',
    method: 'QR Simple',
    status: 'validated',
    daysToExpire: 365,
    date: '10/12/2026',
  },
  {
    id: 'PAY-902',
    doctorId: 'lic-marco-vargas',
    doctorName: 'Lic. Marco Vargas Antezana',
    planName: 'Plan Profesional Fundador',
    amount: 1000,
    currency: 'Bs',
    method: 'QR Simple',
    status: 'pending_qr',
    daysToExpire: 362,
    date: 'Hoy · Comprobante QR #77412',
  },
  {
    id: 'PAY-903',
    doctorId: 'dr-mateo-paredes',
    doctorName: 'Dr. Mateo Paredes Rojas',
    planName: 'Plan Profesional Fundador',
    amount: 1000,
    currency: 'Bs',
    method: 'QR Simple',
    status: 'expiring_soon',
    daysToExpire: 14,
    date: 'Vence en 14 días',
  },
];

/**
 * Tickets de Soporte y Moderación para Módulo 3.5 Torre de Control.
 */
export const INITIAL_SUPPORT_TICKETS = [
  {
    id: 'TK-104',
    type: 'Verificación de tarifa',
    patientName: 'Hernán Rivera',
    doctorId: 'lic-marco-vargas',
    doctorName: 'Lic. Marco Vargas Antezana',
    summary: 'Consulta sobre recargo nocturno fuera del anillo urbano.',
    status: 'open',
    createdAt: 'Hace 3 horas',
  },
  {
    id: 'TK-103',
    type: 'Moderación de reseña',
    patientName: 'Mariana Quiroga',
    doctorId: 'dra-valeria-mendoza',
    doctorName: 'Dra. Valeria Mendoza Quispe',
    summary: 'Reseña 5 estrellas verificada contra registro de clic WhatsApp #WA-882.',
    status: 'resolved',
    createdAt: 'Ayer',
  },
];
