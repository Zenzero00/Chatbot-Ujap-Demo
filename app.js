/***********************
 * app.js - Chatbot UJAP (completo)
 ***********************/

/***********************
 * 1) DATOS Reales
 ***********************/
const DATA = {
  periodoLabel: "2025-3CR",
  periodos: {
    // (info general por si la necesitas)
    principal: { apertura: "1 de septiembre", cierre: "30 de septiembre" },
  },
  inscripciones: {
    semestre: "2025-3CR",
    estudiantesNuevos: {
      solicitudIngresoDirecto: { inicio: "09/06/2025", fin: "10/10/2025" },
      inscripciones: { inicio: "08/09/2025", fin: "19/09/2025" }
    },
    estudiantesRegulares: {
      inscripciones: { inicio: "22/09/2025", fin: "10/10/2025" }
    },
    inicioClases: "29/09/2025"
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
    { nombre: "Facultad de CS. Jurídicas y Políticas", programas: ["Derecho"] },
    { nombre: "Facultad de CS. de la Salud", programas: ["Odontología"] },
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
      programas: ["Educ. Preescolar", "Educ. Integral", "Educ. Informática"]
    }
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
 * 2) INTENCIONES (palabras clave)
 ***********************/
const INTENTS = [
  { tag: "inscripciones", keys: ["inscrip", "inscripciones", "semestre", "2025", "2025-3cr", "inicio de clases"], handler: replyInscripciones, suggestions: ["Fechas de inscripción", "Contacto", "Programas"] },
  { tag: "programas", keys: ["carrera", "carreras", "programa", "programas", "pregrado"], handler: replyProgramas, suggestions: ["Programas por facultad", "Carreras de Ingeniería"] },
  { tag: "programas_facultad", keys: ["facultad", "ingenieria", "juridicas", "salud", "sociales", "educacion", "facultad de"], handler: replyProgramasPorFacultad, suggestions: ["Programas", "Documentos"] },
  { tag: "documentos", keys: ["documento", "documentos", "papeles", "consign", "entregar"], handler: replyDocumentos, suggestions: ["Requisitos", "Contacto"] },
  // requisitos -> devuelve los DOCUMENTOS (tal como pediste)
  { tag: "requisitos", keys: ["requisit", "requisitos"], handler: replyDocumentos, suggestions: ["Documentos", "Contacto"] },
  { tag: "pagos", keys: ["pago", "pagos", "transfer", "deposit", "zelle", "banco", "cuenta"], handler: replyPagos, suggestions: ["Métodos de pago", "Cuentas bancarias"] },
  { tag: "costos", keys: ["costo", "costos", "precio", "matrícula", "matricula", "valor"], handler: replyCostos, suggestions: ["Contactos para costos", "Pagos"] },
  { tag: "contacto", keys: ["contacto", "correo", "telefono", "teléfono", "whatsapp", "info@", "admision"], handler: replyContacto, suggestions: ["Teléfonos", "Correos"] },
  { tag: "ayuda", keys: ["/menu", "ayuda", "opciones", "que puedes hacer"], handler: showMenu, suggestions: ["Inscripciones","Programas","Documentos"] }
];

/***********************
 * 3) Utilidades NLP simples
 ***********************/
const normalize = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9ñ\s]/g,' ').replace(/\s+/g,' ').trim();

function detectIntent(text){
  const n = normalize(text);
  for(const intent of INTENTS){
    for(const k of intent.keys){
      if(!k) continue;
      if(n.includes(normalize(k))) return intent.tag;
    }
  }
  return null;
}

/***********************
 * 4) Handlers / Respuestas (generan HTML)
 ***********************/
function replyInscripciones(){
  const i = DATA.inscripciones;
  return `
    <div>
      <strong>📅 Fechas de Inscripción — Semestre ${i.semestre}</strong>
      <p><strong>Estudiantes Nuevos</strong></p>
      <ul>
        <li><strong>Solicitud de ingreso directo:</strong> ${i.estudiantesNuevos.solicitudIngresoDirecto.inicio} al ${i.estudiantesNuevos.solicitudIngresoDirecto.fin}</li>
        <li><strong>Inscripciones:</strong> ${i.estudiantesNuevos.inscripciones.inicio} al ${i.estudiantesNuevos.inscripciones.fin}</li>
      </ul>
      <p><strong>Estudiantes Regulares</strong></p>
      <ul>
        <li><strong>Inscripciones:</strong> ${i.estudiantesRegulares.inscripciones.inicio} al ${i.estudiantesRegulares.inscripciones.fin}</li>
      </ul>
      <p><strong>Inicio de clases:</strong> ${i.inicioClases}</p>
    </div>
  `;
}

