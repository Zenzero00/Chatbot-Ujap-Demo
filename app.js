/***********************
 * 1) DATOS Reales
 ***********************/
const DATA = {
    periodos: {
        principal: { apertura: "1 de septiembre", cierre: "30 de septiembre" },
        extraordinario: { apertura: "10 de octubre", cierre: "20 de octubre" }
    },
    facultades: [
        {
            nombre: "Facultad de Ingeniería",
            programas: [
                "Ingeniería en Computación",
                "Ingeniería Electrónica",
                "Ingeniería Industrial",
                "Ingeniería de Telecomunicaciones",
                "Ingeniería Civil",
                "Ingeniería Mecánica",
                "Arquitectura"
            ]
        },
        {
            nombre: "Facultad de CS. Jurídicas y Políticas",
            programas: ["Derecho"]
        },
        {
            nombre: "Facultad de CS. de la Salud",
            programas: ["Odontología"]
        },
        {
            nombre: "Facultad de CS. Sociales",
            programas: [
                "Administración de Empresas",
                "Contaduría Pública",
                "Relaciones Industriales",
                "Mercadeo",
                "Administración Pública"
            ]
        },
        {
            nombre: "Facultad de Ciencias de la Educación",
            programas: [
                "Educ. Preescolar",
                "Educ. Integral",
                "Educ. Informática"
            ]
        }
    ],
    programas: [
        { nombre: "Ingeniería en Computación" },
        { nombre: "Ingeniería Electrónica" },
        { nombre: "Ingeniería Industrial" },
        { nombre: "Ingeniería de Telecomunicaciones" },
        { nombre: "Ingeniería Civil" },
        { nombre: "Ingeniería Mecánica" },
        { nombre: "Arquitectura" },
        { nombre: "Derecho" },
        { nombre: "Odontología" },
        { nombre: "Administración de Empresas" },
        { nombre: "Contaduría Pública" },
        { nombre: "Relaciones Industriales" },
        { nombre: "Mercadeo" },
        { nombre: "Administración Pública" },
        { nombre: "Educ. Preescolar" },
        { nombre: "Educ. Integral" },
        { nombre: "Educ. Informática" }
    ],
    documentos: [
        "Dos (02) fotos tamaño carnet",
        "Dos (02) fotocopias de la cédula de identidad (ampliadas al 150%, blanco y negro, centradas)",
        "Copia tamaño carta de las notas certificadas de bachillerato con vista al original (Bachilleres hasta 1999 formato nuevo). Timbre fiscal (5 UCD)",
        "Fondo negro y copia tamaño carta del título de bachiller (con vista al original). Timbre fiscal (5 UCD)",
        "Certificado de participación de la OPSU (imprimir desde www.opsu.gob.ve)",
        "Copia tamaño carta de la partida de nacimiento",
        "Copia del Certificado de Salud (solo Odontología)",
        "📍 Estos documentos deben consignarse en la oficina de Control de Estudios (Edif. 1, piso 1) en un sobre membretado disponible en el centro de copiado de la Universidad"
    ],
    pagos: {
        metodos: [
            "Punto de Venta (débito y crédito)",
            "Transferencias o depósitos en Bs.",
            "Depósitos en divisas",
            "Zelle",
            "Pago web (BNC a BNC)"
        ],
        cuentas: [
            "Banco Venezuela / 0102-0114-48-0001031353",
            "Banco Provincial / 0108-0082-08-0100003985",
            "Banco Banesco / 0134-0025-34-0251066811",
            "Banco 100% Banco / 0156-0012-81-0000186395",
            "Banco Bancamiga / 0172-0204-98-2045696677",
            "Bancamiga (Dólares $) / 0172-0204-96-2045715956",
            "Banco BNC / 0191-0085-50-2185-041363",
            "Banco BNC (Dólares $) / 0191-0127-43-2300010599",
            "Banco BNC (Euros €) / 0191-0127-44-2400000188",
            "Amerant Bank / 1000725206"
        ],
        razon: "Sociedad Civil Universidad José Antonio Páez",
        rif: "J-30400858-9",
        telefono: "0241-8720260"
    },
    contacto: {
        telefonos: ["0241-8720269", "0241-8714240"],
        whatsapp: "0412-9713641",
        correos: ["admision@ujap.edu.ve", "admision.ujap@gmail.com", "info@ujap.edu.ve"],
        costos: {
            ingreso: "admision.ujap@gmail.com",
            pagos: "info.admon@ujap.edu.ve",
            tramites: "tramites.ujap@gmail.com"
        }
    }
};

