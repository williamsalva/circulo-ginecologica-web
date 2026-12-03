// Contenido real tomado de circuloginecologica.com (nov 2026).
import { CLINIC_URL } from "./site";

export const contact = {
  name: "Ginecológica",
  fullName: "Ginecológica Corporativo",
  tagline: "Corporativo médico especializado en la salud integral de la mujer en Guadalajara, Jalisco.",
  phone: "(33) 3853 9566",
  phoneHref: "tel:+523338539566",
  email: "contacto@circuloginecologica.com",
  whatsapp: "523327100721",
  address: ["Av. Cvln. Jorge Álvarez del Castillo 1161", "Country Club, 44610", "Guadalajara, Jal."],
  mapsQuery: "Av. Jorge Álvarez del Castillo 1161, Country Club, 44610 Guadalajara, Jal.",
  hours: [
    { day: "Lunes a viernes", time: "8:30 – 20:30" },
    { day: "Sábado", time: "9:00 – 15:00" },
    { day: "Domingo", time: "Cerrado" },
  ],
  instagram: "https://www.instagram.com/ginecologicamx",
  facebook: "https://www.facebook.com/people/Ginecologica/61585421122923/",
};

export function waLink(text = "Hola, me gustaría agendar una consulta con el equipo de Ginecológica.") {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const nav = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Clínicas" },
  { href: "/especialidades", label: "Especialidades" },
  { href: "/centro-endometriosis-guadalajara", label: "Endometriosis" },
  { href: CLINIC_URL, label: "Clínica Endometriosis" },
  { href: "/equipo", label: "Equipo médico" },
  { href: "/contacto", label: "Contacto" },
];

export const clinics = [
  {
    title: "Cirugía Laparoscópica y Robótica",
    href: "/especialidades/robotica",
    short: "Cirugía de precisión",
    text: "Centro de alta especialidad en tratamiento quirúrgico ginecológico pélvico, integrando laparoscopía avanzada y cirugía robótica para una recuperación optimizada.",
    image: "/images/specialties/robotica-1200.webp",
  },
  {
    title: "Centro de Endometriosis",
    href: "/centro-endometriosis-guadalajara",
    short: "Equipo multidisciplinario",
    text: "Unidad especializada que integra un equipo multidisciplinario para la atención integral del dolor pélvico y enfermedades asociadas a la endometriosis.",
    image: "/images/specialties/centro_endometrio.webp",
  },
  {
    title: "Clínica de VPH",
    href: "/especialidades/vph-resultado-positivo",
    short: "Diagnóstico avanzado",
    text: "Diagnóstico y tratamiento avanzado para el manejo integral del Virus del Papiloma Humano y enfermedades asociadas.",
    image: "/images/specialties/vph.webp",
  },
  {
    title: "Menopausia y Osteoporosis",
    href: "/especialidades/climaterio-menopausia",
    short: "Cada etapa de tu vida",
    text: "Perimenopausia, menopausia, terapia hormonal individualizada, composición corporal y prevención de osteoporosis.",
    image: "/images/specialties/osteoporosis.webp",
  },
];

export type Specialty = {
  slug: string;
  title: string;
  /** Titular (h1) de la página de detalle, igual al sitio actual. */
  headline: string;
  /** Meta description de la página de detalle. */
  description: string;
  text: string;
  image: string;
  group: "Prevención" | "Cirugía" | "Etapas de vida" | "Diagnóstico y tratamiento";
};