function replyProgramas(){
  // genera HTML por facultad
  const html = DATA.facultades.map(f => {
    const items = f.programas.map(p => `<li>${p}</li>`).join('');
    return `<div style="margin-bottom:8px"><strong>🔹 ${f.nombre}</strong><ul style="margin:6px 0 0 18px">${items}</ul></div>`;
  }).join('');
  return `<div><strong>🎓 Carreras de Pregrado</strong>${html}</div>`;
}

function replyProgramasPorFacultad(userText){
  const fac = DATA.facultades.find(f => normalize(userText).includes(normalize(f.nombre)) || normalize(userText).includes(normalize(f.nombre.split(' ')[1] || '')));
  if(!fac){
    const list = DATA.facultades.map(f => `<li>${f.nombre}</li>`).join('');
    return `<div><p>¿De qué facultad deseas ver los programas?</p><ul>${list}</ul></div>`;
  }
  const items = fac.programas.map(p => `<li>${p}</li>`).join('');
  return `<div><strong>📚 ${fac.nombre}</strong><ul style="margin:6px 0 0 18px">${items}</ul></div>`;
}

function replyDocumentos(){
  const items = DATA.documentos.map(d => `<li>${d}</li>`).join('');
  return `
    <div>
      <strong>📝 Documentos necesarios para la inscripción</strong>
      <ul style="margin:6px 0 0 18px">${items}</ul>
      <p style="margin-top:8px"><em>📍 Entregar en: Oficina de Control de Estudios (Edif. 1, piso 1) en un sobre membretado (disponible en el centro de copiado).</em></p>
    </div>
  `;
}

function replyPagos(){
  const p = DATA.pagos;
  const metodos = p.metodos.map(m => `<li>${m}</li>`).join('');
  const cuentas = p.cuentas.map(c => `<li>${c}</li>`).join('');
  return `
    <div>
      <strong>💳 Métodos de Pago</strong>
      <ul style="margin:6px 0 0 18px">${metodos}</ul>
      <p style="margin-top:8px"><strong>🏦 Cuentas bancarias</strong></p>
      <ul style="margin:6px 0 0 18px">${cuentas}</ul>
      <p style="margin-top:8px"><strong>Razón social:</strong> ${p.razon} — <strong>RIF:</strong> ${p.rif}</p>
    </div>
  `;
}

function replyCostos(){
  const c = DATA.contacto.costos;
  return `
    <div>
      <strong>💰 Costos de inscripción</strong>
      <p>Los costos de inscripción se pagan por semestre (16 semanas) y se actualizan cada periodo.</p>
      <p>Para consultar el costo actual puedes escribir a:</p>
      <ul style="margin:6px 0 0 18px">
        <li><strong>${c.ingreso}</strong> — Información sobre ingreso</li>
        <li><strong>${c.pagos}</strong> — Registro de depósitos / transferencias / pagos</li>
        <li><strong>${c.tramites}</strong> — Otras inquietudes</li>
      </ul>
    </div>
  `;
}

function replyContacto(){
  const c = DATA.contacto;
  const telefonos = c.telefonos.map(t => `<li>${t}</li>`).join('');
  const correos = c.correos.map(e => `<li>${e}</li>`).join('');
  return `
    <div>
      <strong>📞 Contactos UJAP</strong>
      <p><strong>Teléfonos:</strong></p><ul style="margin:6px 0 0 18px">${telefonos}</ul>
      <p style="margin-top:6px"><strong>WhatsApp:</strong> ${c.whatsapp}</p>
      <p style="margin-top:6px"><strong>Correos:</strong></p><ul style="margin:6px 0 0 18px">${correos}</ul>
    </div>
  `;
}

function showMenu(){
  return `
    <div>
      <strong>❓ ¿En qué puedo ayudarte?</strong>
      <ul style="margin:6px 0 0 18px">
        <li>Inscripciones</li>
        <li>Carreras / Programas</li>
        <li>Documentos / Requisitos</li>
        <li>Métodos de Pago</li>
        <li>Contactos</li>
      </ul>
    </div>
  `;
}

/***********************
 * 5) Motor de respuesta (intents)
 ***********************/