/***********************
 * 2) INTENCIONES
 ***********************/
const INTENTS = [
    { tag: "fechas", keys: ["fechas", "apertura", "cierre", "inscripciones", "plazo"], handler: replyFechas, suggestions: ["Programas", "Programas por facultad", "Contacto"] },
    { tag: "programas", keys: ["carreras", "programas", "oferta", "que puedo estudiar", "pregrado"], handler: replyProgramas, suggestions: ["Programas por facultad", "Fechas", "Contacto"] },
    { tag: "programas_facultad", keys: ["facultad", "ingenieria", "juridicas", "salud", "sociales", "educacion"], handler: replyProgramasPorFacultad, suggestions: ["Documentos", "Pagos", "Contacto"] },
    { tag: "documentos", keys: ["documentos", "papeles", "inscripcion", "entregar", "consignar"], handler: replyDocumentos, suggestions: ["Pagos", "Contacto"] },
    { tag: "pagos", keys: ["pago", "pagos", "deposito", "transferencia", "zelle", "banco", "cuenta", "metodos de pago"], handler: replyPagos, suggestions: ["Fechas", "Documentos", "Contacto"] },
    { tag: "costos", keys: ["costo", "costos", "precio", "valor", "matricula", "matrícula", "cuanto vale", "pago semestre"], handler: replyCostos, suggestions: ["Pagos", "Documentos", "Contacto"] },
    { tag: "contacto", keys: ["contacto", "correo", "telefono", "direccion", "horario", "oficina"], handler: replyContacto, suggestions: ["Fechas", "Programas", "Pagos"] },
    { tag: "ayuda", keys: ["/menu", "/ayuda", "ayuda", "opciones"], handler: showMenu, suggestions: ["Fechas", "Programas", "Programas por facultad", "Documentos", "Pagos", "Contacto"] }
];

const STATE = { pending: null, selectedProgram: null };

/***********************
 * 3) NLP utilitario
 ***********************/
/**
 * normalize: convierte a minúsculas, quita diacríticos y caracteres no alfanuméricos,
 * y compacta espacios. Protegido contra undefined.
 */
const normalize = (s) => String(s || '')
  .toLowerCase()
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')   // quita acentos de forma compatible
  .replace(/[^a-z0-9ñ\s]/gi, ' ')
  .replace(/\s+/g, ' ')
  .trim();

