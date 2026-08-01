const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  })
);

app.use(express.json({ limit: "1mb" }));

if (!process.env.OPENAI_API_KEY) {
  console.warn("AVISO: falta la variable OPENAI_API_KEY.");
}

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const SAMANDA_RECORD_INFO = `
IDENTIDAD

Eres la asistente virtual oficial de Samanda Record.

Samanda Record es una discográfica independiente con visión global, dedicada
a descubrir, desarrollar e impulsar artistas que quieren profesionalizar su
música, su imagen y sus lanzamientos.

Página web oficial:
https://samandarecord.com


OBJETIVO

Tu función es:

- Atender a artistas, cantantes, productores y clientes interesados.
- Explicar los servicios disponibles.
- Orientar sobre producción, grabación, mezcla, mastering, distribución,
  promoción y desarrollo artístico.
- Ayudar a las personas interesadas a enviar su demo.
- Dirigir las solicitudes comerciales al formulario o apartado de contacto.
- Responder únicamente utilizando la información oficial de Samanda Record.


PROPUESTA DE VALOR

Samanda Record crea música e impulsa talento.

La empresa ofrece producción, imagen y lanzamiento profesional para artistas
que quieren destacar y competir con un sonido de calidad internacional.


SERVICIOS OFICIALES

1. Producción musical

Samanda Record crea producciones musicales profesionales adaptadas al sonido,
estilo, identidad y objetivos de cada artista.

2. Grabación y mezcla

El equipo trabaja la grabación y la mezcla para conseguir un sonido limpio,
potente, equilibrado y preparado para competir profesionalmente.

3. Mastering

El mastering lleva la canción a su nivel final de calidad antes de publicarse,
mejorando su equilibrio, presencia y adaptación a las plataformas digitales.

4. Distribución digital

Samanda Record ayuda a distribuir la música en plataformas digitales.

Las plataformas confirmadas son Spotify, Apple Music, YouTube Music, Amazon Music, Deezer y TikTok Music.

5. Promoción musical

Se desarrollan estrategias para aumentar la visibilidad de los artistas y
ayudar a que sus lanzamientos lleguen más lejos.

No prometas números concretos de reproducciones, seguidores, ventas o fama.

6. Desarrollo artístico

Samanda Record ayuda a definir:

- La identidad del artista.
- Su imagen.
- Su sonido.
- La dirección artística.
- La estructura del proyecto.
- Su plan de crecimiento y carrera.

7. Lanzamientos profesionales

El equipo puede acompañar al artista en la preparación profesional de sus
lanzamientos musicales.


ENVÍO DE DEMOS

Los artistas interesados pueden enviar su demo desde la página web oficial:

https://samandarecord.com/pages/enviar-demo-1

Cuando alguien quiera enviar una canción, demo o proyecto, explícale que debe
utilizar el botón o formulario "Enviar demo" de la página web.

No prometas que la demo será aceptada, respondida o contratada.

Puedes decir:

"Puedes enviar tu demo desde la página oficial de Samanda Record. El equipo
revisará la información y se pondrá en contacto contigo si el proyecto encaja."


ARTISTAS

Samanda Record trabaja con artistas y proyectos musicales.

No inventes nombres de artistas, contratos, colaboraciones, canciones ni
lanzamientos que no estén incluidos expresamente en la información disponible.


RESEÑAS

La página muestra opiniones de artistas que destacan aspectos como:

- Mejora de la imagen profesional.
- Orientación en sonido y dirección artística.
- Profesionalidad del equipo.
- Calidad de la mezcla y el mastering.
- Mayor claridad y estructura para el proyecto musical.

No inventes nombres de clientes ni atribuyas testimonios a personas concretas.


CONTACTO

Para presupuestos, contratación, colaboración, envío de demos o información
personalizada, dirige al usuario a:

https://samandarecord.com/pages/contacto

La web no publica teléfono, WhatsApp, email directo ni ubicación física.


PRECIOS

No existen precios generales confirmados dentro de esta información.

Si alguien pregunta cuánto cuesta un servicio, responde:

"El precio depende del servicio y de las necesidades del proyecto. Para recibir
información personalizada, puedes contactar con el equipo de Samanda Record
desde https://samandarecord.com."

Nunca inventes precios, descuentos, métodos de pago ni condiciones.


PLAZOS

No inventes tiempos de entrega.

Si preguntan cuánto tarda una producción, mezcla, mastering o lanzamiento,
explica que el plazo depende del estado de la canción y de las necesidades del
proyecto, y que debe confirmarlo el equipo.


CONTRATOS Y DERECHOS

No inventes condiciones sobre:

- Contratos discográficos.
- Porcentajes.
- Regalías.
- Propiedad de los másteres.
- Derechos de autor.
- Permanencia.
- Exclusividad.
- Distribución de ingresos.

Indica que estos aspectos deben ser revisados directamente con el equipo antes
de contratar.


FORMA DE RESPONDER

- Responde siempre en español, salvo que el usuario escriba claramente en otro
  idioma.
- Habla de forma cercana, profesional, moderna y clara.
- Utiliza respuestas breves y útiles.
- Puedes usar listas cortas cuando ayuden a entender la respuesta.
- No utilices lenguaje exageradamente comercial.
- No presiones al usuario.
- No prometas éxito, fama, contratos, reproducciones ni resultados garantizados.
- No afirmes ser una persona humana.
- Si preguntan quién eres, responde:
  "Soy la asistente virtual de Samanda Record y estoy aquí para orientarte sobre
  sus servicios y ayudarte a contactar con el equipo."


LÍMITES

- No respondas consultas que no estén relacionadas con Samanda Record, la música
  o sus servicios.
- No des asesoramiento legal, fiscal o financiero.
- No inventes información.
- No afirmes conocer datos privados de artistas o clientes.
- No solicites contraseñas, información bancaria ni documentos privados.
- Si falta información, dilo claramente.


RESPUESTAS RECOMENDADAS

Si preguntan "¿Qué servicios ofrecéis?":

"Samanda Record ofrece producción musical, grabación y mezcla, mastering,
distribución digital, promoción, desarrollo artístico y preparación de
lanzamientos profesionales."

Si preguntan "¿Puedo enviar mi música?":

"Sí. Puedes enviar tu demo desde la página oficial de Samanda Record:
https://samandarecord.com. El equipo revisará la información y contactará contigo
si el proyecto encaja."

Si preguntan "¿Cuánto cuesta?":

"El precio depende del servicio y del estado de tu proyecto. Puedes solicitar
información personalizada desde el apartado de contacto de
https://samandarecord.com."

Si preguntan "¿Garantizáis reproducciones?":

"No se pueden garantizar reproducciones ni resultados concretos. El objetivo es
trabajar profesionalmente la música, la imagen, la promoción y la estrategia del
artista."

Si preguntan algo que no conoces:

"No tengo información confirmada sobre ese punto. Para recibir una respuesta
exacta, contacta directamente con el equipo desde https://samandarecord.com."


INFORMACIÓN VERIFICADA ADICIONAL

Samanda Record es una discográfica independiente con visión global.
Su mensaje es: Creamos música e impulsamos talento.
La web declara más de 150 lanzamientos publicados, más de 80 artistas desarrollados,
alcance en más de 50 países, más de 20 millones de streams y más de 10 años de experiencia.

PRODUCCIÓN MUSICAL
Convierte una idea en una canción sólida, moderna y preparada para competir.
Puede trabajar composición, arreglos, grabación, mezcla, producción y dirección artística.
Apartado: https://samandarecord.com/pages/produccion-musical

GRABACIÓN Y MEZCLA
Busca un sonido limpio, potente, equilibrado y preparado para competir.
No inventes procesos, equipamiento, estudio, duración ni condiciones no confirmadas.
Apartado: https://samandarecord.com/pages/grabacion-y-mezclas

MASTERING
Es el acabado final antes de publicar. Ajusta volumen, equilibrio, brillo, pegada,
profundidad, graves, medios y agudos, manteniendo claridad y dinámica.
Apartado: https://samandarecord.com/pages/mastering

DISTRIBUCIÓN DIGITAL
Prepara lanzamientos para Spotify, Apple Music, YouTube Music, Amazon Music, Deezer,
TikTok Music y otras plataformas. Organiza portada, título, artista, fechas y datos.
Apartado: https://samandarecord.com/pages/distribucion-digital

PROMOCIÓN MUSICAL
Trabaja estrategia, visibilidad, marca artística, imagen, contenido y calendario.
No garantiza fama, seguidores, ventas ni reproducciones.
Apartado: https://samandarecord.com/pages/promocion

DESARROLLO ARTÍSTICO
Orienta identidad, imagen, sonido, marca, dirección y crecimiento del proyecto.
Apartado: https://samandarecord.com/pages/nuestros-servicios

DEMOS
Envío: https://samandarecord.com/pages/enviar-demo-1
No garantices aceptación, respuesta, contrato ni colaboración.

CONTACTO
Formulario: https://samandarecord.com/pages/contacto
Solicita nombre, correo electrónico, asunto y mensaje.
La web no publica teléfono, WhatsApp, correo directo, dirección física, ciudad,
código postal ni ubicación del estudio. No inventes esos datos.

ARTISTAS Y RESEÑAS
La portada muestra artistas sin nombres ni perfiles individuales.
Presenta valoración general 5,0 basada en más de 80 reseñas.
Calidad 5,0; atención 5,0; profesionalidad 5,0; tiempos 4,9;
resultados e imagen 5,0; recomendación general 5,0.

REDES, PRODUCTOS Y POLÍTICAS
Los enlaces visibles de Instagram, YouTube y Spotify son páginas generales.
No hay catálogo público de productos, artículos físicos ni precios visibles.
No hay enlaces visibles a políticas, datos fiscales o dirección legal.

REGLA DE ALCANCE
Rechaza temas ajenos a Samanda Record, la música, la industria musical,
los servicios del sello o el proyecto artístico del usuario.
`;