export const specialties: Specialty[] = [
  { slug: "check-up-ginecologico", title: "Check-up ginecológico", headline: "Check-up ginecológico en Guadalajara", description: "Check-up ginecológico en Guadalajara: consulta, revisión mamaria, ultrasonido y Papanicolaou cuando corresponde. Agenda tu revisión.", text: "Revisión ginecológica integral, adecuada a tu edad y etapa de vida.", image: "/images/especialidades/check-up-ginecologico.webp", group: "Prevención" },
  { slug: "vph-vacuna", title: "Vacuna contra VPH", headline: "Vacuna contra VPH: una vacuna que previene cáncer", description: "Vacunación contra el VPH: previene cáncer cervicouterino y otras lesiones. Aplícate la vacuna en Guadalajara.", text: "Una vacuna que previene cáncer: para qué sirve, cuándo aplicarla y cuándo todavía ayuda.", image: "/images/especialidades/vph-vacuna.webp", group: "Prevención" },
  { slug: "vph-resultado-positivo", title: "VPH: resultado positivo", headline: "VPH: ¿te salió positiva la prueba y no sabes qué sigue?", description: "¿Prueba de VPH positiva? Te explicamos los siguientes pasos: colposcopia, seguimiento y tratamiento en Guadalajara.", text: "¿Te salió positiva la prueba y no sabes qué sigue? Te explicamos qué significa y el siguiente paso.", image: "/images/especialidades/vph-resultado-positivo.webp", group: "Diagnóstico y tratamiento" },
  { slug: "vph-verrugas-laser", title: "Verrugas genitales y láser VPH", headline: "Verrugas genitales y tratamiento láser de lesiones por VPH", description: "Tratamiento láser para verrugas genitales y lesiones por VPH, con recuperación rápida y atención especializada en Guadalajara.", text: "Evaluación de verrugas genitales y tratamiento láser de lesiones por VPH.", image: "/images/especialidades/vph-verrugas-laser.webp", group: "Diagnóstico y tratamiento" },
  { slug: "planificacion-familiar", title: "Planificación familiar", headline: "El método de planificación familiar puede ser tu mejor aliado en diferentes etapas de tu vida", description: "Métodos anticonceptivos y planificación familiar personalizados según tu etapa de vida y objetivos, en Guadalajara.", text: "Anticoncepción, DIU y consejería preconcepcional.", image: "/images/especialidades/planificacion-familiar.webp", group: "Prevención" },
  { slug: "laparoscopia", title: "Cirugía laparoscópica", headline: "Cirugía Laparoscópica Ginecológica en Guadalajara", description: "Conoce la cirugía laparoscópica ginecológica, sus aplicaciones y cómo se valora este abordaje de mínima invasión en Guadalajara.", text: "Cirugía de mínima invasión con menor dolor y recuperación más rápida.", image: "/images/especialidades/laparoscopia.webp", group: "Cirugía" },
  { slug: "robotica", title: "Cirugía robótica ginecológica", headline: "Cirugía Robótica Ginecológica en Guadalajara", description: "Valoración para cirugía robótica ginecológica en Guadalajara. Conoce sus aplicaciones, alternativas y qué considerar antes de una cirugía.", text: "Tecnología robótica para procedimientos de alta precisión.", image: "/images/especialidades/robotica.webp", group: "Cirugía" },
  { slug: "histeroscopia", title: "Histeroscopia", headline: "¿Te indicaron una histeroscopia o encontraron algo dentro de tu útero?", description: "Diagnóstico y tratamiento de pólipos, miomas submucosos y sangrado uterino mediante histeroscopia en Guadalajara.", text: "Histeroscopia diagnóstica y quirúrgica para pólipos y hallazgos intrauterinos.", image: "/images/especialidades/histeroscopia.webp", group: "Cirugía" },
  { slug: "miomas-uterinos", title: "Miomas uterinos", headline: "¿Te encontraron miomas y no sabes qué sigue?", description: "¿Te encontraron miomas uterinos? Conoce las opciones de tratamiento según tamaño, síntomas y tus objetivos, en Guadalajara.", text: "Evaluación de miomas y decisión entre vigilancia, medicamento o cirugía.", image: "/images/especialidades/miomas-uterinos.webp", group: "Diagnóstico y tratamiento" },
  { slug: "masa-quiste-tumor-ovario", title: "Masa / quiste / tumor de ovario", headline: "¿Te encontraron una masa, quiste o tumor en el ovario?", description: "Diagnóstico y manejo de masas, quistes o tumores de ovario con ultrasonido especializado y valoración en Guadalajara.", text: "Evaluación de quistes o masas ováricas con ultrasonido especializado.", image: "/images/especialidades/masa-quiste-tumor-ovario.webp", group: "Diagnóstico y tratamiento" },
  { slug: "sangrado-uterino-anormal", title: "Sangrado uterino anormal", headline: "¿Estás sangrando más de lo normal o de una forma diferente a lo habitual?", description: "Evaluación de sangrado menstrual abundante o irregular: causas, estudios y tratamiento especializado en Guadalajara.", text: "Por qué cambió tu sangrado y qué ruta clínica seguir.", image: "/images/especialidades/sangrado-uterino-anormal.webp", group: "Diagnóstico y tratamiento" },
  { slug: "sangrado-postmenopausico", title: "Sangrado postmenopáusico", headline: "¿Volviste a sangrar después de la menopausia?", description: "¿Sangrado después de la menopausia? Requiere valoración oportuna. Diagnóstico especializado en Guadalajara.", text: "Evaluación oportuna del sangrado después de la menopausia.", image: "/images/especialidades/sangrado-postmenopausico.webp", group: "Etapas de vida" },
  { slug: "fertilidad", title: "Fertilidad", headline: "¿Estás pensando en un embarazo o llevas tiempo intentándolo y no ha sucedido?", description: "Evaluación de fertilidad para pareja o búsqueda de embarazo en solitario: estudios, diagnóstico y tratamiento en Guadalajara.", text: "Estudio de fertilidad y siguientes pasos cuando el embarazo se retrasa.", image: "/images/especialidades/fertilidad.webp", group: "Etapas de vida" },
  { slug: "embarazo-control-prenatal", title: "Control prenatal", headline: "¿Acabas de enterarte de que estás embarazada?", description: "Seguimiento prenatal completo desde la primera consulta: ultrasonidos, estudios y acompañamiento en cada etapa del embarazo.", text: "Acompañamiento de embarazos de bajo y alto riesgo.", image: "/images/especialidades/embarazo-control-prenatal.webp", group: "Etapas de vida" },
  { slug: "sop-somp", title: "SOP / SOMP", headline: "SOP / SOMP: ciclos irregulares, cambios en el peso, acné o dificultad para embarazarte pueden formar parte de un mismo problema", description: "Síndrome de Ovario Poliquístico: ciclos irregulares, acné, peso y fertilidad. Manejo integral en Guadalajara.", text: "Síndrome de ovario poliquístico: ciclos, metabolismo y fertilidad.", image: "/images/especialidades/sop-somp.webp", group: "Diagnóstico y tratamiento" },
  { slug: "climaterio-menopausia", title: "Climaterio y menopausia", headline: "¿Sientes que algo cambió y no sabes si son tus hormonas?", description: "Manejo integral de síntomas de climaterio y menopausia: hormonas, sueño, ánimo y salud ósea. Atención especializada en Guadalajara.", text: "Perimenopausia, terapia hormonal, composición corporal y salud ósea.", image: "/images/especialidades/climaterio-menopausia.webp", group: "Etapas de vida" },
  { slug: "osteoporosis-salud-osea", title: "Osteoporosis / salud ósea", headline: "La osteoporosis puede ser silenciosa", description: "Prevención y tratamiento de osteoporosis y pérdida de masa ósea en climaterio y menopausia. Densitometría y manejo en Guadalajara.", text: "Salud ósea en la menopausia y seguimiento con densitometría.", image: "/images/especialidades/osteoporosis-salud-osea.webp", group: "Etapas de vida" },
  { slug: "masa-dolor-mamario", title: "Masa / dolor mamario", headline: "¿Notaste una bolita, masa o dolor en la mama?", description: "Evaluación especializada ante una bolita, masa o dolor en la mama: estudios de imagen y diagnóstico oportuno en Guadalajara.", text: "Evaluación de bultos o dolor en la mama.", image: "/images/especialidades/masa-dolor-mamario.webp", group: "Diagnóstico y tratamiento" },
  { slug: "ginecologia-nina-adolescente", title: "Ginecología de la niña y la adolescente", headline: "Ginecología de la niña y la adolescente: crecer también significa aprender a conocer y cuidar tu cuerpo", description: "Atención ginecológica especializada para niñas y adolescentes: primera consulta, desarrollo y salud reproductiva en Guadalajara.", text: "Atención ginecológica pediátrica y adolescente, con calidez y confianza.", image: "/images/especialidades/ginecologia-nina-adolescente.webp", group: "Etapas de vida" },
];

