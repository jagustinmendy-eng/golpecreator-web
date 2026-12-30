# Golpe Creator · Web

Web de Golpe Creator (Poblenou, Barcelona): The Game, clases, tarifas de sala, alquiler de baterías y guía musical de Barcelona.

- `index.html` + `assets/`: la web publicada (GitHub Pages).
- `src/index.html`: fuente con Tailwind por configuración; `src/build.sh` genera `index.html` con el CSS compilado.
- `juego/`: el videojuego "Busca tu banda" (golpecreator.es/juego). Es una copia ya compilada: no la edites aquí ni la toca `src/build.sh`; se sustituye entera por la carpeta `dist/web/` que genera el proyecto del juego.

## Compilar y seguridad

`bash src/build.sh` regenera `index.html`, `en/index.html`, `assets/app.js` y `assets/app.en.js` y aplica la seguridad (`src/seguridad.py`):

- El JavaScript va en archivos propios (`assets/app*.js`) y la página lleva una **Content-Security-Policy** que solo permite scripts, fuentes, imágenes y vídeos de la propia web, más el formulario de Google Forms. No escribas `onclick="..."` ni `<script>` en línea: usa el JS.
- Las fuentes de Google están alojadas en `assets/fonts/google/` (sin llamadas a Google al cargar la web).
- Si añades un servicio externo (vídeo de YouTube, mapa, analítica…), añade su dominio en la CSP de `src/seguridad.py` y avisa en la web si instala cookies.
- Los datos que se pintan con plantillas HTML pasan por `esc()`.
- Aviso legal y Política de privacidad: `python3 src/legal.py` genera `aviso-legal.html`, `privacidad.html` y `en/legal.html` (el email de contacto está arriba del script).
- Dibujos de la batería tocable y de "Arma tu banda": `python3 src/arte-banda.py` los regenera dentro de `src/index.html` (solo si cambias un dibujo). Los golpes y las pistas de "Arma tu banda" se generan por código en el script de `src/index.html`. "Sigue el ritmo" usa `assets/ritmo-cable.mp3`: guitarra, bajo y teclado de «Cable pelado», un tema del juego.