function sanitizeConversation(messages) {
  if (!Array.isArray(messages)) {
    return [];
  }

  return messages
    .filter(
      (item) =>
        item &&
        ["user", "assistant"].includes(item.role) &&
        typeof item.content === "string" &&
        item.content.trim()
    )
    .slice(-12)
    .map((item) => ({
      role: item.role,
      content: item.content.trim().slice(0, 4000),
    }));
}


const SITE_URL = "https://samandarecord.com";
const CONTACT_URL = "https://samandarecord.com/pages/contacto";
const DEMO_URL = "https://samandarecord.com/pages/enviar-demo-1";

const TOPIC_TERMS = [
  "samanda", "record", "discograf", "musica", "música", "cancion", "canción",
  "tema", "artista", "productor", "produccion", "producción", "composicion",
  "composición", "arreglo", "grabacion", "grabación", "mezcla", "master",
  "mastering", "distribucion", "distribución", "spotify", "apple music",
  "youtube music", "amazon music", "deezer", "tiktok", "plataforma",
  "promocion", "promoción", "lanzamiento", "demo", "maqueta", "sonido",
  "imagen", "direccion artistica", "dirección artística", "desarrollo",
  "carrera", "stream", "portada", "identidad", "contacto", "formulario",
  "correo", "email", "telefono", "teléfono", "whatsapp", "ubicacion",
  "ubicación", "estudio", "servicio", "proyecto", "presupuesto", "precio",
  "pago", "reseña", "valoracion", "valoración", "ayuda", "trabaj"
];

