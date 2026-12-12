# Genera aviso-legal.html, privacidad.html y en/legal.html.
# Para cambiar el email de contacto (p. ej. a hola@golpecreator.es) edita EMAIL_DIR y ejecuta:
#   python3 src/legal.py
import sys, os
root = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EMAIL_DIR = 'jagustinmendy@gmail.com'
NOMBRE = 'Juan Agustín Mendy Castilla'; DNI = '30362412C'
EMAIL = f'<a href="mailto:{EMAIL_DIR}">{EMAIL_DIR}</a>'
CSP = "default-src 'self'; script-src 'none'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; form-action 'none'; base-uri 'none'; object-src 'none'; upgrade-insecure-requests"
def page(lang, title, pre, body, home, other):
    return f'''<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="UTF-8">
<meta http-equiv="Content-Security-Policy" content="{CSP}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<title>{title} · Golpe Creator</title>
<link rel="icon" href="{pre}assets/estrella.png">
<link href="{pre}assets/fonts/google/fuentes.css" rel="stylesheet">
<style>
  body {{ margin:0; background:#10291d; color:#efe8d6; font:16px/1.65 Inter, system-ui, sans-serif; }}
  main {{ max-width:46rem; margin:0 auto; padding:2.5rem 1.25rem 4rem; }}
  header {{ display:flex; align-items:center; justify-content:space-between; gap:1rem; max-width:46rem; margin:0 auto; padding:1.25rem; }}
  header img {{ height:3rem; width:auto; }}
  a {{ color:#f2b630; }}
  h1 {{ font-family:Fredoka, sans-serif; font-size:2.2rem; line-height:1.1; text-transform:uppercase; color:#f2b630; margin:0 0 .5rem; }}
  h2 {{ font-family:Fredoka, sans-serif; font-size:1.25rem; text-transform:uppercase; margin:2rem 0 .5rem; }}
  .card {{ background:#efe8d6; color:#10291d; border-radius:1rem; padding:1.25rem 1.5rem; }}
  .card a {{ color:#b3261e; }}
  .card p {{ margin:.25rem 0; }}
  .muted {{ opacity:.7; font-size:.875rem; }}
  ul {{ padding-left:1.25rem; }}
</style>
</head>
<body>
<header>
  <a href="{home}"><img src="{pre}assets/logo-mostaza.png" alt="Golpe Creator"></a>
  <a href="{home}">{'← Volver a la web' if lang=='es' else '← Back to the website'}</a>
</header>
<main>
{body}
<p class="muted" style="margin-top:3rem">{other}</p>
</main>
</body>
</html>
'''
titular_es = f'''<div class="card">
  <p><strong>Titular:</strong> {NOMBRE} (nombre comercial: Golpe Creator)</p>
  <p><strong>NIF:</strong> {DNI}</p>
  <p><strong>Ubicación:</strong> Poblenou, Barcelona</p>
  <p><strong>Email:</strong> {EMAIL}</p>
  <p><strong>WhatsApp:</strong> <a href="https://wa.me/34634630682" rel="noopener noreferrer">+34 634 630 682</a> · <strong>Instagram:</strong> <a href="https://instagram.com/golpecreator" rel="noopener noreferrer">@golpecreator</a></p>
</div>'''
titular_en = titular_es.replace('Titular:', 'Owner:').replace('nombre comercial', 'trading name').replace('NIF:', 'Tax ID (NIF):').replace('Ubicación:', 'Location:')

aviso = f'''<h1>Aviso legal</h1>
<p class="muted">Última actualización: diciembre de 2026</p>
<h2>1. Titular de la web</h2>
<p>En cumplimiento del artículo 10 de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE), estos son los datos del titular de golpecreator.es:</p>
{titular_es}
<p>Actividad: espacio musical en Poblenou (Barcelona) con alquiler de salas de ensayo, clases de música, cursos, grabación de ensayos, alquiler de baterías y experiencias de bandas (Link Up y The Game).</p>
<h2>2. Uso de la web</h2>
<p>La web es informativa. Al navegarla te comprometes a usarla de forma lícita y a no dañarla ni intentar acceder a partes no públicas. Los precios y condiciones publicados son orientativos y pueden cambiar; los que valen son los que te confirmemos por escrito al reservar o al confirmar tu plaza.</p>
<h2>3. Preinscripciones y reservas</h2>
<p>La preinscripción es gratuita, no reserva plaza y no genera ningún cobro. Solo cuando confirmamos tu incorporación te pedimos el pago o la seña acordada. Las reservas de sala, clases y alquileres se cierran por WhatsApp.</p>
<h2>4. Propiedad intelectual</h2>
<p>Los textos, el logotipo, las fotos, los vídeos y el diseño de la web son de Golpe Creator o se usan con permiso. No puedes copiarlos ni reutilizarlos con fines comerciales sin autorización. Los nombres de salas y estudios de la Guía BCN pertenecen a sus titulares.</p>
<h2>5. Enlaces a otras webs</h2>
<p>La web enlaza a servicios de terceros (Google Forms, Google Maps, WhatsApp, Instagram y las webs de las salas de la Guía BCN). No somos responsables de su contenido ni de sus condiciones. Los datos de la Guía BCN son orientativos y proceden de fuentes públicas.</p>
<h2>6. Responsabilidad</h2>
<p>Hacemos lo posible para que la información sea correcta y la web funcione bien, pero no garantizamos que esté libre de errores o interrupciones.</p>
<h2>7. Ley aplicable</h2>
<p>Se aplica la legislación española. Para cualquier conflicto, si eres consumidor, serán competentes los juzgados de tu domicilio.</p>
<p>Consulta también la <a href="privacidad.html">Política de privacidad</a>.</p>'''

