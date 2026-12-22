export const projects = [
  { id: "cabepdf", name: "CabePDF", status: "Demo disponible", description: "Ajusta fotografías y documentos PDF a los límites de tamaño de formularios.", stack: ["Web", "Procesamiento de PDF"], demo: "https://cabepdf.vjimmes2003.uk" },
  { id: "quelequeda", name: "QuéLeQueda", status: "Demo disponible", description: "Gestión de encargos para talleres y negocios, con un enlace de seguimiento para cada cliente.", stack: ["Python", "Web", "SQL"], demo: "https://demo.quelequeda.vjimmes2003.uk" },
  { id: "vemos", name: "vemos.stream", status: "En desarrollo", description: "Proyecto propio para elegir películas en grupo, con catálogo TMDB, recomendaciones de IA y reseñas. Todavía está en desarrollo.", stack: ["Web", "TMDB", "IA"], demo: "https://vemos.stream" },
  { id: "iaee", name: "IAEE · Inteligencia Artificial en Español", status: "En restauración", description: "Proyecto final de ASIR: portal de noticias de IA, comunidad, perfiles, comentarios, mensajería, notificaciones, administración y asistentes ChatterIA y CoderIA.", stack: ["PHP", "Python", "MariaDB", "Nginx"], note: "Probado en privado; el acceso público está en restauración." },
  { id: "localhub", name: "LocalHub", status: "En restauración", description: "Proyecto de especialización en IA: uso de modelos locales desde una interfaz web, chatbot, generación de imágenes y transcripción con Whisper.", stack: ["Python", "FastAPI", "Gradio", "Whisper"], github: "https://github.com/vjimmes2003/LocalHub", note: "La demo pública está en restauración; el código está disponible." },
  { id: "pystream", name: "PyStream", status: "Código disponible", description: "Catálogo audiovisual con favoritos, progreso y estadísticas.", stack: ["Flask", "SQLite", "Python"], github: "https://github.com/vjimmes2003/pystream" },
  { id: "analizador", name: "Analizador de números", status: "Código disponible", description: "Aplicación Java Swing de métodos numéricos.", stack: ["Java", "Swing"], github: "https://github.com/vjimmes2003/analizador-numeros" },
  { id: "jjava", name: "JJava-Windows", status: "Código disponible", description: "Instalador automático de JJava para Windows.", stack: ["Windows", "Java"], github: "https://github.com/vjimmes2003/JJava-Windows" },
  { id: "portfolio", name: "Portfolio + panel Minecraft", status: "Panel privado", description: "Portfolio y gestión de servidores Minecraft dockerizados en un VPS propio. El acceso autenticado permite consultar los servidores y operarlos según permisos.", stack: ["React", "Vite", "Flask", "Docker", "Linux"], github: "https://github.com/vjimmes2003/portfolio", privatePath: "/login" },
].map((project) => ({ demo: null, github: null, screenshot: `[CAPTURA:${project.id}]`, ...project }));

export const skills = [
  { title: "IA aplicada", detail: "Modelos locales, generación de imagen, Whisper y asistentes.", projectIds: ["localhub", "iaee"] },
  { title: "Full Stack / web", detail: "Aplicaciones web, interfaces y APIs.", projectIds: ["portfolio", "quelequeda", "cabepdf", "vemos"] },
  { title: "Backend y datos", detail: "FastAPI, Flask, PHP, MariaDB, SQLite y SQL.", projectIds: ["localhub", "iaee", "pystream"] },
  { title: "Java / DAM", detail: "Programación y métodos numéricos.", projectIds: ["analizador", "jjava"] },
  { title: "Infraestructura", detail: "VPS propio, Docker, Linux y Cloudflare.", projectIds: ["portfolio", "iaee"] },
  { title: "Videojuegos y VR", detail: "Formación especializada; demostración FPS pendiente de seleccionar para el escaparate.", projectIds: [] },
];
