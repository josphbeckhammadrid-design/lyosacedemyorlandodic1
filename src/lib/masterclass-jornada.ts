export const jornada = {
  modelos: { hombres: 2, mujeres: 2, condicion: "alopecia" },
  refrigerio: { hora: 10, minuto: 0 },
} as const;

export const notaModelos = `Vamos a tener ${jornada.modelos.hombres + jornada.modelos.mujeres} modelos con ${jornada.modelos.condicion}: ${jornada.modelos.hombres} hombres y ${jornada.modelos.mujeres} mujeres.`;
export const notaRefrigerio = `Coffee break a las ${jornada.refrigerio.hora} a. m.`;

export const promocionTresDias = {
  precioUSD: 1050,
  regalo: {
    nombre: "Kit de Restauración Capilar",
    productos: ["1 reposición lipídica", "1 reposición proteica", "1 reposición aminoácidos"],
  },
  descuento: { porcentaje: 10, categoria: "aparatología" },
} as const;

export const bioregeneracionModulos = [
  { n: 1, titulo: "Fundamentos de tricología", temas: ["Anatomía del cuero cabelludo", "Estructura de la piel (epidermis, dermis, hipodermis)", "Ciclo de crecimiento capilar (anágena, catágena, telógena)", "Tipos de cuero cabelludo", "Zonas craneales (frontal, parietal, occipital)", "Profundidades seguras de trabajo"] },
  { n: 2, titulo: "Exosomas capilares", temas: ["Qué son los exosomas", "Origen y composición", "Mecanismo de acción", "Diferencia entre exosomas, vitaminas y otros activos", "Indicaciones y limitaciones"] },
  { n: 3, titulo: "Diagnóstico capilar profesional", temas: ["Tipos de alopecia: androgenética y difusa", "Efluvio telógeno", "Ficha técnica y contraindicaciones"] },
  { n: 5, titulo: "Tecnologías de aplicación", temas: ["Microdifusión sin aguja", "Equipos coreanos (función y uso)", "Profundidad de penetración", "Protocolos combinados"] },
  { n: 6, titulo: "Protocolo de regeneración capilar", temas: ["Preparación del cuero cabelludo", "Aplicación de activos (exosomas)", "Técnica de microdifusión paso a paso", "Sellado y finalización", "Frecuencia de sesiones"] },
  { n: 7, titulo: "Práctica controlada", temas: ["Práctica en molde / piel sintética", "Control de profundidad", "Técnica correcta de aplicación"] },
  { n: 8, titulo: "Práctica en modelo real", temas: ["Diagnóstico en vivo", "Aplicación supervisada", "Corrección personalizada"] },
  { n: 9, titulo: "Beneficios y resultados", temas: ["Estimulación del crecimiento capilar", "Mejora de densidad", "Regulación de grasa y sebo", "Fortalecimiento del folículo"] },
];