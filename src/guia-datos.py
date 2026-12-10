import json,re
NP='No publicado'
V=[ # cat,nombre,barrio,vibra,aforo,cond,precio,contacto,consejo,destacado
('vivo','RAI · Recursos d’Animació Intercultural','C/ Carders 12 · Sant Pere / Born','Asociación cultural con teatro, sala de ensayo y espacios polivalentes','≈120 personas','Alquila sus espacios para conciertos, ensayos y presentaciones, con tarifas solidarias para proyectos culturales y sociales.','A consultar','info@raiassociacio.org · tel. no publicado','Muy buena opción para montar vuestro propio concierto con presupuesto ajustado.'),
('vivo','Freedonia','C/ Lleialtat 6 · Raval','Asociación cultural con sala de conciertos y bar con escenario','90 personas (sala) · 60 (bar acústico)','Contacto directo con la asociación para proponer fecha.','A consultar','info@freedonia.eu · 686 925 332','Ideal para un primer concierto propio: tamaño perfecto para llenarla.'),
('vivo','Jamboree','Plaça Reial 17 · Gòtic','Club mítico de jazz, soul y funk','≈175–220 personas según la sala','Programación propia: se entra proponiendo el proyecto a la sala.',NP,'info-jamboree@masimas.com · 933 19 17 89','Si tocáis jazz, funk o soul, preparad un dossier con vídeo en directo.'),
('vivo','Teatre Casino l’Aliança','Rambla del Poblenou 42 · Poblenou','Teatro histórico del barrio con varias salas','Gran Teatre 802 (350 de pie) · Petit Club ≈200 · Swing ≈40','Alquiler directo. Incluye jefe técnico; sonido y luces del Gran Teatre: 875 €. Reserva del Gran Teatre: 500 € + IVA.','Gran Teatre 2.000 € · Petit Club 400 €/4 h · Swing 200 €/4 h · sin IVA','casinoalianca@gmail.com · tel. no publicado','A dos pasos de Golpe Creator: el Petit Club es ideal para un show propio de 100–200 personas.'),
('vivo','Razzmatazz','C/ Almogàvers 122 / Pamplona 88 · Poblenou','Cinco salas, la referencia de la ciudad','Sala 1 ≈2.000 · Sala 2 ≈700–1.000 · Sala 3 más pequeña','Programación y promotores; alquiler para eventos a través de su área profesional.',NP,'933 208 200 · email no publicado (formulario en su web)','Meta a largo plazo. Para empezar, fíjate en el Bar Ceferino del mismo edificio.'),
('vivo','Sala Wolf','C/ Almogàvers 88 · Poblenou','Pop, rock y metal','≈400–500 personas','Propuestas por email a la sala.',NP,'live@wolfbarcelona.com · 687 95 58 16','Muy activa con bandas de rock y metal, en pleno Poblenou.'),
('vivo','Bridge 48','C/ Llull 48 · Poblenou','Fábrica de creación: estudios, formación y auditorio (850 m²)',NP,'Espacio para la comunidad musical; eventos propios y colaboraciones.','A consultar','info@bridge48.com · 938 338 569','Buen sitio para conectar con productores y la escena del barrio.'),
('vivo','Oasys','Ptge. Sant Antoni Abat 2 · Sant Antoni','Jazz, músicas del mundo, pop e indie, sesiones grabadas',NP,'Programación propia: contactar con la sala.',NP,'No publicado (buscar sus redes sociales)','Interesante si buscas tocar y llevarte la grabación del directo.'),
('vivo','Sala Upload','Av. Francesc Ferrer i Guàrdia 13 · Poble Espanyol','Sala mediana, rock, pop e indie','212 personas','Ciclos y fechas para bandas emergentes; contacto por email.','A consultar','info@sala-upload.com · tel. no publicado','Llega con un dossier y vídeo en vivo.'),
('vivo','Sidecar','Plaça Reial 7 · Gòtic','Mítica sala de rock e indie','250 personas','Programación propia. Confirma si está abierta: se anunció un cierre por obras.',NP,'933 17 76 66 · email no publicado (web sidecar.es)','Muy céntrica: ayuda a atraer público de paso.'),
('vivo','Apolo · La 2 y La 3','C/ Nou de la Rambla 111-115 · Poble-sec','Salas pequeñas del Apolo, todos los estilos','≈800 (La 2) · ≈300 (La 3)','Para proyectos con algo de público ya hecho; también ciclos como “Caprichos de Apolo”.',NP,'info@sala-apolo.com · 934 41 40 01','Un buen objetivo cuando ya llenéis salas de 100–200.'),
('vivo','Heliogàbal','C/ Ramón y Cajal 80 · Gràcia','Pequeña y cercana, cantautor e indie','≈100 personas','Programación propia.',NP,'936 76 31 32 · email no publicado','Público que escucha. Ideal para formatos acústicos o reducidos.'),
('vivo','Meteoro','Pg. de Montjuïc 72 · Poble-sec','Espacio cultural pequeño','98 personas','Contacto por email o redes.','A consultar','meteoro.cultura@gmail.com · tel. no publicado','Buen tamaño para presentar vuestro primer repertorio.'),
('vivo','Laut','C/ Vila i Vilà 59-61 · Poble-sec','Club pequeño, propuestas nuevas y electrónica','230 personas','Programa ciclos de descubrimiento.',NP,'info@laut.es · tel. no publicado','Atentos a sus convocatorias para bandas nuevas.'),
('vivo','Bar Ceferino','C/ Pamplona 88 · Poblenou (edificio Razzmatazz)','Muy pequeño, punk, metal y underground','≈50 personas','Reserva directa de la sala.','Reserva ≈80 € (dato de 2024)','No publicado (contactar por sus redes)','Perfecto para rodar el repertorio.'),
('vivo','Sala Vol','C/ Sancho de Ávila 78 · Poblenou','Sala mediana del barrio',NP,'Contacto por email.',NP,'vol@lafluent.com · tel. no publicado','Buena opción para un concierto “de sala” cerca de casa.'),
('vivo','Diobar','Av. Marquès de l’Argentera 27 · Born','Afrobeat, salsa, ritmos balcánicos y brasileños','≈70 personas','Programación propia.',NP,'No publicado','Si tu proyecto es bailable y de fusión, este es tu sitio.'),
('vivo','Marula Café','C/ Escudellers 49 · Gòtic','Funk, soul y groove',NP,'Programación propia y eventos.',NP,'eventosbcn@marulacafe.com · tel. no publicado','Repertorio con mucho ritmo y versiones que hagan bailar.'),
('ensayar','Golpe Creator','Rambla del Poblenou · Poblenou','Salas equipadas, backline completo y comunidad',None,'Reserva por WhatsApp.','Banda 12–15 €/h · clases y dúos 8–10 €/h · individual desde 6,50 €/h','WhatsApp 634 630 682 · Instagram @golpecreator','Cerca, buen sonido y precios claros. Además, grabamos tu ensayo.',True),
('ensayar','Salas Pardo','C/ Santa Madrona 14 · Poble-sec','Dos salas por horas (28 m² y 16 m²)',None,'Reserva online. También graban ensayos.','Sala grande 10 €/h (11–17 h) y 16 €/h (17–23 h, sábados y festivos) · sala pequeña 8 / 14 €/h · sin IVA','Reservas en salaspardo.simplybook.it · tel. y email no publicados','Muy céntrica y bien conectada por el Paral·lel.'),
('ensayar','El Patio','C/ Sant Lluís 56 · Gràcia','Salas de ensayo y estudio de grabación',None,'Packs de horas con descuento.','≈6–7 €/h','691 75 41 83 · email no publicado','Cerca de Joanic (L4) y Fontana (L3).'),
('ensayar','Top Music','C/ de l’Avançada s/n · La Verneda','Seis salas de 5 a 30 m²',None,'Bonos con descuento importante.','L–V hasta 18 h: 8–16 €/h · tardes y findes: 10–22 €/h, según la sala','info@topmusiclocalesdeensayo.com · 93 463 97 45 · WhatsApp 645 389 752','Muchas salas distintas: elige tamaño según la banda.'),
('ensayar','La Universal','Camí de la Riereta 33 · L’Hospitalet','Salas totalmente equipadas',None,'Ofertas de tarde y bonos.','13 €/h · L–V 16–19 h: 6,50 €/h (mín. 2 h) · bono 12 h: 95 €','informate@ensayoslauniversal.com · 93 337 43 39','Muy económica en horario de tarde temprana.'),
('ensayar','La Nau','C/ Àlaba 30 · Poblenou','Locales de ensayo y sala de conciertos (≈350 personas)',None,'Locales por horas y fijos.','A consultar','932 25 03 14 · email no publicado','Referente veterano del Poblenou.'),
('ensayar','Ateneu Popular 9 Barris','C/ Portlligat 11-15 · Nou Barris','Fábrica de creación y centro cultural comunitario',None,'Convocatorias para proyectos.',NP,'No publicado (web ateneu9b.net)','Programación cultural de barrio y espacios para proyectos locales.'),
('grabar','Grabación de ensayo en Golpe Creator','Rambla del Poblenou · Poblenou','Multipista en directo: pistas separadas + mezcla rápida',None,'Reserva por WhatsApp.','90 € / 3 h (30 €/h)','WhatsApp 634 630 682 · Instagram @golpecreator','La forma más rápida y económica de tener material para redes y salas.',True),
('grabar','Aladid Studios','C/ Renaixença 57 · Horta-Guinardó','Estudio profesional de música y voz',None,'Fuera de horario o fines de semana, +20 %.','78 €/h con técnico · pack 4 h: 267 € · día (8 h): 467 € · IVA incl.','info@aladidstudios.com · 623 10 48 01','Los packs de varias horas bajan bastante el precio por hora.'),
('grabar','Koala Studios','C/ Roger 25-27 · Sants','Estudio de grabación y producción',None,'Horas sueltas: +30 € de montaje.','Desde 60 €/h con técnico','hello@koalastudios.es · 686 961 313','A 10 min a pie de la estación de Sants.'),
('grabar','Onda Estudios','Junto a Sagrada Família','Alquiler por horas con técnico',None,'Reserva previa.','A consultar','onda@ondaestudios.com · 635 10 68 60','Muy céntrico (L2 y L5).'),
('grabar','El Patio Estudio','C/ Sant Lluís 56 · Gràcia','Grabación, mezcla, máster y producción',None,'Reserva previa.','A consultar','691 75 41 83 · email no publicado','Puedes ensayar y grabar en el mismo sitio.'),
('grabar','Salas Pardo','C/ Santa Madrona 14 · Poble-sec','Grabación de ensayos en la sala grande',None,'Sesión de 5 h con 1 h de montaje.','18 €/h','Reservas en salaspardo.simplybook.it · tel. y email no publicados','Opción barata para maquetas en directo.'),
('grabar','Fixion Wave','C/ Joan Ubach 46 · Santa Coloma de Gramenet','Estudio de producción por horas',None,'Solo con cita previa.','12 €/h + IVA','info@fixionwave.com · 611 43 33 27','Para producir o grabar voces con poco presupuesto.'),
('grabar','Sol de Sants Studios','Llinars del Vallès (≈40 min en coche)','Estudio residencial con alojamiento',None,'Sesiones por horas o días con alojamiento.','65 €/h entre semana · 75 €/h fines de semana · sin IVA','info@soldesants.com · tel. no publicado','Para grabar un disco o EP en serio, encerrados unos días.'),
]

