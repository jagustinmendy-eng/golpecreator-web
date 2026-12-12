const TEL = '34634630682';
const wa = (msg) => `https://wa.me/${TEL}?text=${encodeURIComponent(msg)}`;
// Escapa texto antes de meterlo en plantillas HTML (evita XSS si algún día los datos vienen de fuera)
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Enlaces de WhatsApp con mensaje prellenado
document.querySelectorAll('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa); });

// ---------- Preinscripción ----------
const OPCIONES = {
  game: {
    etiqueta: 'Limited places',
    titulo: 'Link Up · Band experience',
    texto: 'The Game Christmas Special: 3 rehearsals in January + show on 4 February for €75 (was €105). Link Up (March to May 2027): 12 rehearsals, recording, content and a concert; €270 in cash, 2 payments of €150 or €105/month. Once your band is confirmed we ask for a deposit, which is deducted from the total.',
    wa: 'Hi! I’m interested in The Game Christmas Special or Link Up (March–May). I have a few questions before signing up:'
  },
  produccion: {
    etiqueta: 'Courses',
    titulo: 'Music production',
    texto: 'Learn to record, produce and shape your songs. Leave your details and we’ll tell you the dates, content and price of the next course.',
    wa: 'Hi! I’m interested in the music production courses. When does the next one start?'
  },
  consulta: {
    etiqueta: 'Room and studio',
    titulo: 'Enquiry, rental or recording',
    texto: 'Want to book a room, rent a drum kit or record a rehearsal or your next track? Say so in the form or message us directly and we’ll send you availability.',
    wa: 'Hi! I’d like to ask about room / drum kit rental / recording at Golpe Creator.'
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
const actWaClases = () => { btnWaClases.href = wa(`Hi! I’m interested in ${selInst.value.toLowerCase()} lessons. What times do you have available?`); };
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
  btnVer.querySelector('span').textContent = show ? 'Hide form' : 'Fill in here';
  if (show) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
btnVer.addEventListener('click', () => toggleForm());
document.getElementById('btn-cerrar-form').addEventListener('click', () => toggleForm(false));

// ---------- Baterías ----------
const KITS = [
  { nombre: 'Pearl Decade', precio: '€120', img: '../assets/bateria-pearl.jpg', piezas: ['Bass drum 20" × 16"', 'Toms 10", 12" and 14"', 'Heads Evans EC2S', 'Tama Superstar 14" × 5" snare'] },
  { nombre: 'Tama Superstar', precio: '€130', img: '../assets/bateria-superstar.jpg', piezas: ['Bass drum 22" × 18" (Evans EMAD2)', 'Toms 12", 13" and 16"', 'Heads Remo USA Emperor Coated', 'Tama Superstar 14" × 5" snare'] },
  { nombre: 'Tama Club Jam', precio: '€90', img: '../assets/bateria-clubjam.jpg', piezas: ['Bass drum 18" × 12"', 'Toms 10" × 7" and 14" × 7"', 'Tama Club Jam 13" × 5" snare'] },
];
document.getElementById('kits').innerHTML = KITS.map(k => `
  <article class="aparece visible flex flex-col overflow-hidden rounded-3xl bg-crema text-bosque-900 sombra-dura-mostaza">
    <div class="relative bg-[#efe6cf]">
      <img src="${esc(k.img)}" alt="${esc(k.nombre)} drum kit" class="h-56 w-full object-contain p-3">
      <span class="estrella absolute right-3 top-3 flex h-24 w-24 items-center justify-center bg-mostaza"></span>
      <span class="absolute right-3 top-3 flex h-24 w-24 flex-col items-center justify-center whitespace-nowrap font-display text-xl font-bold leading-none text-bosque-900">${esc(k.precio)}<span class="mt-1 font-sans text-[10px] font-semibold uppercase">per event</span></span>
    </div>
    <div class="flex flex-1 flex-col p-6">
      <h3 class="font-display text-2xl font-bold uppercase">${esc(k.nombre)}</h3>
      <ul class="mt-3 flex-1 space-y-1.5 text-sm">${k.piezas.map(x => `<li class="flex gap-2"><i data-lucide="star" class="mt-0.5 h-3.5 w-3.5 shrink-0 text-rojo"></i>${esc(x)}</li>`).join('')}</ul>
      <a href="${esc(wa('Hi! I’d like to rent the ' + k.nombre + ' drum kit (' + k.precio + ' per event). Is it available on this date?: '))}" target="_blank" rel="noopener noreferrer" class="mt-5 flex items-center justify-center gap-2 rounded-xl bg-rojo px-5 py-3 font-display font-bold uppercase text-crema hover:bg-bosque"><i data-lucide="message-circle" class="h-4 w-4"></i>Book</a>
    </div>
  </article>`).join('');

// ---------- Guía BCN ----------
const GUIA = [
  {"cat": "vivo", "nombre": "RAI · Recursos d’Animació Intercultural", "barrio": "C/ Carders 12 · Sant Pere / Born", "vibra": "Cultural association with a theatre, rehearsal room and multi-purpose spaces", "cond": "Rents its spaces for concerts, rehearsals and launches, with reduced rates for cultural and social projects.", "precio": "Ask the venue", "contacto": "info@raiassociacio.org · phone not published", "consejo": "A great option for putting on your own gig on a tight budget.", "aforo": "≈120 people", "zona": "Ciutat Vella · Born, Gòtic and Raval", "metro": "Jaume I (L4)", "mapsq": "RAI, Carrer dels Carders 12, Barcelona"},
  {"cat": "vivo", "nombre": "Freedonia", "barrio": "C/ Lleialtat 6 · Raval", "vibra": "Cultural association with a concert room and a bar with a stage", "cond": "Contact the association directly to propose a date.", "precio": "Ask the venue", "contacto": "info@freedonia.eu · 686 925 332", "consejo": "Ideal for your first own gig: the perfect size to fill.", "aforo": "90 people (main room) · 60 (acoustic bar)", "zona": "Ciutat Vella · Born, Gòtic and Raval", "metro": "Sant Antoni (L2) · Paral·lel (L2, L3)"},
  {"cat": "vivo", "nombre": "Jamboree", "barrio": "Plaça Reial 17 · Gòtic", "vibra": "Legendary jazz, soul and funk club", "cond": "Own programming: pitch your project to the venue.", "precio": "Not published", "contacto": "info-jamboree@masimas.com · 933 19 17 89", "consejo": "If you play jazz, funk or soul, prepare a press kit with live video.", "aforo": "≈175–220 people depending on the room", "zona": "Ciutat Vella · Born, Gòtic and Raval", "metro": "Liceu (L3)"},
  {"cat": "vivo", "nombre": "Teatre Casino l’Aliança", "barrio": "Rambla del Poblenou 42 · Poblenou", "vibra": "Historic neighbourhood theatre with several rooms", "cond": "Direct hire. Includes a technical manager; Gran Teatre sound and lights: €875. Gran Teatre deposit: €500 + VAT.", "precio": "Gran Teatre €2,000 · Petit Club €400/4 h · Swing €200/4 h · excl. VAT", "contacto": "casinoalianca@gmail.com · phone not published", "consejo": "Right in Poblenou: the Petit Club is ideal for your own show for 100–200 people.", "aforo": "Gran Teatre 802 (350 standing) · Petit Club ≈200 · Swing ≈40", "zona": "Poblenou", "metro": "Poblenou (L4)"},
  {"cat": "vivo", "nombre": "Razzmatazz", "barrio": "C/ Almogàvers 122 / Pamplona 88 · Poblenou", "vibra": "Five rooms, the city’s benchmark venue", "cond": "Programming and promoters; event hire through their professional area.", "precio": "Not published", "contacto": "933 208 200 · email not published (form on their website)", "consejo": "A long-term goal. To start with, look at Bar Ceferino in the same building.", "aforo": "Room 1 ≈2,000 · Room 2 ≈700–1,000 · Room 3 smaller", "zona": "Poblenou", "metro": "Marina (L1) · Bogatell (L4)", "mapsq": "Sala Razzmatazz, Carrer dels Almogàvers 122, Barcelona"},
  {"cat": "vivo", "nombre": "Sala Wolf", "barrio": "C/ Almogàvers 88 · Poblenou", "vibra": "Pop, rock and metal", "cond": "Send proposals to the venue by email.", "precio": "Not published", "contacto": "live@wolfbarcelona.com · 687 95 58 16", "consejo": "Very active with rock and metal bands, right in Poblenou.", "aforo": "≈400–500 people", "zona": "Poblenou", "metro": "Marina (L1) · Bogatell (L4)"},
  {"cat": "vivo", "nombre": "Bridge 48", "barrio": "C/ Llull 48 · Poblenou", "vibra": "Creative hub: studios, training and an auditorium (850 m²)", "cond": "A space for the music community; own events and collaborations.", "precio": "Ask the venue", "contacto": "info@bridge48.com · 938 338 569", "consejo": "A good place to connect with producers and the local scene.", "aforo": "Not published", "zona": "Poblenou", "metro": "Ciutadella | Vila Olímpica (L4) · Bogatell (L4)"},
  {"cat": "vivo", "nombre": "Oasys", "barrio": "Ptge. Sant Antoni Abat 2 · Sant Antoni", "vibra": "Jazz, world music, pop and indie, recorded sessions", "cond": "Own programming: contact the venue.", "precio": "Not published", "contacto": "Not published (check their social media)", "consejo": "Interesting if you want to play and take home the live recording.", "aforo": "Not published", "zona": "Sant Antoni", "metro": "Sant Antoni (L2)"},
  {"cat": "vivo", "nombre": "Sala Upload", "barrio": "Av. Francesc Ferrer i Guàrdia 13 · Poble Espanyol", "vibra": "Mid-sized venue, rock, pop and indie", "cond": "Series and dates for emerging bands; contact by email.", "precio": "Ask the venue", "contacto": "info@sala-upload.com · phone not published", "consejo": "Come with a press kit and live video.", "aforo": "212 people", "zona": "Poble-sec and Montjuïc", "metro": "Espanya (L1, L3) + 10 min walk", "mapsq": "Sala Upload, Poble Espanyol, Barcelona"},
  {"cat": "vivo", "nombre": "Sidecar", "barrio": "Plaça Reial 7 · Gòtic", "vibra": "Legendary rock and indie venue", "cond": "Own programming. Check it’s open: a closure for works was announced.", "precio": "Not published", "contacto": "933 17 76 66 · email not published (website sidecar.es)", "consejo": "Very central: helps attract passers-by.", "aforo": "250 people", "zona": "Ciutat Vella · Born, Gòtic and Raval", "metro": "Liceu (L3)"},
  {"cat": "vivo", "nombre": "Apolo · La 2 y La 3", "barrio": "C/ Nou de la Rambla 111-115 · Poble-sec", "vibra": "Apolo’s smaller rooms, all styles", "cond": "For projects that already have some audience; also series such as “Caprichos de Apolo”.", "precio": "Not published", "contacto": "info@sala-apolo.com · 934 41 40 01", "consejo": "A good goal once you’re filling 100–200 capacity rooms.", "aforo": "≈800 (La 2) · ≈300 (La 3)", "zona": "Poble-sec and Montjuïc", "metro": "Paral·lel (L2, L3)", "mapsq": "Sala Apolo, Carrer Nou de la Rambla 113, Barcelona"},
  {"cat": "vivo", "nombre": "Heliogàbal", "barrio": "C/ Ramón and Cajal 80 · Gràcia", "vibra": "Small and intimate, singer-songwriter and indie", "cond": "Own programming.", "precio": "Not published", "contacto": "936 76 31 32 · email not published", "consejo": "An audience that listens. Ideal for acoustic or stripped-down sets.", "aforo": "≈100 people", "zona": "Gràcia", "metro": "Joanic (L4) · Fontana (L3)"},
  {"cat": "vivo", "nombre": "Meteoro", "barrio": "Pg. de Montjuïc 72 · Poble-sec", "vibra": "Small cultural space", "cond": "Contact by email or social media.", "precio": "Ask the venue", "contacto": "meteoro.cultura@gmail.com · phone not published", "consejo": "A good size to debut your first setlist.", "aforo": "98 people", "zona": "Poble-sec and Montjuïc", "metro": "Paral·lel (L2, L3)"},
  {"cat": "vivo", "nombre": "Laut", "barrio": "C/ Vila i Vilà 59-61 · Poble-sec", "vibra": "Small club, new acts and electronic music", "cond": "Runs new-talent series.", "precio": "Not published", "contacto": "info@laut.es · phone not published", "consejo": "Watch out for their open calls for new bands.", "aforo": "230 people", "zona": "Poble-sec and Montjuïc", "metro": "Paral·lel (L2, L3) · Poble Sec (L3)"},
  {"cat": "vivo", "nombre": "Bar Ceferino", "barrio": "C/ Pamplona 88 · Poblenou (Razzmatazz building)", "vibra": "Very small, punk, metal and underground", "cond": "Book the venue directly.", "precio": "Hire ≈€80 (2024 figure)", "contacto": "Not published (contact via social media)", "consejo": "Perfect for breaking in your setlist.", "aforo": "≈50 people", "zona": "Poblenou", "metro": "Marina (L1) · Bogatell (L4)", "mapsq": "Bar Ceferino, Carrer de Pamplona 88, Barcelona"},
  {"cat": "vivo", "nombre": "Sala Vol", "barrio": "C/ Sancho de Ávila 78 · Poblenou", "vibra": "Mid-sized local venue", "cond": "Contact by email.", "precio": "Not published", "contacto": "vol@lafluent.com · phone not published", "consejo": "A good option for a proper club gig close to home.", "aforo": "Not published", "zona": "Poblenou", "metro": "Marina (L1) · Llacuna (L4)"},
  {"cat": "vivo", "nombre": "Diobar", "barrio": "Av. Marquès de l’Argentera 27 · Born", "vibra": "Afrobeat, salsa, Balkan and Brazilian rhythms", "cond": "Own programming.", "precio": "Not published", "contacto": "Not published", "consejo": "If your project is danceable fusion, this is your place.", "aforo": "≈70 people", "zona": "Ciutat Vella · Born, Gòtic and Raval", "metro": "Barceloneta (L4)"},
  {"cat": "vivo", "nombre": "Marula Café", "barrio": "C/ Escudellers 49 · Gòtic", "vibra": "Funk, soul and groove", "cond": "Own programming and events.", "precio": "Not published", "contacto": "eventosbcn@marulacafe.com · phone not published", "consejo": "Bring a groove-heavy setlist and covers that get people dancing.", "aforo": "Not published", "zona": "Ciutat Vella · Born, Gòtic and Raval", "metro": "Drassanes (L3) · Liceu (L3)"},
  {"cat": "ensayar", "nombre": "Golpe Creator", "barrio": "Poblenou · exact location on WhatsApp", "vibra": "Equipped rooms, full backline and community", "cond": "Book on WhatsApp.", "precio": "Band €12–15/h · lessons & duos €8–10/h · solo from €6.50/h", "contacto": "WhatsApp 634 630 682 · Instagram @golpecreator", "consejo": "Close by, great sound and clear prices. Plus, we record your rehearsal.", "destacado": true, "zona": "Poblenou", "metro": "We’ll send you directions on WhatsApp"},
  {"cat": "ensayar", "nombre": "Salas Pardo", "barrio": "C/ Santa Madrona 14 · Poble-sec", "vibra": "Two rooms by the hour (28 m² and 16 m²)", "cond": "Book online. They also record rehearsals.", "precio": "Large room €10/h (11:00–17:00) and €16/h (17:00–23:00, Saturdays and holidays) · small room €8 / €14/h · excl. VAT", "contacto": "Bookings at salaspardo.simplybook.it · phone and email not published", "consejo": "Very central and well connected via Paral·lel.", "zona": "Poble-sec and Montjuïc", "metro": "Paral·lel (L2, L3)"},
  {"cat": "ensayar", "nombre": "El Patio", "barrio": "C/ Sant Lluís 56 · Gràcia", "vibra": "Rehearsal rooms and recording studio", "cond": "Discounted hour packs.", "precio": "≈€6–7/h", "contacto": "691 75 41 83 · email not published", "consejo": "Near Joanic (L4) and Fontana (L3).", "zona": "Gràcia", "metro": "Joanic (L4) · Fontana (L3)"},
  {"cat": "ensayar", "nombre": "Top Music", "barrio": "C/ de l’Avançada s/n · La Verneda", "vibra": "Six rooms from 5 to 30 m²", "cond": "Passes with big discounts.", "precio": "Mon–Fri until 18:00: €8–16/h · evenings & weekends: €10–22/h, depending on the room", "contacto": "info@topmusiclocalesdeensayo.com · 93 463 97 45 · WhatsApp 645 389 752", "consejo": "Lots of different rooms: pick the size for your band.", "zona": "Sant Martí · La Verneda", "metro": "Verneda (L2)"},
  {"cat": "ensayar", "nombre": "La Universal", "barrio": "Camí de la Riereta 33 · L’Hospitalet", "vibra": "Fully equipped rooms", "cond": "Afternoon deals and passes.", "precio": "€13/h · Mon–Fri 16:00–19:00: €6.50/h (min. 2 h) · 12 h pass: €95", "contacto": "informate@ensayoslauniversal.com · 93 337 43 39", "consejo": "Very cheap in the early afternoon.", "zona": "Outside Barcelona city", "metro": "L’Hospitalet: check the route on TMB"},
  {"cat": "ensayar", "nombre": "La Nau", "barrio": "C/ Àlaba 30 · Poblenou", "vibra": "Rehearsal spaces and a concert room (≈350 people)", "cond": "Rooms by the hour and long-term.", "precio": "Ask the venue", "contacto": "932 25 03 14 · email not published", "consejo": "A long-standing Poblenou landmark.", "zona": "Poblenou", "metro": "Llacuna (L4) · Bogatell (L4)"},
  {"cat": "ensayar", "nombre": "Ateneu Popular 9 Barris", "barrio": "C/ Portlligat 11-15 · Nou Barris", "vibra": "Creative hub and community cultural centre", "cond": "Open calls for projects.", "precio": "Not published", "contacto": "Not published (website ateneu9b.net)", "consejo": "Neighbourhood cultural programme and spaces for local projects.", "zona": "Nou Barris", "metro": "Trinitat Nova (L3, L4, L11)"},
  {"cat": "grabar", "nombre": "Rehearsal recording at Golpe Creator", "barrio": "Poblenou · exact location on WhatsApp", "vibra": "Live multitrack: separate tracks + quick mix", "cond": "Book on WhatsApp.", "precio": "€90 / 3 h (€30/h)", "contacto": "WhatsApp 634 630 682 · Instagram @golpecreator", "consejo": "The quickest, cheapest way to get material for social media and venues.", "destacado": true, "zona": "Poblenou", "metro": "We’ll send you directions on WhatsApp"},
  {"cat": "grabar", "nombre": "Aladid Studios", "barrio": "C/ Renaixença 57 · Horta-Guinardó", "vibra": "Professional music and voice studio", "cond": "Out of hours or weekends, +20%.", "precio": "€78/h with engineer · 4 h pack: €267 · day (8 h): €467 · VAT incl.", "contacto": "info@aladidstudios.com · 623 10 48 01", "consejo": "Multi-hour packs bring the hourly price down a lot.", "zona": "Horta-Guinardó", "metro": "Check the route on TMB"},
  {"cat": "grabar", "nombre": "Koala Studios", "barrio": "C/ Roger 25-27 · Sants", "vibra": "Recording and production studio", "cond": "Single hours: +€30 setup.", "precio": "From €60/h with engineer", "contacto": "hello@koalastudios.es · 686 961 313", "consejo": "10 min walk from Sants station.", "zona": "Sants", "metro": "Sants Estació (L3, L5) + 10 min walk"},
  {"cat": "grabar", "nombre": "Onda Estudios", "barrio": "Next to Sagrada Família", "vibra": "Hourly hire with engineer", "cond": "Booking required.", "precio": "Ask the venue", "contacto": "onda@ondaestudios.com · 635 10 68 60", "consejo": "Very central (L2 and L5).", "zona": "Eixample · Sagrada Família", "metro": "Sagrada Família (L2, L5)", "mapsq": "Onda Estudios, Barcelona"},
  {"cat": "grabar", "nombre": "El Patio Estudio", "barrio": "C/ Sant Lluís 56 · Gràcia", "vibra": "Recording, mixing, mastering and production", "cond": "Booking required.", "precio": "Ask the venue", "contacto": "691 75 41 83 · email not published", "consejo": "You can rehearse and record in the same place.", "zona": "Gràcia", "metro": "Joanic (L4) · Fontana (L3)"},
  {"cat": "grabar", "nombre": "Salas Pardo", "barrio": "C/ Santa Madrona 14 · Poble-sec", "vibra": "Rehearsal recording in the large room", "cond": "5 h session with 1 h setup.", "precio": "€18/h", "contacto": "Bookings at salaspardo.simplybook.it · phone and email not published", "consejo": "A cheap option for live demos.", "zona": "Poble-sec and Montjuïc", "metro": "Paral·lel (L2, L3)"},
  {"cat": "grabar", "nombre": "Fixion Wave", "barrio": "C/ Joan Ubach 46 · Santa Coloma de Gramenet", "vibra": "Production studio by the hour", "cond": "By appointment only.", "precio": "€12/h + VAT", "contacto": "info@fixionwave.com · 611 43 33 27", "consejo": "For producing or recording vocals on a small budget.", "zona": "Outside Barcelona city", "metro": "Santa Coloma: check the route on TMB"},
  {"cat": "grabar", "nombre": "Sol de Sants Studios", "barrio": "Llinars del Vallès (≈40 min by car)", "vibra": "Residential studio with accommodation", "cond": "Sessions by the hour or day, with accommodation.", "precio": "€65/h weekdays · €75/h weekends · excl. VAT", "contacto": "info@soldesants.com · phone not published", "consejo": "For recording an album or EP seriously, locked in for a few days.", "zona": "Outside Barcelona city", "metro": "No metro: R2 Nord train to Llinars del Vallès", "mapsq": "Masia de Can Bordoi, Llinars del Vallès"}
];
const ICONO = { vivo: 'mic-vocal', ensayar: 'drum', grabar: 'disc-3' };
const ETIQ = { vivo: 'Play live', ensayar: 'Rehearse', grabar: 'Record' };
const grid = document.getElementById('guia-grid');
const ZONAS = ['Poblenou', 'Ciutat Vella · Born, Gòtic and Raval', 'Poble-sec and Montjuïc', 'Sant Antoni', 'Gràcia', 'Eixample · Sagrada Família', 'Sants', 'Horta-Guinardó', 'Sant Martí · La Verneda', 'Nou Barris', 'Outside Barcelona city'];
const mapa = g => {
  const dir = g.barrio.split('·')[0].replace(/\(.*?\)/g, '').trim();
  const q = g.mapsq || `${g.nombre.replace(/^Rehearsal recording at /, '')}, ${dir}, Barcelona`;
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
};
const card = g => `
    <article class="rounded-3xl p-6 transition hover:-translate-y-1 ${g.destacado ? 'bg-mostaza text-bosque-900 sombra-dura' : 'border border-crema/15 bg-bosque/60'}">
      <div class="flex items-center justify-between gap-3">
        <span class="inline-flex items-center gap-1.5 rounded-full ${g.destacado ? 'bg-bosque text-crema' : 'bg-crema/10'} px-3 py-1 text-xs font-bold uppercase"><i data-lucide="${esc(ICONO[g.cat])}" class="h-3.5 w-3.5"></i>${esc(ETIQ[g.cat])}</span>
        ${g.destacado ? '<span class="font-mano text-rojo">That’s us!</span>' : ''}
      </div>
      <h3 class="mt-4 font-display text-xl font-bold uppercase">${esc(g.nombre)}</h3>
      <p class="mt-1 flex items-center gap-1.5 text-sm ${g.destacado ? '' : 'text-crema/70'}"><i data-lucide="map-pin" class="h-4 w-4 shrink-0"></i>${esc(g.barrio)}</p>
      <p class="mt-1 flex items-start gap-1.5 text-sm ${g.destacado ? '' : 'text-crema/70'}"><span class="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-sm bg-rojo text-[10px] font-bold leading-none text-crema" aria-label="Metro">M</span>${esc(g.metro)}</p>
      ${g.destacado ? `<a href="${wa('Hi! Could you send me the location of the room so I can come and rehearse/record?')}" target="_blank" rel="noopener noreferrer" class="mt-2 inline-flex items-center gap-1.5 rounded-full bg-bosque px-3 py-1 text-xs font-bold uppercase text-crema hover:bg-rojo"><i data-lucide="message-circle" class="h-3.5 w-3.5"></i>Ask for the location on WhatsApp</a>` : `<a href="${esc(mapa(g))}" target="_blank" rel="noopener noreferrer" class="mt-2 inline-flex items-center gap-1.5 rounded-full border border-crema/25 px-3 py-1 text-xs font-bold uppercase hover:border-mostaza hover:text-mostaza"><i data-lucide="map-pinned" class="h-3.5 w-3.5"></i>View on Google Maps</a>`}
      <p class="mt-3 text-sm font-semibold">${esc(g.vibra)}</p>
      ${g.aforo || g.cond || g.precio || g.contacto ? `<dl class="mt-3 space-y-1.5 rounded-xl ${g.destacado ? 'bg-bosque/10' : 'bg-crema/5'} p-3 text-xs">
        ${g.aforo ? `<div class="flex gap-2"><dt class="w-[4.75rem] shrink-0 font-bold uppercase opacity-70">Capacity</dt><dd>${esc(g.aforo)}</dd></div>` : ''}
        ${g.cond ? `<div class="flex gap-2"><dt class="w-[4.75rem] shrink-0 font-bold uppercase opacity-70">How</dt><dd>${esc(g.cond)}</dd></div>` : ''}
        ${g.precio ? `<div class="flex gap-2"><dt class="w-[4.75rem] shrink-0 font-bold uppercase opacity-70">Price</dt><dd>${esc(g.precio)}</dd></div>` : ''}
        ${g.contacto ? `<div class="flex gap-2"><dt class="w-[4.75rem] shrink-0 font-bold uppercase opacity-70">Contact</dt><dd class="break-words">${esc(g.contacto)}</dd></div>` : ''}
      </dl>` : ''}
      <p class="mt-2 text-sm ${g.destacado ? '' : 'text-crema/80'}"><span class="font-bold ${g.destacado ? 'text-rojo' : 'text-mostaza'}">Tip:</span> ${esc(g.consejo)}</p>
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
