const TEL = '34634630682';
const wa = (msg) => `https://wa.me/${TEL}?text=${encodeURIComponent(msg)}`;
// Escapa texto antes de meterlo en plantillas HTML (evita XSS si algún día los datos vienen de fuera)
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Enlaces de WhatsApp con mensaje prellenado
document.querySelectorAll('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa); });

// Clases: WhatsApp directo según instrumento
const selInst = document.getElementById('instrumento');
const btnWaClases = document.getElementById('btn-wa-clases');
const actWaClases = () => { btnWaClases.href = wa(`Hi! I’m interested in ${selInst.value.toLowerCase()} lessons. What times do you have available?`); };
selInst.addEventListener('change', actWaClases); actWaClases();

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
  if (hash === '#link-up') hash = '#the-game';   // enlaces antiguos
  if (hash === '#navidad') hash = '#demo';
  const el = hash && hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
  const pag = el ? el.closest('.pagina') : null;
  const fija = el && !pag && !el.closest('.portada');   // resumen o contacto: visibles siempre
  if (!fija) {
    paginas.forEach(p => { p.hidden = p !== pag; });
    document.querySelectorAll('.portada').forEach(x => { x.hidden = !!pag; });
    document.getElementById('volver').hidden = !pag;
    const hueco = (pag || document.getElementById('inicio')).querySelector('[data-hueco-kit]');   // la batería, en la portada y en The Game
    if (hueco) hueco.append(document.getElementById('bloque-kit'));
    dispatchEvent(new Event('cambio-pagina'));   // corta la música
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

// Movimiento tipo vídeo de campaña: cada bloque .anim arranca al verse
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.anim .a-type').forEach(el => el.style.setProperty('--n', el.textContent.length));
  const ioJuego = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('jugando'); ioJuego.unobserve(e.target); } }), { threshold: 0.25 });
  document.querySelectorAll('.anim').forEach(el => ioJuego.observe(el));
} else {
  document.querySelectorAll('.anim').forEach(el => el.classList.remove('anim'));
}

// Animaciones al hacer scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } }), { threshold: 0.12 });
document.querySelectorAll('.aparece').forEach(el => io.observe(el));