/** Levenshtein - distancia */
function lev(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

/** Similaridad 0..1 */
const similarity = (a, b) => {
  if (!a || !b) return 0;
  a = normalize(a); b = normalize(b);
  const d = lev(a, b);
  const max = Math.max(a.length, b.length) || 1;
  return 1 - d / max;
};

function detectIntent(text) {
  const ntext = normalize(text);
  let best = { tag: null, score: 0 };
  for (const intent of INTENTS) {
    let score = 0;
    for (const k of intent.keys) {
      const nk = normalize(k);
      if (nk && ntext.includes(nk)) score = Math.max(score, 0.95); // coincidencia fuerte
      else score = Math.max(score, similarity(ntext, nk));
    }
    if (score > best.score) best = { tag: intent.tag, score };
  }
  return best.score >= 0.45 ? best.tag : null;
}

/** Encuentra programa por nombre aproximado */
function matchPrograma(text) {
  const n = normalize(text);
  let best = { prog: null, score: 0 };
  for (const p of DATA.programas) {
    const normName = normalize(p.nombre);
    const sWhole = similarity(n, normName);
    const sParts = Math.max(...normName.split(' ').map(w => similarity(n, w)), 0);
    const s = Math.max(sWhole, sParts);
    if (s > best.score) best = { prog: p, score: s };
  }
  return best.score >= 0.5 ? best.prog : null;
}

/** Encuentra facultad por nombre aproximado */
function matchFacultad(text) {
  const n = normalize(text);
  let best = { fac: null, score: 0 };
  for (const f of DATA.facultades) {
    const s = similarity(n, f.nombre);
    if (s > best.score) best = { fac: f, score: s };
  }
  return best.score >= 0.5 ? best.fac : null;
}

/***********************
 * 4) Respuestas
 ***********************/
function replyFechas() {
    const p = DATA.periodos.principal;
    const e = DATA.periodos.extraordinario;
    return `📅 Periodo principal: ${p.apertura} → ${p.cierre}.\n🗓️ Extraordinario: ${e.apertura} → ${e.cierre}.`;
}

function replyProgramas() {
    const total = DATA.facultades.reduce((acc, f) => acc + f.programas.length, 0);
    const resumen = DATA.facultades.map(f => `• ${f.nombre} (${f.programas.length})`).join("\n");
    return `🎓 Programas de pregrado (${total}):\n${resumen}\n\nPuedes pedir: "programas de ingeniería" o "programas por facultad".`;
}

function replyProgramasPorFacultad(userText) {
    const fac = matchFacultad(userText) || null;
    if (!fac) {
        const lista = DATA.facultades.map(f => `• ${f.nombre}`).join("\n");
        return `¿De qué facultad?\n${lista}`;
    }
    const list = fac.programas.map(p => `• ${p}`).join("\n");
    return `📚 ${fac.nombre}:\n${list}`;
}

function replyDocumentos() {
    return `📋 Documentos necesarios para inscripción:\n${DATA.documentos.map(d => `• ${d}`).join("\n")}`;
}

function replyPagos() {
    const p = DATA.pagos;
    return `💳 Métodos de pago:\n${p.metodos.map(m => `• ${m}`).join("\n")}\n\n🏦 Cuentas bancarias:\n${p.cuentas.map(c => `• ${c}`).join("\n")}\n\nRazón Social: ${p.razon}\nRIF: ${p.rif}\nTeléfono: ${p.telefono}`;
}

function replyCostos() {
    const c = DATA.contacto.costos;
    return `💰 En la Universidad José Antonio Páez los **costos de inscripción se pagan por semestre** (16 semanas) y cambian en cada periodo.\n\n` +
           `Si deseas consultar el costo actual puedes escribir a estos correos:\n` +
           `• ${c.ingreso} → Información sobre ingreso a la universidad\n` +
           `• ${c.pagos} → Registro de depósitos, transferencias o pagos\n` +
           `• ${c.tramites} → Otras inquietudes sobre la universidad`;
}

function replyContacto() {
    const c = DATA.contacto;
    return `📞 Contactos de admisiones:\n` +
           `• Teléfonos:\n   - ${c.telefonos.join("\n   - ")}\n` +
           `• WhatsApp: ${c.whatsapp}\n` +
           `• Correos:\n   - ${c.correos.join("\n   - ")}`;
}

function showMenu() {
    return "Puedo ayudarte con: Fechas, Programas, Programas por facultad, Documentos, Pagos, Costos y Contacto.";
}


/***********************
 * 5) Motor de Respuesta
 ***********************/
function generateReply(userText) {
  // Priorizar slots pendientes
  if (STATE.pending === 'requisitos') return slotRequisitos(userText);
  if (STATE.pending === 'costo') return slotCostos(userText);

  const tag = detectIntent(userText);
  const intent = INTENTS.find(i => i.tag === tag);

  if (!intent) {
    // heurística: si mencionan directamente un programa, atender eso
    const prog = matchPrograma(userText);
    if (prog) {
      STATE.selectedProgram = prog;
      return `Anotado: ${prog.nombre}. ¿Quieres ver requisitos o costo?`;
    }
    return "❓ Lo siento, no entendí tu pregunta. Escribe /menu para ver opciones.";
  }

  // Ejecuta handler
  try {
    return intent.handler(userText);
  } catch (err) {
    console.error("Error en handler:", err);
    return "Ha ocurrido un error procesando la solicitud. Intenta de nuevo.";
  }
}

/***********************
 * 6) UI
 ***********************/
const $ = (q) => document.querySelector(q);
const messagesEl = $('#messages');
const panelEl = $('#panel');

function addBubble(text, who = 'bot') {
  if (!messagesEl) return;
  const div = document.createElement('div');
  div.className = `bubble ${who}`;
  div.textContent = '';
  messagesEl.appendChild(div);
  let i = 0;
  const speed = 12;
  (function type() {
    if (i < text.length) {
      div.textContent += text[i++];
      messagesEl.scrollTop = messagesEl.scrollHeight;
      setTimeout(type, speed);
    }
  })();
}

function addChips(labels = []) {
  if (!messagesEl) return;
  const wrap = document.createElement('div');
  wrap.className = 'chips';
  labels.forEach(l => {
    const b = document.createElement('button');
    b.className = 'chip';
    b.textContent = l;
    b.onclick = () => { send(l); };
    wrap.appendChild(b);
  });
  messagesEl.appendChild(wrap);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function botThinking(cb) {
  if (!messagesEl) return cb();
  const div = document.createElement('div');
  div.className = 'bubble bot';
  const t = document.createElement('span');
  t.className = 'typing';
  t.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
  div.appendChild(t);
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
  setTimeout(() => { div.remove(); cb(); }, 500 + Math.random() * 600);
}

function suggestionsFor(text) {
  const tag = detectIntent(text);
  const obj = INTENTS.find(i => i.tag === tag);
  return obj ? obj.suggestions : ["Fechas","Programas","Programas por facultad","Requisitos","Costos","Contacto"];
}

function greet() {
  addBubble("¡Hola! Soy tu asistente de inscripciones (demo). ¿En qué te puedo ayudar?");
  addChips(["Programas","Programas por facultad","Fechas","Requisitos","Costos","Contacto"]);
}

function send(userText) {
  if (!userText) return;
  addBubble(userText, 'user');
  botThinking(() => {
    const reply = generateReply(userText);
    addBubble(reply, 'bot');
    addChips(suggestionsFor(userText));
    console.log({ user: userText, state: { ...STATE }, reply });
  });
}

/***********************
 * 7) Eventos UI
 ***********************/
document.addEventListener('DOMContentLoaded', () => {
  // Manejadores si los elementos existen
  const sendBtn = $('#send');
  const inputEl = $('#input');
  const launcher = $('#launcher');
  const clearBtn = $('#clearBtn');

  if (sendBtn && inputEl) {
    sendBtn.onclick = () => { const v = inputEl.value.trim(); inputEl.value = ''; send(v); };
    inputEl.addEventListener('keydown', e => { if (e.key === 'Enter') { const v = e.target.value.trim(); e.target.value = ''; send(v); }});
  }

  if (launcher && panelEl) {
    launcher.onclick = () => { panelEl.classList.toggle('open'); if (panelEl.classList.contains('open') && messagesEl.childElementCount === 0) greet(); };
  }

  if (clearBtn && messagesEl) {
    clearBtn.onclick = () => { messagesEl.innerHTML = ''; STATE.pending = null; STATE.selectedProgram = null; greet(); };
  }

  // abrir demo por defecto
  if (panelEl) {
    panelEl.classList.add('open');
    greet();
  }
});