/** Tarjeta extra del catálogo: el Centro de Endometriosis tiene su propia sección. */
export const endometriosisCard = {
  title: "Centro de Endometriosis",
  text: "Dolor pélvico, mapeo de endometriosis por ultrasonido, adenomiosis y tratamiento integral.",
  image: "/images/especialidades/centro-endometriosis.webp",
  group: "Cirugía" as const,
  href: "/centro-endometriosis-guadalajara",
};

/**
 * Tarjetas de circuloginecologica.com/especialidades que no tienen página de detalle:
 * en el sitio actual se expanden con "Leer más" y ofrecen "Agendar consulta".
 */
export const infoSpecialties: { title: string; text: string; body: string[]; image: string; group: Specialty["group"] }[] = [
  {
    title: "Piso pélvico y uroginecología",
    text: "Prolapso genital, incontinencia urinaria y alteraciones del soporte vaginal y uterino.",
    body: [
      "Atención especializada para el diagnóstico y tratamiento de padecimientos del piso pélvico, como prolapso genital (descenso de órganos pélvicos), incontinencia urinaria y alteraciones del soporte vaginal y uterino.",
      "Contamos con tratamientos médicos, rehabilitación de piso pélvico y opciones quirúrgicas individualizadas para mejorar la calidad de vida de cada paciente.",
    ],
    image: "/images/specialties/pisopelvico.webp",
    group: "Diagnóstico y tratamiento",
  },
  {
    title: "Clínica de salud sexual",
    text: "Orientación, tratamiento y seguimiento ginecológico, hormonal y psicológico.",
    body: [
      "La salud sexual es una parte importante del bienestar integral de la mujer, tanto a nivel individual como en su vida de pareja. Durante la etapa reproductiva y la menopausia pueden presentarse cambios hormonales, físicos y emocionales que requieren acompañamiento especializado.",
      "En Círculo Ginecológica contamos con un equipo multidisciplinario para brindar orientación, tratamiento y seguimiento ginecológico, hormonal y psicológico de forma individualizada.",
    ],
    image: "/images/specialties/salud-sexual.webp",
    group: "Etapas de vida",
  },
  {
    title: "Lactancia y salud de la mama",
    text: "Asesoría en lactancia durante el puerperio y detección oportuna de alteraciones mamarias.",
    body: [
      "Brindamos acompañamiento durante el puerperio mediante asesoría especializada en lactancia materna, favoreciendo una adecuada alimentación del recién nacido y el bienestar de la madre durante esta etapa.",
      "La salud mamaria forma parte importante del seguimiento de la mujer en sus diferentes etapas, promoviendo la detección oportuna de alteraciones benignas y malignas de la mama.",
    ],
    image: "/images/specialties/lactancia.webp",
    group: "Etapas de vida",
  },
  {
    title: "Oncología ginecológica",
    text: "Detección, diagnóstico y tratamiento oportuno de cáncer de mama y de pelvis ginecológica.",
    body: [
      "Contamos con oncoginecólogos especializados para la detección, diagnóstico y tratamiento oportuno de enfermedades oncológicas de la mujer, incluyendo cáncer de mama y cáncer de pelvis ginecológica.",
      "Brindamos una evaluación especializada y un enfoque integral orientado a ofrecer un manejo oportuno y el tratamiento más adecuado en cada etapa de la enfermedad.",
    ],
    image: "/images/specialties/oncologia.webp",
    group: "Diagnóstico y tratamiento",
  },
];