// ---------- The Game: batería tocable, "Sigue el ritmo" y "Arma tu banda" ----------
// Los golpes y las pistas de "Arma tu banda" se generan aquí (cálculos sobre un AudioBuffer). El tema de "Sigue el ritmo" es un mp3.
(() => {
  const kit = document.getElementById('kit');
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!kit || !AC) return;
  const SR = 44100, TAU = Math.PI * 2;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ruido = () => Math.random() * 2 - 1;
  const crear = seg => new Float32Array(Math.round(seg * SR));
  const normal = (d, pico) => { let m = 0; for (const v of d) m = Math.max(m, Math.abs(v)); for (let i = 0; i < d.length; i++) d[i] *= pico / m; return d; };
  // Filtros de un polo sobre la marcha
  const pasaBajos = fc => { const a = 1 - Math.exp(-TAU * fc / SR); let y = 0; return x => (y += a * (x - y)); };
  const pasaAltos = fc => { const lp = pasaBajos(fc); return x => x - lp(x); };

  // ----- Sonidos de la batería -----
  const membrana = (seg, f0, f1, caidaF, caida, golpe) => {
    const d = crear(seg), lp = pasaBajos(2500); let fase = 0;
    for (let i = 0; i < d.length; i++) {
      const t = i / SR; fase += TAU * (f1 + (f0 - f1) * Math.exp(-t / caidaF)) / SR;
      d[i] = Math.tanh(1.6 * Math.sin(fase) * Math.exp(-t / caida)) + lp(ruido()) * golpe * Math.exp(-t / .012);
      d[i] *= Math.min(1, (seg - t) / .03);
    }
    return d;
  };
  const metal = (seg, caida, parciales, corte, brillo, ping) => {
    const d = crear(seg), h1 = pasaAltos(corte), h2 = pasaAltos(corte), fases = parciales.map(() => Math.random());
    for (let i = 0; i < d.length; i++) {
      const t = i / SR; let m = 0;
      parciales.forEach((f, k) => { m += (fases[k] = (fases[k] + f / SR) % 1) < .5 ? 1 : -1; });
      const x = h2(h1(m / parciales.length * (1 - brillo) + ruido() * brillo));
      d[i] = x * Math.exp(-t / caida) * Math.min(1, (seg - t) / .05) + (ping ? ping * (Math.sin(TAU * 3170 * t) + .6 * Math.sin(TAU * 4730 * t)) * Math.exp(-t / .22) : 0);
    }
    return d;
  };
  const F = [2051, 3079, 3691, 4127, 5333, 6217];
  const SONIDOS = {
    bombo: () => normal(membrana(.5, 170, 48, .035, .16, .9), .95),
    caja: () => {
      const d = crear(.32), hp = pasaAltos(1400), lp = pasaBajos(9000);
      for (let i = 0; i < d.length; i++) { const t = i / SR; d[i] = (.55 * Math.sin(TAU * 190 * t + 2 * (1 - Math.exp(-t / .02))) + .3 * Math.sin(TAU * 335 * t)) * Math.exp(-t / .055) + lp(hp(ruido())) * .9 * Math.exp(-t / .085); }
      return normal(d, .8);
    },
    tom1: () => normal(membrana(.55, 270, 168, .05, .17, .5), .75),
    tom2: () => normal(membrana(.6, 215, 128, .055, .2, .5), .78),
    base: () => normal(membrana(.8, 150, 82, .06, .27, .5), .85),
    charles: () => normal(metal(.14, .035, F, 7000, .45, 0), .38),
    crash: () => normal(metal(2.2, .55, F.map(f => f * .83), 3800, .65, 0), .5),
    ride: () => normal(metal(1.6, .4, F.map(f => f * .94), 5200, .3, .05), .4),
  };
  const golpes = {};
  const sonido = p => golpes[p] || (golpes[p] = SONIDOS[p]());

  // ----- Pistas de la banda: 8 compases en bucle, sincronizadas -----
  // Melodía: "En la gruta del rey de la montaña" (Edvard Grieg, 1875; dominio público), en arreglo rock propio
  const PULSO = 60 / 112, SEMI = PULSO / 4, COMPASES = 8, LARGO = Math.round(PULSO * 4 * COMPASES * SR);   // 112 pulsos por minuto
  const hz = n => 440 * Math.pow(2, (n - 69) / 12);
  // Mezcla un sonido en la pista; lo que pasa del final vuelve al principio y el bucle no se nota
  const mezclar = (pista, d, paso, vol) => { const o = Math.round(paso * SEMI * SR); for (let i = 0; i < d.length; i++) pista[(o + i) % LARGO] += d[i] * vol; };
  // Cuerda pulsada (Karplus-Strong)
  const cuerda = (nota, seg, brillo, apaga) => {
    const d = crear(seg), per = SR / hz(nota) - .5, n = Math.floor(per), frac = per - n, buf = new Float32Array(n + 1), lp = pasaBajos(brillo);
    for (let i = 0; i <= n; i++) buf[i] = lp(ruido());
    let p = 0, previo = 0;
    for (let i = 0; i < d.length; i++) {
      const sig = (p + 1) % (n + 1), x = buf[sig] * (1 - frac) + buf[p] * frac;   // retardo con fracción: afinado
      d[i] = x * Math.min(1, (d.length - i) / 900);
      buf[p] = (x + previo) * .5 * apaga; previo = x; p = sig;
    }
    return d;
  };
  // Notas repetidas: se calculan una sola vez
  const memo = {}, una = (clave, f) => memo[clave] || (memo[clave] = f());
  // [corchea, nota (0 = si), duración en corcheas]
  const FRASE_A = [[0, 0, 1], [1, 2, 1], [2, 3, 1], [3, 5, 1], [4, 7, 1], [5, 3, 1], [6, 7, 2]], FRASE_B = FRASE_A.map(([k, n, d]) => [k, [7, 9, 10, 12, 14, 10, 14][k], d]);
  const MELODIA = [
    FRASE_A,
    [[0, 6, 1], [1, 2, 1], [2, 6, 2], [4, 5, 1], [5, 1, 1], [6, 5, 2]],
    [...FRASE_A.slice(0, 6), [6, 7, 1], [7, 12, 1]],
    [[0, 10, 1], [1, 7, 1], [2, 3, 1], [3, 7, 1], [4, 10, 4]],
    FRASE_B,
    [[0, 15, 1], [1, 11, 1], [2, 15, 2], [4, 14, 1], [5, 11, 1], [6, 14, 2]],
    FRASE_B,
    [[0, 15, 1], [1, 11, 1], [2, 15, 2], [4, 14, 4]],
  ];
  const BAJOS = [[35, 35], [37, 36], [35, 35], [38, 38], [30, 30], [38, 30], [30, 30], [38, 30]];   // nota del bajo en cada medio compás
  const PISTAS = {
    bateria: () => {
      const p = new Float32Array(LARGO);
      for (let c = 0; c < COMPASES; c++) {
        const o = c * 16, relleno = c === 7;
        (relleno ? [0] : [0, 8, 10]).forEach(k => mezclar(p, sonido('bombo'), o + k, .9));
        (relleno ? [4] : [4, 12]).forEach(k => mezclar(p, sonido('caja'), o + k, .8));
        for (let k = 0; k < (relleno ? 8 : 16); k += 2) mezclar(p, sonido('charles'), o + k, k % 4 ? .55 : .85);
      }
      mezclar(p, sonido('crash'), 0, .5); mezclar(p, sonido('crash'), 64, .5);
      [['caja', 120], ['caja', 121], ['tom1', 122], ['tom1', 123], ['tom2', 124], ['tom2', 125], ['base', 126], ['base', 127]].forEach(([s, k]) => mezclar(p, sonido(s), k, .7));
      return normal(p, .8);
    },
    bajo: () => {
      const p = new Float32Array(LARGO);
      const toque = nota => una('b' + nota, () => {
        const d = normal(cuerda(nota, 1.8 * SEMI, 1400, .996), .8); let f = 0;
        for (let j = 0; j < d.length; j++) { f += TAU * hz(nota) / SR; d[j] += .5 * Math.sin(f) * Math.min(1, j / 200) * Math.min(1, (d.length - j) / 900); }
        return d;
      });
      BAJOS.forEach((par, c) => par.forEach((r, m) => [0, 2, 4, 6].forEach(k => mezclar(p, toque(k === 6 ? r + 7 : r), c * 16 + m * 8 + k, k % 4 ? .55 : .7))));
      return normal(p, .75);
    },
    guitarra: () => {
      const p = new Float32Array(LARGO);
      const toque = (n, d) => una(`g${n}-${d}`, () => cuerda(n, d * 2 * SEMI * .92, 5000, .998));
      MELODIA.forEach((comp, c) => comp.forEach(([k, n, d]) => [[47, 1], [59, .8]].forEach(([oct, v]) => mezclar(p, toque(oct + n, d), c * 16 + k * 2, v))));   // melodía en octavas
      normal(p, 1);
      const lp1 = pasaBajos(3600), lp2 = pasaBajos(5200), hp = pasaAltos(110);
      // Amplificador saturado. La primera vuelta solo prepara los filtros, para que el bucle no haga clic
      for (let vuelta = 0; vuelta < 2; vuelta++) for (let i = 0; i < LARGO; i++) { const y = lp2(lp1(Math.tanh(6 * hp(p[i])))); if (vuelta) p[i] = y; }
      return normal(p, .5);
    },
    teclado: () => {
      const p = new Float32Array(LARGO);
      const tecla = (nota, d) => una(`t${nota}-${d}`, () => {
        const seg = d * 2 * SEMI * .8, x = crear(seg + .2), f = TAU * hz(nota) / SR;
        for (let i = 0; i < x.length; i++) { const t = i / SR; x[i] = (Math.sin(f * i) + .5 * Math.sin(2 * f * i) + .3 * Math.sin(3 * f * i) + .15 * Math.sin(4 * f * i)) * Math.min(1, t / .004) * (t > seg ? Math.exp(-(t - seg) / .04) : 1); }   // órgano
        return x;
      });
      MELODIA.forEach((comp, c) => comp.forEach(([k, n, d]) => mezclar(p, tecla(71 + n, d), c * 16 + k * 2, .5)));
      BAJOS.forEach((par, c) => par.forEach((r, m) => [0, 7].forEach(i => mezclar(p, tecla((r < 34 ? r + 24 : r + 12) + i, 3.6), c * 16 + m * 8, .22))));   // colchón de quintas
      return normal(p, .45);
    },
  };
  const pistas = {};
  const pista = n => pistas[n] || (pistas[n] = PISTAS[n]());

  // ----- Motor de audio (se crea con el primer toque: los navegadores no dejan sonar antes) -----
  let ctx, salida, pendiente = [];
  const cache = new Map();
  const buffer = d => { if (!cache.has(d)) { const b = ctx.createBuffer(1, d.length, SR); b.getChannelData(0).set(d); cache.set(d, b); } return cache.get(d); };
  const motor = () => {
    if (ctx) return;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* iPhone antiguo */ }   // que suene con el iPhone en silencio
    ctx = new AC({ latencyHint: 'interactive' });
    salida = ctx.createDynamicsCompressor(); salida.threshold.value = -14; salida.ratio.value = 4; salida.connect(ctx.destination);
    const sala = ctx.createConvolver(), nivel = ctx.createGain(), ir = crear(.45);                                    // un poco de sala
    for (let i = 0; i < ir.length; i++) ir[i] = ruido() * Math.exp(-i / SR / .09);
    sala.buffer = buffer(ir); nivel.gain.value = .16; sala.connect(nivel).connect(salida); salida.sala = sala;
    ctx.onstatechange = vaciar;
  };
  const vaciar = () => { if (ctx.state !== 'running') return; const cola = pendiente; pendiente = []; cola.forEach(x => { if (performance.now() - x.t < 600) x.f(); }); };
  // En el móvil el permiso para sonar llega al levantar el dedo: lo tocado mientras tanto queda en espera
  const cuandoSuene = f => { motor(); if (ctx.state === 'running') f(); else { pendiente.push({ f, t: performance.now() }); ctx.resume().catch(() => {}); } };
  ['pointerup', 'touchend', 'click', 'keydown'].forEach(ev => addEventListener(ev, () => { if (ctx && ctx.state !== 'running' && pendiente.length) ctx.resume().catch(() => {}); }));
  const sonar = p => cuandoSuene(() => {
    const s = ctx.createBufferSource(), g = ctx.createGain();
    s.buffer = buffer(sonido(p)); s.playbackRate.value = 1 + ruido() * .015; g.gain.value = .85 + Math.random() * .15;
    s.connect(g); g.connect(salida); g.connect(salida.sala); s.start();
  });

  // ----- Batería: dedo, ratón y teclado -----
  const chispas = document.getElementById('chispas');
  const piezas = [...kit.querySelectorAll('.pieza')];
  const PLATOS = { crash: 7, ride: -7, charles: 0 };
  const golpear = g => {
    const p = g.dataset.pieza; sonar(p); if (ritmo) puntuar(p);
    const dib = g.querySelector('.dib');
    if (!dib.animate) return;
    if (quieto) { dib.animate([{ filter: 'brightness(1.4)' }, { filter: 'none' }], 150); return; }
    dib.animate(PLATOS[p] ? [{ transform: `rotate(${PLATOS[p]}deg)` }, { transform: `rotate(${-PLATOS[p] / 2}deg)` }, { transform: 'none' }] : [{ transform: 'translateY(2px) scale(1.03,.95)', filter: 'brightness(1.3)' }, { transform: 'none', filter: 'none' }], { duration: PLATOS[p] ? 420 : 140, easing: 'steps(4)' });
    const b = dib.getBBox(), x = b.x + b.width / 2, y = p === 'bombo' ? b.y + b.height / 2 : b.y + 4;
    for (let i = 0; i < 6; i++) {
      const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect'), a = Math.PI * (1.1 + .8 * i / 5), l = b.width / 2 + 4 + Math.random() * 8;
      r.setAttribute('width', 3); r.setAttribute('height', 3); r.setAttribute('x', x); r.setAttribute('y', y); r.setAttribute('fill', ['#ffc627', '#ea5a1f', '#efe8d6'][i % 3]);
      chispas.append(r);
      r.animate([{ transform: `translate(${Math.cos(a) * l * .5}px,${Math.sin(a) * 6}px)`, opacity: 1 }, { transform: `translate(${Math.cos(a) * l}px,${Math.sin(a) * 18}px)`, opacity: 0 }], { duration: 320, easing: 'steps(6)' }).onfinish = () => r.remove();
    }
  };
  piezas.forEach(g => {
    g.addEventListener('pointerdown', e => { if (e.button) return; if (e.pointerType === 'mouse') e.preventDefault(); golpear(g); });
    g.addEventListener('click', e => { if (e.detail === 0) golpear(g); });   // lectores de pantalla
  });

  // ----- Sigue el ritmo: cuenta y 12 compases de "Cable pelado" (riff y estribillo), del juego de /juego, sin su batería -----
  const TEMA = { url: '../assets/ritmo-cable.mp3', semi: 60 / 116 / 4, compases: 12, previo: .05, vol: .62 };   // previo: segundos de silencio al principio del mp3
  let bytesTema, bufTema;
  const bajarTema = () => bytesTema || (bytesTema = fetch(TEMA.url).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).catch(e => { bytesTema = null; throw e; }));
  const tema = async () => bufTema || (bufTema = await ctx.decodeAudioData((await bajarTema()).slice(0)));
  const $ = id => document.getElementById(id);
  const pistaR = $('ritmo-pista'), finR = $('ritmo-fin'), btnR = $('ritmo-btn'), ctaR = $('ritmo-cta'), juegoR = $('ritmo-juego'), avisoR = $('ritmo-aviso'), ayudaR = $('ritmo-ayuda');
  const T = { empezar: 'Follow the beat', parar: 'Stop', repetir: 'Again', ayuda: ayudaR.textContent, durante: 'Hit each piece when its square reaches the mark.', bien: 'Nice!', antes: 'Early', tarde: 'Late', listos: 'Ready…', cargando: 'Tuning up…', error: 'The music could not load. Please try again.' };
  const RESULTADO = [[.85, 'That is real rhythm. There is a band waiting for you.'], [.5, 'Good pulse. Imagine it with a band and weekly rehearsals.'], [0, 'Rhythm takes practice, and you learn it much faster in a band.']];
  const GOLPES = [];   // { c: carril, k: semicorchea }
  { const b = 'bombo', c = 'caja', h = 'charles';
    const simple = [[0, b], [4, c], [8, b], [12, c]], medio = [[0, b], [4, c], [8, b], [10, b], [12, c]], lleno = [[0, b], [2, h], [4, c], [6, h], [8, b], [10, h], [12, c], [14, h]];
    const cierre = [[0, b], [4, c], [8, b], [10, c], [12, c], [14, c]], estribillo = [[0, b], [4, c], [6, b], [8, b], [12, c]];
    [simple, medio, simple, medio, lleno, lleno, lleno, cierre, estribillo, estribillo, estribillo, cierre, [[0, b]]].forEach((comp, i) => comp.forEach(([k, p]) => GOLPES.push({ c: p, k: 16 + i * 16 + k }))); }   // el compás 0 es la cuenta
  const MARGEN = .14, VER = 2.4;   // segundos de margen y de antelación con la que se ve cada golpe
  let ritmo = null;
  const ahora = () => ctx.currentTime - (ctx.outputLatency || 0) - ritmo.inicio;   // lo que se está oyendo en este momento
  const avisar = (txt, bien) => { avisoR.textContent = txt; avisoR.style.color = bien ? '#ffc627' : '#efe8d6'; };
  const puntuar = p => {
    const t = ahora();
    const n = ritmo.notas.filter(x => x.c === p && !x.hecha && Math.abs(x.t - t) < .3).sort((a, b) => Math.abs(a.t - t) - Math.abs(b.t - t))[0];
    if (!n) return;
    n.hecha = true;
    if (Math.abs(n.t - t) <= MARGEN) { ritmo.aciertos++; n.el.remove(); avisar(T.bien, true); }
    else { n.el.classList.add('fallo'); avisar(t < n.t ? T.antes : T.tarde); }
  };
  const cuadro = () => {
    if (!ritmo) return;
    const t = ahora(), pxs = (pistaR.clientWidth - 92) / VER;
    ritmo.notas.forEach(n => {
      const d = n.t - t;
      if (!n.hecha && d < -MARGEN) { n.hecha = true; n.el.classList.add('fallo'); avisar(T.tarde); }
      n.el.style.visibility = d < VER && d > -.35 ? 'visible' : 'hidden';
      n.el.style.transform = `translateX(${(d * pxs).toFixed(1)}px)`;
    });
    if (t > ritmo.final) { terminarRitmo(true); return; }
    ritmo.raf = requestAnimationFrame(cuadro);
  };
  const terminarRitmo = completo => {
    if (!ritmo) return;
    const { aciertos, notas, fuentes, raf } = ritmo; ritmo = null;
    cancelAnimationFrame(raf);
    fuentes.forEach(({ s, g }) => { g.gain.setTargetAtTime(0, ctx.currentTime, completo ? .15 : .03); s.stop(ctx.currentTime + (completo ? 1 : .25)); });
    notas.forEach(n => n.el.remove());
    pistaR.hidden = true; kit.classList.remove('ritmo-activo'); finR.hidden = ctaR.hidden = juegoR.hidden = !completo;
    btnR.textContent = completo ? T.repetir : T.empezar;
    ayudaR.textContent = completo ? '' : T.ayuda;
    if (completo) { $('ritmo-n').textContent = `${aciertos} / ${notas.length}`; $('ritmo-frase').textContent = RESULTADO.find(r => aciertos / notas.length >= r[0])[1]; }
  };
  const empezarRitmo = musica => {
    apagar();
    finR.hidden = ctaR.hidden = juegoR.hidden = true; pistaR.hidden = false; kit.classList.add('ritmo-activo');
    btnR.textContent = T.parar; ayudaR.textContent = T.durante; avisar(T.listos);
    $('panel-kit').scrollIntoView({ block: 'start', behavior: quieto ? 'instant' : 'smooth' });
    const cuenta = buffer(sonido('charles')), pulso = TEMA.semi * 4;
    const inicio = ctx.currentTime + .25, compas = pulso * 4;
    const poner = (b, cuando, vol) => { const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; g.gain.value = vol; s.connect(g); g.connect(salida); s.start(cuando); return { s, g }; };
    const fuentes = [poner(musica, inicio + compas - TEMA.previo, TEMA.vol)];
    for (let i = 0; i < 4; i++) fuentes.push(poner(cuenta, inicio + i * pulso, 1.2));
    const notas = GOLPES.map(({ c, k }) => { const el = document.createElement('i'); el.className = 'nota'; el.style.visibility = 'hidden'; pistaR.querySelector(`[data-carril="${c}"]`).append(el); return { c, t: k * TEMA.semi, el, hecha: false }; });
    ritmo = { inicio, fuentes, notas, aciertos: 0, final: compas * (TEMA.compases + 1) + 1.6 };
    ritmo.raf = requestAnimationFrame(cuadro);
  };
  let espera = 0;   // cambia si se para, se sale o se vuelve a pulsar mientras baja la música
  const pedirRitmo = async () => {
    const yo = ++espera;
    if (!bufTema) ayudaR.textContent = T.cargando;
    try { const b = await tema(); if (yo === espera && !ritmo) empezarRitmo(b); }
    catch (e) { if (yo === espera) ayudaR.textContent = T.error; }
  };
  btnR.addEventListener('click', () => { if (ritmo) terminarRitmo(false); else cuandoSuene(pedirRitmo); });
  addEventListener('cambio-pagina', () => { espera++; if (!ritmo) ayudaR.textContent = T.ayuda; });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { espera++; if (!ritmo) ayudaR.textContent = T.ayuda; } });

  let kitVisible = false;
  new IntersectionObserver(es => {
    kitVisible = es[es.length - 1].isIntersecting;
    if (kitVisible) bajarTema().catch(() => {});   // la música solo se baja al llegar a la batería
    if (kitVisible) Object.keys(SONIDOS).forEach((p, i) => setTimeout(() => sonido(p), 40 * i));   // sonidos listos antes del primer golpe
  }, { threshold: .3 }).observe(kit);
  addEventListener('keydown', e => {
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.('input,select,textarea')) return;
    const foco = e.target.closest?.('.pieza');
    if (foco && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); golpear(foco); return; }
    const g = kitVisible && piezas.find(x => x.dataset.tecla === e.key.toLowerCase());
    if (g) golpear(g);
  });

  // ----- Arma tu banda -----
  const botones = [...document.querySelectorAll('[data-musico]')];
  const estado = document.getElementById('banda-estado'), cta = document.getElementById('banda-cta'), parar = document.getElementById('banda-parar');
  const FRASES = ['Start with anyone you like.', 'Something is playing. Who joins next?', 'You have a duo. Add another.', 'Almost there: one to go.', 'Now that is a band! In The Game you form one with real musicians.'];
  let sonando = null;   // { inicio, fuentes: { nombre: { s, g } } }
  const activo = b => b.getAttribute('aria-pressed') === 'true';
  const pintar = () => {
    const n = botones.filter(activo).length;
    estado.textContent = FRASES[n]; cta.hidden = n < botones.length; parar.hidden = !n;
  };
  const cortar = () => {
    if (!sonando) return;
    const t = ctx.currentTime;
    Object.values(sonando.fuentes).forEach(({ s, g }) => { g.gain.setTargetAtTime(0, t, .03); s.stop(t + .25); });
    sonando = null;
  };
  // Pone el audio de acuerdo con los botones. Todas las pistas cuentan desde el mismo inicio, así encajan siempre.
  const ajustar = () => {
    const on = botones.filter(activo).map(b => b.dataset.musico);
    if (!on.length) { cortar(); return; }
    on.forEach(n => buffer(pista(n)));   // calcular antes de mirar el reloj
    const t = ctx.currentTime + .05;
    if (!sonando) sonando = { inicio: t, fuentes: {} };
    const { inicio, fuentes } = sonando;
    Object.keys(fuentes).filter(n => !on.includes(n)).forEach(n => { fuentes[n].g.gain.setTargetAtTime(0, t, .03); fuentes[n].s.stop(t + .25); delete fuentes[n]; });
    on.filter(n => !fuentes[n]).forEach(n => {
      const cuando = inicio + Math.ceil((t - inicio) / PULSO - 1e-6) * PULSO;   // entra en el siguiente pulso
      const s = ctx.createBufferSource(), g = ctx.createGain();
      s.buffer = buffer(pista(n)); s.loop = true; g.gain.value = .6;
      s.connect(g); g.connect(salida); g.connect(salida.sala);
      s.start(cuando, (cuando - inicio) % (LARGO / SR)); fuentes[n] = { s, g };
    });
  };
  const apagar = () => { botones.forEach(b => b.setAttribute('aria-pressed', 'false')); pintar(); if (ctx) cortar(); };
  botones.forEach(b => b.addEventListener('click', () => { terminarRitmo(false); b.setAttribute('aria-pressed', String(!activo(b))); pintar(); cuandoSuene(ajustar); }));
  parar.addEventListener('click', () => { apagar(); botones[0].focus({ preventScroll: true }); });
  pintar();
  // Silencio al cambiar de sección, al alejarse de The Game o al cambiar de pestaña
  addEventListener('cambio-pagina', () => { apagar(); terminarRitmo(false); });
  new IntersectionObserver(es => { if (!es[es.length - 1].isIntersecting) apagar(); }).observe(document.getElementById('the-game'));
  document.addEventListener('visibilitychange', () => { if (document.hidden) { apagar(); terminarRitmo(false); } });
  // Prepara las pistas poco a poco cuando la persona se acerca, para que suenen al instante
  const io2 = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io2.disconnect(); Object.keys(PISTAS).forEach((n, i) => setTimeout(() => pista(n), 400 + 250 * i)); } }, { rootMargin: '300px' });
  io2.observe(kit);
})();