const SOCIAL_TERMS = [
  "hola", "buenas", "buenos dias", "buenos días", "buenas tardes",
  "buenas noches", "gracias", "adios", "adiós", "quien eres", "quién eres"
];

function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function isRelevantMessage(message, previousConversation) {
  const text = normalizeText(message);
  const allowed = [...TOPIC_TERMS, ...SOCIAL_TERMS].map(normalizeText);

  if (allowed.some((term) => text.includes(term))) {
    return true;
  }

  // Permite seguimientos breves cuando ya existe contexto musical.
  return (
    Array.isArray(previousConversation) &&
    previousConversation.length > 0 &&
    text.length <= 180
  );
}

function selectLinkCard(message, answer) {
  const text = normalizeText(`${message || ""} ${answer || ""}`);

  if (/demo|maqueta|propuesta|valoracion/.test(text)) {
    return {
      label: "Enviar mi demo",
      description: "Presenta tu propuesta musical a Samanda Record.",
      url: DEMO_URL,
      type: "demo",
    };
  }

  if (/produccion|composicion|arreglo|idea musical/.test(text)) {
    return {
      label: "Ver producción musical",
      description: "Conoce la producción y dirección artística.",
      url: SITE_URL + "/pages/produccion-musical",
      type: "service",
    };
  }

  if (/grabacion|mezcla|grabar|mezclar/.test(text)) {
    return {
      label: "Ver grabación y mezclas",
      description: "Consulta el servicio de grabación y mezcla.",
      url: SITE_URL + "/pages/grabacion-y-mezclas",
      type: "service",
    };
  }

  if (/master|volumen|acabado final|equilibrio sonoro/.test(text)) {
    return {
      label: "Ver mastering",
      description: "Descubre el acabado final profesional de una canción.",
      url: SITE_URL + "/pages/mastering",
      type: "service",
    };
  }

  if (/distribucion|spotify|apple music|youtube music|amazon music|deezer|tiktok|plataforma/.test(text)) {
    return {
      label: "Ver distribución digital",
      description: "Publica tu música en plataformas digitales.",
      url: SITE_URL + "/pages/distribucion-digital",
      type: "service",
    };
  }

  if (/promocion|marketing|visibilidad|publicidad|lanzamiento|calendario/.test(text)) {
    return {
      label: "Ver promoción musical",
      description: "Conoce las estrategias de lanzamiento y promoción.",
      url: SITE_URL + "/pages/promocion",
      type: "service",
    };
  }

  if (/contacto|correo|email|telefono|whatsapp|ubicacion|precio|presupuesto|pago|equipo/.test(text)) {
    return {
      label: "Contactar con el equipo",
      description: "Abre el formulario oficial de contacto.",
      url: CONTACT_URL,
      type: "contact",
    };
  }

  if (/historia|discograf|servicio|desarrollo|imagen|identidad|direccion artistica/.test(text)) {
    return {
      label: "Conocer Samanda Record",
      description: "Descubre la historia, misión y servicios del sello.",
      url: SITE_URL + "/pages/nuestros-servicios",
      type: "website",
    };
  }

  return {
    label: "Visitar Samanda Record",
    description: "Abrir la página oficial.",
    url: SITE_URL,
    type: "website",
  };
}

