# Seguridad de la web (auditoría 12-dic-2026)

Qué es la web: un sitio **estático** (HTML + CSS + un único script propio + Lucide local) publicado en **GitHub Pages** con el dominio `golpecreator.es`.
No hay backend, base de datos, API propia, cookies, `localStorage`/`sessionStorage`, Service Worker, analítica ni `package.json`.
La preinscripción la gestiona **Google Forms** (enlace + iframe opcional) y el contacto va por **WhatsApp** (`wa.me`) e Instagram.

## Medidas aplicadas

- `rel="noopener noreferrer"` en todos los enlaces con `target="_blank"` (evita *tabnabbing* y no envía la URL a terceros).
- `esc()` en todo lo que se pinta con `innerHTML` (baterías y guía BCN). Hoy los datos son fijos; protege si algún día vienen de una hoja o un JSON.
- Content-Security-Policy por `<meta>`, generada por `src/seguridad.py` al final de `src/build.sh`. El script de la página va en `assets/app.js` / `assets/app.en.js`, así que la CSP no permite ningún script en línea.
- Referrer-Policy por `<meta>` y en el iframe del formulario.
- Fuentes de Google alojadas en `assets/fonts/google/`: la web no conecta con Google al cargar (RGPD).
- `sandbox` en el iframe de Google Forms: limita lo que el formulario incrustado puede hacer sobre la página (no puede navegar la pestaña principal ni lanzar descargas).
- Aviso de privacidad junto al formulario (ES/EN): para qué se usan los datos, sin cobro ni reserva, cómo pedir el borrado.

Regenerar la web tras cualquier cambio en `src/index.html`: `bash src/build.sh` (necesita Node y Python 3). Si se añade un servicio externo nuevo (YouTube, mapa, analítica…), hay que añadir su dominio a la CSP en `src/seguridad.py`.

## Límites de GitHub Pages (cabeceras HTTP)

GitHub Pages **no permite cabeceras personalizadas**. Por `<meta>` no se pueden poner `frame-ancestors`, `X-Frame-Options`, `X-Content-Type-Options`, `Permissions-Policy` ni `Strict-Transport-Security`.
El riesgo real es bajo (la web no tiene acciones con sesión que un *clickjacking* pueda aprovechar), pero si se quiere el paquete completo hay que poner delante **Cloudflare** (plan gratuito, regla de "Transform: modificar cabeceras de respuesta") o mover la web a **Netlify / Cloudflare Pages**, donde basta este archivo `_headers` en la raíz:

```
/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Content-Security-Policy: frame-ancestors 'none'
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
  Cross-Origin-Opener-Policy: same-origin

/src/*
  X-Robots-Tag: noindex
```

(El resto de la CSP ya viaja en el `<meta>` de cada página.) CORS: no aplica, la web no expone ninguna API; no hay que añadir `Access-Control-Allow-Origin`.

## Pendiente (no se puede resolver desde el código)

- **GitHub Pages → Settings → Pages**: confirmar que "Enforce HTTPS" está activado.
- **Carpeta `src/` publicada**: `golpecreator.es/src/` sirve los scripts de build y una copia de la página. No contiene secretos, pero conviene publicar solo lo necesario (por ejemplo, desplegar con GitHub Actions solo `index.html`, `en/` y `assets/`).
- **Google Forms** (se edita en Google, no aquí):
  - Añadir al inicio del formulario la información básica de protección de datos: responsable (nombre/razón social y NIF), finalidad, que no se ceden datos, plazo de conservación y cómo ejercer derechos (acceso, rectificación, supresión) y reclamar ante la AEPD.
  - Añadir una casilla obligatoria "He leído y acepto…".
  - El formulario pide fecha de nacimiento: si pueden inscribirse menores de 14 años, hace falta el consentimiento de padre/madre/tutor (art. 7 LOPDGDD).
  - Revisar quién tiene acceso a la hoja de respuestas y no compartirla por enlace público.
  - Anti-spam: Google Forms ya limita bots; si llega spam, activar "Recopilar correos verificados" o limitar a 1 respuesta (requiere cuenta Google).
- **Aviso legal y política de privacidad** (LSSI y RGPD): crear una página con los datos del titular (nombre o razón social, NIF, domicilio, email). No se han inventado aquí: faltan esos datos.
- **Probar en el navegador real** tras publicar: abrir la consola (F12) y comprobar que no salen avisos de "Content Security Policy" y que el formulario incrustado se ve y se puede enviar.

## Dependencias externas que quedan

| Recurso | Dónde | Nota |
|---------|-------|------|
| `assets/lucide.min.js` (Lucide 0.460.0) | local | Sin CVE conocidas; solo dibuja iconos. Para actualizar, descargar la nueva versión de `unpkg.com/lucide@X/dist/umd/lucide.min.js` y cambiar la versión en `src/index.html`. |
| Tailwind CSS 3.4.19 | solo en build (`npx`) | No llega al navegador del visitante. `src/index.html` usa el CDN de Tailwind solo para previsualizar. |
| Google Forms (`docs.google.com`) | iframe bajo demanda y enlaces | Solo se carga si el visitante pulsa "Rellenar aquí". |
| WhatsApp, Instagram, Google Maps | enlaces | Construidos con `encodeURIComponent`; no envían datos hasta que el usuario hace clic. |