priv = f'''<h1>Política de privacidad</h1>
<p class="muted">Última actualización: diciembre de 2026</p>
<h2>1. Quién trata tus datos</h2>
{titular_es}
<h2>2. Qué datos recogemos y para qué</h2>
<ul>
  <li><strong>Formulario de preinscripción (Google Forms):</strong> los datos que tú escribes (por ejemplo nombre, teléfono o email, instrumento, nivel, gustos musicales y horarios). Los usamos solo para gestionar tu preinscripción, formar las bandas y contactarte.</li>
  <li><strong>WhatsApp e Instagram:</strong> tu número o usuario y lo que nos escribes, para responderte y gestionar reservas, clases o alquileres.</li>
</ul>
<p>No vendemos tus datos, no los usamos para publicidad y no te enviaremos promociones sin pedirte permiso antes.</p>
<h2>3. Base legal</h2>
<p>Tu consentimiento al enviarnos el formulario o escribirnos, y la aplicación de medidas precontractuales a petición tuya (art. 6.1.a y 6.1.b del RGPD). Puedes retirar tu consentimiento cuando quieras.</p>
<h2>4. Cuánto tiempo los guardamos</h2>
<p>Mientras gestionamos tu preinscripción o el servicio que contrates. Si no llegas a incorporarte, los borramos como máximo 12 meses después. Si contratas, guardamos lo necesario durante los plazos que marca la ley (por ejemplo, fiscales).</p>
<h2>5. Con quién se comparten</h2>
<p>Con nadie, salvo los proveedores que usamos para funcionar: Google (Google Forms) y Meta (WhatsApp e Instagram). Pueden tratar datos fuera de la Unión Europea, con las garantías del Marco de Privacidad de Datos UE-EE. UU. y las cláusulas contractuales tipo de la Comisión Europea.</p>
<h2>6. Menores</h2>
<p>Si tienes menos de 14 años, tu madre, padre o tutor debe rellenar el formulario o escribirnos por ti.</p>
<h2>7. Tus derechos</h2>
<p>Puedes pedirnos acceso, rectificación, supresión, oposición, limitación o portabilidad de tus datos por WhatsApp o por email ({EMAIL}). Si crees que no los tratamos bien, puedes reclamar ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" rel="noopener noreferrer">aepd.es</a>).</p>
<h2>8. Cookies</h2>
<p>Esta web no usa cookies propias, analítica ni publicidad, y las tipografías se sirven desde nuestro propio servidor. Solo si eliges rellenar el formulario dentro de la web, Google puede usar sus propias cookies en ese recuadro (consulta la <a href="https://policies.google.com/privacy?hl=es" rel="noopener noreferrer">política de Google</a>).</p>
<p>Consulta también el <a href="aviso-legal.html">Aviso legal</a>.</p>'''

en = f'''<h1>Legal notice &amp; privacy</h1>
<p class="muted">Last updated: December 2026. This is a summary in English; the Spanish <a href="../aviso-legal.html">Aviso legal</a> and <a href="../privacidad.html">Política de privacidad</a> are the binding versions.</p>
<h2>Website owner</h2>
{titular_en}
<h2>Use of the website</h2>
<p>This website is informational. Prices and conditions are indicative; the ones that apply are those we confirm in writing when you book or join. Signing up is free, doesn’t book a place and doesn’t charge you anything.</p>
<h2>Your data</h2>
<ul>
  <li><strong>Sign-up form (Google Forms):</strong> the details you enter, used only to manage your sign-up, form the bands and contact you.</li>
  <li><strong>WhatsApp and Instagram:</strong> your number or username and your messages, used to reply and manage bookings.</li>
</ul>
<p>Legal basis: your consent and steps taken at your request before a contract (GDPR art. 6.1.a and 6.1.b). We never sell your data or use it for advertising. If you don’t join, we delete it within 12 months. Our providers Google and Meta may process data outside the EU under the EU-US Data Privacy Framework and standard contractual clauses. Under-14s need a parent or guardian to sign up for them.</p>
<p>You can ask for access, correction, deletion, objection, restriction or portability on WhatsApp or by email, and you can complain to the Spanish Data Protection Agency (<a href="https://www.aepd.es" rel="noopener noreferrer">aepd.es</a>).</p>
<h2>Cookies</h2>
<p>This website uses no cookies of its own, no analytics and no ads. Only if you choose to fill in the form inside the page, Google may set its own cookies in that frame.</p>'''

open(f'{root}/aviso-legal.html', 'w').write(page('es', 'Aviso legal', '', aviso, './', 'Golpe Creator · Poblenou, Barcelona'))
open(f'{root}/privacidad.html', 'w').write(page('es', 'Política de privacidad', '', priv, './', 'Golpe Creator · Poblenou, Barcelona'))
open(f'{root}/en/legal.html', 'w').write(page('en', 'Legal notice & privacy', '../', en, './', 'Golpe Creator · Poblenou, Barcelona'))
print('ok')