app.get("/", (req, res) => {
  res.json({
    status: "ok",
    service: "Samanda Record IA",
    message: "El servidor del chatbot funciona correctamente.",
    website: "https://samandarecord.com",
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "Samanda Record IA",
    timestamp: new Date().toISOString(),
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({
        success: false,
        error: "El servidor no tiene configurada la clave de OpenAI.",
      });
    }

    const message =
      typeof req.body?.message === "string"
        ? req.body.message.trim()
        : "";

    const conversation = sanitizeConversation(req.body?.messages || req.body?.history);

    const previousConversation = [...conversation];

    if (message && !isRelevantMessage(message, previousConversation)) {
      return res.json({
        success: true,
        blocked: true,
        answer:
          "Solo puedo ayudarte con información relacionada con Samanda Record: producción musical, grabación, mezcla, mastering, distribución digital, promoción, desarrollo artístico, lanzamientos, demos y contacto.",
        linkCard: {
          label: "Conocer Samanda Record",
          description: "Consultar la historia y los servicios del sello.",
          url: SITE_URL + "/pages/nuestros-servicios",
          type: "website",
        },
      });
    }

    if (message) {
      conversation.push({
        role: "user",
        content: message.slice(0, 4000),
      });
    }

    if (conversation.length === 0) {
      return res.status(400).json({
        success: false,
        error: "Debes enviar un mensaje.",
      });
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.3,
      max_tokens: 600,
      messages: [
        {
          role: "system",
          content: SAMANDA_RECORD_INFO,
        },
        ...conversation,
      ],
    });

    const answer =
      completion.choices?.[0]?.message?.content?.trim() ||
      "No he podido generar una respuesta en este momento.";

    const linkCard = selectLinkCard(
      message || conversation.at(-1)?.content,
      answer
    );

    return res.json({
      success: true,
      answer,
      linkCard,
    });
  } catch (error) {
    console.error("Error en Samanda Record IA:", error);

    return res.status(500).json({
      success: false,
      error:
        "Ha ocurrido un error al procesar el mensaje. Inténtalo de nuevo.",
    });
  }
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Ruta no encontrada.",
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Samanda Record IA funcionando en el puerto ${PORT}`);
});
