# Seguridad de la web (auditoría 12-dic-2026)

Qué es la web: un sitio **estático** (HTML + CSS + un único script propio + Lucide local) publicado en **GitHub Pages** con el dominio `golpecreator.es`.
No hay backend, base de datos, API propia, cookies, `localStorage`/`sessionStorage`, Service Worker, analítica ni `package.json`.
La preinscripción la gestiona **Google Forms** (enlace + iframe opcional) y el contacto va por **WhatsApp** (`wa.me`) e Instagram.

## Qué se cambió

| # | Cambio | Por qué |
|---|--------|---------|
| 1 | `rel="noopener noreferrer"` en los 26 enlaces con `target="_blank"` | Evita *tabnabbing* y no envía la URL de la web a terceros. |
| 2 | Función `esc()` y escape de todos los datos que se pintan con `innerHTML` (baterías y guía BCN) | Hoy los datos son fijos y no hay XSS explotable, pero si un día se cargan de una hoja de cálculo o un JSON externo, un `<script>` o `onerror=` en un campo se ejecutaría. |
| 3 | Content-Security-Policy por `<meta>` (generada en `src/build.sh`, con la huella sha256 del script) | Si alguien consiguiera inyectar HTML, el navegador no ejecutará scripts ajenos ni cargará recursos de otros dominios. |
| 4 | `<meta name="referrer" content="strict-origin-when-cross-origin">` | Equivalente a `Referrer-Policy`. |
| 5 | Fuentes de Google (Fredoka, Inter, Press Start 2P, Permanent Marker) alojadas en `assets/fonts/google/` | Ya no se envía la IP de cada visitante a Google al cargar la página (RGPD) y se elimina una dependencia externa. |
| 6 | `sandbox` + `referrerpolicy` en el iframe de Google Forms | Limita lo que el formulario incrustado puede hacer sobre la página. |
| 7 | Texto de privacidad junto al formulario (ES/EN) | Explica para qué se usan los datos, que no hay cobro ni reserva y cómo pedir el borrado. |
| 8 | `src/build.sh`, `src/traducir.py`, `src/guia-datos.py` usan rutas del propio repositorio | Antes dependían de `/mnt/project-files/web`, que ya no existe. |

Regenerar la web tras cualquier cambio en `src/index.html`: `bash src/build.sh` (necesita Node y Python 3).

## Política CSP actual

```
default-src 'self'; script-src 'self' 'sha256-…'; style-src 'self' 'unsafe-inline';
font-src 'self'; img-src 'self' data:; media-src 'self'; frame-src https://docs.google.com;
connect-src 'none'; object-src 'none'; base-uri 'self'; form-action 'none'; upgrade-insecure-requests
```

`style-src 'unsafe-inline'` se mantiene porque el CSS de Tailwind va incrustado en `<style>` y Lucide pone atributos de estilo; no permite ejecutar código.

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