// ---------- Portada: la banda que desfila ----------
(() => {
  const franja = document.getElementById('franja'), fila = franja.querySelector('.fila'), grupo = [...fila.children];
  for (let i = 0; i < 3; i++) grupo.forEach(m => { const c = m.cloneNode(true); c.tabIndex = -1; c.setAttribute('aria-hidden', 'true'); fila.append(c); });
  fila.classList.add('andando');
  new IntersectionObserver(es => es.forEach(e => franja.classList.toggle('quieta', !e.isIntersecting))).observe(franja);
  document.querySelectorAll('.demo, .cuadro-c').forEach(c => new IntersectionObserver(es => es.forEach(e => c.classList.toggle('quieta', !e.isIntersecting))).observe(c));
  document.addEventListener('click', e => {
    const m = e.target.closest('.mus'); if (!m) return;
    const c = m.querySelector('.cuadro'); c.classList.remove('salto'); void c.offsetWidth; c.classList.add('salto');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (let i = 0; i < 7; i++) {
      const s = new Image(), a = i / 7 * Math.PI * 2;
      s.src = grupo[0].querySelector('img').src.replace('bat.webp', `estrella${i % 6 + 1}.webp`); s.alt = ''; s.className = 'chispa';
      s.style.setProperty('--x', Math.cos(a) * 120 + 'px'); s.style.setProperty('--y', Math.sin(a) * 110 + 'px');
      s.addEventListener('animationend', () => s.remove()); m.append(s);
    }
  });
})();

document.getElementById('anio').textContent = new Date().getFullYear();
lucide.createIcons();