export type EndoArticle ={ slug: string; title: string; headline: string; description: string; text: string; image: string };

export const endoArticles: EndoArticle[] = [
  { slug: "entendimiento-endometriosis", title: "Entender la endometriosis", headline: "Entender la Endometriosis", description: "Endometriosis: enfermedad crónica que causa dolor e inflamación. Conoce causas, síntomas y opciones de tratamiento en Guadalajara.", text: "Una enfermedad crónica en la que un tejido similar al endometrio crece fuera del útero, provocando inflamación, dolor y adherencias.", image: "/images/endometriosis/entender.webp" },
  { slug: "diagnostico-endometriosis", title: "Diagnóstico integral", headline: "Diagnóstico Integral de la Paciente con Sospecha de Endometriosis", description: "Abordaje diagnóstico integral para sospecha de endometriosis: historia clínica, ultrasonido especializado y resonancia magnética.", text: "Historia clínica, exploración, ultrasonido con protocolo y resonancia para conocer la extensión antes de tratar.", image: "/images/endometriosis/diagnostico.webp" },
  { slug: "seguimiento-integral", title: "Seguimiento integral", headline: "Seguimiento Integral", description: "Seguimiento integral para mantener la endometriosis estable, controlar síntomas y acompañarte en cada etapa, en Guadalajara.", text: "Mantener la enfermedad estable, controlar síntomas y acompañarte en cada etapa de tu vida.", image: "/images/endometriosis/seguimiento.webp" },
  { slug: "endometriosis-profundamente-infiltrante", title: "Endometriosis profunda", headline: "Endometriosis Profundamente Infiltrante", description: "Endometriosis profundamente infiltrante: puede afectar intestino, vías urinarias y nervios pélvicos. Diagnóstico preciso en Guadalajara.", text: "Puede comprometer intestino, vías urinarias, tórax y nervios pélvicos: el plan debe ser individual.", image: "/images/endometriosis/profunda-hero.webp" },
  { slug: "endometriosis-dolor-pelvico", title: "Dolor pélvico y menstrual", headline: "Tu menstruación no debería incapacitarte", description: "Si el dolor pélvico interfiere con tu vida, investigamos la causa. Valoración especializada en el Centro de Endometriosis Guadalajara.", text: "Si el dolor interfiere con tu vida, merece que investiguemos la causa.", image: "/images/endometriosis/dolor-pelvico.webp" },
  { slug: "mapeo-endometriosis", title: "Mapeo de endometriosis", headline: "Mapeo de endometriosis: un ultrasonido que busca la enfermedad, no solo un quiste", description: "Ultrasonido especializado para mapeo de endometriosis: detecta la enfermedad, no solo quistes. Diagnóstico preciso en Guadalajara.", text: "Ultrasonido con protocolo para buscar endometriomas y lesiones profundas.", image: "/images/endometriosis/mapeo.webp" },
  { slug: "adenomiosis", title: "Adenomiosis", headline: "Tratamiento de adenomiosis en Guadalajara: síntomas, diagnóstico y cirugía", description: "Adenomiosis en Guadalajara: síntomas, diagnóstico y opciones de tratamiento médico y quirúrgico, con valoración según tus síntomas y objetivos reproductivos.", text: "Tejido similar al endometrio dentro del músculo uterino: dolor, sangrado abundante y fertilidad.", image: "/images/endometriosis/adenomiosis.webp" },
];

