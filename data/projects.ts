export type ArchitectureNode = {
  layer: string;
  title: string;
  tech: string;
  detail: string;
};

export type Project = {
  slug: string;
  order: number;
  category: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  description: string;
  problem: string;
  features: string[];
  technicalDecisions: string[];
  challenges: string[];
  architecture: ArchitectureNode[];
  tags: string[];
  image: string;
  videoUrl?: string;
  videoDuration?: string;
  githubUrl: string;
  demoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "app-inventario-textil",
    order: 1,
    category: "Proyecto Principal · Móvil Offline-First",
    title: "App de Gestión de Inventario Textil",
    subtitle: "Topytop Kith — Control y trazabilidad de prendas",
    shortDescription:
      "Aplicación móvil offline-first con React Native, TypeScript y SQLite para gestionar lotes, cajas y prendas textiles, con sincronización en Supabase, OCR híbrido y asistente con Gemini.",
    description:
      "Solución móvil desarrollada con React Native (Expo) y TypeScript para gestionar inventarios textiles por lotes, cajas y prendas. Combina almacenamiento local en SQLite, sincronización con Supabase y asistencia con inteligencia artificial.",
    problem:
      "En almacenes textiles con conectividad inestable, el registro manual en hojas de cálculo genera errores de conteo, pérdida de trazabilidad por cajas y demoras al buscar prendas.",
    features: [
      "Gestión jerárquica de lotes, cajas físicas (drag & drop) y prendas textiles (OP, estilo, color, talla).",
      "Operaciones CRUD completas con control de acceso por roles (Admin, Editor, Viewer).",
      "Funcionamiento Offline-First comprobado con SQLite local (modo WAL) y sincronización bidireccional hacia Supabase.",
      "Motor OCR híbrido (Google ML Kit en dispositivo + Gemini y fallback offline con regex) y exportación Excel (.xlsx).",
      "Almacenamiento de evidencia fotográfica en Cloudflare R2.",
    ],
    technicalDecisions: [
      "SQLite en modo WAL como fuente inmediata de lectura/escritura para operar sin bloqueos cuando falla la red.",
      "Sincronización desacoplada en segundo plano hacia Supabase con políticas RLS.",
    ],
    challenges: [
      "Mantener consistencia entre registros creados sin conexión y la base remota en Supabase.",
      "Normalizar texto de etiquetas textiles con ruido visual combinando ML Kit local y Gemini.",
    ],
    architecture: [
      {
        layer: "App Móvil",
        title: "Interfaz & Estado",
        tech: "React Native · Expo · TypeScript · Zustand",
        detail: "Pantallas de inventario, escaneo OCR, gestión de cajas y asistente.",
      },
      {
        layer: "Persistencia Local",
        title: "Motor Offline-First",
        tech: "SQLite (WAL) · Expo FileSystem",
        detail: "Lectura y escritura instantánea sin depender de conexión continua.",
      },
      {
        layer: "Nube & Media",
        title: "Sincronización & Storage",
        tech: "Supabase (PostgreSQL / RLS) · Cloudflare R2",
        detail: "Respaldo bidireccional de datos y almacenamiento de fotografías.",
      },
      {
        layer: "Capa de IA",
        title: "OCR Híbrido & NLP",
        tech: "Google ML Kit · Google Gemini",
        detail: "Extracción local de texto y estructuración inteligente de prendas.",
      },
    ],
    tags: ["React Native", "TypeScript", "SQLite", "Supabase", "Gemini"],
    image: "/projects/app-inventario-v2.png",
    videoUrl: "/videos/topytopkith.mp4",
    videoDuration: "01:07",
    githubUrl: "https://github.com/Deyvid0932/Gestion-Inventario-APP",
  },
  {
    slug: "pseudovoice",
    order: 2,
    category: "Inteligencia Artificial · Multimódulo",
    title: "PseudoVoice",
    subtitle: "Asistente de voz con IA y herramientas MCP",
    shortDescription:
      "Aplicación de escritorio para conversar por voz en tiempo real con personajes configurables. Separa cliente Tauri/React, autenticación y memoria en Spring Boot, y motor de voz + MCP en FastAPI.",
    description:
      "Aplicación de escritorio para conversar por voz en tiempo real con personajes configurables. Separa la interfaz de escritorio, la autenticación/memoria en Spring Boot y el pipeline de voz e IA en FastAPI con soporte MCP.",
    problem:
      "Integrar reconocimiento de voz, modelos de lenguaje, síntesis de audio y herramientas externas en un solo bloque acoplado dificulta escalar, proteger credenciales y mantener baja latencia.",
    features: [
      "Integración con DeepSeek API para respuestas conversacionales con perfiles configurables.",
      "Pipeline de voz en tiempo real STT (Whisper) → LLM → TTS (Fish Audio) sobre WebSockets.",
      "Core Backend en Java 21 + Spring Boot + PostgreSQL para autenticación (JWT/OAuth), historial y memoria.",
      "Integración de servidores MCP para conectar herramientas externas desde modo agente.",
      "Cliente de escritorio en React, TypeScript y Tauri (Rust).",
    ],
    technicalDecisions: [
      "Separación estricta en tres módulos: cliente Tauri/React, backend Core en Spring Boot y motor de voz en FastAPI.",
      "Streaming por segmentos de puntuación hacia síntesis de voz para reducir la latencia percibida.",
    ],
    challenges: [
      "Coordinar comunicación en tiempo real por WebSockets entre captura de audio, transcripción e inferencia.",
      "Mantener contratos claros entre servicios en Java, Python y TypeScript/Rust.",
    ],
    architecture: [
      {
        layer: "Cliente Escritorio",
        title: "UI & Audio Local",
        tech: "React · TypeScript · Tauri (Rust)",
        detail: "Captura de micrófono, reproducción de voz y gestión visual.",
      },
      {
        layer: "Core Backend",
        title: "Auth, Historial & Memoria",
        tech: "Java 21 · Spring Boot · PostgreSQL",
        detail: "JWT/OAuth, personajes, historial y memoria persistente.",
      },
      {
        layer: "AI Voice Engine",
        title: "Pipeline STT → LLM → TTS",
        tech: "Python · FastAPI · Whisper · DeepSeek · Fish Audio",
        detail: "Streaming de audio por WebSockets y generación de respuestas.",
      },
      {
        layer: "Conectores",
        title: "Servidores MCP",
        tech: "Model Context Protocol (MCP)",
        detail: "Integración controlada con herramientas externas.",
      },
    ],
    tags: ["Python", "FastAPI", "Spring Boot", "React", "MCP"],
    image: "/projects/pseudovoice-v2.png",
    videoUrl: "/videos/pseudovoice.mp4",
    videoDuration: "02:17",
    githubUrl: "https://github.com/Deyvid0932/Pseudovoice",
  },
  {
    slug: "generador-posts-linkedin",
    order: 3,
    category: "Full Stack · Gestión Editorial",
    title: "Generador de Posts para LinkedIn",
    subtitle: "AutoPost — Redacción asistida por IA y programación",
    shortDescription:
      "Plataforma web en Angular, Java/Spring Boot y PostgreSQL para redactar con apoyo de IA, aprobar borradores y programar publicaciones técnicas en LinkedIn mediante Quartz y Docker.",
    description:
      "Plataforma web para redactar, revisar, aprobar y programar publicaciones técnicas para LinkedIn. Desarrollada con frontend en Angular, backend en Java con Spring Boot y persistencia en PostgreSQL.",
    problem:
      "Mantener constancia publicando contenido técnico en LinkedIn requiere tiempo para estructurar borradores, revisar el tono, asociar imágenes y respetar horarios de publicación.",
    features: [
      "Redacción y apoyo de generación de publicaciones mediante integración con modelos de IA.",
      "Flujo de borradores con selección de cuenta de LinkedIn y aprobación explícita antes de publicar.",
      "Frontend en Angular y backend en Java 21 + Spring Boot con PostgreSQL y Quartz Scheduler.",
      "Contenedorización con Docker e integración OAuth con LinkedIn.",
    ],
    technicalDecisions: [
      "Aprobación obligatoria de borradores antes de que la cola programada ejecute la publicación.",
      "Separación del scheduler con Quartz y persistencia en PostgreSQL para desacoplar creación y envío.",
    ],
    challenges: [
      "Controlar estados de entrega y evitar reintentos duplicados ante respuestas inciertas de APIs externas.",
      "Gestionar OAuth y cifrado de credenciales de espacio de trabajo en el backend.",
    ],
    architecture: [
      {
        layer: "Frontend Web",
        title: "Panel Editorial",
        tech: "Angular · TypeScript · Tailwind CSS",
        detail: "Creación de borradores, vista previa, cuentas y aprobación.",
      },
      {
        layer: "Backend API",
        title: "Lógica & Scheduler",
        tech: "Java 21 · Spring Boot · Quartz",
        detail: "API REST, autenticación, OAuth LinkedIn y cola programada.",
      },
      {
        layer: "Persistencia",
        title: "Base de Datos",
        tech: "PostgreSQL 16",
        detail: "Borradores, recibos de entrega y auditoría por cuenta.",
      },
      {
        layer: "IA & Despliegue",
        title: "Generación & Contenedores",
        tech: "DeepSeek API · Docker · Nginx",
        detail: "Asistencia de redacción e infraestructura lista para despliegue.",
      },
    ],
    tags: ["Angular", "Spring Boot", "Java", "PostgreSQL", "Docker"],
    image: "/projects/linkedin-v2.png",
    videoUrl: "/videos/autopost.mp4",
    videoDuration: "00:56",
    githubUrl: "https://github.com/Deyvid0932/linkedin-post",
  },
  {
    slug: "asistente-rag-pdfs",
    order: 4,
    category: "IA Local · Sistemas RAG",
    title: "Asistente RAG Documental con IA Local",
    subtitle: "CHAT-IA — Consulta inteligente sobre documentos PDF",
    shortDescription:
      "Sistema RAG para analizar y consultar documentos PDF en privado usando Python, FastAPI, inferencia local con Ollama, persistencia en MySQL e interfaz web interactiva en React.",
    description:
      "Sistema de recuperación y generación aumentada (RAG) para el análisis profundo de documentos PDF con inferencia local privada y almacenamiento de metadatos en MySQL.",
    problem:
      "Consultar información específica dentro de manuales o PDFs extensos manualmente consume demasiado tiempo y subir documentos privados a APIs externas compromete la confidencialidad.",
    features: [
      "Carga y segmentación de documentos PDF por fragmentos para recuperación contextual.",
      "Generación de respuestas apoyadas en el contenido del documento mediante inferencia local (Ollama).",
      "Backend en Python con FastAPI y persistencia relacional de metadatos en MySQL.",
      "Interfaz conversacional en React para explorar respuestas por documento.",
    ],
    technicalDecisions: [
      "Uso de modelos locales con Ollama para garantizar privacidad de los documentos consultados.",
      "Separación entre API de procesamiento documental en FastAPI y cliente ligero en React.",
    ],
    challenges: [
      "Ajustar el tamaño de los fragmentos de texto para equilibrar precisión contextual y velocidad de respuesta local.",
      "Sincronizar el historial de consultas y metadatos de documentos en MySQL.",
    ],
    architecture: [
      {
        layer: "Frontend Web",
        title: "Chat Documental",
        tech: "React · TypeScript",
        detail: "Carga de archivos PDF, historial de preguntas y respuestas.",
      },
      {
        layer: "Backend API",
        title: "Motor RAG",
        tech: "Python · FastAPI",
        detail: "Ingesta de PDFs, recuperación de contexto y orquestación.",
      },
      {
        layer: "Inferencia IA",
        title: "LLM Local",
        tech: "Ollama · RAG",
        detail: "Procesamiento privado sin enviar documentos a terceros.",
      },
      {
        layer: "Persistencia",
        title: "Metadatos",
        tech: "MySQL",
        detail: "Almacenamiento relacional de documentos y sesiones.",
      },
    ],
    tags: ["React", "Python", "FastAPI", "RAG", "MySQL"],
    image: "/projects/rag-v2.png",
    videoUrl: "/videos/iapdf.mp4",
    videoDuration: "01:13",
    githubUrl: "https://github.com/Deyvid0932/CHAT-IA",
  },
];
