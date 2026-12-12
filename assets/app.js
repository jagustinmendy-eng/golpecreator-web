const TEL = '34634630682';
const wa = (msg) => `https://wa.me/${TEL}?text=${encodeURIComponent(msg)}`;
// Escapa texto antes de meterlo en plantillas HTML (evita XSS si algún día los datos vienen de fuera)
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Enlaces de WhatsApp con mensaje prellenado
document.querySelectorAll('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa); });

// ---------- Preinscripción ----------
const OPCIONES = {
  game: {
    etiqueta: 'Plazas limitadas',
    titulo: 'Link Up · Experiencia de bandas',
    texto: 'The Game Especial Navidad: 3 ensayos en enero + show el 4 de febrero por 75 € (antes 105 €). Link Up (marzo a mayo 2027): 12 ensayos, grabación, contenido y concierto; 270 € en efectivo, 2 pagos de 150 € o 105 €/mes. Al confirmar tu banda te pedimos una seña, que se descuenta del total.',
    wa: 'Hola! Me interesa The Game Especial Navidad o Link Up (marzo a mayo). Tengo algunas dudas antes de preinscribirme:'
  },
  produccion: {
    etiqueta: 'Cursos',
    titulo: 'Producción musical',
    texto: 'Aprende a grabar, producir y dar forma a tus canciones. Déjanos tus datos y te contamos fechas, contenidos y precio del próximo curso.',
    wa: 'Hola! Me interesan los cursos de producción musical. ¿Cuándo empieza el próximo?'
  },
  consulta: {
    etiqueta: 'Sala y estudio',
    titulo: 'Consulta, alquiler o grabación',
    texto: '¿Quieres reservar sala, alquilar una batería o grabar un ensayo o tu próximo tema? Indícalo en el formulario o escríbenos directamente y te pasamos disponibilidad.',
    wa: 'Hola! Quiero consultar por alquiler de sala / batería / grabación en Golpe Creator.'
  }
};
const opBtns = document.querySelectorAll('.opcion');
function elegir(key) {
  const o = OPCIONES[key]; if (!o) return;
  opBtns.forEach(b => { const on = b.dataset.opcion === key; b.classList.toggle('tab-activa', on); b.setAttribute('aria-selected', on); });
  document.getElementById('op-etiqueta').textContent = o.etiqueta;
  document.getElementById('op-titulo').textContent = o.titulo;
  document.getElementById('op-texto').textContent = o.texto;
  document.getElementById('btn-wa-op').href = wa(o.wa);
}
opBtns.forEach(b => b.addEventListener('click', () => elegir(b.dataset.opcion)));
document.querySelectorAll('[data-elige]').forEach(a => a.addEventListener('click', () => elegir(a.dataset.elige)));
elegir('game');

// Clases: WhatsApp directo según instrumento
const selInst = document.getElementById('instrumento');
const btnWaClases = document.getElementById('btn-wa-clases');
const actWaClases = () => { btnWaClases.href = wa(`Hola! Me interesan las clases de ${selInst.value.toLowerCase()}. ¿Qué horarios tenéis disponibles?`); };
selInst.addEventListener('change', actWaClases); actWaClases();

// Formulario embebido (se carga solo al pedirlo)
const panel = document.getElementById('form-embebido');
const iframe = document.getElementById('iframe-form');
const btnVer = document.getElementById('btn-ver-aqui');
function toggleForm(abrir) {
  const show = abrir ?? panel.classList.contains('hidden');
  if (show && !iframe.src) iframe.src = iframe.dataset.src;
  panel.classList.toggle('hidden', !show);
  btnVer.setAttribute('aria-expanded', show);
  btnVer.querySelector('span').textContent = show ? 'Ocultar formulario' : 'Rellenar aquí';
  if (show) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
btnVer.addEventListener('click', () => toggleForm());
document.getElementById('btn-cerrar-form').addEventListener('click', () => toggleForm(false));

// ---------- Baterías ----------
const KITS = [
  { nombre: 'Pearl Decade', precio: '120 €', img: 'assets/bateria-pearl.jpg', piezas: ['Bombo 20" × 16"', 'Toms 10", 12" y 14"', 'Parches Evans EC2S', 'Caja Tama Superstar 14" × 5"'] },
  { nombre: 'Tama Superstar', precio: '130 €', img: 'assets/bateria-superstar.jpg', piezas: ['Bombo 22" × 18" (Evans EMAD2)', 'Toms 12", 13" y 16"', 'Parches Remo USA Emperor Coated', 'Caja Tama Superstar 14" × 5"'] },
  { nombre: 'Tama Club Jam', precio: '90 €', img: 'assets/bateria-clubjam.jpg', piezas: ['Bombo 18" × 12"', 'Toms 10" × 7" y 14" × 7"', 'Caja Tama Club Jam 13" × 5"'] },
];
document.getElementById('kits').innerHTML = KITS.map(k => `
  <article class="aparece visible flex flex-col overflow-hidden rounded-3xl bg-crema text-bosque-900 sombra-dura-mostaza">
    <div class="relative bg-[#efe6cf]">
      <img src="${esc(k.img)}" alt="Batería ${esc(k.nombre)}" class="h-56 w-full object-contain p-3">
      <span class="estrella absolute right-3 top-3 flex h-24 w-24 items-center justify-center bg-mostaza"></span>
      <span class="absolute right-3 top-3 flex h-24 w-24 flex-col items-center justify-center whitespace-nowrap font-display text-xl font-bold leading-none text-bosque-900">${esc(k.precio)}<span class="mt-1 font-sans text-[10px] font-semibold uppercase">por evento</span></span>
    </div>
    <div class="flex flex-1 flex-col p-6">
      <h3 class="font-display text-2xl font-bold uppercase">${esc(k.nombre)}</h3>
      <ul class="mt-3 flex-1 space-y-1.5 text-sm">${k.piezas.map(x => `<li class="flex gap-2"><i data-lucide="star" class="mt-0.5 h-3.5 w-3.5 shrink-0 text-rojo"></i>${esc(x)}</li>`).join('')}</ul>
      <a href="${esc(wa('Hola! Me interesa alquilar la batería ' + k.nombre + ' (' + k.precio + ' por evento). ¿Tenéis disponibilidad para esta fecha?: '))}" target="_blank" rel="noopener noreferrer" class="mt-5 flex items-center justify-center gap-2 rounded-xl bg-rojo px-5 py-3 font-display font-bold uppercase text-crema hover:bg-bosque"><i data-lucide="message-circle" class="h-4 w-4"></i>Reservar</a>
    </div>
  </article>`).join('');

// ---------- Guía BCN ----------
const GUIA = [
  {"cat": "vivo", "nombre": "RAI · Recursos d’Animació Intercultural", "barrio": "C/ Carders 12 · Sant Pere / Born", "vibra": "Asociación cultural con teatro, sala de ensayo y espacios polivalentes", "cond": "Alquila sus espacios para conciertos, ensayos y presentaciones, con tarifas solidarias para proyectos culturales y sociales.", "precio": "A consultar", "contacto": "info@raiassociacio.org · tel. no publicado", "consejo": "Muy buena opción para montar vuestro propio concierto con presupuesto ajustado.", "aforo": "≈120 personas", "zona": "Ciutat Vella · Born, Gòtic y Raval", "metro": "Jaume I (L4)", "mapsq": "RAI, Carrer dels Carders 12, Barcelona"},
  {"cat": "vivo", "nombre": "Freedonia", "barrio": "C/ Lleialtat 6 · Raval", "vibra": "Asociación cultural con sala de conciertos y bar con escenario", "cond": "Contacto directo con la asociación para proponer fecha.", "precio": "A consultar", "contacto": "info@freedonia.eu · 686 925 332", "consejo": "Ideal para un primer concierto propio: tamaño perfecto para llenarla.", "aforo": "90 personas (sala) · 60 (bar acústico)", "zona": "Ciutat Vella · Born, Gòtic y Raval", "metro": "Sant Antoni (L2) · Paral·lel (L2, L3)"},
  {"cat": "vivo", "nombre": "Jamboree", "barrio": "Plaça Reial 17 · Gòtic", "vibra": "Club mítico de jazz, soul y funk", "cond": "Programación propia: se entra proponiendo el proyecto a la sala.", "precio": "No publicado", "contacto": "info-jamboree@masimas.com · 933 19 17 89", "consejo": "Si tocáis jazz, funk o soul, preparad un dossier con vídeo en directo.", "aforo": "≈175–220 personas según la sala", "zona": "Ciutat Vella · Born, Gòtic y Raval", "metro": "Liceu (L3)"},
  {"cat": "vivo", "nombre": "Teatre Casino l’Aliança", "barrio": "Rambla del Poblenou 42 · Poblenou", "vibra": "Teatro histórico del barrio con varias salas", "cond": "Alquiler directo. Incluye jefe técnico; sonido y luces del Gran Teatre: 875 €. Reserva del Gran Teatre: 500 € + IVA.", "precio": "Gran Teatre 2.000 € · Petit Club 400 €/4 h · Swing 200 €/4 h · sin IVA", "contacto": "casinoalianca@gmail.com · tel. no publicado", "consejo": "En pleno Poblenou: el Petit Club es ideal para un show propio de 100–200 personas.", "aforo": "Gran Teatre 802 (350 de pie) · Petit Club ≈200 · Swing ≈40", "zona": "Poblenou", "metro": "Poblenou (L4)"},
  {"cat": "vivo", "nombre": "Razzmatazz", "barrio": "C/ Almogàvers 122 / Pamplona 88 · Poblenou", "vibra": "Cinco salas, la referencia de la ciudad", "cond": "Programación y promotores; alquiler para eventos a través de su área profesional.", "precio": "No publicado", "contacto": "933 208 200 · email no publicado (formulario en su web)", "consejo": "Meta a largo plazo. Para empezar, fíjate en el Bar Ceferino del mismo edificio.", "aforo": "Sala 1 ≈2.000 · Sala 2 ≈700–1.000 · Sala 3 más pequeña", "zona": "Poblenou", "metro": "Marina (L1) · Bogatell (L4)", "mapsq": "Sala Razzmatazz, Carrer dels Almogàvers 122, Barcelona"},
  {"cat": "vivo", "nombre": "Sala Wolf", "barrio": "C/ Almogàvers 88 · Poblenou", "vibra": "Pop, rock y metal", "cond": "Propuestas por email a la sala.", "precio": "No publicado", "contacto": "live@wolfbarcelona.com · 687 95 58 16", "consejo": "Muy activa con bandas de rock y metal, en pleno Poblenou.", "aforo": "≈400–500 personas", "zona": "Poblenou", "metro": "Marina (L1) · Bogatell (L4)"},
  {"cat": "vivo", "nombre": "Bridge 48", "barrio": "C/ Llull 48 · Poblenou", "vibra": "Fábrica de creación: estudios, formación y auditorio (850 m²)", "cond": "Espacio para la comunidad musical; eventos propios y colaboraciones.", "precio": "A consultar", "contacto": "info@bridge48.com · 938 338 569", "consejo": "Buen sitio para conectar con productores y la escena del barrio.", "aforo": "No publicado", "zona": "Poblenou", "metro": "Ciutadella | Vila Olímpica (L4) · Bogatell (L4)"},
  {"cat": "vivo", "nombre": "Oasys", "barrio": "Ptge. Sant Antoni Abat 2 · Sant Antoni", "vibra": "Jazz, músicas del mundo, pop e indie, sesiones grabadas", "cond": "Programación propia: contactar con la sala.", "precio": "No publicado", "contacto": "No publicado (buscar sus redes sociales)", "consejo": "Interesante si buscas tocar y llevarte la grabación del directo.", "aforo": "No publicado", "zona": "Sant Antoni", "metro": "Sant Antoni (L2)"},
  {"cat": "vivo", "nombre": "Sala Upload", "barrio": "Av. Francesc Ferrer i Guàrdia 13 · Poble Espanyol", "vibra": "Sala mediana, rock, pop e indie", "cond": "Ciclos y fechas para bandas emergentes; contacto por email.", "precio": "A consultar", "contacto": "info@sala-upload.com · tel. no publicado", "consejo": "Llega con un dossier y vídeo en vivo.", "aforo": "212 personas", "zona": "Poble-sec y Montjuïc", "metro": "Espanya (L1, L3) + 10 min a pie", "mapsq": "Sala Upload, Poble Espanyol, Barcelona"},
  {"cat": "vivo", "nombre": "Sidecar", "barrio": "Plaça Reial 7 · Gòtic", "vibra": "Mítica sala de rock e indie", "cond": "Programación propia. Confirma si está abierta: se anunció un cierre por obras.", "precio": "No publicado", "contacto": "933 17 76 66 · email no publicado (web sidecar.es)", "consejo": "Muy céntrica: ayuda a atraer público de paso.", "aforo": "250 personas", "zona": "Ciutat Vella · Born, Gòtic y Raval", "metro": "Liceu (L3)"},
  {"cat": "vivo", "nombre": "Apolo · La 2 y La 3", "barrio": "C/ Nou de la Rambla 111-115 · Poble-sec", "vibra": "Salas pequeñas del Apolo, todos los estilos", "cond": "Para proyectos con algo de público ya hecho; también ciclos como “Caprichos de Apolo”.", "precio": "No publicado", "contacto": "info@sala-apolo.com · 934 41 40 01", "consejo": "Un buen objetivo cuando ya llenéis salas de 100–200.", "aforo": "≈800 (La 2) · ≈300 (La 3)", "zona": "Poble-sec y Montjuïc", "metro": "Paral·lel (L2, L3)", "mapsq": "Sala Apolo, Carrer Nou de la Rambla 113, Barcelona"},
  {"cat": "vivo", "nombre": "Heliogàbal", "barrio": "C/ Ramón y Cajal 80 · Gràcia", "vibra": "Pequeña y cercana, cantautor e indie", "cond": "Programación propia.", "precio": "No publicado", "contacto": "936 76 31 32 · email no publicado", "consejo": "Público que escucha. Ideal para formatos acústicos o reducidos.", "aforo": "≈100 personas", "zona": "Gràcia", "metro": "Joanic (L4) · Fontana (L3)"},
  {"cat": "vivo", "nombre": "Meteoro", "barrio": "Pg. de Montjuïc 72 · Poble-sec", "vibra": "Espacio cultural pequeño", "cond": "Contacto por email o redes.", "precio": "A consultar", "contacto": "meteoro.cultura@gmail.com · tel. no publicado", "consejo": "Buen tamaño para presentar vuestro primer repertorio.", "aforo": "98 personas", "zona": "Poble-sec y Montjuïc", "metro": "Paral·lel (L2, L3)"},
  {"cat": "vivo", "nombre": "Laut", "barrio": "C/ Vila i Vilà 59-61 · Poble-sec", "vibra": "Club pequeño, propuestas nuevas y electrónica", "cond": "Programa ciclos de descubrimiento.", "precio": "No publicado", "contacto": "info@laut.es · tel. no publicado", "consejo": "Atentos a sus convocatorias para bandas nuevas.", "aforo": "230 personas", "zona": "Poble-sec y Montjuïc", "metro": "Paral·lel (L2, L3) · Poble Sec (L3)"},
  {"cat": "vivo", "nombre": "Bar Ceferino", "barrio": "C/ Pamplona 88 · Poblenou (edificio Razzmatazz)", "vibra": "Muy pequeño, punk, metal y underground", "cond": "Reserva directa de la sala.", "precio": "Reserva ≈80 € (dato de 2024)", "contacto": "No publicado (contactar por sus redes)", "consejo": "Perfecto para rodar el repertorio.", "aforo": "≈50 personas", "zona": "Poblenou", "metro": "Marina (L1) · Bogatell (L4)", "mapsq": "Bar Ceferino, Carrer de Pamplona 88, Barcelona"},
  {"cat": "vivo", "nombre": "Sala Vol", "barrio": "C/ Sancho de Ávila 78 · Poblenou", "vibra": "Sala mediana del barrio", "cond": "Contacto por email.", "precio": "No publicado", "contacto": "vol@lafluent.com · tel. no publicado", "consejo": "Buena opción para un concierto “de sala” cerca de casa.", "aforo": "No publicado", "zona": "Poblenou", "metro": "Marina (L1) · Llacuna (L4)"},
  {"cat": "vivo", "nombre": "Diobar", "barrio": "Av. Marquès de l’Argentera 27 · Born", "vibra": "Afrobeat, salsa, ritmos balcánicos y brasileños", "cond": "Programación propia.", "precio": "No publicado", "contacto": "No publicado", "consejo": "Si tu proyecto es bailable y de fusión, este es tu sitio.", "aforo": "≈70 personas", "zona": "Ciutat Vella · Born, Gòtic y Raval", "metro": "Barceloneta (L4)"},
  {"cat": "vivo", "nombre": "Marula Café", "barrio": "C/ Escudellers 49 · Gòtic", "vibra": "Funk, soul y groove", "cond": "Programación propia y eventos.", "precio": "No publicado", "contacto": "eventosbcn@marulacafe.com · tel. no publicado", "consejo": "Repertorio con mucho ritmo y versiones que hagan bailar.", "aforo": "No publicado", "zona": "Ciutat Vella · Born, Gòtic y Raval", "metro": "Drassanes (L3) · Liceu (L3)"},
  {"cat": "ensayar", "nombre": "Golpe Creator", "barrio": "Poblenou · ubicación exacta por WhatsApp", "vibra": "Salas equipadas, backline completo y comunidad", "cond": "Reserva por WhatsApp.", "precio": "Banda 12–15 €/h · clases y dúos 8–10 €/h · individual desde 6,50 €/h", "contacto": "WhatsApp 634 630 682 · Instagram @golpecreator", "consejo": "Cerca, buen sonido y precios claros. Además, grabamos tu ensayo.", "destacado": true, "zona": "Poblenou", "metro": "Te pasamos la ruta por WhatsApp"},
  {"cat": "ensayar", "nombre": "Salas Pardo", "barrio": "C/ Santa Madrona 14 · Poble-sec", "vibra": "Dos salas por horas (28 m² y 16 m²)", "cond": "Reserva online. También graban ensayos.", "precio": "Sala grande 10 €/h (11–17 h) y 16 €/h (17–23 h, sábados y festivos) · sala pequeña 8 / 14 €/h · sin IVA", "contacto": "Reservas en salaspardo.simplybook.it · tel. y email no publicados", "consejo": "Muy céntrica y bien conectada por el Paral·lel.", "zona": "Poble-sec y Montjuïc", "metro": "Paral·lel (L2, L3)"},
  {"cat": "ensayar", "nombre": "El Patio", "barrio": "C/ Sant Lluís 56 · Gràcia", "vibra": "Salas de ensayo y estudio de grabación", "cond": "Packs de horas con descuento.", "precio": "≈6–7 €/h", "contacto": "691 75 41 83 · email no publicado", "consejo": "Cerca de Joanic (L4) y Fontana (L3).", "zona": "Gràcia", "metro": "Joanic (L4) · Fontana (L3)"},
  {"cat": "ensayar", "nombre": "Top Music", "barrio": "C/ de l’Avançada s/n · La Verneda", "vibra": "Seis salas de 5 a 30 m²", "cond": "Bonos con descuento importante.", "precio": "L–V hasta 18 h: 8–16 €/h · tardes y findes: 10–22 €/h, según la sala", "contacto": "info@topmusiclocalesdeensayo.com · 93 463 97 45 · WhatsApp 645 389 752", "consejo": "Muchas salas distintas: elige tamaño según la banda.", "zona": "Sant Martí · La Verneda", "metro": "Verneda (L2)"},
  {"cat": "ensayar", "nombre": "La Universal", "barrio": "Camí de la Riereta 33 · L’Hospitalet", "vibra": "Salas totalmente equipadas", "cond": "Ofertas de tarde y bonos.", "precio": "13 €/h · L–V 16–19 h: 6,50 €/h (mín. 2 h) · bono 12 h: 95 €", "contacto": "informate@ensayoslauniversal.com · 93 337 43 39", "consejo": "Muy económica en horario de tarde temprana.", "zona": "Fuera de Barcelona ciudad", "metro": "L’Hospitalet: consulta la ruta en TMB"},
  {"cat": "ensayar", "nombre": "La Nau", "barrio": "C/ Àlaba 30 · Poblenou", "vibra": "Locales de ensayo y sala de conciertos (≈350 personas)", "cond": "Locales por horas y fijos.", "precio": "A consultar", "contacto": "932 25 03 14 · email no publicado", "consejo": "Referente veterano del Poblenou.", "zona": "Poblenou", "metro": "Llacuna (L4) · Bogatell (L4)"},
  {"cat": "ensayar", "nombre": "Ateneu Popular 9 Barris", "barrio": "C/ Portlligat 11-15 · Nou Barris", "vibra": "Fábrica de creación y centro cultural comunitario", "cond": "Convocatorias para proyectos.", "precio": "No publicado", "contacto": "No publicado (web ateneu9b.net)", "consejo": "Programación cultural de barrio y espacios para proyectos locales.", "zona": "Nou Barris", "metro": "Trinitat Nova (L3, L4, L11)"},
  {"cat": "grabar", "nombre": "Grabación de ensayo en Golpe Creator", "barrio": "Poblenou · ubicación exacta por WhatsApp", "vibra": "Multipista en directo: pistas separadas + mezcla rápida", "cond": "Reserva por WhatsApp.", "precio": "90 € / 3 h (30 €/h)", "contacto": "WhatsApp 634 630 682 · Instagram @golpecreator", "consejo": "La forma más rápida y económica de tener material para redes y salas.", "destacado": true, "zona": "Poblenou", "metro": "Te pasamos la ruta por WhatsApp"},
  {"cat": "grabar", "nombre": "Aladid Studios", "barrio": "C/ Renaixença 57 · Horta-Guinardó", "vibra": "Estudio profesional de música y voz", "cond": "Fuera de horario o fines de semana, +20 %.", "precio": "78 €/h con técnico · pack 4 h: 267 € · día (8 h): 467 € · IVA incl.", "contacto": "info@aladidstudios.com · 623 10 48 01", "consejo": "Los packs de varias horas bajan bastante el precio por hora.", "zona": "Horta-Guinardó", "metro": "Consulta la ruta en TMB"},
  {"cat": "grabar", "nombre": "Koala Studios", "barrio": "C/ Roger 25-27 · Sants", "vibra": "Estudio de grabación y producción", "cond": "Horas sueltas: +30 € de montaje.", "precio": "Desde 60 €/h con técnico", "contacto": "hello@koalastudios.es · 686 961 313", "consejo": "A 10 min a pie de la estación de Sants.", "zona": "Sants", "metro": "Sants Estació (L3, L5) + 10 min a pie"},
  {"cat": "grabar", "nombre": "Onda Estudios", "barrio": "Junto a Sagrada Família", "vibra": "Alquiler por horas con técnico", "cond": "Reserva previa.", "precio": "A consultar", "contacto": "onda@ondaestudios.com · 635 10 68 60", "consejo": "Muy céntrico (L2 y L5).", "zona": "Eixample · Sagrada Família", "metro": "Sagrada Família (L2, L5)", "mapsq": "Onda Estudios, Barcelona"},
  {"cat": "grabar", "nombre": "El Patio Estudio", "barrio": "C/ Sant Lluís 56 · Gràcia", "vibra": "Grabación, mezcla, máster y producción", "cond": "Reserva previa.", "precio": "A consultar", "contacto": "691 75 41 83 · email no publicado", "consejo": "Puedes ensayar y grabar en el mismo sitio.", "zona": "Gràcia", "metro": "Joanic (L4) · Fontana (L3)"},
  {"cat": "grabar", "nombre": "Salas Pardo", "barrio": "C/ Santa Madrona 14 · Poble-sec", "vibra": "Grabación de ensayos en la sala grande", "cond": "Sesión de 5 h con 1 h de montaje.", "precio": "18 €/h", "contacto": "Reservas en salaspardo.simplybook.it · tel. y email no publicados", "consejo": "Opción barata para maquetas en directo.", "zona": "Poble-sec y Montjuïc", "metro": "Paral·lel (L2, L3)"},
  {"cat": "grabar", "nombre": "Fixion Wave", "barrio": "C/ Joan Ubach 46 · Santa Coloma de Gramenet", "vibra": "Estudio de producción por horas", "cond": "Solo con cita previa.", "precio": "12 €/h + IVA", "contacto": "info@fixionwave.com · 611 43 33 27", "consejo": "Para producir o grabar voces con poco presupuesto.", "zona": "Fuera de Barcelona ciudad", "metro": "Santa Coloma: consulta la ruta en TMB"},
  {"cat": "grabar", "nombre": "Sol de Sants Studios", "barrio": "Llinars del Vallès (≈40 min en coche)", "vibra": "Estudio residencial con alojamiento", "cond": "Sesiones por horas o días con alojamiento.", "precio": "65 €/h entre semana · 75 €/h fines de semana · sin IVA", "contacto": "info@soldesants.com · tel. no publicado", "consejo": "Para grabar un disco o EP en serio, encerrados unos días.", "zona": "Fuera de Barcelona ciudad", "metro": "Sin metro: tren R2 Nord hasta Llinars del Vallès", "mapsq": "Masia de Can Bordoi, Llinars del Vallès"}
];
const ICONO = { vivo: 'mic-vocal', ensayar: 'drum', grabar: 'disc-3' };
const ETIQ = { vivo: 'Tocar en vivo', ensayar: 'Ensayar', grabar: 'Grabar' };
const grid = document.getElementById('guia-grid');
const ZONAS = ['Poblenou', 'Ciutat Vella · Born, Gòtic y Raval', 'Poble-sec y Montjuïc', 'Sant Antoni', 'Gràcia', 'Eixample · Sagrada Família', 'Sants', 'Horta-Guinardó', 'Sant Martí · La Verneda', 'Nou Barris', 'Fuera de Barcelona ciudad'];
const mapa = g => {
  const dir = g.barrio.split('·')[0].replace(/\(.*?\)/g, '').trim();
  const q = g.mapsq || `${g.nombre.replace(/^Grabación de ensayo en /, '')}, ${dir}, Barcelona`;
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
};
const card = g => `
    <article class="rounded-3xl p-6 transition hover:-translate-y-1 ${g.destacado ? 'bg-mostaza text-bosque-900 sombra-dura' : 'border border-crema/15 bg-bosque/60'}">
      <div class="flex items-center justify-between gap-3">
        <span class="inline-flex items-center gap-1.5 rounded-full ${g.destacado ? 'bg-bosque text-crema' : 'bg-crema/10'} px-3 py-1 text-xs font-bold uppercase"><i data-lucide="${esc(ICONO[g.cat])}" class="h-3.5 w-3.5"></i>${esc(ETIQ[g.cat])}</span>
        ${g.destacado ? '<span class="font-mano text-rojo">Nosotros!</span>' : ''}
      </div>
      <h3 class="mt-4 font-display text-xl font-bold uppercase">${esc(g.nombre)}</h3>
      <p class="mt-1 flex items-center gap-1.5 text-sm ${g.destacado ? '' : 'text-crema/70'}"><i data-lucide="map-pin" class="h-4 w-4 shrink-0"></i>${esc(g.barrio)}</p>
      <p class="mt-1 flex items-start gap-1.5 text-sm ${g.destacado ? '' : 'text-crema/70'}"><span class="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-sm bg-rojo text-[10px] font-bold leading-none text-crema" aria-label="Metro">M</span>${esc(g.metro)}</p>
      ${g.destacado ? `<a href="${wa('Hola! ¿Me pasáis la ubicación de la sala para ir a ensayar/grabar?')}" target="_blank" rel="noopener noreferrer" class="mt-2 inline-flex items-center gap-1.5 rounded-full bg-bosque px-3 py-1 text-xs font-bold uppercase text-crema hover:bg-rojo"><i data-lucide="message-circle" class="h-3.5 w-3.5"></i>Pedir ubicación por WhatsApp</a>` : `<a href="${esc(mapa(g))}" target="_blank" rel="noopener noreferrer" class="mt-2 inline-flex items-center gap-1.5 rounded-full border border-crema/25 px-3 py-1 text-xs font-bold uppercase hover:border-mostaza hover:text-mostaza"><i data-lucide="map-pinned" class="h-3.5 w-3.5"></i>Ver en Google Maps</a>`}
      <p class="mt-3 text-sm font-semibold">${esc(g.vibra)}</p>
      ${g.aforo || g.cond || g.precio || g.contacto ? `<dl class="mt-3 space-y-1.5 rounded-xl ${g.destacado ? 'bg-bosque/10' : 'bg-crema/5'} p-3 text-xs">
        ${g.aforo ? `<div class="flex gap-2"><dt class="w-[4.75rem] shrink-0 font-bold uppercase opacity-70">Aforo</dt><dd>${esc(g.aforo)}</dd></div>` : ''}
        ${g.cond ? `<div class="flex gap-2"><dt class="w-[4.75rem] shrink-0 font-bold uppercase opacity-70">Cómo</dt><dd>${esc(g.cond)}</dd></div>` : ''}
        ${g.precio ? `<div class="flex gap-2"><dt class="w-[4.75rem] shrink-0 font-bold uppercase opacity-70">Precio</dt><dd>${esc(g.precio)}</dd></div>` : ''}
        ${g.contacto ? `<div class="flex gap-2"><dt class="w-[4.75rem] shrink-0 font-bold uppercase opacity-70">Contacto</dt><dd class="break-words">${esc(g.contacto)}</dd></div>` : ''}
      </dl>` : ''}
      <p class="mt-2 text-sm ${g.destacado ? '' : 'text-crema/80'}"><span class="font-bold ${g.destacado ? 'text-rojo' : 'text-mostaza'}">Consejo:</span> ${esc(g.consejo)}</p>
    </article>`;
function pintarGuia(f) {
  document.querySelectorAll('.filtro').forEach(b => { const on = b.dataset.filtro === f; b.classList.toggle('tab-activa', on); b.setAttribute('aria-selected', on); });
  const items = GUIA.filter(g => f === 'todos' || g.cat === f);
  grid.innerHTML = ZONAS.filter(z => items.some(g => g.zona === z)).map(z => {
    const del = items.filter(g => g.zona === z).sort((a, b) => (b.destacado ? 1 : 0) - (a.destacado ? 1 : 0));
    return `<div class="col-span-full mt-8 flex items-center gap-3 first:mt-0"><i data-lucide="map" class="h-5 w-5 shrink-0 text-mostaza"></i><h3 class="font-display text-2xl uppercase">${esc(z)}</h3><span class="rounded-full bg-crema/10 px-2.5 py-0.5 text-xs font-bold">${del.length}</span><span class="h-px flex-1 bg-crema/15"></span></div>` + del.map(card).join('');
  }).join('');
  lucide.createIcons();
}
document.querySelectorAll('.filtro').forEach(b => b.addEventListener('click', () => pintarGuia(b.dataset.filtro)));
pintarGuia('todos');

// ---------- Navegación ----------
const nav = document.getElementById('nav');
addEventListener('scroll', () => { const s = scrollY > 30; nav.classList.toggle('bg-bosque-900/95', s); nav.classList.toggle('backdrop-blur', s); nav.classList.toggle('shadow-lg', s); }, { passive: true });
const menu = document.getElementById('menu-movil');
const btnMenu = document.getElementById('btn-menu');
btnMenu.addEventListener('click', () => { const abierto = menu.classList.toggle('hidden') === false; btnMenu.setAttribute('aria-expanded', abierto); });
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { menu.classList.add('hidden'); btnMenu.setAttribute('aria-expanded', false); }));