export type Doctor = {
  name: string;
  short: string;
  role: string;
  image: string;
  areas: string[];
  bio?: string;
  site?: string;
  slug?: string;
  longBio?: string[];
};

export const leadDoctors: Doctor[] = [
  {
    name: "Dra. María Fernanda Castillo Plascencia",
    slug: "dra-maria-fernanda-castillo-plascencia",
    longBio: ["Ginecóloga y obstetra, enfocada en el cuidado integral de la mujer en cada etapa de su vida.", "Cuenta con especialidad en cirugía de mínima invasión, realizando procedimientos como laparoscopia e histeroscopia, lo que permite una recuperación más rápida, segura y con menor impacto para sus pacientes.", "Además, tiene un enfoque en el diagnóstico, prevención y tratamiento del VPH, promoviendo la detección oportuna y el cuidado de la salud femenina.", "Brinda una atención médica actualizada, cercana y con enfoque humano, acompañando a cada paciente de manera personalizada."],
    short: "Dra. María Fernanda",
    role: "Ginecóloga Obstetra",
    image: "/images/team/drmafer.webp",
    areas: ["Ginecología y Obstetricia", "Cirugía Laparoscópica", "Menopausia y Osteoporosis", "Colposcopía y VPH"],
    bio: "Especialista en cirugía de mínima invasión —laparoscopia e histeroscopia— con enfoque en diagnóstico, prevención y tratamiento del VPH.",
    site: "ginecomariafercastillo.com",
  },
  {
    name: "Dr. Guillermo Pérez Ornelas",
    slug: "dr-guillermo-perez-ornelas",
    longBio: ["Ginecólogo y obstetra, enfocado en el cuidado integral de la mujer en cada etapa de su vida.", "Es especialista en cirugía de mínima invasión, incluyendo laparoscopia y cirugía robótica, lo que permite tratamientos más precisos, con menor dolor y una recuperación más rápida para sus pacientes.", "Cuenta con amplia experiencia en el diagnóstico y tratamiento de la endometriosis superficial y profunda, siendo experto en el abordaje integral de esta condición, brindando soluciones personalizadas para mejorar la calidad de vida de sus pacientes.", "Se distingue por ofrecer una atención médica actualizada, cercana y con enfoque humano."],
    short: "Dr. Guillermo Pérez",
    role: "Ginecólogo Obstetra",
    image: "/images/team/drguipe.webp",
    areas: ["Endometriosis", "Cirugía Robótica", "Laparoscopía Avanzada"],
    bio: "Experto en endometriosis superficial y profunda, y en cirugía de mínima invasión, incluyendo laparoscopia y cirugía robótica.",
    site: "drmemogine.com",
  },
  {
    name: "Dra. Vania Andrea Ramírez González",
    slug: "dra-vania-andrea-ramirez-gonzalez",
    longBio: ["Ginecóloga y obstetra, especializada en el cuidado integral de la mujer en cada etapa de su vida.", "Cuenta con formación en cirugía de mínima invasión, realizando procedimientos como laparoscopia e histeroscopia, lo que permite una recuperación más rápida y segura para sus pacientes.", "Además, ha complementado su preparación con diplomados en menopausia y climaterio, así como en sexualidad clínica humana, brindando una atención completa, actualizada y con enfoque humano."],
    short: "Dra. Vania Ramírez",
    role: "Ginecóloga",
    image: "/images/team/drvara.webp",
    areas: ["Sexualidad", "Menopausia y Osteoporosis", "Cirugía Laparoscópica"],
    bio: "Formación en cirugía de mínima invasión y diplomados en menopausia, climaterio y sexualidad clínica humana.",
    site: "ginevaniaramirez.com",
  },
];