META={
'RAI · Recursos d’Animació Intercultural':('Ciutat Vella · Born, Gòtic y Raval','Jaume I (L4)'),
'Freedonia':('Ciutat Vella · Born, Gòtic y Raval','Sant Antoni (L2) · Paral·lel (L2, L3)'),
'Jamboree':('Ciutat Vella · Born, Gòtic y Raval','Liceu (L3)'),
'Teatre Casino l’Aliança':('Poblenou','Poblenou (L4)'),
'Razzmatazz':('Poblenou','Marina (L1) · Bogatell (L4)'),
'Sala Wolf':('Poblenou','Marina (L1) · Bogatell (L4)'),
'Bridge 48':('Poblenou','Ciutadella | Vila Olímpica (L4) · Bogatell (L4)'),
'Oasys':('Sant Antoni','Sant Antoni (L2)'),
'Sala Upload':('Poble-sec y Montjuïc','Espanya (L1, L3) + 10 min a pie'),
'Sidecar':('Ciutat Vella · Born, Gòtic y Raval','Liceu (L3)'),
'Apolo · La 2 y La 3':('Poble-sec y Montjuïc','Paral·lel (L2, L3)'),
'Heliogàbal':('Gràcia','Joanic (L4) · Fontana (L3)'),
'Meteoro':('Poble-sec y Montjuïc','Paral·lel (L2, L3)'),
'Laut':('Poble-sec y Montjuïc','Paral·lel (L2, L3) · Poble Sec (L3)'),
'Bar Ceferino':('Poblenou','Marina (L1) · Bogatell (L4)'),
'Sala Vol':('Poblenou','Marina (L1) · Llacuna (L4)'),
'Diobar':('Ciutat Vella · Born, Gòtic y Raval','Barceloneta (L4)'),
'Marula Café':('Ciutat Vella · Born, Gòtic y Raval','Drassanes (L3) · Liceu (L3)'),
'Golpe Creator':('Poblenou','Poblenou (L4)'),
'Salas Pardo':('Poble-sec y Montjuïc','Paral·lel (L2, L3)'),
'El Patio':('Gràcia','Joanic (L4) · Fontana (L3)'),
'Top Music':('Sant Martí · La Verneda','Verneda (L2)'),
'La Universal':('Fuera de Barcelona ciudad','L’Hospitalet: consulta la ruta en TMB'),
'La Nau':('Poblenou','Llacuna (L4) · Bogatell (L4)'),
'Ateneu Popular 9 Barris':('Nou Barris','Trinitat Nova (L3, L4, L11)'),
'Grabación de ensayo en Golpe Creator':('Poblenou','Poblenou (L4)'),
'Aladid Studios':('Horta-Guinardó','Consulta la ruta en TMB'),
'Koala Studios':('Sants','Sants Estació (L3, L5) + 10 min a pie'),
'Onda Estudios':('Eixample · Sagrada Família','Sagrada Família (L2, L5)'),
'El Patio Estudio':('Gràcia','Joanic (L4) · Fontana (L3)'),
'Fixion Wave':('Fuera de Barcelona ciudad','Santa Coloma: consulta la ruta en TMB'),
'Sol de Sants Studios':('Fuera de Barcelona ciudad','Sin metro: tren R2 Nord hasta Llinars del Vallès'),
}
MAPSQ={'Onda Estudios':'Onda Estudios, Barcelona','Sol de Sants Studios':'Masia de Can Bordoi, Llinars del Vallès','Golpe Creator':'Golpe Creator, Rambla del Poblenou, Barcelona','Grabación de ensayo en Golpe Creator':'Golpe Creator, Rambla del Poblenou, Barcelona','Razzmatazz':'Sala Razzmatazz, Carrer dels Almogàvers 122, Barcelona','Bar Ceferino':'Bar Ceferino, Carrer de Pamplona 88, Barcelona','Apolo · La 2 y La 3':'Sala Apolo, Carrer Nou de la Rambla 113, Barcelona','RAI · Recursos d’Animació Intercultural':'RAI, Carrer dels Carders 12, Barcelona','Sala Upload':'Sala Upload, Poble Espanyol, Barcelona'}
items=[]
for t in V:
    d=dict(cat=t[0],nombre=t[1],barrio=t[2],vibra=t[3],cond=t[5],precio=t[6],contacto=t[7],consejo=t[8])
    if t[0]=='vivo': d['aforo']=t[4]
    if len(t)>9 and t[9]: d['destacado']=True
    d['zona'],d['metro']=META[t[1]]
    if t[1] in MAPSQ: d['mapsq']=MAPSQ[t[1]]
    items.append(d)
js='const GUIA = [\n'+',\n'.join('  '+json.dumps(d,ensure_ascii=False) for d in items)+'\n];'
p='/mnt/project-files/web/src/index.html'
s=open(p).read()
a=s.index('const GUIA = ['); b=s.index('];\nconst ICONO')+2
s=s[:a]+js+s[b:]
old="        ${g.precio ? `<div class=\"flex gap-2\"><dt class=\"w-16 shrink-0 font-bold uppercase opacity-70\">Precio</dt><dd>${g.precio}</dd></div>` : ''}"
if 'g.contacto ?' not in s: s=s.replace(old,old+"\n        ${g.contacto ? `<div class=\"flex gap-2\"><dt class=\"w-16 shrink-0 font-bold uppercase opacity-70\">Contacto</dt><dd class=\"break-words\">${g.contacto}</dd></div>` : ''}",1)
s=s.replace("${g.aforo || g.cond || g.precio ?","${g.aforo || g.cond || g.precio || g.contacto ?",1)
open(p,'w').write(s); print(len(items))
