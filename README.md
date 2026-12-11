# Golpe Creator · Web

Web de Golpe Creator (Poblenou, Barcelona): The Game, clases, tarifas de sala, alquiler de baterías y guía musical de Barcelona.

🌐 **https://golpecreator.es** (español) · **https://golpecreator.es/en/** (inglés)

Esta guía está pensada para que cualquiera del equipo pueda actualizar la web sin ayuda.

---

## 1. Cómo está organizado

```
src/index.html          ← LA WEB. Casi todos los cambios se hacen aquí (textos, precios, secciones).
assets/                 ← Imágenes, vídeos, logos y tipografías.
scripts/traducir.py     ← Diccionario español → inglés para la versión /en/.
scripts/guia-datos.py   ← Fichas de la Guía BCN (salas, locales, estudios).
scripts/build.py        ← Construye la web final en _site/ (no hace falta tocarlo).
.github/workflows/      ← Publicación automática en GitHub Pages.
CNAME                   ← Dominio golpecreator.es (no tocar).
```

La carpeta `_site/` es lo que se publica. **No se edita ni se sube**: se genera sola.

**Cómo se publica:** cada vez que un cambio llega a la rama `main`, GitHub construye la web y la publica
en golpecreator.es en 1–2 minutos. Se puede ver el progreso en la pestaña **Actions** del repo
(✅ verde = publicado, ❌ rojo = algo falló y la web sigue como estaba).

---

## 2. Cambios rápidos desde el navegador (sin instalar nada)

Para cambiar un precio, una fecha o una frase:

1. En GitHub, abre `src/index.html` y pulsa el lápiz ✏️ (*Edit this file*).
2. Busca el texto con `Ctrl+F` / `Cmd+F` y cámbialo.
3. Pulsa **Commit changes…**, escribe qué cambiaste (ver *Mensajes de commit* abajo) y elige
   **"Create a new branch… and start a pull request"**.
4. En el Pull Request espera el check verde ✅ (comprueba que la web se construye bien) y pulsa **Merge**.
5. En 1–2 minutos el cambio está online.

> Si el cambio es urgente y pequeño, puedes elegir "Commit directly to the main branch": se publica igual,
> pero sin la comprobación previa.

### ⚠️ Si cambias un texto en español, revisa el inglés

La versión inglesa se genera reemplazando frases exactas. Si cambias una frase en `src/index.html`,
busca esa misma frase en `scripts/traducir.py` y actualízala junto con su traducción:

```python
('Preinscribirme ahora', 'Sign me up now'),
#  ↑ texto en español       ↑ texto en inglés
```

Si te olvidas, la web en inglés mostrará esa frase en español (no se rompe nada). En el registro de
Actions aparece como `NO ENCONTRADO:` para que sea fácil detectarlo.

### Cambios típicos

| Quiero cambiar… | Dónde |
|---|---|
| Precios de The Game, clases o sala | `src/index.html` (busca el precio actual, p. ej. `105`) |
| Fechas de la campaña / edición | `src/index.html` (busca la fecha) |
| Una ficha de la Guía BCN | `scripts/guia-datos.py` y luego `npm run guia` (ver sección 3) |
| Una imagen o vídeo | Sube el archivo a `assets/` con el **mismo nombre** para reemplazarlo |
| Número de WhatsApp | `src/index.html`, busca `const TEL` (todos los botones lo usan) y los textos con `634 630 682` |
| Enlace del formulario | `src/index.html`, busca `forms.gle` |

---

## 3. Trabajar en tu ordenador (cambios grandes)

Necesitas una vez: [Git](https://git-scm.com), [Node.js](https://nodejs.org) (versión LTS) y Python 3
(en Mac viene con `xcode-select --install`).

```bash
git clone https://github.com/jagustinmendy-eng/golpecreator-web.git
cd golpecreator-web
npm install            # solo la primera vez
```

Ver la web en tu ordenador antes de publicar:

```bash
npm run preview        # construye y abre un servidor en http://localhost:8000
```

Otros comandos:

```bash
npm run build          # solo construye _site/ (lo mismo que hace GitHub al publicar)
npm run guia           # vuelca las fichas de scripts/guia-datos.py dentro de src/index.html
```

---

## 4. Cómo usamos Git

**Ramas**
- `main` = lo que está online. Todo lo que entra en `main` se publica.
- Para cada cambio, crea una rama con un nombre claro: `precios-2027`, `campana-verano`, `arreglo-menu-movil`.

**Flujo**
```bash
git switch main && git pull               # partir de lo último
git switch -c precios-2027                # rama nueva
# …editas, compruebas con npm run preview…
git add -A
git commit -m "Actualizar precios de The Game para 2027"
git push -u origin precios-2027
```
Luego en GitHub abre el **Pull Request**, espera el ✅ y haz **Merge**. Después puedes borrar la rama.

**Mensajes de commit**: en español, en infinitivo, diciendo *qué* cambia. Una idea por commit.
- ✅ `Cambiar precio mensual de The Game a 110 €`
- ✅ `Guía BCN: añadir Sala Apolo`
- ❌ `cambios`, `fix`, `update index.html`

**Deshacer un cambio publicado**: en GitHub, abre el Pull Request ya fusionado y pulsa **Revert**.
Se crea un PR que deshace el cambio; fusiónalo y la web vuelve a como estaba.
Desde terminal: `git revert <id-del-commit>` y `git push`.

**Marcar versiones importantes** (opcional): al lanzar una campaña, crea una *Release* en GitHub
(p. ej. `v2027-navidad`) para tener un punto fácil de volver a mirar.

---

## 5. Reglas de la web que conviene recordar

- No publicar la dirección exacta: solo "Poblenou, Barcelona"; la ubicación se da por WhatsApp.
- Tipografías de marca: Cheese Pizza (titulares) y Raw Notice (a mano). No tienen tildes, ñ ni ¿¡:
  en textos con Raw Notice mejor evitarlas.
- Las clases van por WhatsApp directo; The Game va por preinscripción (formulario).
- Guía BCN: cada ficha lleva aforo (salas), precio y contacto; si no hay dato, "No publicado".

## 6. Si algo falla

- **La web no cambia tras el merge**: mira la pestaña **Actions**. Si hay ❌, abre el error;
  la web sigue mostrando la versión anterior, así que no hay prisa.
- **Error "falta Tailwind"**: ejecuta `npm install`.
- **El dominio no carga**: Settings → Pages debe tener *Source: GitHub Actions* y *Custom domain:
  golpecreator.es* con *Enforce HTTPS* marcado. El DNS está en DonDominio.