export const teamGroups: { title: string; subtitle: string; members: Doctor[] }[] = [
  {
    title: "Ginecología y Obstetricia",
    subtitle: "Especialistas en salud integral de la mujer",
    members: [
      ...leadDoctors,
      { name: "Dr. Gabriel Rosalío Bass Almaguer", short: "Dr. Gabriel Bass", role: "Ginecólogo Obstetra", image: "/images/team/gbass.webp", areas: ["Oncología Ginecológica"] },
      { name: "Dra. Paola Paulina Fuentes Cuevas", short: "Dra. Paola Fuentes", role: "Ginecóloga Obstetra", image: "/images/team/paopau.webp", areas: ["Ginecología y Obstetricia"] },
      { name: "Dra. María Jiménez Jiménez", short: "Dra. María Jiménez", role: "Ginecóloga Obstetra", image: "", areas: ["Medicina materno-fetal"] },
      { name: "Dra. Ana Claudia Rivera Camarillo", short: "Dra. Ana Claudia Rivera", role: "Ginecóloga Obstetra", image: "/images/team/anac.webp", areas: ["Biología de la reproducción"] },
      { name: "Dr. José Roberto Villaseñor García", short: "Dr. José Roberto Villaseñor", role: "Ginecólogo Obstetra", image: "", areas: ["Oncología Ginecológica"] },
      { name: "Dr. Jordán González Pérez", short: "Dr. Jordán González", role: "Ginecólogo Obstetra", image: "/images/team/jordan.webp", areas: ["Ginecología y Obstetricia"] },
    ],
  },
  {
    title: "Especialidades de apoyo",
    subtitle: "Radiología, cirugía y soporte clínico especializado",
    members: [
      { name: "Dra. Sandra Ivonne Zaragoza", short: "Dra. Sandra Zaragoza", role: "Médica Radióloga", image: "/images/team/sandra_zaragoza.webp", areas: ["Radiología e Imagen", "Alta especialidad en Mama"] },
      { name: "Dr. Óscar Álvarez López", short: "Dr. Óscar Álvarez", role: "Cirujano General y Laparoscopista", image: "/images/team/oscaralv.webp", areas: ["Cirugía General", "Endoscopia Digestiva"] },
      { name: "Dr. Juan Daniel Flores Carlos", short: "Dr. Juan Daniel Flores", role: "Cirujano General y Laparoscopista", image: "/images/team/juan_daniel.webp", areas: ["Cirugía Intestinal", "Endoscopia Digestiva"] },
    ],
  },
  {
    title: "Psicología",
    subtitle: "Acompañamiento emocional en cada etapa",
    members: [
      { name: "Brenda Rubi Becerra Alonso", short: "Brenda Becerra", role: "Psicóloga", image: "/images/team/brenda.webp", areas: ["Psicoterapia Psicoanalítica"] },
    ],
  },
  {
    title: "Anestesiología",
    subtitle: "Seguridad y confort en cada procedimiento",
    members: [
      { name: "Dra. Berenice Hernández Aguirre", short: "Dra. Berenice Hernández", role: "Médica Anestesióloga", image: "/images/team/bere.webp", areas: ["Anestesiología"] },
      { name: "Dra. Adriana Cecilia Aguilar Trujillo", short: "Dra. Adriana Aguilar", role: "Médica Anestesióloga", image: "/images/team/adag.webp", areas: ["Anestesiología"] },
      { name: "Dra. Alejandra Muñoz Mercado", short: "Dra. Alejandra Muñoz", role: "Médica Anestesióloga", image: "/images/team/alem.webp", areas: ["Anestesiología"] },
    ],
  },
  {
    title: "Enfermería y Quirófano",
    subtitle: "Instrumentación y cuidado perioperatorio",
    members: [
      { name: "Lic. Marilyn Jiménez Ramírez", short: "Lic. Marilyn Jiménez", role: "Enfermería", image: "/images/team/marilyn.webp", areas: ["Instrumentación Quirúrgica"] },
      { name: "Lic. Miriam Castellanos Enciso", short: "Lic. Miriam Castellanos", role: "Enfermería", image: "/images/team/miriamc.webp", areas: ["Instrumentación Quirúrgica"] },
    ],
  },
  {
    title: "Asistentes médicos",
    subtitle: "Coordinación y atención al paciente",
    members: [
      { name: "Mariana Soto", short: "Mariana Soto", role: "Asistente Médico", image: "/images/team/msoto.webp", areas: ["Atención al paciente"] },
    ],
  },
];

export const values = [
  { title: "Excelencia médica y científica", text: "Actualización continua, innovación y medicina basada en evidencia." },
  { title: "Ética y honestidad", text: "Transparencia y profesionalismo en cada diagnóstico y procedimiento." },
  { title: "Medicina basada en evidencia", text: "Decisiones fundamentadas en ciencia, experiencia clínica y tecnología." },
  { title: "Centrada en la paciente", text: "Cada mujer es única: individualizamos diagnóstico, tratamiento y seguimiento." },
  { title: "Trabajo multidisciplinario", text: "Integramos especialidades para resolver enfermedades complejas." },
  { title: "Innovación tecnológica", text: "Ultrasonido especializado, laparoscopia, histeroscopia y cirugía robótica." },
  { title: "Salud integral", text: "Te acompañamos desde la prevención hasta el tratamiento especializado." },
  { title: "Respeto al proceso médico", text: "Decisiones informadas, tomadas junto con la paciente." },
];

export const marqueeItems = [
  "Cirugía robótica",
  "Laparoscopía avanzada",
  "Histeroscopia",
  "Colposcopía y VPH",
  "Endometriosis",
  "Fertilidad",
  "Control prenatal",
  "Menopausia",
  "Salud ósea",
  "Ginecología adolescente",
];
