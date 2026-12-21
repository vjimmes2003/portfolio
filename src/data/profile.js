export const profile = {
  name: "Víctor Hugo Jiménez Meseguer",
  headline: "Full Stack en formación · IA aplicada que se puede probar",
  location: "Jaén",
  summary: "Estudio 1º de DAM y me interesa desarrollar aplicaciones completas, trabajar con bases de datos y aplicar la IA a problemas reales.",
  availability: "Busco prácticas y oportunidades junior a tiempo parcial o en horario de tarde, remoto o híbrido en Jaén, compatibles con DAM.",
  github: "https://github.com/vjimmes2003",
  linkedin: "https://www.linkedin.com/in/victor-hugo-jiménez-meseguer/",
  photo: "[FOTO]",
  cv: "[CV_PDF]",
  email: "[CORREO]",
  whatsapp: "[WHATSAPP]",
  phone: "[LLAMADAS]",
};

export const isPending = (value) => !value || /^\[.+\]$/.test(value);