// ---------- Portada + secciones que se abren con un clic ----------
const paginas = [...document.querySelectorAll('.pagina')];
const pills = [...document.querySelectorAll('.pill-sec')];
function ir(hash, suave) {
  const el = hash && hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
  const pag = el ? el.closest('.pagina') : null;
  const fija = el && !pag && !el.closest('.portada');   // resumen o contacto: visibles siempre
  if (!fija) {
    paginas.forEach(p => { p.hidden = p !== pag; });
    document.querySelectorAll('.portada').forEach(x => { x.hidden = !!pag; });
    document.getElementById('volver').hidden = !pag;
    document.querySelectorAll('[data-tile]').forEach(t => { t.hidden = !!pag && t.dataset.tile === pag.id; });
    document.querySelector('.res-portada').hidden = !!pag;
    document.querySelector('.res-pagina').hidden = !pag;
    const actual = pag ? '#' + pag.id : '#inicio';
    pills.forEach(p => { const on = p.getAttribute('href') === actual; p.classList.toggle('tab-activa', on); if (on) { const ul = p.closest('ul'); ul.scrollTo({ left: p.offsetLeft - ul.clientWidth / 2 + p.offsetWidth / 2 }); } });
    document.querySelectorAll('.pagina .aparece').forEach(x => x.classList.add('visible'));
  }
  if (pag || !el || el.id === 'inicio') scrollTo({ top: 0, behavior: 'instant' });
  else el.scrollIntoView({ behavior: suave ? 'smooth' : 'instant' });
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
  const h = a.getAttribute('href'); if (h === '#' || !document.getElementById(h.slice(1))) return;
  e.preventDefault();
  if (location.hash !== h) history.pushState(null, '', h);
  ir(h, true);
});
addEventListener('popstate', () => ir(location.hash));
addEventListener('hashchange', () => ir(location.hash));
ir(location.hash);

// Animaciones al hacer scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } }), { threshold: 0.12 });
document.querySelectorAll('.aparece').forEach(el => io.observe(el));

document.getElementById('anio').textContent = new Date().getFullYear();
lucide.createIcons();