function generateReply(text){
  const tag = detectIntent(text);
  if(tag){
    const intent = INTENTS.find(i=>i.tag===tag);
    try {
      return intent.handler(text);
    } catch(err) {
      console.error("Error en handler:", err);
      return `<div>Ha ocurrido un error procesando la solicitud.</div>`;
    }
  }
  // heurística: si mencionan programa por nombre
  const prog = DATA.facultades.flatMap(f=>f.programas).find(p => normalize(text).includes(normalize(p)));
  if(prog){
    return `<div><strong>✔️ ${prog}</strong><p>¿Deseas ver requisitos (documentos) o información de inscripción para este programa?</p></div>`;
  }

  return `<div>🤖 No entendí tu consulta. Pregunta por: Inscripciones, Carreras, Documentos, Pagos, Contactos o Costos.</div>`;
}

/***********************
 * 6) UI - interacción
 ***********************/
const launcher = document.getElementById('launcher');
const panel = document.getElementById('panel');
const messagesEl = document.getElementById('messages');
const inputEl = document.getElementById('input');
const sendBtn = document.getElementById('send');
const clearBtn = document.getElementById('clearBtn');

let greeted = false; // para saludar solo la primera vez que se abre

// Mostrar / ocultar panel
launcher && launcher.addEventListener('click', () => {
  panel.classList.toggle('open');
  if(panel.classList.contains('open') && !greeted){
    botSay(showMenu(), { chips: ["Inscripciones","Carreras","Documentos","Pagos","Contactos"] });
    greeted = true;
  }
});

// Enviar con botón o Enter
sendBtn && sendBtn.addEventListener('click', () => handleSend());
inputEl && inputEl.addEventListener('keydown', (e) => { if(e.key === 'Enter'){ handleSend(); }});
clearBtn && clearBtn.addEventListener('click', () => { messagesEl.innerHTML = ''; greeted = false; });

// función para manejar envío
function handleSend(){
  const text = (inputEl.value || '').trim();
  if(!text) return;
  userSay(text);
  inputEl.value = '';
  botThinking(() => {
    const html = generateReply(text);
    botSay(html, { chips: suggestionsFor(text) });
  });
}

// funciones de UI: userSay, botSay, botThinking, addChips, suggestionsFor
function userSay(text){
  const div = document.createElement('div');
  div.className = 'bubble user';
  div.innerHTML = `<strong>Tú</strong><br>${escapeHtml(text)}`;
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function botSay(html, opts = {}) {
  const div = document.createElement('div');
  div.className = 'bubble bot';
  div.innerHTML = `<strong>UJAP Bot</strong><br>${html}`;
  messagesEl.appendChild(div);
  if(opts.chips) addChips(opts.chips);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function botThinking(cb){
  const tdiv = document.createElement('div');
  tdiv.className = 'bubble bot typing';
  tdiv.innerHTML = `<span class="dot"></span><span class="dot"></span><span class="dot"></span>`;
  messagesEl.appendChild(tdiv);
  messagesEl.scrollTop = messagesEl.scrollHeight;
  setTimeout(()=>{ tdiv.remove(); cb(); }, 600 + Math.random()*600);
}

function addChips(labels = []){
  // eliminar chips anteriores
  const existing = messagesEl.querySelector('.chips');
  if(existing) existing.remove();

  const wrap = document.createElement('div');
  wrap.className = 'chips';
  labels.forEach(l => {
    const b = document.createElement('button');
    b.className = 'chip';
    b.textContent = l;
    b.addEventListener('click', () => {
      // enviar la etiqueta como mensaje
      userSay(l);
      botThinking(() => {
        const html = generateReply(l);
        botSay(html, { chips: suggestionsFor(l) });
      });
    });
    wrap.appendChild(b);
  });
  messagesEl.appendChild(wrap);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function suggestionsFor(text){
  const tag = detectIntent(text);
  const item = INTENTS.find(i => i.tag === tag);
  return item ? item.suggestions : ["Inscripciones","Carreras","Documentos","Pagos","Contactos"];
}

/***********************
 * 7) util: escapeHtml (seguridad mínima)
 ***********************/
function escapeHtml(unsafe) {
  return String(unsafe).replace(/[&<>"'`]/g, function(m){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;', '`':'&#096;'})[m]; });
}

/***********************
 * 8) Auto-open optional: si quieres abrir automáticamente,
 * descomenta la siguiente línea (o déjalo cerrado como está).
 ***********************/
// window.addEventListener('load', () => { /* panel.classList.add('open'); botSay(showMenu(), { chips: ["Inscripciones","Carreras","Documentos","Pagos","Contactos"] }); greeted = true; */ });

/***********************
 * 9) Fin del archivo
 ***********************/
