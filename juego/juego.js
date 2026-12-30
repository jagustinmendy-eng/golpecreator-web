(() => {
  // src/config.js
  var COLOR = {
    tinta: "#08160f",
    noche: "#10291d",
    verde: "#163a29",
    verde2: "#1d4a34",
    hoja: "#2f8a63",
    petroleo: "#175550",
    mostaza: "#e3a62b",
    sol: "#ffc627",
    ocre: "#a8741a",
    rojo: "#d3302a",
    granate: "#9e1f1a",
    naranja: "#ff5a26",
    crema: "#efe8d6",
    arena: "#c9bfa3",
    blanco: "#fffaf0",
    gris: "#55675b"
  };
  var VISTA = { ladoMinimo: 180, dtMaximo: 0.05 };
  var RESULTADOS = { espera: 1, calma: 0.4, tope: 4 };
  var CIERRE = { margen: 0.05, gracia: 0.04, aguanta: 1.1, pronto: 0.12, tarde: 0.3, clavado: 0.08, puntosRuido: 10, maxRuidos: 80, puntos: { clavado: 1e3, bien: 500 } };
  var SALTO = 1.5;
  var VENTANAS = { perfecto: 0.055, bien: 0.125 };
  var MEDIDOR = { inicio: 50, perfecto: 1.7, bien: 0.9, fallo: -4.5, vacio: -1, golpe: 85, finGolpe: 60 };
  var PUNTOS = { perfecto: 100, bien: 50, comboPorMultiplicador: 10, multiplicadorMaximo: 4 };
  var NIVELES = [
    { id: "facil", nombre: "Fácil", texto: "Un golpe cada tanto. Para empezar.", separacion: 4, minimo: 0.4, extras: false, bajada: 1.9, puedeFallar: false, castigo: 0.5 },
    { id: "normal", nombre: "Normal", texto: "Sigues el pulso de la banda.", separacion: 2, minimo: 0.23, extras: false, bajada: 1.7, puedeFallar: true, castigo: 0.8 },
    { id: "dificil", nombre: "Difícil", texto: "Tocas todas las notas.", separacion: 1, minimo: 0.1, extras: true, bajada: 1.4, puedeFallar: true, castigo: 1 }
  ];
  var RETO = { aciertoMinimo: 0.55, showMinimo: 0.3 };
  var ESTRELLAS = [0.5, 0.75, 0.92];
  var AUDIO = { horizonte: 0.25, cuenta: 4, volumen: { pista: 0.8, efectos: 0.8, metronomo: 0.5 } };
  var ANDAR = { velocidad: 92, salto: 165, gravedad: 480, separacionBanda: 30, alcance: 34 };
  var WEB = "https://golpecreator.es";
  var CARRILES = [
    { tecla: "A", color: "mostaza", hex: "#ffc627" },
    { tecla: "S", color: "crema", hex: "#fffaf0" },
    { tecla: "D", color: "naranja", hex: "#ff5a26" }
  ];

  // src/recursos/atlas.png
  var atlas_default = "data:image/png;base64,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";

  // src/recursos/atlas.json
  var atlas_default2 = { logo: [0, 0, 150, 101], "bateria-toca0": [151, 0, 56, 62], "bateria-toca1": [208, 0, 56, 62], "bateria-anda0": [265, 0, 56, 62], "bateria-anda1": [322, 0, 56, 62], "bateria-anda2": [379, 0, 56, 62], "bateria-anda3": [436, 0, 56, 62], "bateria-quieto": [0, 102, 56, 62], "bajo-toca0": [57, 102, 56, 62], "bajo-toca1": [114, 102, 56, 62], "bajo-anda0": [171, 102, 56, 62], "bajo-anda1": [228, 102, 56, 62], "bajo-anda2": [285, 102, 56, 62], "bajo-anda3": [342, 102, 56, 62], "bajo-quieto": [399, 102, 56, 62], "guitarra-toca0": [456, 102, 56, 62], "guitarra-toca1": [0, 165, 56, 62], "guitarra-anda0": [57, 165, 56, 62], "guitarra-anda1": [114, 165, 56, 62], "guitarra-anda2": [171, 165, 56, 62], "guitarra-anda3": [228, 165, 56, 62], "guitarra-quieto": [285, 165, 56, 62], "teclado-toca0": [342, 165, 56, 62], "teclado-toca1": [399, 165, 56, 62], "teclado-anda0": [456, 165, 56, 62], "teclado-anda1": [0, 228, 56, 62], "teclado-anda2": [57, 228, 56, 62], "teclado-anda3": [114, 228, 56, 62], "teclado-quieto": [171, 228, 56, 62], "telon-salto": [228, 228, 84, 62], mural: [313, 228, 108, 60], salta: [422, 228, 84, 56], "logo-mini": [0, 291, 76, 51], neon: [77, 291, 64, 47], corro: [142, 291, 84, 46], sol: [227, 291, 46, 44], publico00: [274, 291, 30, 34], publico01: [305, 291, 30, 34], publico10: [336, 291, 30, 34], publico11: [367, 291, 30, 34], publico20: [398, 291, 30, 34], publico21: [429, 291, 30, 34], "nota-mostaza": [460, 291, 19, 19], "nota-crema": [480, 291, 19, 19], "nota-naranja": [0, 343, 19, 19], "nota-verde": [20, 343, 19, 19], "nota-rojo": [40, 343, 19, 19], "mini-mostaza": [60, 343, 13, 13], "mini-crema": [74, 343, 13, 13], "mini-naranja": [88, 343, 13, 13], "mini-verde": [102, 343, 13, 13], "mini-rojo": [116, 343, 13, 13] };

  // src/recursos/PressStart2P.woff2
  var PressStart2P_default = "data:font/woff2;base64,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";

  // src/render/vista.js
  var quieto = matchMedia("(prefers-reduced-motion: reduce)");
  var nuevoLienzo = (w, h) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const g = c.getContext("2d");
    g.imageSmoothingEnabled = false;
    return [c, g];
  };
  var azar = (s) => () => ((s = Math.imul(s ^ s >>> 15, 2246822519) + 2654435769 | 0) >>> 0) / 2 ** 32;
  var Vista = class {
    constructor(canvas2) {
      this.canvas = canvas2;
      this.g = canvas2.getContext("2d", { alpha: false });
      this.particulas = [];
      this.fuerza = 0;
      this.destello = 0;
      this.medir();
    }
    async cargar() {
      this.hoja = new Image();
      this.hoja.src = atlas_default;
      await this.hoja.decode();
      const f = new FontFace("Pixel", `url(${PressStart2P_default})`);
      document.fonts.add(await f.load());
    }
    medir() {
      const dpr = window.devicePixelRatio || 1, pw = Math.max(1, Math.round(innerWidth * dpr)), ph = Math.max(1, Math.round(innerHeight * dpr));
      const e = Math.max(1, Math.floor(Math.min(pw, ph) / VISTA.ladoMinimo)), W = Math.ceil(pw / e), H = Math.ceil(ph / e);
      if (W === this.W && H === this.H && e === this.e && dpr === this.dpr) return;
      Object.assign(this, { e, dpr, W, H, vertical: H > W * 1.05 });
      this.canvas.width = W;
      this.canvas.height = H;
      this.canvas.style.width = `${W * e / dpr}px`;
      this.canvas.style.height = `${H * e / dpr}px`;
      this.g.imageSmoothingEnabled = false;
    }
    aLogico(x, y) {
      return { x: x * this.dpr / this.e, y: y * this.dpr / this.e };
    }
    /** Dibuja un recorte del atlas. ancla: 'pie' = centro abajo, 'centro', o esquina. */
    img(n, x, y, { voltea = false, ancla = "pie", alfa = 1, g = this.g } = {}) {
      const [sx, sy, w, h] = atlas_default2[n];
      if (ancla === "pie") {
        x -= w / 2;
        y -= h;
      } else if (ancla === "centro") {
        x -= w / 2;
        y -= h / 2;
      }
      x = Math.round(x);
      y = Math.round(y);
      g.globalAlpha = alfa;
      if (voltea) {
        g.save();
        g.translate(x + w, y);
        g.scale(-1, 1);
        g.drawImage(this.hoja, sx, sy, w, h, 0, 0, w, h);
        g.restore();
      } else g.drawImage(this.hoja, sx, sy, w, h, x, y, w, h);
      g.globalAlpha = 1;
    }
    tam(n) {
      return atlas_default2[n].slice(2);
    }
    chispas(x, y, colores, n = 7, v = 60) {
      if (this.particulas.length > 160) return;
      for (let i = 0; i < n; i++) {
        const a = -Math.PI * Math.random();
        this.particulas.push({ x, y, vx: Math.cos(a) * v * (0.4 + Math.random()), vy: Math.sin(a) * v * (0.5 + Math.random()), t: 0.25 + Math.random() * 0.3, c: colores[i % colores.length], s: 1 + (Math.random() * 2 | 0) });
      }
    }
    temblar(f) {
      if (!quieto.matches) this.fuerza = Math.max(this.fuerza, f);
    }
    efectos(dt) {
      const g = this.g;
      this.particulas = this.particulas.filter((p) => (p.t -= dt) > 0);
      for (const p of this.particulas) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 160 * dt;
        g.fillStyle = p.c;
        g.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s);
      }
      if (this.destello > 0) {
        if (!quieto.matches) {
          g.globalAlpha = Math.min(0.35, this.destello);
          g.fillStyle = COLOR.sol;
          g.fillRect(0, 0, this.W, this.H);
          g.globalAlpha = 1;
        }
        this.destello -= dt * 1.4;
      }
      this.fuerza = Math.max(0, this.fuerza - dt * 14);
    }
  };

  // src/render/ui.js
  var UI = class {
    constructor(vista2) {
      this.v = vista2;
      this.botones = [];
      this.foco = 0;
      this.teclado = false;
    }
    empezar() {
      this.previos = this.botones;
      this.botones = [];
    }
    reiniciar() {
      this.foco = 0;
      this.botones = [];
    }
    texto(s, x, y, color = COLOR.crema, { a = "izq", sombra = COLOR.tinta, t = 1 } = {}) {
      const g = this.v.g;
      g.font = `${8 * t}px Pixel`;
      g.textBaseline = "top";
      const w = s.length * 8 * t;
      x = Math.round(a === "centro" ? x - w / 2 : a === "der" ? x - w : x);
      y = Math.round(y);
      if (sombra) {
        g.fillStyle = sombra;
        g.fillText(s, x + t, y + t);
      }
      g.fillStyle = color;
      g.fillText(s, x, y);
      return w;
    }
    pastilla(s, cx, y) {
      const g = this.v.g, a = g.globalAlpha;
      g.globalAlpha = a * 0.75;
      g.fillStyle = COLOR.tinta;
      g.fillRect(Math.round(cx - s.length * 4 - 6), y - 4, s.length * 8 + 12, 15);
      g.globalAlpha = a;
      this.texto(s, cx, y, COLOR.crema, { a: "centro" });
    }
    partir(s, ancho) {
      const n = Math.max(6, Math.floor(ancho / 8)), r = [];
      let l = "";
      for (const p of s.split(" ")) {
        if (l && (l + " " + p).length > n) {
          r.push(l);
          l = p;
        } else l = l ? l + " " + p : p;
      }
      if (l) r.push(l);
      return r;
    }
    parrafo(s, x, y, ancho, color, op = {}) {
      const l = this.partir(s, ancho);
      l.forEach((t, i) => this.texto(t, x, y + i * 12, color, op));
      return l.length * 12;
    }
    caja(x, y, w, h, fondo = COLOR.noche, borde = COLOR.crema) {
      const g = this.v.g, r = (c, a, b, d, e) => {
        g.fillStyle = c;
        g.fillRect(Math.round(a), Math.round(b), Math.round(d), Math.round(e));
      };
      r(COLOR.tinta, x + 1, y - 1, w - 2, h + 2);
      r(COLOR.tinta, x - 1, y + 1, w + 2, h - 2);
      r(borde, x + 1, y, w - 2, h);
      r(borde, x, y + 1, w, h - 2);
      r(fondo, x + 2, y + 2, w - 4, h - 4);
    }
    boton(txt, x, y, w, accion, { h = 22, tipo = "normal", activo = true, elegido = false, foco = true, repite = false, mantiene = false, dibuja: dibuja2 = null } = {}) {
      x = Math.round(x);
      y = Math.round(y);
      const i = foco ? this.botones.filter((b) => b.foco).length : -1, enFoco = foco && this.teclado && i === this.foco;
      const c = !activo ? [COLOR.verde, COLOR.gris, COLOR.gris] : tipo === "rojo" ? [COLOR.rojo, COLOR.crema, COLOR.blanco] : elegido ? [COLOR.sol, COLOR.crema, COLOR.noche] : [COLOR.verde2, COLOR.crema, COLOR.crema];
      this.caja(x, y, w, h, c[0], enFoco ? COLOR.sol : c[1]);
      if (enFoco) this.v.img("mini-mostaza", x - 2, y + h / 2, { ancla: "centro" });
      if (dibuja2) dibuja2(x, y, w, h);
      else this.texto(txt, x + w / 2, y + h / 2 - 4, c[2], { a: "centro", sombra: elegido ? null : COLOR.tinta });
      this.botones.push({ x, y, w, h, accion: activo ? accion : null, foco, repite, mantiene });
    }
    puntero(p) {
      this.teclado = false;
      for (const b of [...this.botones].reverse()) if (p.x >= b.x - 2 && p.x <= b.x + b.w + 2 && p.y >= b.y - 2 && p.y <= b.y + b.h + 2) {
        b.accion?.();
        return b;
      }
      return null;
    }
    /** Devuelve true si la tecla movió el foco o pulsó un botón. */
    tecla(nav) {
      const l = this.botones.filter((b) => b.foco);
      if (!l.length) return false;
      this.foco = Math.min(this.foco, l.length - 1);
      if (nav === "ok") {
        this.teclado = true;
        l[this.foco].accion?.();
        return true;
      }
      if (!["arriba", "abajo", "izq", "der"].includes(nav)) return false;
      if (!this.teclado) {
        this.teclado = true;
        return true;
      }
      const a = l[this.foco], cx = (b) => b.x + b.w / 2, cy = (b) => b.y + b.h / 2;
      let mejor = null, min = 1e9;
      l.forEach((b, i) => {
        if (b === a) return;
        const dx = cx(b) - cx(a), dy = cy(b) - cy(a), ok = { arriba: dy < -6, abajo: dy > 6, izq: dx < -6 && Math.abs(dy) < 14, der: dx > 6 && Math.abs(dy) < 14 }[nav];
        if (!ok) return;
        const d = nav === "arriba" || nav === "abajo" ? Math.abs(dy) * 3 + Math.abs(dx) : Math.abs(dx) + Math.abs(dy) * 3;
        if (d < min) {
          min = d;
          mejor = i;
        }
      });
      if (mejor !== null) this.foco = mejor;
      return true;
    }
  };

  // src/audio/sintesis.js
  var SR = 44100;
  var TAU = Math.PI * 2;
  var ruido = () => Math.random() * 2 - 1;
  var crear = (s) => new Float32Array(Math.max(1, Math.round(s * SR)));
  var normal = (d, pico) => {
    let m = 1e-6;
    for (const v of d) m = Math.max(m, Math.abs(v));
    for (let i = 0; i < d.length; i++) d[i] *= pico / m;
    return d;
  };
  var bajos = (fc) => {
    const a = 1 - Math.exp(-TAU * fc / SR);
    let y = 0;
    return (x) => y += a * (x - y);
  };
  var altos = (fc) => {
    const l = bajos(fc);
    return (x) => x - l(x);
  };
  var metal = (seg, c, mult, corte, brillo) => {
    const F = [2051, 3079, 3691, 4127, 5333, 6217].map((f) => f * mult), d = crear(seg), h1 = altos(corte), h2 = altos(corte), fs = F.map(() => Math.random());
    for (let i = 0; i < d.length; i++) {
      const t = i / SR;
      let m = 0;
      F.forEach((f, k) => {
        m += (fs[k] = (fs[k] + f / SR) % 1) < 0.5 ? 1 : -1;
      });
      d[i] = h2(h1(m / 6 * (1 - brillo) + ruido() * brillo)) * Math.exp(-t / c) * Math.min(1, (seg - t) / 0.05);
    }
    return d;
  };
  var pitido = (f, seg, c, pico = 0.5, f2 = f) => {
    const d = crear(seg);
    let p = 0;
    for (let i = 0; i < d.length; i++) {
      const t = i / SR;
      p += (t < seg / 2 ? f : f2) / SR;
      d[i] = (p % 1 < 0.5 ? 1 : -1) * Math.exp(-t / c) * Math.min(1, (seg - t) / 0.01);
    }
    return normal(d, pico);
  };
  var GOLPES = {
    crash: () => normal(metal(2.2, 0.55, 0.83, 3800, 0.65), 0.5),
    baqueta: () => pitido(1900, 0.05, 0.012, 0.5),
    clic: () => pitido(1250, 0.04, 0.012, 0.4),
    clicFuerte: () => pitido(1850, 0.05, 0.014, 0.5),
    apagado: () => {
      const d = crear(0.07), l = bajos(700);
      for (let i = 0; i < d.length; i++) d[i] = l(ruido()) * Math.exp(-i / SR / 0.02);
      return normal(d, 0.35);
    },
    menu: () => pitido(520, 0.06, 0.03, 0.25, 780),
    ok: () => pitido(660, 0.12, 0.06, 0.3, 990),
    pua: () => pitido(990, 0.16, 0.07, 0.28, 1480),
    salto: () => pitido(330, 0.1, 0.06, 0.2, 495),
    voz: () => pitido(240, 0.035, 0.02, 0.12),
    canon: () => {
      const n = 1.6, d = crear(n), l = bajos(420);
      let f = 0;
      for (let i = 0; i < d.length; i++) {
        const t = i / SR;
        f += (34 + 70 * Math.exp(-t / 0.06)) / SR;
        d[i] = (Math.sin(2 * Math.PI * f) * Math.exp(-t / 0.4) + 1.6 * l(ruido()) * Math.exp(-t / 0.3)) * Math.min(1, (n - t) / 0.2);
      }
      return normal(d, 0.6);
    },
    publico: () => {
      const n = 2.6, d = crear(n), h = altos(500), l = bajos(2600);
      let m = 0;
      for (let i = 0; i < d.length; i++) {
        const t = i / SR;
        m += (ruido() - m) * 8e-4;
        d[i] = l(h(ruido())) * (0.6 + 14 * Math.abs(m)) * Math.min(1, t / 0.25) * Math.min(1, (n - t) / 1.4);
      }
      return normal(d, 0.5);
    }
  };
  var memoria = /* @__PURE__ */ new Map();
  function sonido(son) {
    if (!memoria.has(son)) memoria.set(son, GOLPES[son]());
    return memoria.get(son);
  }

  // src/recursos/musica/glories-guitarra.mp3
  var glories_guitarra_default = "./musica/glories-guitarra-JWG5AYOC.mp3";

  // src/recursos/musica/glories-bajo.mp3
  var glories_bajo_default = "./musica/glories-bajo-JFM6BMSY.mp3";

  // src/recursos/musica/glories-bateria.mp3
  var glories_bateria_default = "./musica/glories-bateria-IUU7AJMV.mp3";

  // src/recursos/musica/glories-teclado.mp3
  var glories_teclado_default = "./musica/glories-teclado-4K7MCGKS.mp3";

  // src/recursos/musica/cable-guitarra.mp3
  var cable_guitarra_default = "./musica/cable-guitarra-SP5627DE.mp3";

  // src/recursos/musica/cable-bajo.mp3
  var cable_bajo_default = "./musica/cable-bajo-2HKQFXBO.mp3";

  // src/recursos/musica/cable-bateria.mp3
  var cable_bateria_default = "./musica/cable-bateria-AWHENRRX.mp3";

  // src/recursos/musica/cable-teclado.mp3
  var cable_teclado_default = "./musica/cable-teclado-HRQBRN5I.mp3";

  // src/recursos/musica/amplis-guitarra.mp3
  var amplis_guitarra_default = "./musica/amplis-guitarra-AAA5MAYH.mp3";

  // src/recursos/musica/amplis-bajo.mp3
  var amplis_bajo_default = "./musica/amplis-bajo-ZPLKETB5.mp3";

  // src/recursos/musica/amplis-bateria.mp3
  var amplis_bateria_default = "./musica/amplis-bateria-6S3FBYRW.mp3";

  // src/recursos/musica/amplis-teclado.mp3
  var amplis_teclado_default = "./musica/amplis-teclado-3EDN6T2Z.mp3";

  // src/recursos/musica/ultima-guitarra.mp3
  var ultima_guitarra_default = "./musica/ultima-guitarra-F762XGXU.mp3";

  // src/recursos/musica/ultima-bajo.mp3
  var ultima_bajo_default = "./musica/ultima-bajo-HPZ3ZWL4.mp3";

  // src/recursos/musica/ultima-bateria.mp3
  var ultima_bateria_default = "./musica/ultima-bateria-UGDDOLLQ.mp3";

  // src/recursos/musica/ultima-teclado.mp3
  var ultima_teclado_default = "./musica/ultima-teclado-LSVQMLL5.mp3";

  // src/recursos/musica/indice.js
  var PISTAS = {
    glories: { guitarra: glories_guitarra_default, bajo: glories_bajo_default, bateria: glories_bateria_default, teclado: glories_teclado_default },
    cable: { guitarra: cable_guitarra_default, bajo: cable_bajo_default, bateria: cable_bateria_default, teclado: cable_teclado_default },
    amplis: { guitarra: amplis_guitarra_default, bajo: amplis_bajo_default, bateria: amplis_bateria_default, teclado: amplis_teclado_default },
    ultima: { guitarra: ultima_guitarra_default, bajo: ultima_bajo_default, bateria: ultima_bateria_default, teclado: ultima_teclado_default }
  };

  // src/audio/motor.js
  var MEZCLA = { bateria: 1.25, bajo: 1.25, guitarra: 1.25, teclado: 1.1 };
  var TUYO = 1.6;
  var CAPAS = Object.keys(MEZCLA);
  var bytes = async (url) => url.startsWith("data:") ? Uint8Array.from(atob(url.slice(url.indexOf(",") + 1)), (c) => c.charCodeAt(0)).buffer : fetch(url).then((r) => {
    if (!r.ok) throw new Error(`Falta ${url}`);
    return r.arrayBuffer();
  });
  var silencio = () => {
    const n = 4e3, b = new Uint8Array(44 + n).fill(128), d = new DataView(b.buffer), s = (o, t) => [...t].forEach((c, i) => {
      b[o + i] = c.charCodeAt(0);
    });
    s(0, "RIFF");
    d.setUint32(4, 36 + n, true);
    s(8, "WAVEfmt ");
    d.setUint32(16, 16, true);
    d.setUint16(20, 1, true);
    d.setUint16(22, 1, true);
    d.setUint32(24, 8e3, true);
    d.setUint32(28, 8e3, true);
    d.setUint16(32, 1, true);
    d.setUint16(34, 8, true);
    s(36, "data");
    d.setUint32(40, n, true);
    return `data:audio/wav;base64,${btoa(String.fromCharCode(...b))}`;
  };
  var Motor = class {
    constructor(ajustes) {
      this.ajustes = ajustes;
      this.ctx = null;
      this.buffers = /* @__PURE__ */ new Map();
      this.pistas = /* @__PURE__ */ new Map();
      this.vivos = /* @__PURE__ */ new Set();
      this.sec = null;
    }
    /** Solo desde un gesto del usuario: los navegadores no dejan sonar antes. */
    despertar() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        try {
          if (navigator.audioSession) navigator.audioSession.type = "playback";
        } catch {
        }
        const c = this.ctx = new AC({ latencyHint: "interactive" }), g = () => c.createGain();
        const lim = c.createDynamicsCompressor();
        lim.threshold.value = -12;
        lim.ratio.value = 5;
        lim.connect(c.destination);
        this.vol = { pista: g(), efectos: g(), metronomo: g() };
        for (const v of Object.values(this.vol)) v.connect(lim);
        this.capa = {};
        for (const i of CAPAS) {
          this.capa[i] = g();
          this.capa[i].gain.value = MEZCLA[i];
          this.capa[i].connect(this.vol.pista);
        }
        this.tu = g();
        this.tu.gain.value = 1;
        this.tu.connect(this.vol.pista);
        this.volumenes();
      }
      if (this.ctx.state !== "running" && !this.enPausa) this.ctx.resume().catch(() => {
      });
      if (!this.mudo) {
        const a = this.mudo = document.createElement("audio");
        a.loop = true;
        a.setAttribute("playsinline", "");
        a.src = silencio();
      }
      if (this.mudo.paused) this.mudo.play().catch(() => {
      });
    }
    /** Al esconder la página se calla todo, también el silencio (si no, saldría un reproductor en la pantalla de bloqueo). */
    dormir() {
      this.mudo?.pause();
      this.ctx?.suspend();
    }
    /** true si ya hubo un gesto y aun así el navegador no deja sonar. */
    get callado() {
      return !!this.ctx && !this.enPausa && this.ctx.state !== "running";
    }
    volumenes() {
      if (this.vol) for (const k in this.vol) this.vol[k].gain.value = this.ajustes[k];
    }
    get ahora() {
      return this.ctx ? this.ctx.currentTime : 0;
    }
    /** Lo que tarda en oírse un sonido desde que se pide, según el navegador. */
    get latencia() {
      return this.ctx ? Math.min(0.3, this.ctx.outputLatency || this.ctx.baseLatency || 0) : 0;
    }
    #buffer(k) {
      let b = this.buffers.get(k);
      if (!b) {
        const d = sonido(k);
        b = this.ctx.createBuffer(1, d.length, SR);
        b.getChannelData(0).set(d);
        this.buffers.set(k, b);
      }
      return b;
    }
    #lanzar(e, cuando, destino, vol = 1) {
      const s = this.ctx.createBufferSource(), g = this.ctx.createGain();
      s.buffer = this.#buffer(e.son);
      g.gain.value = vol * (e.vol ?? 1);
      s.connect(g).connect(destino);
      s.start(Math.max(cuando, this.ctx.currentTime));
      s.onended = () => {
        this.vivos.delete(s);
        g.disconnect();
      };
      this.vivos.add(s);
      return s;
    }
    efecto(son, vol = 1) {
      if (this.ctx) this.#lanzar({ son }, 0, this.vol.efectos, vol);
    }
    /** Tu instrumento: acertar lo abre, fallar lo calla hasta el siguiente acierto. */
    abrir(si = true, vol = 1, suave = 0) {
      if (!this.ctx) return;
      const g = this.tu.gain, t = this.ctx.currentTime;
      g.cancelScheduledValues(t);
      g.setTargetAtTime(si ? TUYO * vol : 0.03, t, suave || (si ? 4e-3 : 0.02));
    }
    /** Baja y descodifica los instrumentos de un tema. Guarda los dos últimos, que en el móvil la memoria cuenta. */
    async preparar(id) {
      if (!this.ctx) return;
      let p = this.pistas.get(id);
      this.pistas.delete(id);
      if (!p) p = Promise.all(Object.entries(PISTAS[id]).map(async ([inst, url]) => {
        const b = await this.ctx.decodeAudioData(await bytes(url)), d = b.getChannelData(0);
        let cero = 0, max = 0;
        for (let i = 0; i < b.sampleRate * 0.3; i++) if (Math.abs(d[i]) > max) {
          max = Math.abs(d[i]);
          cero = i;
        }
        return [inst, { b, cero: cero / b.sampleRate - 0.05 }];
      })).then(Object.fromEntries);
      this.pistas.set(id, p);
      while (this.pistas.size > 2) this.pistas.delete(this.pistas.keys().next().value);
      try {
        return await p;
      } catch (e) {
        this.pistas.delete(id);
        throw e;
      }
    }
    #tramo(e, cuando, destino, vol) {
      const p = this.sec.pistas[e.inst], tarde = Math.max(0, this.ctx.currentTime - cuando);
      if (tarde > e.seg) return;
      const s = this.ctx.createBufferSource(), g = this.ctx.createGain();
      s.buffer = p.b;
      g.gain.value = vol;
      s.connect(g).connect(destino);
      s.start(cuando + tarde, p.cero + e.desde + tarde, e.seg - tarde);
      s.onended = () => {
        this.vivos.delete(s);
        g.disconnect();
      };
      this.vivos.add(s);
    }
    /** Un trozo de tu instrumento en un instante dado: un acento del final o el golpe de cierre. Solo suena uno a la vez: cada uno corta al anterior. */
    suelto(desde, seg, cuando, vol = 1, tarde = 0) {
      const p = this.sec?.pistas?.[this.sec.jugador];
      if (!p) return;
      const t = Math.max(this.ctx.currentTime, cuando);
      this.cortarSuelto(t);
      const s = this.ctx.createBufferSource(), g = this.ctx.createGain();
      s.buffer = p.b;
      g.gain.setValueAtTime(vol * TUYO, t);
      g.gain.setTargetAtTime(0, t + seg - tarde - 0.12, 0.03);
      s.connect(g).connect(this.vol.pista);
      s.start(t, p.cero + desde + tarde, seg - tarde);
      s.onended = () => {
        this.vivos.delete(s);
        g.disconnect();
      };
      this.vivos.add(s);
      this.ultimoSuelto = { s, g };
    }
    cortarSuelto(t = this.ahora) {
      const x = this.ultimoSuelto;
      if (!x) return;
      this.ultimoSuelto = null;
      x.g.gain.cancelScheduledValues(t);
      x.g.gain.setTargetAtTime(0, t, 0.012);
      try {
        x.s.stop(t + 0.08);
      } catch {
      }
    }
    /** Instante del reloj de audio para un segundo de la canción. */
    instante(t) {
      return this.sec ? this.sec.t0 + t : 0;
    }
    /** Arranca una partitura. `suena(evento)` da el volumen de cada tramo (0 = no entra). */
    reproducir({ eventos, dur, pulso, jugador }, { bucle = false, cuenta = 0, suena = () => 1, metronomo = false, pistas = null } = {}) {
      this.parar();
      if (!this.ctx) return;
      this.tu.gain.cancelScheduledValues(0);
      this.tu.gain.value = TUYO;
      this.sec = { eventos: pistas ? eventos.filter((e) => e.pista) : [], jugador, pistas, dur, pulso, bucle, suena, metronomo, i: 0, vuelta: 0, pulsoN: -cuenta, t0: this.ctx.currentTime + 0.12 + cuenta * pulso };
      this.planificar();
    }
    planificar() {
      const s = this.sec;
      if (!s || !this.ctx) return;
      const tope = this.ctx.currentTime + AUDIO.horizonte;
      for (; ; ) {
        if (s.i >= s.eventos.length) {
          if (!s.bucle || !s.i) break;
          s.i = 0;
          s.vuelta++;
        }
        const e = s.eventos[s.i], t = s.t0 + s.vuelta * s.dur + e.t;
        if (t > tope) break;
        s.i++;
        const v = s.suena(e);
        if (v) this.#tramo(e, t, e.inst === s.jugador ? this.tu : this.capa[e.inst], v);
      }
      while (s.t0 + s.pulsoN * s.pulso < tope && (s.bucle || s.pulsoN * s.pulso < s.dur)) {
        const t = s.t0 + s.pulsoN * s.pulso;
        if (s.pulsoN < 0) this.#lanzar({ son: "baqueta" }, t, this.vol.efectos);
        else if (s.metronomo && this.ajustes.metronomo > 0) this.#lanzar({ son: s.pulsoN % 4 ? "clic" : "clicFuerte" }, t, this.vol.metronomo);
        s.pulsoN++;
      }
    }
    /** Segundo de la canción que se está OYENDO ahora (negativo durante la cuenta). */
    get tiempo() {
      return this.sec ? this.ctx.currentTime - this.latencia - this.sec.t0 : 0;
    }
    empuje(lleno) {
      this.lleno = lleno;
      if (this.ctx) {
        for (const i of CAPAS) if (i !== "bateria") this.capa[i].gain.setTargetAtTime(MEZCLA[i] * lleno, this.ctx.currentTime, 0.2);
      }
    }
    lleno = 1;
    parar() {
      this.sec = null;
      for (const s of this.vivos) {
        try {
          s.stop();
        } catch {
        }
      }
      this.vivos.clear();
      this.ultimoSuelto = null;
    }
    async pausar() {
      this.enPausa = true;
      await this.ctx?.suspend().catch(() => {
      });
    }
    async seguir() {
      this.enPausa = false;
      await this.ctx?.resume().catch(() => {
      });
    }
  };

  // src/entrada.js
  var CARRIL = { KeyA: 0, KeyS: 1, KeyD: 2, ArrowLeft: 0, ArrowDown: 1, ArrowRight: 2, KeyJ: 0, KeyK: 1, KeyL: 2 };
  var NAV = { ArrowLeft: "izq", ArrowRight: "der", ArrowUp: "arriba", ArrowDown: "abajo", KeyA: "izq", KeyD: "der", KeyW: "arriba", KeyS: "abajo", Enter: "ok", NumpadEnter: "ok", Space: "ok", KeyE: "ok", Escape: "atras", KeyP: "atras" };
  var Entrada = class {
    constructor(canvas2, vista2, { tecla, puntero, suelta, primero }) {
      this.abajo = /* @__PURE__ */ new Set();
      this.dedos = /* @__PURE__ */ new Map();
      this.tactil = matchMedia("(pointer: coarse)").matches;
      addEventListener("keydown", (e) => {
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        const nav = NAV[e.code], carril = CARRIL[e.code];
        if (!nav && carril === void 0) return;
        e.preventDefault();
        primero();
        if (e.repeat) return;
        this.abajo.add(e.code);
        tecla({ nav, carril, codigo: e.code, ts: e.timeStamp });
      });
      addEventListener("keyup", (e) => this.abajo.delete(e.code));
      canvas2.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        window.focus();
        if (e.button > 0) return;
        this.tactil = e.pointerType === "touch";
        primero();
        const p = { ...vista2.aLogico(e.clientX, e.clientY), ts: e.timeStamp };
        this.dedos.set(e.pointerId, puntero(p));
      });
      for (const ev of ["pointerup", "pointercancel"]) addEventListener(ev, (e) => {
        if (this.dedos.has(e.pointerId)) {
          const b = this.dedos.get(e.pointerId);
          this.dedos.delete(e.pointerId);
          suelta(b);
        }
        if (ev === "pointerup") primero();
      });
      for (const ev of ["touchend", "click"]) addEventListener(ev, () => primero(), { passive: true });
      for (const ev of ["contextmenu", "touchstart", "touchmove", "gesturestart", "dblclick"]) canvas2.addEventListener(ev, (e) => e.preventDefault(), { passive: false });
      addEventListener("blur", () => this.soltarTodo());
    }
    soltarTodo() {
      this.abajo.clear();
      this.dedos.clear();
    }
    /** -1, 0 o 1 según flechas o botones táctiles mantenidos. */
    get andar() {
      const h = (...c) => c.some((k) => this.abajo.has(k)), d = [...this.dedos.values()].map((b) => b?.mantiene);
      return (h("ArrowRight", "KeyD") || d.includes("der") ? 1 : 0) - (h("ArrowLeft", "KeyA") || d.includes("izq") ? 1 : 0);
    }
  };

  // src/nucleo/maquina.js
  var TRANSICIONES = {
    menu: ["eleccion", "ciudad", "temas", "ajustes"],
    ajustes: ["menu", "paused"],
    eleccion: ["ciudad", "temas", "menu"],
    ciudad: ["countdown", "temas", "menu"],
    temas: ["countdown", "ciudad", "menu", "eleccion"],
    countdown: ["playing", "paused"],
    playing: ["paused", "results"],
    paused: ["countdown", "playing", "ajustes", "ciudad", "menu"],
    results: ["countdown", "ciudad", "final", "menu", "temas"],
    final: ["menu", "temas", "ciudad"]
  };
  var Maquina = class {
    constructor(escenas) {
      this.escenas = escenas;
      this.estado = null;
      this.escena = null;
    }
    ir(estado, datos2 = {}) {
      if (this.estado && !TRANSICIONES[this.estado].includes(estado)) throw new Error(`Transición no permitida: ${this.estado} -> ${estado}`);
      const nueva = this.escenas[estado], previo = this.estado, cambia = nueva !== this.escena;
      if (cambia) this.escena?.salir?.(estado);
      this.estado = estado;
      this.escena = nueva;
      nueva.entrar?.(datos2, previo, cambia);
    }
  };

  // src/nucleo/guardado.js
  var CLAVE = "golpe-creator-juego-v1";
  var partidaNueva = () => ({ instrumento: null, nivel: 0, banda: [], puas: [], x: null, tema: null, ensayado: false, tocado: false });
  var base = () => ({ partida: partidaNueva(), records: {}, seguidores: 0, shows: 0, ajustes: { ...AUDIO.volumen, desfase: 0 } });
  function cargar() {
    const b = base();
    try {
      const d = JSON.parse(localStorage.getItem(CLAVE));
      if (d) return { ...b, ...d, partida: { ...b.partida, ...d.partida }, ajustes: { ...b.ajustes, ...d.ajustes } };
    } catch {
    }
    return b;
  }
  function guardar(d) {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(d));
    } catch {
    }
  }

  // src/recursos/musica/temas.json
  var temas_default = { glories: { bpm: 100, secciones: { A: { compases: 8, inicio: 0.5 }, B: { compases: 4, inicio: 22.1 }, S: { compases: 8, inicio: 34.1 }, F: { compases: 1, inicio: 55.7 }, R: { compases: 2, inicio: 60.5 }, G: { compases: 2, inicio: 67.7 }, X: { compases: 5, inicio: 74.9 }, P: { compases: 2, inicio: 89.3 } }, cola: 2.38, notas: { guitarra: { A: [[0, 0, 0, 0], [6, 1.5, 0, 0], [8, 2, 0, 0], [10, 2.5, 0, 0], [14, 3.5, 0, 0], [16, 4, 0, 0], [22, 5.5, 2, 0], [24, 6, 2, 0], [26, 6.5, 2, 0], [28, 7, 1, 0], [30, 7.5, 1, 0], [32, 8, 0, 0], [38, 9.5, 0, 0], [40, 10, 0, 0], [42, 10.5, 0, 0], [46, 11.5, 0, 0], [48, 12, 1, 0], [52, 13, 1, 0], [56, 14, 1, 0], [60, 15, 1, 0], [64, 16, 0, 0], [70, 17.5, 0, 0], [72, 18, 0, 0], [74, 18.5, 0, 0], [78, 19.5, 0, 0], [80, 20, 0, 0], [86, 21.5, 2, 0], [88, 22, 2, 0], [90, 22.5, 2, 0], [92, 23, 1, 0], [94, 23.5, 1, 0], [96, 24, 0, 0], [102, 25.5, 0, 0], [104, 26, 0, 0], [106, 26.5, 0, 0], [110, 27.5, 0, 0], [112, 28, 1, 0], [116, 29, 1, 0], [120, 30, 1, 0], [124, 31, 1, 0]], B: [[0, 0, 2, 0], [6, 1.5, 1, 0], [8, 2, 1, 0], [12, 3, 2, 0], [16, 4, 1, 0], [22, 5.5, 0, 0], [24, 6, 0, 0], [32, 8, 0, 0], [36, 9, 0, 0], [38, 9.5, 1, 0], [44, 11, 2, 0], [48, 12, 2, 0]], S: [[0, 0, 1, 0], [6, 1.5, 1, 0], [8, 2, 1, 0], [10, 2.5, 0, 0], [12, 3, 0, 0], [16, 4, 0, 0], [18, 4.5, 0, 0], [20, 5, 0, 0], [24, 6, 0, 0], [32, 8, 1, 0], [36, 9, 1, 0], [38, 9.5, 2, 0], [42, 10.5, 1, 0], [44, 11, 1, 0], [48, 12, 1, 0], [52, 13, 1, 0], [56, 14, 1, 0], [60, 15, 1, 0], [64, 16, 2, 0], [68, 17, 2, 0], [72, 18, 2, 0], [74, 18.5, 1, 0], [76, 19, 1, 0], [80, 20, 0, 0], [82, 20.5, 1, 0], [84, 21, 1, 0], [86, 21.5, 1, 0], [88, 22, 0, 0], [90, 22.5, 0, 0], [92, 23, 0, 0], [94, 23.5, 0, 0], [96, 24, 2, 0], [102, 25.5, 2, 0], [104, 26, 2, 0], [106, 26.5, 2, 0], [108, 27, 1, 0], [112, 28, 1, 0], [116, 29, 1, 0], [120, 30, 2, 0]], F: [[0, 0, 0, 0]], R: [[0, 0, 2, 0], [8, 2, 1, 0], [16, 4, 0, 0], [17, 4.25, 1, 0], [18, 4.5, 2, 0], [19, 4.75, 0, 0], [20, 5, 0, 0], [21, 5.25, 1, 0], [22, 5.5, 2, 0], [23, 5.75, 0, 0], [24, 6, 0, 0], [25, 6.25, 1, 0], [26, 6.5, 2, 0], [27, 6.75, 0, 0]], G: [[0, 0, 0, 0], [8, 2, 0, 0], [16, 4, 1, 0]], X: [[0, 0, 2, 0], [8, 2, 1, 0], [16, 4, 1, 0], [24, 6, 0, 0], [32, 8, 1, 0], [33, 8.25, 2, 0], [34, 8.5, 0, 0], [35, 8.75, 0, 0], [36, 9, 1, 0], [37, 9.25, 2, 0], [38, 9.5, 0, 0], [39, 9.75, 0, 0], [40, 10, 1, 0], [41, 10.25, 2, 0], [42, 10.5, 0, 0], [43, 10.75, 0, 0], [44, 11, 1, 0], [45, 11.25, 2, 0], [46, 11.5, 0, 0], [47, 11.75, 0, 0], [48, 12, 1, 0], [49, 12.25, 0, 0], [50, 12.5, 1, 0], [51, 12.75, 0, 0], [52, 13, 1, 0], [53, 13.25, 1, 0], [54, 13.5, 2, 0], [55, 13.75, 2, 0], [56, 14, 1, 0], [57, 14.25, 0, 0], [58, 14.5, 1, 0], [59, 14.75, 0, 0], [60, 15, 1, 0], [61, 15.25, 1, 0], [62, 15.5, 2, 0], [63, 15.75, 2, 0], [64, 16, 1, 0], [65, 16.25, 0, 0], [66, 16.5, 1, 0], [67, 16.75, 0, 0], [68, 17, 1, 0], [69, 17.25, 1, 0], [70, 17.5, 2, 0], [71, 17.75, 2, 0], [72, 18, 1, 0], [73, 18.25, 0, 0], [74, 18.5, 1, 0], [75, 18.75, 0, 0]], P: [[0, 0, 0, 0]] }, bajo: { A: [[0, 0, 0, 0], [2, 0.5, 0, 0], [4, 1, 0, 0], [6, 1.5, 0, 0], [8, 2, 0, 0], [10, 2.5, 1, 0], [14, 3.5, 0, 0], [16, 4, 0, 0], [18, 4.5, 0, 0], [20, 5, 0, 0], [22, 5.5, 0, 0], [24, 6, 0, 0], [26, 6.5, 0, 0], [28, 7, 2, 0], [30, 7.5, 1, 0], [32, 8, 0, 0], [34, 8.5, 0, 0], [36, 9, 0, 0], [38, 9.5, 0, 0], [40, 10, 0, 0], [42, 10.5, 1, 0], [46, 11.5, 0, 0], [48, 12, 2, 0], [50, 12.5, 2, 0], [52, 13, 2, 0], [54, 13.5, 2, 0], [56, 14, 2, 0], [58, 14.5, 2, 0], [60, 15, 1, 0], [62, 15.5, 1, 0], [64, 16, 0, 0], [66, 16.5, 0, 0], [68, 17, 0, 0], [70, 17.5, 0, 0], [72, 18, 0, 0], [74, 18.5, 1, 0], [78, 19.5, 0, 0], [80, 20, 0, 0], [82, 20.5, 0, 0], [84, 21, 0, 0], [86, 21.5, 0, 0], [88, 22, 0, 0], [90, 22.5, 0, 0], [92, 23, 2, 0], [94, 23.5, 1, 0], [96, 24, 0, 0], [98, 24.5, 0, 0], [100, 25, 0, 0], [102, 25.5, 0, 0], [104, 26, 0, 0], [106, 26.5, 1, 0], [110, 27.5, 0, 0], [112, 28, 2, 0], [114, 28.5, 2, 0], [116, 29, 2, 0], [118, 29.5, 2, 0], [120, 30, 2, 0], [122, 30.5, 2, 0], [124, 31, 1, 0], [126, 31.5, 1, 0]], B: [[0, 0, 1, 0], [2, 0.5, 1, 0], [4, 1, 1, 0], [6, 1.5, 1, 0], [8, 2, 1, 0], [10, 2.5, 1, 0], [12, 3, 1, 0], [14, 3.5, 1, 0], [16, 4, 0, 0], [18, 4.5, 0, 0], [20, 5, 0, 0], [22, 5.5, 0, 0], [24, 6, 0, 0], [26, 6.5, 0, 0], [28, 7, 0, 0], [30, 7.5, 0, 0], [32, 8, 2, 0], [34, 8.5, 2, 0], [36, 9, 2, 0], [38, 9.5, 2, 0], [40, 10, 2, 0], [42, 10.5, 2, 0], [44, 11, 2, 0], [46, 11.5, 2, 0], [48, 12, 0, 0], [50, 12.5, 0, 0], [52, 13, 0, 0], [54, 13.5, 0, 0], [56, 14, 0, 0], [58, 14.5, 0, 0], [60, 15, 0, 0], [62, 15.5, 0, 0]], S: [[0, 0, 0, 0], [2, 0.5, 0, 0], [4, 1, 0, 0], [6, 1.5, 0, 0], [8, 2, 0, 0], [10, 2.5, 1, 0], [14, 3.5, 0, 0], [16, 4, 0, 0], [18, 4.5, 0, 0], [20, 5, 0, 0], [22, 5.5, 0, 0], [24, 6, 0, 0], [26, 6.5, 0, 0], [28, 7, 2, 0], [30, 7.5, 1, 0], [32, 8, 0, 0], [34, 8.5, 0, 0], [36, 9, 0, 0], [38, 9.5, 0, 0], [40, 10, 0, 0], [42, 10.5, 1, 0], [46, 11.5, 0, 0], [48, 12, 2, 0], [50, 12.5, 2, 0], [52, 13, 2, 0], [54, 13.5, 2, 0], [56, 14, 2, 0], [58, 14.5, 2, 0], [60, 15, 1, 0], [62, 15.5, 1, 0], [64, 16, 0, 0], [66, 16.5, 0, 0], [68, 17, 0, 0], [70, 17.5, 0, 0], [72, 18, 0, 0], [74, 18.5, 1, 0], [78, 19.5, 0, 0], [80, 20, 0, 0], [82, 20.5, 0, 0], [84, 21, 0, 0], [86, 21.5, 0, 0], [88, 22, 0, 0], [90, 22.5, 0, 0], [92, 23, 2, 0], [94, 23.5, 1, 0], [96, 24, 0, 0], [98, 24.5, 0, 0], [100, 25, 0, 0], [102, 25.5, 0, 0], [104, 26, 0, 0], [106, 26.5, 1, 0], [110, 27.5, 0, 0], [112, 28, 2, 0], [114, 28.5, 2, 0], [116, 29, 2, 0], [118, 29.5, 2, 0], [120, 30, 2, 0], [122, 30.5, 2, 0], [124, 31, 1, 0], [126, 31.5, 1, 0]], F: [[0, 0, 0, 0]], R: [[0, 0, 0, 0], [2, 0.5, 0, 0], [4, 1, 0, 0], [6, 1.5, 0, 0], [8, 2, 0, 0], [10, 2.5, 0, 0], [12, 3, 0, 0], [14, 3.5, 0, 0], [16, 4, 0, 0], [17, 4.25, 0, 0], [18, 4.5, 0, 0], [19, 4.75, 0, 0], [20, 5, 0, 0], [21, 5.25, 0, 0], [22, 5.5, 0, 0], [23, 5.75, 0, 0], [24, 6, 0, 0], [25, 6.25, 0, 0], [26, 6.5, 0, 0], [27, 6.75, 0, 0]], G: [[0, 0, 0, 0], [8, 2, 1, 0], [16, 4, 2, 0]], X: [[0, 0, 0, 0], [2, 0.5, 0, 0], [4, 1, 0, 0], [6, 1.5, 0, 0], [8, 2, 0, 0], [10, 2.5, 0, 0], [12, 3, 0, 0], [14, 3.5, 0, 0], [16, 4, 0, 0], [17, 4.25, 0, 0], [18, 4.5, 0, 0], [19, 4.75, 0, 0], [20, 5, 0, 0], [21, 5.25, 0, 0], [22, 5.5, 0, 0], [23, 5.75, 0, 0], [24, 6, 0, 0], [25, 6.25, 0, 0], [26, 6.5, 0, 0], [27, 6.75, 0, 0], [28, 7, 0, 0], [29, 7.25, 0, 0], [30, 7.5, 0, 0], [31, 7.75, 0, 0], [32, 8, 0, 0], [33, 8.25, 0, 0], [34, 8.5, 0, 0], [35, 8.75, 0, 0], [36, 9, 0, 0], [37, 9.25, 0, 0], [38, 9.5, 0, 0], [39, 9.75, 0, 0], [40, 10, 0, 0], [41, 10.25, 0, 0], [42, 10.5, 0, 0], [43, 10.75, 0, 0], [44, 11, 0, 0], [45, 11.25, 0, 0], [46, 11.5, 0, 0], [47, 11.75, 0, 0], [48, 12, 0, 0], [49, 12.25, 0, 0], [50, 12.5, 1, 0], [51, 12.75, 0, 0], [52, 13, 0, 0], [53, 13.25, 0, 0], [54, 13.5, 1, 0], [55, 13.75, 0, 0], [56, 14, 0, 0], [57, 14.25, 0, 0], [58, 14.5, 1, 0], [59, 14.75, 0, 0], [60, 15, 0, 0], [61, 15.25, 0, 0], [62, 15.5, 1, 0], [63, 15.75, 0, 0], [64, 16, 0, 0], [65, 16.25, 0, 0], [66, 16.5, 1, 0], [67, 16.75, 0, 0], [68, 17, 0, 0], [69, 17.25, 0, 0], [70, 17.5, 1, 0], [71, 17.75, 0, 0], [72, 18, 0, 0], [73, 18.25, 0, 0], [74, 18.5, 1, 0], [75, 18.75, 0, 0]], P: [[0, 0, 0, 0]] }, bateria: { A: [[0, 0, 0, 0], [0, 0, 2, 0], [2, 0.5, 0, 1], [4, 1, 0, 0], [4, 1, 1, 0], [6, 1.5, 0, 1], [8, 2, 0, 0], [8, 2, 2, 0], [10, 2.5, 0, 1], [12, 3, 0, 0], [12, 3, 1, 0], [14, 3.5, 0, 1], [16, 4, 0, 0], [16, 4, 2, 0], [18, 4.5, 0, 1], [20, 5, 0, 0], [20, 5, 1, 0], [22, 5.5, 0, 1], [24, 6, 0, 0], [24, 6, 2, 0], [26, 6.5, 2, 0], [26, 6.5, 0, 1], [28, 7, 0, 0], [28, 7, 1, 0], [30, 7.5, 0, 1], [32, 8, 0, 0], [32, 8, 2, 0], [34, 8.5, 0, 1], [36, 9, 0, 0], [36, 9, 1, 0], [38, 9.5, 0, 1], [40, 10, 0, 0], [40, 10, 2, 0], [42, 10.5, 0, 1], [44, 11, 0, 0], [44, 11, 1, 0], [46, 11.5, 0, 1], [48, 12, 0, 0], [48, 12, 2, 0], [50, 12.5, 0, 1], [52, 13, 0, 0], [52, 13, 1, 0], [54, 13.5, 0, 1], [56, 14, 0, 0], [56, 14, 2, 0], [58, 14.5, 2, 0], [58, 14.5, 0, 1], [60, 15, 0, 0], [60, 15, 1, 0], [62, 15.5, 0, 1], [64, 16, 0, 0], [64, 16, 2, 0], [66, 16.5, 0, 1], [68, 17, 0, 0], [68, 17, 1, 0], [70, 17.5, 0, 1], [72, 18, 0, 0], [72, 18, 2, 0], [74, 18.5, 0, 1], [76, 19, 0, 0], [76, 19, 1, 0], [78, 19.5, 0, 1], [80, 20, 0, 0], [80, 20, 2, 0], [82, 20.5, 0, 1], [84, 21, 0, 0], [84, 21, 1, 0], [86, 21.5, 0, 1], [88, 22, 0, 0], [88, 22, 2, 0], [90, 22.5, 2, 0], [90, 22.5, 0, 1], [92, 23, 0, 0], [92, 23, 1, 0], [94, 23.5, 0, 1], [96, 24, 0, 0], [96, 24, 2, 0], [98, 24.5, 0, 1], [100, 25, 0, 0], [100, 25, 1, 0], [102, 25.5, 0, 1], [104, 26, 0, 0], [104, 26, 2, 0], [106, 26.5, 0, 1], [108, 27, 0, 0], [108, 27, 1, 0], [110, 27.5, 0, 1], [112, 28, 0, 0], [112, 28, 2, 0], [114, 28.5, 0, 1], [116, 29, 0, 0], [116, 29, 1, 0], [118, 29.5, 0, 1], [120, 30, 1, 0], [120, 30, 2, 0], [122, 30.5, 1, 0], [124, 31, 1, 0], [124, 31, 2, 0], [124, 31, 2, 0], [126, 31.5, 1, 0], [127, 31.75, 1, 0]], B: [[0, 0, 0, 0], [0, 0, 2, 0], [2, 0.5, 0, 0], [4, 1, 0, 0], [4, 1, 1, 0], [6, 1.5, 0, 0], [6, 1.5, 2, 0], [8, 2, 0, 0], [8, 2, 2, 0], [10, 2.5, 0, 0], [12, 3, 0, 0], [12, 3, 1, 0], [14, 3.5, 0, 0], [16, 4, 0, 0], [16, 4, 2, 0], [18, 4.5, 0, 0], [20, 5, 0, 0], [20, 5, 1, 0], [22, 5.5, 0, 0], [22, 5.5, 2, 0], [24, 6, 0, 0], [24, 6, 2, 0], [26, 6.5, 0, 0], [28, 7, 0, 0], [28, 7, 1, 0], [30, 7.5, 0, 0], [32, 8, 0, 0], [32, 8, 2, 0], [34, 8.5, 0, 0], [36, 9, 0, 0], [36, 9, 1, 0], [38, 9.5, 0, 0], [38, 9.5, 2, 0], [40, 10, 0, 0], [40, 10, 2, 0], [42, 10.5, 0, 0], [44, 11, 0, 0], [44, 11, 1, 0], [46, 11.5, 0, 0], [48, 12, 0, 0], [48, 12, 2, 0], [50, 12.5, 0, 1], [52, 13, 0, 0], [52, 13, 1, 0], [54, 13.5, 0, 1], [56, 14, 1, 0], [56, 14, 2, 0], [58, 14.5, 1, 0], [60, 15, 1, 0], [60, 15, 2, 0], [60, 15, 2, 0], [62, 15.5, 1, 0], [63, 15.75, 1, 0]], S: [[0, 0, 0, 0], [0, 0, 2, 0], [2, 0.5, 0, 1], [4, 1, 0, 0], [4, 1, 1, 0], [6, 1.5, 0, 1], [8, 2, 0, 0], [8, 2, 2, 0], [10, 2.5, 0, 1], [12, 3, 0, 0], [12, 3, 1, 0], [14, 3.5, 0, 1], [16, 4, 0, 0], [16, 4, 2, 0], [18, 4.5, 0, 1], [20, 5, 0, 0], [20, 5, 1, 0], [22, 5.5, 0, 1], [24, 6, 0, 0], [24, 6, 2, 0], [26, 6.5, 2, 0], [26, 6.5, 0, 1], [28, 7, 0, 0], [28, 7, 1, 0], [30, 7.5, 0, 1], [32, 8, 0, 0], [32, 8, 2, 0], [34, 8.5, 0, 1], [36, 9, 0, 0], [36, 9, 1, 0], [38, 9.5, 0, 1], [40, 10, 0, 0], [40, 10, 2, 0], [42, 10.5, 0, 1], [44, 11, 0, 0], [44, 11, 1, 0], [46, 11.5, 0, 1], [48, 12, 0, 0], [48, 12, 2, 0], [50, 12.5, 0, 1], [52, 13, 0, 0], [52, 13, 1, 0], [54, 13.5, 0, 1], [56, 14, 0, 0], [56, 14, 2, 0], [58, 14.5, 2, 0], [58, 14.5, 0, 1], [60, 15, 0, 0], [60, 15, 1, 0], [62, 15.5, 0, 1], [64, 16, 0, 0], [64, 16, 2, 0], [66, 16.5, 0, 1], [68, 17, 0, 0], [68, 17, 1, 0], [70, 17.5, 0, 1], [72, 18, 0, 0], [72, 18, 2, 0], [74, 18.5, 0, 1], [76, 19, 0, 0], [76, 19, 1, 0], [78, 19.5, 0, 1], [80, 20, 0, 0], [80, 20, 2, 0], [82, 20.5, 0, 1], [84, 21, 0, 0], [84, 21, 1, 0], [86, 21.5, 0, 1], [88, 22, 0, 0], [88, 22, 2, 0], [90, 22.5, 2, 0], [90, 22.5, 0, 1], [92, 23, 0, 0], [92, 23, 1, 0], [94, 23.5, 0, 1], [96, 24, 0, 0], [96, 24, 2, 0], [98, 24.5, 0, 1], [100, 25, 0, 0], [100, 25, 1, 0], [102, 25.5, 0, 1], [104, 26, 0, 0], [104, 26, 2, 0], [106, 26.5, 0, 1], [108, 27, 0, 0], [108, 27, 1, 0], [110, 27.5, 0, 1], [112, 28, 0, 0], [112, 28, 2, 0], [114, 28.5, 0, 1], [116, 29, 0, 0], [116, 29, 1, 0], [118, 29.5, 0, 1], [120, 30, 1, 0], [120, 30, 2, 0], [122, 30.5, 1, 0], [124, 31, 1, 0], [124, 31, 2, 0], [124, 31, 2, 0], [126, 31.5, 1, 0], [127, 31.75, 1, 0]], F: [[0, 0, 2, 0]], R: [[0, 0, 1, 0], [0, 0, 2, 0], [2, 0.5, 1, 0], [2, 0.5, 2, 0], [4, 1, 1, 0], [4, 1, 2, 0], [6, 1.5, 1, 0], [6, 1.5, 2, 0], [8, 2, 1, 0], [8, 2, 2, 0], [10, 2.5, 1, 0], [10, 2.5, 2, 0], [11, 2.75, 1, 0], [12, 3, 1, 0], [12, 3, 2, 0], [13, 3.25, 1, 0], [14, 3.5, 1, 0], [14, 3.5, 2, 0], [15, 3.75, 1, 0], [16, 4, 1, 0], [16, 4, 2, 0], [16, 4, 2, 0], [17, 4.25, 1, 0], [18, 4.5, 1, 0], [18, 4.5, 2, 0], [18, 4.5, 2, 0], [19, 4.75, 1, 0], [20, 5, 1, 0], [20, 5, 2, 0], [20, 5, 2, 0], [21, 5.25, 1, 0], [22, 5.5, 1, 0], [22, 5.5, 2, 0], [22, 5.5, 2, 0], [23, 5.75, 1, 0], [24, 6, 1, 0], [24, 6, 2, 0], [24, 6, 2, 0], [25, 6.25, 1, 0], [26, 6.5, 1, 0], [26, 6.5, 2, 0], [26, 6.5, 2, 0], [27, 6.75, 1, 0]], G: [[0, 0, 2, 0], [8, 2, 1, 0], [8, 2, 1, 0], [16, 4, 2, 0], [16, 4, 2, 0]], X: [[0, 0, 1, 0], [0, 0, 2, 0], [2, 0.5, 1, 0], [2, 0.5, 2, 0], [4, 1, 1, 0], [4, 1, 2, 0], [6, 1.5, 1, 0], [6, 1.5, 2, 0], [8, 2, 1, 0], [8, 2, 2, 0], [10, 2.5, 1, 0], [10, 2.5, 2, 0], [11, 2.75, 1, 0], [12, 3, 1, 0], [12, 3, 2, 0], [13, 3.25, 1, 0], [14, 3.5, 1, 0], [14, 3.5, 2, 0], [15, 3.75, 1, 0], [16, 4, 1, 0], [16, 4, 2, 0], [18, 4.5, 1, 0], [18, 4.5, 2, 0], [20, 5, 1, 0], [20, 5, 2, 0], [22, 5.5, 1, 0], [22, 5.5, 2, 0], [24, 6, 1, 0], [24, 6, 2, 0], [26, 6.5, 1, 0], [26, 6.5, 2, 0], [27, 6.75, 1, 0], [28, 7, 1, 0], [28, 7, 2, 0], [29, 7.25, 1, 0], [30, 7.5, 1, 0], [30, 7.5, 2, 0], [31, 7.75, 1, 0], [32, 8, 1, 0], [32, 8, 2, 0], [32, 8, 2, 0], [33, 8.25, 1, 0], [34, 8.5, 1, 0], [34, 8.5, 2, 0], [35, 8.75, 1, 0], [36, 9, 1, 0], [36, 9, 2, 0], [36, 9, 2, 0], [37, 9.25, 1, 0], [38, 9.5, 1, 0], [38, 9.5, 2, 0], [39, 9.75, 1, 0], [40, 10, 1, 0], [40, 10, 2, 0], [40, 10, 2, 0], [41, 10.25, 1, 0], [42, 10.5, 1, 0], [42, 10.5, 2, 0], [43, 10.75, 1, 0], [44, 11, 1, 0], [44, 11, 2, 0], [44, 11, 2, 0], [45, 11.25, 1, 0], [46, 11.5, 1, 0], [46, 11.5, 2, 0], [47, 11.75, 1, 0], [48, 12, 1, 0], [48, 12, 2, 0], [48, 12, 2, 0], [49, 12.25, 2, 0], [50, 12.5, 1, 0], [50, 12.5, 2, 0], [50, 12.5, 2, 0], [51, 12.75, 1, 0], [51, 12.75, 2, 0], [52, 13, 1, 0], [52, 13, 2, 0], [52, 13, 2, 0], [53, 13.25, 2, 0], [54, 13.5, 1, 0], [54, 13.5, 2, 0], [54, 13.5, 2, 0], [55, 13.75, 1, 0], [55, 13.75, 2, 0], [56, 14, 1, 0], [56, 14, 2, 0], [56, 14, 2, 0], [57, 14.25, 2, 0], [58, 14.5, 1, 0], [58, 14.5, 2, 0], [58, 14.5, 2, 0], [59, 14.75, 1, 0], [59, 14.75, 2, 0], [60, 15, 1, 0], [60, 15, 2, 0], [60, 15, 2, 0], [61, 15.25, 1, 0], [61, 15.25, 2, 0], [62, 15.5, 1, 0], [62, 15.5, 2, 0], [62, 15.5, 2, 0], [63, 15.75, 1, 0], [63, 15.75, 2, 0], [64, 16, 1, 0], [64, 16, 2, 0], [64, 16, 2, 0], [65, 16.25, 1, 0], [66, 16.5, 1, 0], [66, 16.5, 2, 0], [66, 16.5, 2, 0], [67, 16.75, 1, 0], [68, 17, 1, 0], [68, 17, 2, 0], [68, 17, 2, 0], [69, 17.25, 1, 0], [70, 17.5, 1, 0], [70, 17.5, 2, 0], [70, 17.5, 2, 0], [71, 17.75, 1, 0], [72, 18, 1, 0], [72, 18, 2, 0], [72, 18, 2, 0], [73, 18.25, 1, 0], [74, 18.5, 1, 0], [74, 18.5, 2, 0], [74, 18.5, 2, 0], [75, 18.75, 1, 0]], P: [[0, 0, 1, 0], [0, 0, 2, 0], [0, 0, 2, 0]] }, teclado: { A: [[0, 0, 0, 0], [4, 1, 1, 0], [6, 1.5, 0, 0], [8, 2, 1, 0], [12, 3, 2, 0], [14, 3.5, 1, 0], [16, 4, 0, 0], [20, 5, 1, 0], [22, 5.5, 0, 0], [24, 6, 1, 0], [28, 7, 2, 0], [30, 7.5, 1, 0], [32, 8, 0, 0], [36, 9, 1, 0], [38, 9.5, 0, 0], [40, 10, 1, 0], [44, 11, 2, 0], [46, 11.5, 1, 0], [48, 12, 0, 0], [52, 13, 1, 0], [54, 13.5, 0, 0], [56, 14, 0, 0], [60, 15, 2, 0], [62, 15.5, 0, 0], [64, 16, 0, 0], [68, 17, 1, 0], [70, 17.5, 0, 0], [72, 18, 1, 0], [76, 19, 2, 0], [78, 19.5, 1, 0], [80, 20, 0, 0], [84, 21, 1, 0], [86, 21.5, 0, 0], [88, 22, 1, 0], [92, 23, 2, 0], [94, 23.5, 1, 0], [96, 24, 0, 0], [100, 25, 1, 0], [102, 25.5, 0, 0], [104, 26, 1, 0], [108, 27, 2, 0], [110, 27.5, 1, 0], [112, 28, 0, 0], [116, 29, 1, 0], [118, 29.5, 0, 0], [120, 30, 0, 0], [124, 31, 2, 0], [126, 31.5, 0, 0]], B: [[0, 0, 2, 0], [6, 1.5, 1, 0], [8, 2, 1, 0], [12, 3, 2, 0], [16, 4, 1, 0], [22, 5.5, 0, 0], [24, 6, 0, 0], [32, 8, 0, 0], [36, 9, 0, 0], [38, 9.5, 1, 0], [44, 11, 2, 0], [48, 12, 2, 0]], S: [[0, 0, 0, 0], [4, 1, 1, 0], [6, 1.5, 0, 0], [8, 2, 1, 0], [12, 3, 2, 0], [14, 3.5, 1, 0], [16, 4, 0, 0], [20, 5, 1, 0], [22, 5.5, 0, 0], [24, 6, 1, 0], [28, 7, 2, 0], [30, 7.5, 1, 0], [32, 8, 0, 0], [36, 9, 1, 0], [38, 9.5, 0, 0], [40, 10, 1, 0], [44, 11, 2, 0], [46, 11.5, 1, 0], [48, 12, 0, 0], [52, 13, 1, 0], [54, 13.5, 0, 0], [56, 14, 0, 0], [60, 15, 2, 0], [62, 15.5, 0, 0], [64, 16, 0, 0], [68, 17, 1, 0], [70, 17.5, 0, 0], [72, 18, 1, 0], [76, 19, 2, 0], [78, 19.5, 1, 0], [80, 20, 0, 0], [84, 21, 1, 0], [86, 21.5, 0, 0], [88, 22, 1, 0], [92, 23, 2, 0], [94, 23.5, 1, 0], [96, 24, 0, 0], [100, 25, 1, 0], [102, 25.5, 0, 0], [104, 26, 1, 0], [108, 27, 2, 0], [110, 27.5, 1, 0], [112, 28, 0, 0], [116, 29, 1, 0], [118, 29.5, 0, 0], [120, 30, 0, 0], [124, 31, 2, 0], [126, 31.5, 0, 0]], F: [[0, 0, 0, 0]], R: [[0, 0, 0, 0], [2, 0.5, 1, 0], [4, 1, 2, 0], [6, 1.5, 0, 0], [8, 2, 1, 0], [10, 2.5, 2, 0], [12, 3, 0, 0], [14, 3.5, 1, 0], [16, 4, 0, 0], [18, 4.5, 1, 0], [20, 5, 2, 0], [22, 5.5, 0, 0], [24, 6, 1, 0], [26, 6.5, 2, 0]], G: [[0, 0, 0, 0], [8, 2, 1, 0], [16, 4, 2, 0]], X: [[0, 0, 0, 0], [2, 0.5, 1, 0], [4, 1, 2, 0], [6, 1.5, 0, 0], [8, 2, 1, 0], [10, 2.5, 2, 0], [12, 3, 0, 0], [14, 3.5, 1, 0], [16, 4, 0, 0], [18, 4.5, 1, 0], [20, 5, 2, 0], [22, 5.5, 0, 0], [24, 6, 1, 0], [26, 6.5, 2, 0], [28, 7, 0, 0], [30, 7.5, 1, 0], [32, 8, 0, 0], [34, 8.5, 1, 0], [36, 9, 2, 0], [38, 9.5, 0, 0], [40, 10, 1, 0], [42, 10.5, 2, 0], [44, 11, 0, 0], [46, 11.5, 1, 0], [48, 12, 0, 0], [50, 12.5, 1, 0], [52, 13, 2, 0], [54, 13.5, 0, 0], [56, 14, 1, 0], [58, 14.5, 2, 0], [60, 15, 0, 0], [62, 15.5, 1, 0], [64, 16, 0, 0], [66, 16.5, 1, 0], [68, 17, 2, 0], [70, 17.5, 0, 0], [72, 18, 1, 0], [74, 18.5, 2, 0]], P: [[0, 0, 0, 0]] } } }, cable: { bpm: 116, secciones: { A: { compases: 8, inicio: 0.5 }, B: { compases: 4, inicio: 19.12069 }, S: { compases: 8, inicio: 29.46552 }, F: { compases: 1, inicio: 48.08621 }, R: { compases: 2, inicio: 52.22414 }, G: { compases: 2, inicio: 58.43103 }, X: { compases: 5, inicio: 64.63793 }, P: { compases: 2, inicio: 77.05172 } }, cola: 2.049, notas: { guitarra: { A: [[0, 0, 0, 0], [4, 1, 0, 0], [6, 1.5, 1, 0], [10, 2.5, 0, 0], [14, 3.5, 0, 0], [16, 4, 0, 0], [22, 5.5, 2, 0], [24, 6, 2, 0], [26, 6.5, 2, 0], [28, 7, 1, 0], [30, 7.5, 2, 0], [32, 8, 0, 0], [36, 9, 0, 0], [38, 9.5, 1, 0], [42, 10.5, 0, 0], [46, 11.5, 0, 0], [48, 12, 1, 0], [52, 13, 1, 0], [54, 13.5, 0, 0], [58, 14.5, 1, 0], [60, 15, 0, 0], [64, 16, 0, 0], [68, 17, 0, 0], [70, 17.5, 1, 0], [74, 18.5, 0, 0], [78, 19.5, 0, 0], [80, 20, 0, 0], [86, 21.5, 2, 0], [88, 22, 2, 0], [90, 22.5, 2, 0], [92, 23, 1, 0], [94, 23.5, 2, 0], [96, 24, 0, 0], [100, 25, 0, 0], [102, 25.5, 1, 0], [106, 26.5, 0, 0], [110, 27.5, 0, 0], [112, 28, 1, 0], [116, 29, 1, 0], [118, 29.5, 0, 0], [122, 30.5, 1, 0], [124, 31, 0, 0]], B: [[0, 0, 2, 0], [4, 1, 1, 0], [6, 1.5, 1, 0], [10, 2.5, 0, 0], [12, 3, 0, 0], [16, 4, 0, 0], [22, 5.5, 1, 0], [24, 6, 1, 0], [32, 8, 1, 0], [36, 9, 2, 0], [38, 9.5, 1, 0], [42, 10.5, 1, 0], [44, 11, 0, 0], [48, 12, 1, 0], [54, 13.5, 0, 0], [56, 14, 0, 0]], S: [[0, 0, 1, 0], [4, 1, 0, 0], [6, 1.5, 0, 0], [8, 2, 0, 0], [10, 2.5, 1, 0], [12, 3, 0, 0], [16, 4, 0, 0], [18, 4.5, 0, 0], [20, 5, 0, 0], [22, 5.5, 0, 0], [24, 6, 1, 0], [26, 6.5, 0, 0], [28, 7, 0, 0], [32, 8, 2, 0], [34, 8.5, 1, 0], [36, 9, 1, 0], [38, 9.5, 2, 0], [40, 10, 1, 0], [42, 10.5, 1, 0], [44, 11, 1, 0], [48, 12, 2, 0], [54, 13.5, 1, 0], [56, 14, 1, 0], [58, 14.5, 1, 0], [60, 15, 1, 0], [64, 16, 0, 0], [66, 16.5, 1, 0], [68, 17, 1, 0], [70, 17.5, 1, 0], [72, 18, 0, 0], [74, 18.5, 1, 0], [76, 19, 2, 0], [78, 19.5, 1, 0], [80, 20, 1, 0], [86, 21.5, 1, 0], [88, 22, 1, 0], [90, 22.5, 0, 0], [92, 23, 0, 0], [96, 24, 2, 0], [100, 25, 2, 0], [104, 26, 2, 0], [106, 26.5, 2, 0], [108, 27, 1, 0], [112, 28, 1, 0], [124, 31, 1, 0], [126, 31.5, 0, 0]], F: [[0, 0, 0, 0]], R: [[0, 0, 2, 0], [8, 2, 1, 0], [16, 4, 0, 0], [17, 4.25, 1, 0], [18, 4.5, 2, 0], [19, 4.75, 0, 0], [20, 5, 0, 0], [21, 5.25, 1, 0], [22, 5.5, 2, 0], [23, 5.75, 0, 0], [24, 6, 0, 0], [25, 6.25, 1, 0], [26, 6.5, 2, 0], [27, 6.75, 0, 0]], G: [[0, 0, 0, 0], [8, 2, 0, 0], [16, 4, 1, 0]], X: [[0, 0, 2, 0], [8, 2, 1, 0], [16, 4, 1, 0], [24, 6, 0, 0], [32, 8, 1, 0], [33, 8.25, 2, 0], [34, 8.5, 0, 0], [35, 8.75, 0, 0], [36, 9, 1, 0], [37, 9.25, 2, 0], [38, 9.5, 0, 0], [39, 9.75, 0, 0], [40, 10, 1, 0], [41, 10.25, 2, 0], [42, 10.5, 0, 0], [43, 10.75, 0, 0], [44, 11, 1, 0], [45, 11.25, 2, 0], [46, 11.5, 0, 0], [47, 11.75, 0, 0], [48, 12, 1, 0], [49, 12.25, 0, 0], [50, 12.5, 1, 0], [51, 12.75, 0, 0], [52, 13, 1, 0], [53, 13.25, 1, 0], [54, 13.5, 2, 0], [55, 13.75, 2, 0], [56, 14, 1, 0], [57, 14.25, 0, 0], [58, 14.5, 1, 0], [59, 14.75, 0, 0], [60, 15, 1, 0], [61, 15.25, 1, 0], [62, 15.5, 2, 0], [63, 15.75, 2, 0], [64, 16, 1, 0], [65, 16.25, 0, 0], [66, 16.5, 1, 0], [67, 16.75, 0, 0], [68, 17, 1, 0], [69, 17.25, 1, 0], [70, 17.5, 2, 0], [71, 17.75, 2, 0], [72, 18, 1, 0], [73, 18.25, 0, 0], [74, 18.5, 1, 0], [75, 18.75, 0, 0]], P: [[0, 0, 0, 0]] }, bajo: { A: [[0, 0, 1, 0], [2, 0.5, 1, 0], [4, 1, 1, 0], [6, 1.5, 2, 0], [10, 2.5, 1, 0], [12, 3, 1, 0], [14, 3.5, 0, 0], [16, 4, 1, 0], [18, 4.5, 1, 0], [20, 5, 1, 0], [22, 5.5, 1, 0], [24, 6, 1, 0], [26, 6.5, 1, 0], [28, 7, 0, 0], [30, 7.5, 1, 0], [32, 8, 1, 0], [34, 8.5, 1, 0], [36, 9, 1, 0], [38, 9.5, 2, 0], [42, 10.5, 1, 0], [44, 11, 1, 0], [46, 11.5, 0, 0], [48, 12, 2, 0], [50, 12.5, 2, 0], [52, 13, 2, 0], [54, 13.5, 0, 0], [58, 14.5, 2, 0], [60, 15, 0, 0], [62, 15.5, 0, 0], [64, 16, 1, 0], [66, 16.5, 1, 0], [68, 17, 1, 0], [70, 17.5, 2, 0], [74, 18.5, 1, 0], [76, 19, 1, 0], [78, 19.5, 0, 0], [80, 20, 1, 0], [82, 20.5, 1, 0], [84, 21, 1, 0], [86, 21.5, 1, 0], [88, 22, 1, 0], [90, 22.5, 1, 0], [92, 23, 0, 0], [94, 23.5, 1, 0], [96, 24, 1, 0], [98, 24.5, 1, 0], [100, 25, 1, 0], [102, 25.5, 2, 0], [106, 26.5, 1, 0], [108, 27, 1, 0], [110, 27.5, 0, 0], [112, 28, 2, 0], [114, 28.5, 2, 0], [116, 29, 2, 0], [118, 29.5, 0, 0], [122, 30.5, 2, 0], [124, 31, 0, 0], [126, 31.5, 0, 0]], B: [[0, 0, 2, 0], [2, 0.5, 2, 0], [4, 1, 2, 0], [6, 1.5, 2, 0], [8, 2, 1, 0], [10, 2.5, 1, 0], [12, 3, 1, 0], [14, 3.5, 1, 0], [16, 4, 0, 0], [18, 4.5, 0, 0], [20, 5, 0, 0], [22, 5.5, 0, 0], [24, 6, 2, 0], [26, 6.5, 2, 0], [28, 7, 2, 0], [30, 7.5, 2, 0], [32, 8, 1, 0], [34, 8.5, 1, 0], [36, 9, 1, 0], [38, 9.5, 1, 0], [40, 10, 1, 0], [42, 10.5, 1, 0], [44, 11, 1, 0], [46, 11.5, 1, 0], [48, 12, 0, 0], [50, 12.5, 0, 0], [52, 13, 0, 0], [54, 13.5, 0, 0], [56, 14, 0, 0], [58, 14.5, 0, 0], [60, 15, 0, 0], [62, 15.5, 0, 0]], S: [[0, 0, 1, 0], [2, 0.5, 1, 0], [4, 1, 1, 0], [6, 1.5, 2, 0], [10, 2.5, 1, 0], [12, 3, 1, 0], [14, 3.5, 0, 0], [16, 4, 1, 0], [18, 4.5, 1, 0], [20, 5, 1, 0], [22, 5.5, 1, 0], [24, 6, 1, 0], [26, 6.5, 1, 0], [28, 7, 0, 0], [30, 7.5, 1, 0], [32, 8, 1, 0], [34, 8.5, 1, 0], [36, 9, 1, 0], [38, 9.5, 2, 0], [42, 10.5, 1, 0], [44, 11, 1, 0], [46, 11.5, 0, 0], [48, 12, 2, 0], [50, 12.5, 2, 0], [52, 13, 2, 0], [54, 13.5, 0, 0], [58, 14.5, 2, 0], [60, 15, 0, 0], [62, 15.5, 0, 0], [64, 16, 1, 0], [66, 16.5, 1, 0], [68, 17, 1, 0], [70, 17.5, 2, 0], [74, 18.5, 1, 0], [76, 19, 1, 0], [78, 19.5, 0, 0], [80, 20, 1, 0], [82, 20.5, 1, 0], [84, 21, 1, 0], [86, 21.5, 1, 0], [88, 22, 1, 0], [90, 22.5, 1, 0], [92, 23, 0, 0], [94, 23.5, 1, 0], [96, 24, 1, 0], [98, 24.5, 1, 0], [100, 25, 1, 0], [102, 25.5, 2, 0], [106, 26.5, 1, 0], [108, 27, 1, 0], [110, 27.5, 0, 0], [112, 28, 2, 0], [114, 28.5, 2, 0], [116, 29, 2, 0], [118, 29.5, 0, 0], [122, 30.5, 2, 0], [124, 31, 0, 0], [126, 31.5, 0, 0]], F: [[0, 0, 0, 0]], R: [[0, 0, 0, 0], [2, 0.5, 0, 0], [4, 1, 0, 0], [6, 1.5, 0, 0], [8, 2, 0, 0], [10, 2.5, 0, 0], [12, 3, 0, 0], [14, 3.5, 0, 0], [16, 4, 0, 0], [17, 4.25, 0, 0], [18, 4.5, 0, 0], [19, 4.75, 0, 0], [20, 5, 0, 0], [21, 5.25, 0, 0], [22, 5.5, 0, 0], [23, 5.75, 0, 0], [24, 6, 0, 0], [25, 6.25, 0, 0], [26, 6.5, 0, 0], [27, 6.75, 0, 0]], G: [[0, 0, 0, 0], [8, 2, 1, 0], [16, 4, 2, 0]], X: [[0, 0, 0, 0], [2, 0.5, 0, 0], [4, 1, 0, 0], [6, 1.5, 0, 0], [8, 2, 0, 0], [10, 2.5, 0, 0], [12, 3, 0, 0], [14, 3.5, 0, 0], [16, 4, 0, 0], [17, 4.25, 0, 0], [18, 4.5, 0, 0], [19, 4.75, 0, 0], [20, 5, 0, 0], [21, 5.25, 0, 0], [22, 5.5, 0, 0], [23, 5.75, 0, 0], [24, 6, 0, 0], [25, 6.25, 0, 0], [26, 6.5, 0, 0], [27, 6.75, 0, 0], [28, 7, 0, 0], [29, 7.25, 0, 0], [30, 7.5, 0, 0], [31, 7.75, 0, 0], [32, 8, 0, 0], [33, 8.25, 0, 0], [34, 8.5, 0, 0], [35, 8.75, 0, 0], [36, 9, 0, 0], [37, 9.25, 0, 0], [38, 9.5, 0, 0], [39, 9.75, 0, 0], [40, 10, 0, 0], [41, 10.25, 0, 0], [42, 10.5, 0, 0], [43, 10.75, 0, 0], [44, 11, 0, 0], [45, 11.25, 0, 0], [46, 11.5, 0, 0], [47, 11.75, 0, 0], [48, 12, 0, 0], [49, 12.25, 0, 0], [50, 12.5, 1, 0], [51, 12.75, 0, 0], [52, 13, 0, 0], [53, 13.25, 0, 0], [54, 13.5, 1, 0], [55, 13.75, 0, 0], [56, 14, 0, 0], [57, 14.25, 0, 0], [58, 14.5, 1, 0], [59, 14.75, 0, 0], [60, 15, 0, 0], [61, 15.25, 0, 0], [62, 15.5, 1, 0], [63, 15.75, 0, 0], [64, 16, 0, 0], [65, 16.25, 0, 0], [66, 16.5, 1, 0], [67, 16.75, 0, 0], [68, 17, 0, 0], [69, 17.25, 0, 0], [70, 17.5, 1, 0], [71, 17.75, 0, 0], [72, 18, 0, 0], [73, 18.25, 0, 0], [74, 18.5, 1, 0], [75, 18.75, 0, 0]], P: [[0, 0, 0, 0]] }, bateria: { A: [[0, 0, 0, 0], [0, 0, 2, 0], [2, 0.5, 0, 1], [4, 1, 0, 0], [4, 1, 1, 0], [6, 1.5, 0, 1], [8, 2, 0, 0], [8, 2, 2, 0], [10, 2.5, 0, 1], [12, 3, 0, 0], [12, 3, 1, 0], [14, 3.5, 0, 1], [16, 4, 0, 0], [16, 4, 2, 0], [18, 4.5, 0, 1], [20, 5, 0, 0], [20, 5, 1, 0], [22, 5.5, 0, 1], [24, 6, 0, 0], [24, 6, 2, 0], [26, 6.5, 2, 0], [26, 6.5, 0, 1], [28, 7, 0, 0], [28, 7, 1, 0], [30, 7.5, 0, 1], [32, 8, 0, 0], [32, 8, 2, 0], [34, 8.5, 0, 1], [36, 9, 0, 0], [36, 9, 1, 0], [38, 9.5, 0, 1], [40, 10, 0, 0], [40, 10, 2, 0], [42, 10.5, 0, 1], [44, 11, 0, 0], [44, 11, 1, 0], [46, 11.5, 0, 1], [48, 12, 0, 0], [48, 12, 2, 0], [50, 12.5, 0, 1], [52, 13, 0, 0], [52, 13, 1, 0], [54, 13.5, 0, 1], [56, 14, 0, 0], [56, 14, 2, 0], [58, 14.5, 2, 0], [58, 14.5, 0, 1], [60, 15, 0, 0], [60, 15, 1, 0], [62, 15.5, 0, 1], [64, 16, 0, 0], [64, 16, 2, 0], [66, 16.5, 0, 1], [68, 17, 0, 0], [68, 17, 1, 0], [70, 17.5, 0, 1], [72, 18, 0, 0], [72, 18, 2, 0], [74, 18.5, 0, 1], [76, 19, 0, 0], [76, 19, 1, 0], [78, 19.5, 0, 1], [80, 20, 0, 0], [80, 20, 2, 0], [82, 20.5, 0, 1], [84, 21, 0, 0], [84, 21, 1, 0], [86, 21.5, 0, 1], [88, 22, 0, 0], [88, 22, 2, 0], [90, 22.5, 2, 0], [90, 22.5, 0, 1], [92, 23, 0, 0], [92, 23, 1, 0], [94, 23.5, 0, 1], [96, 24, 0, 0], [96, 24, 2, 0], [98, 24.5, 0, 1], [100, 25, 0, 0], [100, 25, 1, 0], [102, 25.5, 0, 1], [104, 26, 0, 0], [104, 26, 2, 0], [106, 26.5, 0, 1], [108, 27, 0, 0], [108, 27, 1, 0], [110, 27.5, 0, 1], [112, 28, 0, 0], [112, 28, 2, 0], [114, 28.5, 0, 1], [116, 29, 0, 0], [116, 29, 1, 0], [118, 29.5, 0, 1], [120, 30, 1, 0], [120, 30, 2, 0], [122, 30.5, 1, 0], [124, 31, 1, 0], [124, 31, 2, 0], [124, 31, 2, 0], [126, 31.5, 1, 0], [127, 31.75, 1, 0]], B: [[0, 0, 0, 0], [0, 0, 2, 0], [2, 0.5, 0, 0], [4, 1, 0, 0], [4, 1, 1, 0], [6, 1.5, 0, 0], [6, 1.5, 2, 0], [8, 2, 0, 0], [8, 2, 2, 0], [10, 2.5, 0, 0], [12, 3, 0, 0], [12, 3, 1, 0], [14, 3.5, 0, 0], [16, 4, 0, 0], [16, 4, 2, 0], [18, 4.5, 0, 0], [20, 5, 0, 0], [20, 5, 1, 0], [22, 5.5, 0, 0], [22, 5.5, 2, 0], [24, 6, 0, 0], [24, 6, 2, 0], [26, 6.5, 0, 0], [28, 7, 0, 0], [28, 7, 1, 0], [30, 7.5, 0, 0], [32, 8, 0, 0], [32, 8, 2, 0], [34, 8.5, 0, 0], [36, 9, 0, 0], [36, 9, 1, 0], [38, 9.5, 0, 0], [38, 9.5, 2, 0], [40, 10, 0, 0], [40, 10, 2, 0], [42, 10.5, 0, 0], [44, 11, 0, 0], [44, 11, 1, 0], [46, 11.5, 0, 0], [48, 12, 0, 0], [48, 12, 2, 0], [50, 12.5, 0, 1], [52, 13, 0, 0], [52, 13, 1, 0], [54, 13.5, 0, 1], [56, 14, 1, 0], [56, 14, 2, 0], [58, 14.5, 1, 0], [60, 15, 1, 0], [60, 15, 2, 0], [60, 15, 2, 0], [62, 15.5, 1, 0], [63, 15.75, 1, 0]], S: [[0, 0, 0, 0], [0, 0, 2, 0], [2, 0.5, 0, 1], [4, 1, 0, 0], [4, 1, 1, 0], [6, 1.5, 0, 1], [8, 2, 0, 0], [8, 2, 2, 0], [10, 2.5, 0, 1], [12, 3, 0, 0], [12, 3, 1, 0], [14, 3.5, 0, 1], [16, 4, 0, 0], [16, 4, 2, 0], [18, 4.5, 0, 1], [20, 5, 0, 0], [20, 5, 1, 0], [22, 5.5, 0, 1], [24, 6, 0, 0], [24, 6, 2, 0], [26, 6.5, 2, 0], [26, 6.5, 0, 1], [28, 7, 0, 0], [28, 7, 1, 0], [30, 7.5, 0, 1], [32, 8, 0, 0], [32, 8, 2, 0], [34, 8.5, 0, 1], [36, 9, 0, 0], [36, 9, 1, 0], [38, 9.5, 0, 1], [40, 10, 0, 0], [40, 10, 2, 0], [42, 10.5, 0, 1], [44, 11, 0, 0], [44, 11, 1, 0], [46, 11.5, 0, 1], [48, 12, 0, 0], [48, 12, 2, 0], [50, 12.5, 0, 1], [52, 13, 0, 0], [52, 13, 1, 0], [54, 13.5, 0, 1], [56, 14, 0, 0], [56, 14, 2, 0], [58, 14.5, 2, 0], [58, 14.5, 0, 1], [60, 15, 0, 0], [60, 15, 1, 0], [62, 15.5, 0, 1], [64, 16, 0, 0], [64, 16, 2, 0], [66, 16.5, 0, 1], [68, 17, 0, 0], [68, 17, 1, 0], [70, 17.5, 0, 1], [72, 18, 0, 0], [72, 18, 2, 0], [74, 18.5, 0, 1], [76, 19, 0, 0], [76, 19, 1, 0], [78, 19.5, 0, 1], [80, 20, 0, 0], [80, 20, 2, 0], [82, 20.5, 0, 1], [84, 21, 0, 0], [84, 21, 1, 0], [86, 21.5, 0, 1], [88, 22, 0, 0], [88, 22, 2, 0], [90, 22.5, 2, 0], [90, 22.5, 0, 1], [92, 23, 0, 0], [92, 23, 1, 0], [94, 23.5, 0, 1], [96, 24, 0, 0], [96, 24, 2, 0], [98, 24.5, 0, 1], [100, 25, 0, 0], [100, 25, 1, 0], [102, 25.5, 0, 1], [104, 26, 0, 0], [104, 26, 2, 0], [106, 26.5, 0, 1], [108, 27, 0, 0], [108, 27, 1, 0], [110, 27.5, 0, 1], [112, 28, 0, 0], [112, 28, 2, 0], [114, 28.5, 0, 1], [116, 29, 0, 0], [116, 29, 1, 0], [118, 29.5, 0, 1], [120, 30, 1, 0], [120, 30, 2, 0], [122, 30.5, 1, 0], [124, 31, 1, 0], [124, 31, 2, 0], [124, 31, 2, 0], [126, 31.5, 1, 0], [127, 31.75, 1, 0]], F: [[0, 0, 2, 0]], R: [[0, 0, 1, 0], [0, 0, 2, 0], [2, 0.5, 1, 0], [2, 0.5, 2, 0], [4, 1, 1, 0], [4, 1, 2, 0], [6, 1.5, 1, 0], [6, 1.5, 2, 0], [8, 2, 1, 0], [8, 2, 2, 0], [10, 2.5, 1, 0], [10, 2.5, 2, 0], [11, 2.75, 1, 0], [12, 3, 1, 0], [12, 3, 2, 0], [13, 3.25, 1, 0], [14, 3.5, 1, 0], [14, 3.5, 2, 0], [15, 3.75, 1, 0], [16, 4, 1, 0], [16, 4, 2, 0], [16, 4, 2, 0], [17, 4.25, 1, 0], [18, 4.5, 1, 0], [18, 4.5, 2, 0], [18, 4.5, 2, 0], [19, 4.75, 1, 0], [20, 5, 1, 0], [20, 5, 2, 0], [20, 5, 2, 0], [21, 5.25, 1, 0], [22, 5.5, 1, 0], [22, 5.5, 2, 0], [22, 5.5, 2, 0], [23, 5.75, 1, 0], [24, 6, 1, 0], [24, 6, 2, 0], [24, 6, 2, 0], [25, 6.25, 1, 0], [26, 6.5, 1, 0], [26, 6.5, 2, 0], [26, 6.5, 2, 0], [27, 6.75, 1, 0]], G: [[0, 0, 2, 0], [8, 2, 1, 0], [8, 2, 1, 0], [16, 4, 2, 0], [16, 4, 2, 0]], X: [[0, 0, 1, 0], [0, 0, 2, 0], [2, 0.5, 1, 0], [2, 0.5, 2, 0], [4, 1, 1, 0], [4, 1, 2, 0], [6, 1.5, 1, 0], [6, 1.5, 2, 0], [8, 2, 1, 0], [8, 2, 2, 0], [10, 2.5, 1, 0], [10, 2.5, 2, 0], [11, 2.75, 1, 0], [12, 3, 1, 0], [12, 3, 2, 0], [13, 3.25, 1, 0], [14, 3.5, 1, 0], [14, 3.5, 2, 0], [15, 3.75, 1, 0], [16, 4, 1, 0], [16, 4, 2, 0], [18, 4.5, 1, 0], [18, 4.5, 2, 0], [20, 5, 1, 0], [20, 5, 2, 0], [22, 5.5, 1, 0], [22, 5.5, 2, 0], [24, 6, 1, 0], [24, 6, 2, 0], [26, 6.5, 1, 0], [26, 6.5, 2, 0], [27, 6.75, 1, 0], [28, 7, 1, 0], [28, 7, 2, 0], [29, 7.25, 1, 0], [30, 7.5, 1, 0], [30, 7.5, 2, 0], [31, 7.75, 1, 0], [32, 8, 1, 0], [32, 8, 2, 0], [32, 8, 2, 0], [33, 8.25, 1, 0], [34, 8.5, 1, 0], [34, 8.5, 2, 0], [35, 8.75, 1, 0], [36, 9, 1, 0], [36, 9, 2, 0], [36, 9, 2, 0], [37, 9.25, 1, 0], [38, 9.5, 1, 0], [38, 9.5, 2, 0], [39, 9.75, 1, 0], [40, 10, 1, 0], [40, 10, 2, 0], [40, 10, 2, 0], [41, 10.25, 1, 0], [42, 10.5, 1, 0], [42, 10.5, 2, 0], [43, 10.75, 1, 0], [44, 11, 1, 0], [44, 11, 2, 0], [44, 11, 2, 0], [45, 11.25, 1, 0], [46, 11.5, 1, 0], [46, 11.5, 2, 0], [47, 11.75, 1, 0], [48, 12, 1, 0], [48, 12, 2, 0], [48, 12, 2, 0], [49, 12.25, 2, 0], [50, 12.5, 1, 0], [50, 12.5, 2, 0], [50, 12.5, 2, 0], [51, 12.75, 1, 0], [51, 12.75, 2, 0], [52, 13, 1, 0], [52, 13, 2, 0], [52, 13, 2, 0], [53, 13.25, 2, 0], [54, 13.5, 1, 0], [54, 13.5, 2, 0], [54, 13.5, 2, 0], [55, 13.75, 1, 0], [55, 13.75, 2, 0], [56, 14, 1, 0], [56, 14, 2, 0], [56, 14, 2, 0], [57, 14.25, 2, 0], [58, 14.5, 1, 0], [58, 14.5, 2, 0], [58, 14.5, 2, 0], [59, 14.75, 1, 0], [59, 14.75, 2, 0], [60, 15, 1, 0], [60, 15, 2, 0], [60, 15, 2, 0], [61, 15.25, 1, 0], [61, 15.25, 2, 0], [62, 15.5, 1, 0], [62, 15.5, 2, 0], [62, 15.5, 2, 0], [63, 15.75, 1, 0], [63, 15.75, 2, 0], [64, 16, 1, 0], [64, 16, 2, 0], [64, 16, 2, 0], [65, 16.25, 1, 0], [66, 16.5, 1, 0], [66, 16.5, 2, 0], [66, 16.5, 2, 0], [67, 16.75, 1, 0], [68, 17, 1, 0], [68, 17, 2, 0], [68, 17, 2, 0], [69, 17.25, 1, 0], [70, 17.5, 1, 0], [70, 17.5, 2, 0], [70, 17.5, 2, 0], [71, 17.75, 1, 0], [72, 18, 1, 0], [72, 18, 2, 0], [72, 18, 2, 0], [73, 18.25, 1, 0], [74, 18.5, 1, 0], [74, 18.5, 2, 0], [74, 18.5, 2, 0], [75, 18.75, 1, 0]], P: [[0, 0, 1, 0], [0, 0, 2, 0], [0, 0, 2, 0]] }, teclado: { A: [[0, 0, 0, 0], [4, 1, 1, 0], [6, 1.5, 0, 0], [8, 2, 1, 0], [12, 3, 2, 0], [14, 3.5, 1, 0], [16, 4, 0, 0], [20, 5, 1, 0], [22, 5.5, 0, 0], [24, 6, 1, 0], [28, 7, 2, 0], [30, 7.5, 1, 0], [32, 8, 0, 0], [36, 9, 1, 0], [38, 9.5, 0, 0], [40, 10, 1, 0], [44, 11, 2, 0], [46, 11.5, 1, 0], [48, 12, 0, 0], [52, 13, 1, 0], [54, 13.5, 0, 0], [56, 14, 1, 0], [60, 15, 2, 0], [62, 15.5, 1, 0], [64, 16, 0, 0], [68, 17, 1, 0], [70, 17.5, 0, 0], [72, 18, 1, 0], [76, 19, 2, 0], [78, 19.5, 1, 0], [80, 20, 0, 0], [84, 21, 1, 0], [86, 21.5, 0, 0], [88, 22, 1, 0], [92, 23, 2, 0], [94, 23.5, 1, 0], [96, 24, 0, 0], [100, 25, 1, 0], [102, 25.5, 0, 0], [104, 26, 1, 0], [108, 27, 2, 0], [110, 27.5, 1, 0], [112, 28, 0, 0], [116, 29, 1, 0], [118, 29.5, 0, 0], [120, 30, 1, 0], [124, 31, 2, 0], [126, 31.5, 1, 0]], B: [[0, 0, 2, 0], [4, 1, 1, 0], [6, 1.5, 1, 0], [10, 2.5, 0, 0], [12, 3, 0, 0], [16, 4, 0, 0], [22, 5.5, 1, 0], [24, 6, 1, 0], [32, 8, 1, 0], [36, 9, 2, 0], [38, 9.5, 1, 0], [42, 10.5, 1, 0], [44, 11, 0, 0], [48, 12, 1, 0], [54, 13.5, 0, 0], [56, 14, 0, 0]], S: [[0, 0, 0, 0], [4, 1, 1, 0], [6, 1.5, 0, 0], [8, 2, 1, 0], [12, 3, 2, 0], [14, 3.5, 1, 0], [16, 4, 0, 0], [20, 5, 1, 0], [22, 5.5, 0, 0], [24, 6, 1, 0], [28, 7, 2, 0], [30, 7.5, 1, 0], [32, 8, 0, 0], [36, 9, 1, 0], [38, 9.5, 0, 0], [40, 10, 1, 0], [44, 11, 2, 0], [46, 11.5, 1, 0], [48, 12, 0, 0], [52, 13, 1, 0], [54, 13.5, 0, 0], [56, 14, 1, 0], [60, 15, 2, 0], [62, 15.5, 1, 0], [64, 16, 0, 0], [68, 17, 1, 0], [70, 17.5, 0, 0], [72, 18, 1, 0], [76, 19, 2, 0], [78, 19.5, 1, 0], [80, 20, 0, 0], [84, 21, 1, 0], [86, 21.5, 0, 0], [88, 22, 1, 0], [92, 23, 2, 0], [94, 23.5, 1, 0], [96, 24, 0, 0], [100, 25, 1, 0], [102, 25.5, 0, 0], [104, 26, 1, 0], [108, 27, 2, 0], [110, 27.5, 1, 0], [112, 28, 0, 0], [116, 29, 1, 0], [118, 29.5, 0, 0], [120, 30, 1, 0], [124, 31, 2, 0], [126, 31.5, 1, 0]], F: [[0, 0, 0, 0]], R: [[0, 0, 0, 0], [2, 0.5, 1, 0], [4, 1, 2, 0], [6, 1.5, 0, 0], [8, 2, 1, 0], [10, 2.5, 2, 0], [12, 3, 0, 0], [14, 3.5, 1, 0], [16, 4, 0, 0], [18, 4.5, 1, 0], [20, 5, 2, 0], [22, 5.5, 0, 0], [24, 6, 1, 0], [26, 6.5, 2, 0]], G: [[0, 0, 0, 0], [8, 2, 1, 0], [16, 4, 2, 0]], X: [[0, 0, 0, 0], [2, 0.5, 1, 0], [4, 1, 2, 0], [6, 1.5, 0, 0], [8, 2, 1, 0], [10, 2.5, 2, 0], [12, 3, 0, 0], [14, 3.5, 1, 0], [16, 4, 0, 0], [18, 4.5, 1, 0], [20, 5, 2, 0], [22, 5.5, 0, 0], [24, 6, 1, 0], [26, 6.5, 2, 0], [28, 7, 0, 0], [30, 7.5, 1, 0], [32, 8, 0, 0], [34, 8.5, 1, 0], [36, 9, 2, 0], [38, 9.5, 0, 0], [40, 10, 1, 0], [42, 10.5, 2, 0], [44, 11, 0, 0], [46, 11.5, 1, 0], [48, 12, 0, 0], [50, 12.5, 1, 0], [52, 13, 2, 0], [54, 13.5, 0, 0], [56, 14, 1, 0], [58, 14.5, 2, 0], [60, 15, 0, 0], [62, 15.5, 1, 0], [64, 16, 0, 0], [66, 16.5, 1, 0], [68, 17, 2, 0], [70, 17.5, 0, 0], [72, 18, 1, 0], [74, 18.5, 2, 0]], P: [[0, 0, 0, 0]] } } }, amplis: { bpm: 134, secciones: { A: { compases: 8, inicio: 0.5 }, B: { compases: 4, inicio: 16.6194 }, S: { compases: 8, inicio: 25.57463 }, F: { compases: 1, inicio: 41.69403 }, R: { compases: 2, inicio: 45.27612 }, G: { compases: 2, inicio: 50.64925 }, X: { compases: 6, inicio: 56.02239 }, P: { compases: 2, inicio: 68.5597 } }, cola: 1.771, notas: { guitarra: { A: [[0, 0, 0, 0], [2, 0.6667, 0, 0], [4, 1, 0, 0], [6, 1.6667, 0, 0], [8, 2, 0, 0], [10, 2.6667, 2, 0], [12, 3, 0, 0], [16, 4, 0, 0], [18, 4.6667, 0, 0], [20, 5, 0, 0], [22, 5.6667, 0, 0], [24, 6, 0, 0], [28, 7, 1, 0], [30, 7.6667, 0, 0], [32, 8, 0, 0], [34, 8.6667, 0, 0], [36, 9, 0, 0], [38, 9.6667, 0, 0], [40, 10, 0, 0], [42, 10.6667, 2, 0], [44, 11, 1, 0], [48, 12, 0, 0], [50, 12.6667, 0, 0], [52, 13, 0, 0], [54, 13.6667, 0, 0], [56, 14, 0, 0], [60, 15, 1, 0], [62, 15.6667, 0, 0], [64, 16, 1, 0], [70, 17.6667, 1, 0], [72, 18, 0, 0], [78, 19.6667, 0, 0], [80, 20, 0, 0], [82, 20.6667, 0, 0], [84, 21, 0, 0], [86, 21.6667, 0, 0], [88, 22, 0, 0], [90, 22.6667, 2, 0], [92, 23, 1, 0], [96, 24, 0, 0], [98, 24.6667, 0, 0], [100, 25, 0, 0], [102, 25.6667, 0, 0], [104, 26, 0, 0], [106, 26.6667, 2, 0], [108, 27, 0, 0], [112, 28, 0, 0], [114, 28.6667, 0, 0], [116, 29, 0, 0], [118, 29.6667, 0, 0], [120, 30, 0, 0], [124, 31, 1, 0], [126, 31.6667, 0, 0]], B: [[0, 0, 1, 0], [6, 1.6667, 1, 0], [8, 2, 1, 0], [14, 3.6667, 0, 0], [16, 4, 0, 0], [20, 5, 1, 0], [24, 6, 2, 0], [32, 8, 2, 0], [36, 9, 1, 0], [38, 9.6667, 0, 0], [40, 10, 0, 0], [42, 10.6667, 0, 0], [44, 11, 1, 0], [48, 12, 1, 0]], S: [[0, 0, 0, 0], [2, 0.6667, 1, 0], [4, 1, 1, 0], [6, 1.6667, 1, 0], [8, 2, 0, 0], [10, 2.6667, 1, 0], [12, 3, 1, 0], [14, 3.6667, 1, 0], [16, 4, 1, 0], [20, 5, 1, 0], [24, 6, 2, 0], [26, 6.6667, 1, 0], [28, 7, 1, 0], [32, 8, 1, 0], [34, 8.6667, 2, 0], [36, 9, 1, 0], [38, 9.6667, 1, 0], [40, 10, 0, 0], [42, 10.6667, 1, 0], [44, 11, 1, 0], [46, 11.6667, 2, 0], [48, 12, 2, 0], [56, 14, 2, 0], [58, 14.6667, 1, 0], [60, 15, 1, 0], [64, 16, 1, 0], [68, 17, 1, 0], [70, 17.6667, 1, 0], [72, 18, 1, 0], [76, 19, 1, 0], [78, 19.6667, 0, 0], [80, 20, 0, 0], [82, 20.6667, 0, 0], [84, 21, 0, 0], [86, 21.6667, 1, 0], [88, 22, 1, 0], [90, 22.6667, 1, 0], [92, 23, 0, 0], [94, 23.6667, 0, 0], [96, 24, 0, 0], [98, 24.6667, 0, 0], [100, 25, 0, 0], [102, 25.6667, 1, 0], [104, 26, 1, 0], [112, 28, 2, 0]], F: [[0, 0, 0, 0]], R: [[0, 0, 2, 0], [8, 2, 1, 0], [16, 4, 0, 0], [17, 4.25, 1, 0], [18, 4.5, 2, 0], [19, 4.75, 0, 0], [20, 5, 0, 0], [21, 5.25, 1, 0], [22, 5.5, 2, 0], [23, 5.75, 0, 0], [24, 6, 0, 0], [25, 6.25, 1, 0], [26, 6.5, 2, 0], [27, 6.75, 0, 0]], G: [[0, 0, 0, 0], [8, 2, 0, 0], [16, 4, 1, 0]], X: [[0, 0, 2, 0], [8, 2, 1, 0], [16, 4, 1, 0], [24, 6, 0, 0], [32, 8, 1, 0], [33, 8.25, 2, 0], [34, 8.5, 0, 0], [35, 8.75, 0, 0], [36, 9, 1, 0], [37, 9.25, 2, 0], [38, 9.5, 0, 0], [39, 9.75, 0, 0], [40, 10, 1, 0], [41, 10.25, 2, 0], [42, 10.5, 0, 0], [43, 10.75, 0, 0], [44, 11, 1, 0], [45, 11.25, 2, 0], [46, 11.5, 0, 0], [47, 11.75, 0, 0], [48, 12, 2, 0], [49, 12.25, 0, 0], [50, 12.5, 0, 0], [51, 12.75, 1, 0], [52, 13, 2, 0], [53, 13.25, 0, 0], [54, 13.5, 0, 0], [55, 13.75, 1, 0], [56, 14, 2, 0], [57, 14.25, 0, 0], [58, 14.5, 0, 0], [59, 14.75, 1, 0], [60, 15, 2, 0], [61, 15.25, 0, 0], [62, 15.5, 0, 0], [63, 15.75, 1, 0], [64, 16, 1, 0], [65, 16.25, 0, 0], [66, 16.5, 1, 0], [67, 16.75, 0, 0], [68, 17, 1, 0], [69, 17.25, 1, 0], [70, 17.5, 2, 0], [71, 17.75, 2, 0], [72, 18, 1, 0], [73, 18.25, 0, 0], [74, 18.5, 1, 0], [75, 18.75, 0, 0], [76, 19, 1, 0], [77, 19.25, 1, 0], [78, 19.5, 2, 0], [79, 19.75, 2, 0], [80, 20, 1, 0], [81, 20.25, 0, 0], [82, 20.5, 1, 0], [83, 20.75, 0, 0], [84, 21, 1, 0], [85, 21.25, 1, 0], [86, 21.5, 2, 0], [87, 21.75, 2, 0], [88, 22, 1, 0], [89, 22.25, 0, 0], [90, 22.5, 1, 0], [91, 22.75, 0, 0]], P: [[0, 0, 0, 0]] }, bajo: { A: [[0, 0, 0, 0], [2, 0.6667, 0, 0], [4, 1, 0, 0], [6, 1.6667, 0, 0], [8, 2, 0, 0], [10, 2.6667, 0, 0], [12, 3, 1, 0], [14, 3.6667, 1, 0], [16, 4, 0, 0], [18, 4.6667, 0, 0], [20, 5, 0, 0], [22, 5.6667, 0, 0], [24, 6, 0, 0], [26, 6.6667, 0, 0], [28, 7, 2, 0], [30, 7.6667, 0, 0], [32, 8, 1, 0], [34, 8.6667, 1, 0], [36, 9, 1, 0], [38, 9.6667, 1, 0], [40, 10, 1, 0], [42, 10.6667, 1, 0], [44, 11, 2, 0], [46, 11.6667, 2, 0], [48, 12, 0, 0], [50, 12.6667, 0, 0], [52, 13, 0, 0], [54, 13.6667, 0, 0], [56, 14, 0, 0], [58, 14.6667, 0, 0], [60, 15, 2, 0], [62, 15.6667, 0, 0], [64, 16, 1, 0], [66, 16.6667, 1, 0], [68, 17, 1, 0], [70, 17.6667, 1, 0], [72, 18, 1, 0], [74, 18.6667, 1, 0], [76, 19, 1, 0], [78, 19.6667, 0, 0], [80, 20, 1, 0], [82, 20.6667, 1, 0], [84, 21, 1, 0], [86, 21.6667, 1, 0], [88, 22, 1, 0], [90, 22.6667, 1, 0], [92, 23, 2, 0], [94, 23.6667, 2, 0], [96, 24, 0, 0], [98, 24.6667, 0, 0], [100, 25, 0, 0], [102, 25.6667, 0, 0], [104, 26, 0, 0], [106, 26.6667, 0, 0], [108, 27, 1, 0], [110, 27.6667, 1, 0], [112, 28, 0, 0], [114, 28.6667, 0, 0], [116, 29, 0, 0], [118, 29.6667, 0, 0], [120, 30, 0, 0], [122, 30.6667, 0, 0], [124, 31, 2, 0], [126, 31.6667, 0, 0]], B: [[0, 0, 1, 0], [2, 0.6667, 1, 0], [4, 1, 1, 0], [6, 1.6667, 1, 0], [8, 2, 1, 0], [10, 2.6667, 1, 0], [12, 3, 1, 0], [14, 3.6667, 0, 0], [16, 4, 1, 0], [18, 4.6667, 1, 0], [20, 5, 1, 0], [22, 5.6667, 1, 0], [24, 6, 1, 0], [26, 6.6667, 1, 0], [28, 7, 2, 0], [30, 7.6667, 2, 0], [32, 8, 0, 0], [34, 8.6667, 0, 0], [36, 9, 0, 0], [38, 9.6667, 0, 0], [40, 10, 0, 0], [42, 10.6667, 0, 0], [44, 11, 1, 0], [46, 11.6667, 1, 0], [48, 12, 0, 0], [50, 12.6667, 0, 0], [52, 13, 0, 0], [54, 13.6667, 0, 0], [56, 14, 0, 0], [58, 14.6667, 0, 0], [60, 15, 2, 0], [62, 15.6667, 0, 0]], S: [[0, 0, 0, 0], [2, 0.6667, 0, 0], [4, 1, 0, 0], [6, 1.6667, 0, 0], [8, 2, 0, 0], [10, 2.6667, 0, 0], [12, 3, 1, 0], [14, 3.6667, 1, 0], [16, 4, 0, 0], [18, 4.6667, 0, 0], [20, 5, 0, 0], [22, 5.6667, 0, 0], [24, 6, 0, 0], [26, 6.6667, 0, 0], [28, 7, 2, 0], [30, 7.6667, 0, 0], [32, 8, 1, 0], [34, 8.6667, 1, 0], [36, 9, 1, 0], [38, 9.6667, 1, 0], [40, 10, 1, 0], [42, 10.6667, 1, 0], [44, 11, 2, 0], [46, 11.6667, 2, 0], [48, 12, 0, 0], [50, 12.6667, 0, 0], [52, 13, 0, 0], [54, 13.6667, 0, 0], [56, 14, 0, 0], [58, 14.6667, 0, 0], [60, 15, 2, 0], [62, 15.6667, 0, 0], [64, 16, 1, 0], [66, 16.6667, 1, 0], [68, 17, 1, 0], [70, 17.6667, 1, 0], [72, 18, 1, 0], [74, 18.6667, 1, 0], [76, 19, 1, 0], [78, 19.6667, 0, 0], [80, 20, 1, 0], [82, 20.6667, 1, 0], [84, 21, 1, 0], [86, 21.6667, 1, 0], [88, 22, 1, 0], [90, 22.6667, 1, 0], [92, 23, 2, 0], [94, 23.6667, 2, 0], [96, 24, 0, 0], [98, 24.6667, 0, 0], [100, 25, 0, 0], [102, 25.6667, 0, 0], [104, 26, 0, 0], [106, 26.6667, 0, 0], [108, 27, 1, 0], [110, 27.6667, 1, 0], [112, 28, 0, 0], [114, 28.6667, 0, 0], [116, 29, 0, 0], [118, 29.6667, 0, 0], [120, 30, 0, 0], [122, 30.6667, 0, 0], [124, 31, 2, 0], [126, 31.6667, 0, 0]], F: [[0, 0, 0, 0]], R: [[0, 0, 0, 0], [2, 0.5, 0, 0], [4, 1, 0, 0], [6, 1.5, 0, 0], [8, 2, 0, 0], [10, 2.5, 0, 0], [12, 3, 0, 0], [14, 3.5, 0, 0], [16, 4, 0, 0], [17, 4.25, 0, 0], [18, 4.5, 0, 0], [19, 4.75, 0, 0], [20, 5, 0, 0], [21, 5.25, 0, 0], [22, 5.5, 0, 0], [23, 5.75, 0, 0], [24, 6, 0, 0], [25, 6.25, 0, 0], [26, 6.5, 0, 0], [27, 6.75, 0, 0]], G: [[0, 0, 0, 0], [8, 2, 1, 0], [16, 4, 2, 0]], X: [[0, 0, 0, 0], [2, 0.5, 0, 0], [4, 1, 0, 0], [6, 1.5, 0, 0], [8, 2, 0, 0], [10, 2.5, 0, 0], [12, 3, 0, 0], [14, 3.5, 0, 0], [16, 4, 0, 0], [17, 4.25, 0, 0], [18, 4.5, 0, 0], [19, 4.75, 0, 0], [20, 5, 0, 0], [21, 5.25, 0, 0], [22, 5.5, 0, 0], [23, 5.75, 0, 0], [24, 6, 0, 0], [25, 6.25, 0, 0], [26, 6.5, 0, 0], [27, 6.75, 0, 0], [28, 7, 0, 0], [29, 7.25, 0, 0], [30, 7.5, 0, 0], [31, 7.75, 0, 0], [32, 8, 0, 0], [33, 8.25, 0, 0], [34, 8.5, 0, 0], [35, 8.75, 0, 0], [36, 9, 0, 0], [37, 9.25, 0, 0], [38, 9.5, 0, 0], [39, 9.75, 0, 0], [40, 10, 0, 0], [41, 10.25, 0, 0], [42, 10.5, 0, 0], [43, 10.75, 0, 0], [44, 11, 0, 0], [45, 11.25, 0, 0], [46, 11.5, 0, 0], [47, 11.75, 0, 0], [48, 12, 0, 0], [49, 12.25, 0, 0], [50, 12.5, 0, 0], [51, 12.75, 0, 0], [52, 13, 0, 0], [53, 13.25, 0, 0], [54, 13.5, 0, 0], [55, 13.75, 0, 0], [56, 14, 0, 0], [57, 14.25, 0, 0], [58, 14.5, 0, 0], [59, 14.75, 0, 0], [60, 15, 0, 0], [61, 15.25, 0, 0], [62, 15.5, 0, 0], [63, 15.75, 0, 0], [64, 16, 0, 0], [65, 16.25, 0, 0], [66, 16.5, 1, 0], [67, 16.75, 0, 0], [68, 17, 0, 0], [69, 17.25, 0, 0], [70, 17.5, 1, 0], [71, 17.75, 0, 0], [72, 18, 0, 0], [73, 18.25, 0, 0], [74, 18.5, 1, 0], [75, 18.75, 0, 0], [76, 19, 0, 0], [77, 19.25, 0, 0], [78, 19.5, 1, 0], [79, 19.75, 0, 0], [80, 20, 0, 0], [81, 20.25, 0, 0], [82, 20.5, 1, 0], [83, 20.75, 0, 0], [84, 21, 0, 0], [85, 21.25, 0, 0], [86, 21.5, 1, 0], [87, 21.75, 0, 0], [88, 22, 0, 0], [89, 22.25, 0, 0], [90, 22.5, 1, 0], [91, 22.75, 0, 0]], P: [[0, 0, 0, 0]] }, bateria: { A: [[0, 0, 0, 0], [0, 0, 2, 0], [2, 0.6667, 0, 1], [4, 1, 0, 0], [4, 1, 1, 0], [6, 1.6667, 0, 1], [8, 2, 0, 0], [8, 2, 2, 0], [10, 2.6667, 2, 0], [10, 2.6667, 0, 1], [12, 3, 0, 0], [12, 3, 1, 0], [14, 3.6667, 0, 1], [16, 4, 0, 0], [16, 4, 2, 0], [18, 4.6667, 0, 1], [20, 5, 0, 0], [20, 5, 1, 0], [22, 5.6667, 0, 1], [24, 6, 0, 0], [24, 6, 2, 0], [26, 6.6667, 2, 0], [26, 6.6667, 0, 1], [28, 7, 0, 0], [28, 7, 1, 0], [30, 7.6667, 0, 1], [32, 8, 0, 0], [32, 8, 2, 0], [34, 8.6667, 0, 1], [36, 9, 0, 0], [36, 9, 1, 0], [38, 9.6667, 0, 1], [40, 10, 0, 0], [40, 10, 2, 0], [42, 10.6667, 2, 0], [42, 10.6667, 0, 1], [44, 11, 0, 0], [44, 11, 1, 0], [46, 11.6667, 0, 1], [48, 12, 0, 0], [48, 12, 2, 0], [50, 12.6667, 0, 1], [52, 13, 0, 0], [52, 13, 1, 0], [54, 13.6667, 0, 1], [56, 14, 0, 0], [56, 14, 2, 0], [58, 14.6667, 2, 0], [58, 14.6667, 0, 1], [60, 15, 0, 0], [60, 15, 1, 0], [62, 15.6667, 0, 1], [64, 16, 0, 0], [64, 16, 2, 0], [66, 16.6667, 0, 1], [68, 17, 0, 0], [68, 17, 1, 0], [70, 17.6667, 0, 1], [72, 18, 0, 0], [72, 18, 2, 0], [74, 18.6667, 2, 0], [74, 18.6667, 0, 1], [76, 19, 0, 0], [76, 19, 1, 0], [78, 19.6667, 0, 1], [80, 20, 0, 0], [80, 20, 2, 0], [82, 20.6667, 0, 1], [84, 21, 0, 0], [84, 21, 1, 0], [86, 21.6667, 0, 1], [88, 22, 0, 0], [88, 22, 2, 0], [90, 22.6667, 2, 0], [90, 22.6667, 0, 1], [92, 23, 0, 0], [92, 23, 1, 0], [94, 23.6667, 0, 1], [96, 24, 0, 0], [96, 24, 2, 0], [98, 24.6667, 0, 1], [100, 25, 0, 0], [100, 25, 1, 0], [102, 25.6667, 0, 1], [104, 26, 0, 0], [104, 26, 2, 0], [106, 26.6667, 2, 0], [106, 26.6667, 0, 1], [108, 27, 0, 0], [108, 27, 1, 0], [110, 27.6667, 0, 1], [112, 28, 0, 0], [112, 28, 2, 0], [114, 28.6667, 0, 1], [116, 29, 1, 0], [118, 29.6667, 1, 0], [120, 30, 1, 0], [120, 30, 1, 0], [120, 30, 2, 0], [122, 30.6667, 1, 0], [124, 31, 1, 0], [124, 31, 2, 0], [124, 31, 2, 0], [126, 31.6667, 1, 0], [126, 31.6667, 2, 0], [127, 31.8333, 1, 0]], B: [[0, 0, 0, 0], [0, 0, 2, 0], [2, 0.6667, 0, 1], [4, 1, 0, 0], [4, 1, 1, 0], [4, 1, 2, 0], [6, 1.6667, 0, 1], [8, 2, 0, 0], [8, 2, 2, 0], [10, 2.6667, 2, 0], [10, 2.6667, 0, 1], [12, 3, 0, 0], [12, 3, 1, 0], [12, 3, 2, 0], [14, 3.6667, 0, 1], [16, 4, 0, 0], [16, 4, 2, 0], [18, 4.6667, 0, 1], [20, 5, 0, 0], [20, 5, 1, 0], [20, 5, 2, 0], [22, 5.6667, 0, 1], [24, 6, 0, 0], [24, 6, 2, 0], [26, 6.6667, 2, 0], [26, 6.6667, 0, 1], [28, 7, 0, 0], [28, 7, 1, 0], [28, 7, 2, 0], [30, 7.6667, 0, 1], [32, 8, 0, 0], [32, 8, 2, 0], [34, 8.6667, 0, 1], [36, 9, 0, 0], [36, 9, 1, 0], [36, 9, 2, 0], [38, 9.6667, 0, 1], [40, 10, 0, 0], [40, 10, 2, 0], [42, 10.6667, 2, 0], [42, 10.6667, 0, 1], [44, 11, 0, 0], [44, 11, 1, 0], [44, 11, 2, 0], [46, 11.6667, 0, 1], [48, 12, 0, 0], [48, 12, 2, 0], [50, 12.6667, 0, 1], [52, 13, 1, 0], [54, 13.6667, 1, 0], [56, 14, 1, 0], [56, 14, 1, 0], [56, 14, 2, 0], [58, 14.6667, 1, 0], [60, 15, 1, 0], [60, 15, 2, 0], [60, 15, 2, 0], [62, 15.6667, 1, 0], [62, 15.6667, 2, 0], [63, 15.8333, 1, 0]], S: [[0, 0, 0, 0], [0, 0, 2, 0], [2, 0.6667, 0, 1], [4, 1, 0, 0], [4, 1, 1, 0], [6, 1.6667, 0, 1], [8, 2, 0, 0], [8, 2, 2, 0], [10, 2.6667, 2, 0], [10, 2.6667, 0, 1], [12, 3, 0, 0], [12, 3, 1, 0], [14, 3.6667, 0, 1], [16, 4, 0, 0], [16, 4, 2, 0], [18, 4.6667, 0, 1], [20, 5, 0, 0], [20, 5, 1, 0], [22, 5.6667, 0, 1], [24, 6, 0, 0], [24, 6, 2, 0], [26, 6.6667, 2, 0], [26, 6.6667, 0, 1], [28, 7, 0, 0], [28, 7, 1, 0], [30, 7.6667, 0, 1], [32, 8, 0, 0], [32, 8, 2, 0], [34, 8.6667, 0, 1], [36, 9, 0, 0], [36, 9, 1, 0], [38, 9.6667, 0, 1], [40, 10, 0, 0], [40, 10, 2, 0], [42, 10.6667, 2, 0], [42, 10.6667, 0, 1], [44, 11, 0, 0], [44, 11, 1, 0], [46, 11.6667, 0, 1], [48, 12, 0, 0], [48, 12, 2, 0], [50, 12.6667, 0, 1], [52, 13, 0, 0], [52, 13, 1, 0], [54, 13.6667, 0, 1], [56, 14, 0, 0], [56, 14, 2, 0], [58, 14.6667, 2, 0], [58, 14.6667, 0, 1], [60, 15, 0, 0], [60, 15, 1, 0], [62, 15.6667, 0, 1], [64, 16, 0, 0], [64, 16, 2, 0], [66, 16.6667, 0, 1], [68, 17, 0, 0], [68, 17, 1, 0], [70, 17.6667, 0, 1], [72, 18, 0, 0], [72, 18, 2, 0], [74, 18.6667, 2, 0], [74, 18.6667, 0, 1], [76, 19, 0, 0], [76, 19, 1, 0], [78, 19.6667, 0, 1], [80, 20, 0, 0], [80, 20, 2, 0], [82, 20.6667, 0, 1], [84, 21, 0, 0], [84, 21, 1, 0], [86, 21.6667, 0, 1], [88, 22, 0, 0], [88, 22, 2, 0], [90, 22.6667, 2, 0], [90, 22.6667, 0, 1], [92, 23, 0, 0], [92, 23, 1, 0], [94, 23.6667, 0, 1], [96, 24, 0, 0], [96, 24, 2, 0], [98, 24.6667, 0, 1], [100, 25, 0, 0], [100, 25, 1, 0], [102, 25.6667, 0, 1], [104, 26, 0, 0], [104, 26, 2, 0], [106, 26.6667, 2, 0], [106, 26.6667, 0, 1], [108, 27, 0, 0], [108, 27, 1, 0], [110, 27.6667, 0, 1], [112, 28, 0, 0], [112, 28, 2, 0], [114, 28.6667, 0, 1], [116, 29, 1, 0], [118, 29.6667, 1, 0], [120, 30, 1, 0], [120, 30, 1, 0], [120, 30, 2, 0], [122, 30.6667, 1, 0], [124, 31, 1, 0], [124, 31, 2, 0], [124, 31, 2, 0], [126, 31.6667, 1, 0], [126, 31.6667, 2, 0], [127, 31.8333, 1, 0]], F: [[0, 0, 2, 0]], R: [[0, 0, 1, 0], [0, 0, 2, 0], [2, 0.5, 1, 0], [2, 0.5, 2, 0], [4, 1, 1, 0], [4, 1, 2, 0], [6, 1.5, 1, 0], [6, 1.5, 2, 0], [8, 2, 1, 0], [8, 2, 2, 0], [10, 2.5, 1, 0], [10, 2.5, 2, 0], [11, 2.75, 1, 0], [12, 3, 1, 0], [12, 3, 2, 0], [13, 3.25, 1, 0], [14, 3.5, 1, 0], [14, 3.5, 2, 0], [15, 3.75, 1, 0], [16, 4, 1, 0], [16, 4, 2, 0], [16, 4, 2, 0], [17, 4.25, 1, 0], [18, 4.5, 1, 0], [18, 4.5, 2, 0], [18, 4.5, 2, 0], [19, 4.75, 1, 0], [20, 5, 1, 0], [20, 5, 2, 0], [20, 5, 2, 0], [21, 5.25, 1, 0], [22, 5.5, 1, 0], [22, 5.5, 2, 0], [22, 5.5, 2, 0], [23, 5.75, 1, 0], [24, 6, 1, 0], [24, 6, 2, 0], [24, 6, 2, 0], [25, 6.25, 1, 0], [26, 6.5, 1, 0], [26, 6.5, 2, 0], [26, 6.5, 2, 0], [27, 6.75, 1, 0]], G: [[0, 0, 2, 0], [8, 2, 1, 0], [8, 2, 1, 0], [16, 4, 2, 0], [16, 4, 2, 0]], X: [[0, 0, 1, 0], [0, 0, 2, 0], [2, 0.5, 1, 0], [2, 0.5, 2, 0], [4, 1, 1, 0], [4, 1, 2, 0], [6, 1.5, 1, 0], [6, 1.5, 2, 0], [8, 2, 1, 0], [8, 2, 2, 0], [10, 2.5, 1, 0], [10, 2.5, 2, 0], [11, 2.75, 1, 0], [12, 3, 1, 0], [12, 3, 2, 0], [13, 3.25, 1, 0], [14, 3.5, 1, 0], [14, 3.5, 2, 0], [15, 3.75, 1, 0], [16, 4, 1, 0], [16, 4, 2, 0], [18, 4.5, 1, 0], [18, 4.5, 2, 0], [20, 5, 1, 0], [20, 5, 2, 0], [22, 5.5, 1, 0], [22, 5.5, 2, 0], [24, 6, 1, 0], [24, 6, 2, 0], [26, 6.5, 1, 0], [26, 6.5, 2, 0], [27, 6.75, 1, 0], [28, 7, 1, 0], [28, 7, 2, 0], [29, 7.25, 1, 0], [30, 7.5, 1, 0], [30, 7.5, 2, 0], [31, 7.75, 1, 0], [32, 8, 1, 0], [32, 8, 2, 0], [32, 8, 2, 0], [33, 8.25, 1, 0], [34, 8.5, 1, 0], [34, 8.5, 2, 0], [35, 8.75, 1, 0], [36, 9, 1, 0], [36, 9, 2, 0], [36, 9, 2, 0], [37, 9.25, 1, 0], [38, 9.5, 1, 0], [38, 9.5, 2, 0], [39, 9.75, 1, 0], [40, 10, 1, 0], [40, 10, 2, 0], [40, 10, 2, 0], [41, 10.25, 1, 0], [42, 10.5, 1, 0], [42, 10.5, 2, 0], [43, 10.75, 1, 0], [44, 11, 1, 0], [44, 11, 2, 0], [44, 11, 2, 0], [45, 11.25, 1, 0], [46, 11.5, 1, 0], [46, 11.5, 2, 0], [47, 11.75, 1, 0], [48, 12, 1, 0], [48, 12, 2, 0], [48, 12, 2, 0], [49, 12.25, 1, 0], [50, 12.5, 1, 0], [50, 12.5, 2, 0], [51, 12.75, 1, 0], [52, 13, 1, 0], [52, 13, 2, 0], [52, 13, 2, 0], [53, 13.25, 1, 0], [54, 13.5, 1, 0], [54, 13.5, 2, 0], [55, 13.75, 1, 0], [56, 14, 1, 0], [56, 14, 2, 0], [56, 14, 2, 0], [57, 14.25, 1, 0], [58, 14.5, 1, 0], [58, 14.5, 2, 0], [59, 14.75, 1, 0], [60, 15, 1, 0], [60, 15, 2, 0], [60, 15, 2, 0], [61, 15.25, 1, 0], [62, 15.5, 1, 0], [62, 15.5, 2, 0], [63, 15.75, 1, 0], [64, 16, 1, 0], [64, 16, 2, 0], [64, 16, 2, 0], [65, 16.25, 2, 0], [66, 16.5, 1, 0], [66, 16.5, 2, 0], [66, 16.5, 2, 0], [67, 16.75, 1, 0], [67, 16.75, 2, 0], [68, 17, 1, 0], [68, 17, 2, 0], [68, 17, 2, 0], [69, 17.25, 2, 0], [70, 17.5, 1, 0], [70, 17.5, 2, 0], [70, 17.5, 2, 0], [71, 17.75, 1, 0], [71, 17.75, 2, 0], [72, 18, 1, 0], [72, 18, 2, 0], [72, 18, 2, 0], [73, 18.25, 2, 0], [74, 18.5, 1, 0], [74, 18.5, 2, 0], [74, 18.5, 2, 0], [75, 18.75, 1, 0], [75, 18.75, 2, 0], [76, 19, 1, 0], [76, 19, 2, 0], [76, 19, 2, 0], [77, 19.25, 1, 0], [77, 19.25, 2, 0], [78, 19.5, 1, 0], [78, 19.5, 2, 0], [78, 19.5, 2, 0], [79, 19.75, 1, 0], [79, 19.75, 2, 0], [80, 20, 1, 0], [80, 20, 2, 0], [80, 20, 2, 0], [81, 20.25, 1, 0], [82, 20.5, 1, 0], [82, 20.5, 2, 0], [82, 20.5, 2, 0], [83, 20.75, 1, 0], [84, 21, 1, 0], [84, 21, 2, 0], [84, 21, 2, 0], [85, 21.25, 1, 0], [86, 21.5, 1, 0], [86, 21.5, 2, 0], [86, 21.5, 2, 0], [87, 21.75, 1, 0], [88, 22, 1, 0], [88, 22, 2, 0], [88, 22, 2, 0], [89, 22.25, 1, 0], [90, 22.5, 1, 0], [90, 22.5, 2, 0], [90, 22.5, 2, 0], [91, 22.75, 1, 0]], P: [[0, 0, 1, 0], [0, 0, 2, 0], [0, 0, 2, 0]] }, teclado: { A: [[0, 0, 0, 0], [4, 1, 1, 0], [6, 1.6667, 0, 0], [8, 2, 1, 0], [12, 3, 2, 0], [14, 3.6667, 1, 0], [16, 4, 0, 0], [20, 5, 1, 0], [22, 5.6667, 0, 0], [24, 6, 0, 0], [28, 7, 1, 0], [30, 7.6667, 0, 0], [32, 8, 0, 0], [36, 9, 1, 0], [38, 9.6667, 0, 0], [40, 10, 1, 0], [44, 11, 2, 0], [46, 11.6667, 1, 0], [48, 12, 0, 0], [52, 13, 1, 0], [54, 13.6667, 0, 0], [56, 14, 0, 0], [60, 15, 1, 0], [62, 15.6667, 0, 0], [64, 16, 0, 0], [68, 17, 0, 0], [70, 17.6667, 0, 0], [72, 18, 1, 0], [76, 19, 2, 0], [78, 19.6667, 1, 0], [80, 20, 0, 0], [84, 21, 1, 0], [86, 21.6667, 0, 0], [88, 22, 1, 0], [92, 23, 2, 0], [94, 23.6667, 1, 0], [96, 24, 0, 0], [100, 25, 1, 0], [102, 25.6667, 0, 0], [104, 26, 1, 0], [108, 27, 2, 0], [110, 27.6667, 1, 0], [112, 28, 0, 0], [116, 29, 1, 0], [118, 29.6667, 0, 0], [120, 30, 0, 0], [124, 31, 1, 0], [126, 31.6667, 0, 0]], B: [[0, 0, 1, 0], [6, 1.6667, 1, 0], [8, 2, 1, 0], [14, 3.6667, 0, 0], [16, 4, 0, 0], [20, 5, 1, 0], [24, 6, 2, 0], [32, 8, 2, 0], [36, 9, 1, 0], [38, 9.6667, 0, 0], [40, 10, 0, 0], [42, 10.6667, 0, 0], [44, 11, 1, 0], [48, 12, 1, 0]], S: [[0, 0, 0, 0], [4, 1, 1, 0], [6, 1.6667, 0, 0], [8, 2, 1, 0], [12, 3, 2, 0], [14, 3.6667, 1, 0], [16, 4, 0, 0], [20, 5, 1, 0], [22, 5.6667, 0, 0], [24, 6, 0, 0], [28, 7, 1, 0], [30, 7.6667, 0, 0], [32, 8, 0, 0], [36, 9, 1, 0], [38, 9.6667, 0, 0], [40, 10, 1, 0], [44, 11, 2, 0], [46, 11.6667, 1, 0], [48, 12, 0, 0], [52, 13, 1, 0], [54, 13.6667, 0, 0], [56, 14, 0, 0], [60, 15, 1, 0], [62, 15.6667, 0, 0], [64, 16, 0, 0], [68, 17, 0, 0], [70, 17.6667, 0, 0], [72, 18, 1, 0], [76, 19, 2, 0], [78, 19.6667, 1, 0], [80, 20, 0, 0], [84, 21, 1, 0], [86, 21.6667, 0, 0], [88, 22, 1, 0], [92, 23, 2, 0], [94, 23.6667, 1, 0], [96, 24, 0, 0], [100, 25, 1, 0], [102, 25.6667, 0, 0], [104, 26, 1, 0], [108, 27, 2, 0], [110, 27.6667, 1, 0], [112, 28, 0, 0], [116, 29, 1, 0], [118, 29.6667, 0, 0], [120, 30, 0, 0], [124, 31, 1, 0], [126, 31.6667, 0, 0]], F: [[0, 0, 0, 0]], R: [[0, 0, 0, 0], [2, 0.5, 1, 0], [4, 1, 2, 0], [6, 1.5, 0, 0], [8, 2, 1, 0], [10, 2.5, 2, 0], [12, 3, 0, 0], [14, 3.5, 1, 0], [16, 4, 0, 0], [18, 4.5, 1, 0], [20, 5, 2, 0], [22, 5.5, 0, 0], [24, 6, 1, 0], [26, 6.5, 2, 0]], G: [[0, 0, 0, 0], [8, 2, 1, 0], [16, 4, 2, 0]], X: [[0, 0, 0, 0], [2, 0.5, 1, 0], [4, 1, 2, 0], [6, 1.5, 0, 0], [8, 2, 1, 0], [10, 2.5, 2, 0], [12, 3, 0, 0], [14, 3.5, 1, 0], [16, 4, 0, 0], [18, 4.5, 1, 0], [20, 5, 2, 0], [22, 5.5, 0, 0], [24, 6, 1, 0], [26, 6.5, 2, 0], [28, 7, 0, 0], [30, 7.5, 1, 0], [32, 8, 0, 0], [34, 8.5, 1, 0], [36, 9, 2, 0], [38, 9.5, 0, 0], [40, 10, 1, 0], [42, 10.5, 2, 0], [44, 11, 0, 0], [46, 11.5, 1, 0], [48, 12, 0, 0], [50, 12.5, 1, 0], [52, 13, 2, 0], [54, 13.5, 0, 0], [56, 14, 1, 0], [58, 14.5, 2, 0], [60, 15, 0, 0], [62, 15.5, 1, 0], [64, 16, 0, 0], [66, 16.5, 1, 0], [68, 17, 2, 0], [70, 17.5, 0, 0], [72, 18, 1, 0], [74, 18.5, 2, 0], [76, 19, 0, 0], [78, 19.5, 1, 0], [80, 20, 0, 0], [82, 20.5, 1, 0], [84, 21, 2, 0], [86, 21.5, 0, 0], [88, 22, 1, 0], [90, 22.5, 2, 0]], P: [[0, 0, 0, 0]] } } }, ultima: { bpm: 142, secciones: { A: { compases: 8, inicio: 0.5 }, B: { compases: 4, inicio: 15.71127 }, S: { compases: 8, inicio: 24.16197 }, F: { compases: 1, inicio: 39.37324 }, R: { compases: 2, inicio: 42.75352 }, G: { compases: 2, inicio: 47.82394 }, X: { compases: 6, inicio: 52.89437 }, P: { compases: 2, inicio: 64.72535 } }, cola: 1.6701, notas: { guitarra: { A: [[0, 0, 0, 0], [4, 1, 1, 0], [6, 1.5, 1, 0], [8, 2, 0, 0], [12, 3, 0, 0], [16, 4, 0, 0], [20, 5, 1, 0], [22, 5.5, 1, 0], [24, 6, 2, 0], [26, 6.5, 2, 0], [28, 7, 2, 0], [30, 7.5, 1, 0], [32, 8, 0, 0], [36, 9, 1, 0], [38, 9.5, 1, 0], [40, 10, 0, 0], [44, 11, 0, 0], [48, 12, 0, 0], [52, 13, 0, 0], [54, 13.5, 0, 0], [56, 14, 0, 0], [60, 15, 0, 0], [64, 16, 0, 0], [68, 17, 1, 0], [70, 17.5, 1, 0], [72, 18, 0, 0], [76, 19, 0, 0], [80, 20, 0, 0], [84, 21, 1, 0], [86, 21.5, 1, 0], [88, 22, 2, 0], [90, 22.5, 2, 0], [92, 23, 2, 0], [94, 23.5, 1, 0], [96, 24, 0, 0], [100, 25, 1, 0], [102, 25.5, 1, 0], [104, 26, 0, 0], [108, 27, 0, 0], [112, 28, 0, 0], [116, 29, 0, 0], [118, 29.5, 0, 0], [120, 30, 0, 0], [124, 31, 0, 0]], B: [[0, 0, 0, 0], [4, 1, 1, 0], [6, 1.5, 2, 0], [12, 3, 1, 0], [16, 4, 0, 0], [20, 5, 1, 0], [24, 6, 2, 0], [32, 8, 1, 0], [36, 9, 2, 0], [38, 9.5, 1, 0], [42, 10.5, 1, 0], [44, 11, 0, 0], [48, 12, 0, 0]], S: [[0, 0, 0, 0], [4, 1, 1, 0], [6, 1.5, 1, 0], [8, 2, 1, 0], [12, 3, 0, 0], [16, 4, 1, 0], [18, 4.5, 1, 0], [20, 5, 0, 0], [22, 5.5, 0, 0], [24, 6, 0, 0], [26, 6.5, 0, 0], [28, 7, 0, 0], [30, 7.5, 0, 0], [32, 8, 2, 0], [36, 9, 2, 0], [40, 10, 2, 0], [42, 10.5, 1, 0], [44, 11, 1, 0], [48, 12, 1, 0], [52, 13, 1, 0], [56, 14, 2, 0], [64, 16, 2, 0], [66, 16.5, 2, 0], [68, 17, 1, 0], [70, 17.5, 2, 0], [72, 18, 2, 0], [74, 18.5, 1, 0], [76, 19, 1, 0], [78, 19.5, 1, 0], [80, 20, 1, 0], [86, 21.5, 0, 0], [88, 22, 0, 0], [90, 22.5, 0, 0], [92, 23, 0, 0], [96, 24, 0, 0], [98, 24.5, 1, 0], [100, 25, 1, 0], [102, 25.5, 1, 0], [104, 26, 1, 0], [106, 26.5, 0, 0], [108, 27, 0, 0], [110, 27.5, 0, 0], [112, 28, 1, 0], [116, 29, 1, 0], [120, 30, 1, 0]], F: [[0, 0, 0, 0]], R: [[0, 0, 2, 0], [8, 2, 1, 0], [16, 4, 0, 0], [17, 4.25, 1, 0], [18, 4.5, 2, 0], [19, 4.75, 0, 0], [20, 5, 0, 0], [21, 5.25, 1, 0], [22, 5.5, 2, 0], [23, 5.75, 0, 0], [24, 6, 0, 0], [25, 6.25, 1, 0], [26, 6.5, 2, 0], [27, 6.75, 0, 0]], G: [[0, 0, 1, 0], [8, 2, 0, 0], [16, 4, 2, 0]], X: [[0, 0, 2, 0], [8, 2, 1, 0], [16, 4, 1, 0], [24, 6, 0, 0], [32, 8, 1, 0], [33, 8.25, 2, 0], [34, 8.5, 0, 0], [35, 8.75, 0, 0], [36, 9, 1, 0], [37, 9.25, 2, 0], [38, 9.5, 0, 0], [39, 9.75, 0, 0], [40, 10, 1, 0], [41, 10.25, 2, 0], [42, 10.5, 0, 0], [43, 10.75, 0, 0], [44, 11, 1, 0], [45, 11.25, 2, 0], [46, 11.5, 0, 0], [47, 11.75, 0, 0], [48, 12, 2, 0], [49, 12.25, 0, 0], [50, 12.5, 0, 0], [51, 12.75, 1, 0], [52, 13, 2, 0], [53, 13.25, 0, 0], [54, 13.5, 0, 0], [55, 13.75, 1, 0], [56, 14, 2, 0], [57, 14.25, 0, 0], [58, 14.5, 0, 0], [59, 14.75, 1, 0], [60, 15, 2, 0], [61, 15.25, 0, 0], [62, 15.5, 0, 0], [63, 15.75, 1, 0], [64, 16, 1, 0], [65, 16.25, 0, 0], [66, 16.5, 1, 0], [67, 16.75, 0, 0], [68, 17, 1, 0], [69, 17.25, 1, 0], [70, 17.5, 2, 0], [71, 17.75, 2, 0], [72, 18, 1, 0], [73, 18.25, 0, 0], [74, 18.5, 1, 0], [75, 18.75, 0, 0], [76, 19, 1, 0], [77, 19.25, 1, 0], [78, 19.5, 2, 0], [79, 19.75, 2, 0], [80, 20, 1, 0], [81, 20.25, 0, 0], [82, 20.5, 1, 0], [83, 20.75, 0, 0], [84, 21, 1, 0], [85, 21.25, 1, 0], [86, 21.5, 2, 0], [87, 21.75, 2, 0], [88, 22, 1, 0], [89, 22.25, 0, 0], [90, 22.5, 1, 0], [91, 22.75, 0, 0]], P: [[0, 0, 0, 0]] }, bajo: { A: [[0, 0, 2, 0], [2, 0.5, 2, 0], [4, 1, 2, 0], [6, 1.5, 2, 0], [8, 2, 1, 0], [10, 2.5, 1, 0], [12, 3, 0, 0], [14, 3.5, 0, 0], [16, 4, 2, 0], [18, 4.5, 2, 0], [20, 5, 2, 0], [22, 5.5, 2, 0], [24, 6, 0, 0], [26, 6.5, 1, 0], [28, 7, 0, 0], [30, 7.5, 0, 0], [32, 8, 2, 0], [34, 8.5, 2, 0], [36, 9, 2, 0], [38, 9.5, 2, 0], [40, 10, 1, 0], [42, 10.5, 1, 0], [44, 11, 0, 0], [46, 11.5, 0, 0], [48, 12, 0, 0], [50, 12.5, 0, 0], [52, 13, 0, 0], [54, 13.5, 0, 0], [56, 14, 0, 0], [58, 14.5, 0, 0], [60, 15, 0, 0], [62, 15.5, 0, 0], [64, 16, 2, 0], [66, 16.5, 2, 0], [68, 17, 2, 0], [70, 17.5, 2, 0], [72, 18, 1, 0], [74, 18.5, 1, 0], [76, 19, 0, 0], [78, 19.5, 0, 0], [80, 20, 2, 0], [82, 20.5, 2, 0], [84, 21, 2, 0], [86, 21.5, 2, 0], [88, 22, 0, 0], [90, 22.5, 1, 0], [92, 23, 0, 0], [94, 23.5, 0, 0], [96, 24, 2, 0], [98, 24.5, 2, 0], [100, 25, 2, 0], [102, 25.5, 2, 0], [104, 26, 1, 0], [106, 26.5, 1, 0], [108, 27, 0, 0], [110, 27.5, 0, 0], [112, 28, 0, 0], [114, 28.5, 0, 0], [116, 29, 0, 0], [118, 29.5, 0, 0], [120, 30, 0, 0], [122, 30.5, 0, 0], [124, 31, 0, 0], [126, 31.5, 0, 0]], B: [[0, 0, 0, 0], [2, 0.5, 0, 0], [4, 1, 0, 0], [6, 1.5, 0, 0], [8, 2, 0, 0], [10, 2.5, 0, 0], [12, 3, 0, 0], [14, 3.5, 0, 0], [16, 4, 1, 0], [18, 4.5, 1, 0], [20, 5, 1, 0], [22, 5.5, 1, 0], [24, 6, 1, 0], [26, 6.5, 1, 0], [28, 7, 1, 0], [30, 7.5, 1, 0], [32, 8, 2, 0], [34, 8.5, 2, 0], [36, 9, 2, 0], [38, 9.5, 2, 0], [40, 10, 2, 0], [42, 10.5, 2, 0], [44, 11, 2, 0], [46, 11.5, 2, 0], [48, 12, 2, 0], [50, 12.5, 2, 0], [52, 13, 2, 0], [54, 13.5, 2, 0], [56, 14, 2, 0], [58, 14.5, 2, 0], [60, 15, 2, 0], [62, 15.5, 2, 0]], S: [[0, 0, 2, 0], [2, 0.5, 2, 0], [4, 1, 2, 0], [6, 1.5, 2, 0], [8, 2, 1, 0], [10, 2.5, 1, 0], [12, 3, 0, 0], [14, 3.5, 0, 0], [16, 4, 2, 0], [18, 4.5, 2, 0], [20, 5, 2, 0], [22, 5.5, 2, 0], [24, 6, 0, 0], [26, 6.5, 1, 0], [28, 7, 0, 0], [30, 7.5, 0, 0], [32, 8, 2, 0], [34, 8.5, 2, 0], [36, 9, 2, 0], [38, 9.5, 2, 0], [40, 10, 1, 0], [42, 10.5, 1, 0], [44, 11, 0, 0], [46, 11.5, 0, 0], [48, 12, 0, 0], [50, 12.5, 0, 0], [52, 13, 0, 0], [54, 13.5, 0, 0], [56, 14, 0, 0], [58, 14.5, 0, 0], [60, 15, 0, 0], [62, 15.5, 0, 0], [64, 16, 2, 0], [66, 16.5, 2, 0], [68, 17, 2, 0], [70, 17.5, 2, 0], [72, 18, 1, 0], [74, 18.5, 1, 0], [76, 19, 0, 0], [78, 19.5, 0, 0], [80, 20, 2, 0], [82, 20.5, 2, 0], [84, 21, 2, 0], [86, 21.5, 2, 0], [88, 22, 0, 0], [90, 22.5, 1, 0], [92, 23, 0, 0], [94, 23.5, 0, 0], [96, 24, 2, 0], [98, 24.5, 2, 0], [100, 25, 2, 0], [102, 25.5, 2, 0], [104, 26, 1, 0], [106, 26.5, 1, 0], [108, 27, 0, 0], [110, 27.5, 0, 0], [112, 28, 0, 0], [114, 28.5, 0, 0], [116, 29, 0, 0], [118, 29.5, 0, 0], [120, 30, 0, 0], [122, 30.5, 0, 0], [124, 31, 0, 0], [126, 31.5, 0, 0]], F: [[0, 0, 0, 0]], R: [[0, 0, 0, 0], [2, 0.5, 0, 0], [4, 1, 0, 0], [6, 1.5, 0, 0], [8, 2, 0, 0], [10, 2.5, 0, 0], [12, 3, 0, 0], [14, 3.5, 0, 0], [16, 4, 0, 0], [17, 4.25, 0, 0], [18, 4.5, 0, 0], [19, 4.75, 0, 0], [20, 5, 0, 0], [21, 5.25, 0, 0], [22, 5.5, 0, 0], [23, 5.75, 0, 0], [24, 6, 0, 0], [25, 6.25, 0, 0], [26, 6.5, 0, 0], [27, 6.75, 0, 0]], G: [[0, 0, 0, 0], [8, 2, 1, 0], [16, 4, 0, 0]], X: [[0, 0, 0, 0], [2, 0.5, 0, 0], [4, 1, 0, 0], [6, 1.5, 0, 0], [8, 2, 0, 0], [10, 2.5, 0, 0], [12, 3, 0, 0], [14, 3.5, 0, 0], [16, 4, 0, 0], [17, 4.25, 0, 0], [18, 4.5, 0, 0], [19, 4.75, 0, 0], [20, 5, 0, 0], [21, 5.25, 0, 0], [22, 5.5, 0, 0], [23, 5.75, 0, 0], [24, 6, 0, 0], [25, 6.25, 0, 0], [26, 6.5, 0, 0], [27, 6.75, 0, 0], [28, 7, 0, 0], [29, 7.25, 0, 0], [30, 7.5, 0, 0], [31, 7.75, 0, 0], [32, 8, 0, 0], [33, 8.25, 0, 0], [34, 8.5, 0, 0], [35, 8.75, 0, 0], [36, 9, 0, 0], [37, 9.25, 0, 0], [38, 9.5, 0, 0], [39, 9.75, 0, 0], [40, 10, 0, 0], [41, 10.25, 0, 0], [42, 10.5, 0, 0], [43, 10.75, 0, 0], [44, 11, 0, 0], [45, 11.25, 0, 0], [46, 11.5, 0, 0], [47, 11.75, 0, 0], [48, 12, 0, 0], [49, 12.25, 0, 0], [50, 12.5, 0, 0], [51, 12.75, 0, 0], [52, 13, 0, 0], [53, 13.25, 0, 0], [54, 13.5, 0, 0], [55, 13.75, 0, 0], [56, 14, 0, 0], [57, 14.25, 0, 0], [58, 14.5, 0, 0], [59, 14.75, 0, 0], [60, 15, 0, 0], [61, 15.25, 0, 0], [62, 15.5, 0, 0], [63, 15.75, 0, 0], [64, 16, 0, 0], [65, 16.25, 0, 0], [66, 16.5, 0, 0], [67, 16.75, 0, 0], [68, 17, 0, 0], [69, 17.25, 0, 0], [70, 17.5, 0, 0], [71, 17.75, 0, 0], [72, 18, 0, 0], [73, 18.25, 0, 0], [74, 18.5, 0, 0], [75, 18.75, 0, 0], [76, 19, 0, 0], [77, 19.25, 0, 0], [78, 19.5, 0, 0], [79, 19.75, 0, 0], [80, 20, 0, 0], [81, 20.25, 0, 0], [82, 20.5, 0, 0], [83, 20.75, 0, 0], [84, 21, 0, 0], [85, 21.25, 0, 0], [86, 21.5, 0, 0], [87, 21.75, 0, 0], [88, 22, 0, 0], [89, 22.25, 0, 0], [90, 22.5, 0, 0], [91, 22.75, 0, 0]], P: [[0, 0, 0, 0]] }, bateria: { A: [[0, 0, 0, 0], [0, 0, 2, 0], [2, 0.5, 0, 1], [4, 1, 0, 0], [4, 1, 1, 0], [6, 1.5, 0, 1], [8, 2, 0, 0], [8, 2, 2, 0], [10, 2.5, 2, 0], [10, 2.5, 0, 1], [12, 3, 0, 0], [12, 3, 1, 0], [14, 3.5, 0, 1], [16, 4, 0, 0], [16, 4, 2, 0], [18, 4.5, 0, 1], [20, 5, 0, 0], [20, 5, 1, 0], [22, 5.5, 0, 1], [24, 6, 0, 0], [24, 6, 2, 0], [26, 6.5, 2, 0], [26, 6.5, 0, 1], [28, 7, 0, 0], [28, 7, 1, 0], [30, 7.5, 0, 1], [32, 8, 0, 0], [32, 8, 2, 0], [34, 8.5, 0, 1], [36, 9, 0, 0], [36, 9, 1, 0], [38, 9.5, 0, 1], [40, 10, 0, 0], [40, 10, 2, 0], [42, 10.5, 2, 0], [42, 10.5, 0, 1], [44, 11, 0, 0], [44, 11, 1, 0], [46, 11.5, 0, 1], [48, 12, 0, 0], [48, 12, 2, 0], [50, 12.5, 0, 1], [52, 13, 0, 0], [52, 13, 1, 0], [54, 13.5, 0, 1], [56, 14, 0, 0], [56, 14, 2, 0], [58, 14.5, 2, 0], [58, 14.5, 0, 1], [60, 15, 0, 0], [60, 15, 1, 0], [62, 15.5, 0, 1], [64, 16, 0, 0], [64, 16, 2, 0], [66, 16.5, 0, 1], [68, 17, 0, 0], [68, 17, 1, 0], [70, 17.5, 0, 1], [72, 18, 0, 0], [72, 18, 2, 0], [74, 18.5, 2, 0], [74, 18.5, 0, 1], [76, 19, 0, 0], [76, 19, 1, 0], [78, 19.5, 0, 1], [80, 20, 0, 0], [80, 20, 2, 0], [82, 20.5, 0, 1], [84, 21, 0, 0], [84, 21, 1, 0], [86, 21.5, 0, 1], [88, 22, 0, 0], [88, 22, 2, 0], [90, 22.5, 2, 0], [90, 22.5, 0, 1], [92, 23, 0, 0], [92, 23, 1, 0], [94, 23.5, 0, 1], [96, 24, 0, 0], [96, 24, 2, 0], [98, 24.5, 0, 1], [100, 25, 0, 0], [100, 25, 1, 0], [102, 25.5, 0, 1], [104, 26, 0, 0], [104, 26, 2, 0], [106, 26.5, 2, 0], [106, 26.5, 0, 1], [108, 27, 0, 0], [108, 27, 1, 0], [110, 27.5, 0, 1], [112, 28, 0, 0], [112, 28, 2, 0], [114, 28.5, 0, 1], [116, 29, 0, 0], [116, 29, 1, 0], [118, 29.5, 0, 1], [120, 30, 1, 0], [120, 30, 2, 0], [122, 30.5, 1, 0], [124, 31, 1, 0], [124, 31, 2, 0], [124, 31, 2, 0], [126, 31.5, 1, 0], [127, 31.75, 1, 0]], B: [[0, 0, 0, 0], [0, 0, 2, 0], [2, 0.5, 0, 0], [4, 1, 0, 0], [4, 1, 1, 0], [6, 1.5, 0, 0], [6, 1.5, 2, 0], [8, 2, 0, 0], [8, 2, 2, 0], [10, 2.5, 0, 0], [12, 3, 0, 0], [12, 3, 1, 0], [14, 3.5, 0, 0], [16, 4, 0, 0], [16, 4, 2, 0], [18, 4.5, 0, 0], [20, 5, 0, 0], [20, 5, 1, 0], [22, 5.5, 0, 0], [22, 5.5, 2, 0], [24, 6, 0, 0], [24, 6, 2, 0], [26, 6.5, 0, 0], [28, 7, 0, 0], [28, 7, 1, 0], [30, 7.5, 0, 0], [32, 8, 0, 0], [32, 8, 2, 0], [34, 8.5, 0, 0], [36, 9, 0, 0], [36, 9, 1, 0], [38, 9.5, 0, 0], [38, 9.5, 2, 0], [40, 10, 0, 0], [40, 10, 2, 0], [42, 10.5, 0, 0], [44, 11, 0, 0], [44, 11, 1, 0], [46, 11.5, 0, 0], [48, 12, 0, 0], [48, 12, 2, 0], [50, 12.5, 0, 1], [52, 13, 0, 0], [52, 13, 1, 0], [54, 13.5, 0, 1], [56, 14, 1, 0], [56, 14, 2, 0], [58, 14.5, 1, 0], [60, 15, 1, 0], [60, 15, 2, 0], [60, 15, 2, 0], [62, 15.5, 1, 0], [63, 15.75, 1, 0]], S: [[0, 0, 0, 0], [0, 0, 2, 0], [2, 0.5, 0, 1], [4, 1, 0, 0], [4, 1, 1, 0], [6, 1.5, 0, 1], [8, 2, 0, 0], [8, 2, 2, 0], [10, 2.5, 2, 0], [10, 2.5, 0, 1], [12, 3, 0, 0], [12, 3, 1, 0], [14, 3.5, 0, 1], [16, 4, 0, 0], [16, 4, 2, 0], [18, 4.5, 0, 1], [20, 5, 0, 0], [20, 5, 1, 0], [22, 5.5, 0, 1], [24, 6, 0, 0], [24, 6, 2, 0], [26, 6.5, 2, 0], [26, 6.5, 0, 1], [28, 7, 0, 0], [28, 7, 1, 0], [30, 7.5, 0, 1], [32, 8, 0, 0], [32, 8, 2, 0], [34, 8.5, 0, 1], [36, 9, 0, 0], [36, 9, 1, 0], [38, 9.5, 0, 1], [40, 10, 0, 0], [40, 10, 2, 0], [42, 10.5, 2, 0], [42, 10.5, 0, 1], [44, 11, 0, 0], [44, 11, 1, 0], [46, 11.5, 0, 1], [48, 12, 0, 0], [48, 12, 2, 0], [50, 12.5, 0, 1], [52, 13, 0, 0], [52, 13, 1, 0], [54, 13.5, 0, 1], [56, 14, 0, 0], [56, 14, 2, 0], [58, 14.5, 2, 0], [58, 14.5, 0, 1], [60, 15, 0, 0], [60, 15, 1, 0], [62, 15.5, 0, 1], [64, 16, 0, 0], [64, 16, 2, 0], [66, 16.5, 0, 1], [68, 17, 0, 0], [68, 17, 1, 0], [70, 17.5, 0, 1], [72, 18, 0, 0], [72, 18, 2, 0], [74, 18.5, 2, 0], [74, 18.5, 0, 1], [76, 19, 0, 0], [76, 19, 1, 0], [78, 19.5, 0, 1], [80, 20, 0, 0], [80, 20, 2, 0], [82, 20.5, 0, 1], [84, 21, 0, 0], [84, 21, 1, 0], [86, 21.5, 0, 1], [88, 22, 0, 0], [88, 22, 2, 0], [90, 22.5, 2, 0], [90, 22.5, 0, 1], [92, 23, 0, 0], [92, 23, 1, 0], [94, 23.5, 0, 1], [96, 24, 0, 0], [96, 24, 2, 0], [98, 24.5, 0, 1], [100, 25, 0, 0], [100, 25, 1, 0], [102, 25.5, 0, 1], [104, 26, 0, 0], [104, 26, 2, 0], [106, 26.5, 2, 0], [106, 26.5, 0, 1], [108, 27, 0, 0], [108, 27, 1, 0], [110, 27.5, 0, 1], [112, 28, 0, 0], [112, 28, 2, 0], [114, 28.5, 0, 1], [116, 29, 0, 0], [116, 29, 1, 0], [118, 29.5, 0, 1], [120, 30, 1, 0], [120, 30, 2, 0], [122, 30.5, 1, 0], [124, 31, 1, 0], [124, 31, 2, 0], [124, 31, 2, 0], [126, 31.5, 1, 0], [127, 31.75, 1, 0]], F: [[0, 0, 2, 0]], R: [[0, 0, 1, 0], [0, 0, 2, 0], [2, 0.5, 1, 0], [2, 0.5, 2, 0], [4, 1, 1, 0], [4, 1, 2, 0], [6, 1.5, 1, 0], [6, 1.5, 2, 0], [8, 2, 1, 0], [8, 2, 2, 0], [10, 2.5, 1, 0], [10, 2.5, 2, 0], [11, 2.75, 1, 0], [12, 3, 1, 0], [12, 3, 2, 0], [13, 3.25, 1, 0], [14, 3.5, 1, 0], [14, 3.5, 2, 0], [15, 3.75, 1, 0], [16, 4, 1, 0], [16, 4, 2, 0], [16, 4, 2, 0], [17, 4.25, 1, 0], [18, 4.5, 1, 0], [18, 4.5, 2, 0], [18, 4.5, 2, 0], [19, 4.75, 1, 0], [20, 5, 1, 0], [20, 5, 2, 0], [20, 5, 2, 0], [21, 5.25, 1, 0], [22, 5.5, 1, 0], [22, 5.5, 2, 0], [22, 5.5, 2, 0], [23, 5.75, 1, 0], [24, 6, 1, 0], [24, 6, 2, 0], [24, 6, 2, 0], [25, 6.25, 1, 0], [26, 6.5, 1, 0], [26, 6.5, 2, 0], [26, 6.5, 2, 0], [27, 6.75, 1, 0]], G: [[0, 0, 2, 0], [8, 2, 1, 0], [8, 2, 1, 0], [16, 4, 2, 0], [16, 4, 2, 0]], X: [[0, 0, 1, 0], [0, 0, 2, 0], [2, 0.5, 1, 0], [2, 0.5, 2, 0], [4, 1, 1, 0], [4, 1, 2, 0], [6, 1.5, 1, 0], [6, 1.5, 2, 0], [8, 2, 1, 0], [8, 2, 2, 0], [10, 2.5, 1, 0], [10, 2.5, 2, 0], [11, 2.75, 1, 0], [12, 3, 1, 0], [12, 3, 2, 0], [13, 3.25, 1, 0], [14, 3.5, 1, 0], [14, 3.5, 2, 0], [15, 3.75, 1, 0], [16, 4, 1, 0], [16, 4, 2, 0], [18, 4.5, 1, 0], [18, 4.5, 2, 0], [20, 5, 1, 0], [20, 5, 2, 0], [22, 5.5, 1, 0], [22, 5.5, 2, 0], [24, 6, 1, 0], [24, 6, 2, 0], [26, 6.5, 1, 0], [26, 6.5, 2, 0], [27, 6.75, 1, 0], [28, 7, 1, 0], [28, 7, 2, 0], [29, 7.25, 1, 0], [30, 7.5, 1, 0], [30, 7.5, 2, 0], [31, 7.75, 1, 0], [32, 8, 1, 0], [32, 8, 2, 0], [32, 8, 2, 0], [33, 8.25, 1, 0], [34, 8.5, 1, 0], [34, 8.5, 2, 0], [35, 8.75, 1, 0], [36, 9, 1, 0], [36, 9, 2, 0], [36, 9, 2, 0], [37, 9.25, 1, 0], [38, 9.5, 1, 0], [38, 9.5, 2, 0], [39, 9.75, 1, 0], [40, 10, 1, 0], [40, 10, 2, 0], [40, 10, 2, 0], [41, 10.25, 1, 0], [42, 10.5, 1, 0], [42, 10.5, 2, 0], [43, 10.75, 1, 0], [44, 11, 1, 0], [44, 11, 2, 0], [44, 11, 2, 0], [45, 11.25, 1, 0], [46, 11.5, 1, 0], [46, 11.5, 2, 0], [47, 11.75, 1, 0], [48, 12, 1, 0], [48, 12, 2, 0], [48, 12, 2, 0], [49, 12.25, 1, 0], [50, 12.5, 1, 0], [50, 12.5, 2, 0], [51, 12.75, 1, 0], [52, 13, 1, 0], [52, 13, 2, 0], [52, 13, 2, 0], [53, 13.25, 1, 0], [54, 13.5, 1, 0], [54, 13.5, 2, 0], [55, 13.75, 1, 0], [56, 14, 1, 0], [56, 14, 2, 0], [56, 14, 2, 0], [57, 14.25, 1, 0], [58, 14.5, 1, 0], [58, 14.5, 2, 0], [59, 14.75, 1, 0], [60, 15, 1, 0], [60, 15, 2, 0], [60, 15, 2, 0], [61, 15.25, 1, 0], [62, 15.5, 1, 0], [62, 15.5, 2, 0], [63, 15.75, 1, 0], [64, 16, 1, 0], [64, 16, 2, 0], [64, 16, 2, 0], [65, 16.25, 2, 0], [66, 16.5, 1, 0], [66, 16.5, 2, 0], [66, 16.5, 2, 0], [67, 16.75, 1, 0], [67, 16.75, 2, 0], [68, 17, 1, 0], [68, 17, 2, 0], [68, 17, 2, 0], [69, 17.25, 2, 0], [70, 17.5, 1, 0], [70, 17.5, 2, 0], [70, 17.5, 2, 0], [71, 17.75, 1, 0], [71, 17.75, 2, 0], [72, 18, 1, 0], [72, 18, 2, 0], [72, 18, 2, 0], [73, 18.25, 2, 0], [74, 18.5, 1, 0], [74, 18.5, 2, 0], [74, 18.5, 2, 0], [75, 18.75, 1, 0], [75, 18.75, 2, 0], [76, 19, 1, 0], [76, 19, 2, 0], [76, 19, 2, 0], [77, 19.25, 1, 0], [77, 19.25, 2, 0], [78, 19.5, 1, 0], [78, 19.5, 2, 0], [78, 19.5, 2, 0], [79, 19.75, 1, 0], [79, 19.75, 2, 0], [80, 20, 1, 0], [80, 20, 2, 0], [80, 20, 2, 0], [81, 20.25, 1, 0], [82, 20.5, 1, 0], [82, 20.5, 2, 0], [82, 20.5, 2, 0], [83, 20.75, 1, 0], [84, 21, 1, 0], [84, 21, 2, 0], [84, 21, 2, 0], [85, 21.25, 1, 0], [86, 21.5, 1, 0], [86, 21.5, 2, 0], [86, 21.5, 2, 0], [87, 21.75, 1, 0], [88, 22, 1, 0], [88, 22, 2, 0], [88, 22, 2, 0], [89, 22.25, 1, 0], [90, 22.5, 1, 0], [90, 22.5, 2, 0], [90, 22.5, 2, 0], [91, 22.75, 1, 0]], P: [[0, 0, 1, 0], [0, 0, 2, 0], [0, 0, 2, 0]] }, teclado: { A: [[0, 0, 0, 0], [4, 1, 1, 0], [6, 1.5, 0, 0], [8, 2, 1, 0], [12, 3, 2, 0], [14, 3.5, 1, 0], [16, 4, 0, 0], [20, 5, 1, 0], [22, 5.5, 0, 0], [24, 6, 1, 0], [28, 7, 2, 0], [30, 7.5, 1, 0], [32, 8, 0, 0], [36, 9, 1, 0], [38, 9.5, 0, 0], [40, 10, 1, 0], [44, 11, 2, 0], [46, 11.5, 1, 0], [48, 12, 0, 0], [52, 13, 1, 0], [54, 13.5, 0, 0], [56, 14, 1, 0], [60, 15, 2, 0], [62, 15.5, 1, 0], [64, 16, 0, 0], [68, 17, 1, 0], [70, 17.5, 0, 0], [72, 18, 1, 0], [76, 19, 2, 0], [78, 19.5, 1, 0], [80, 20, 0, 0], [84, 21, 1, 0], [86, 21.5, 0, 0], [88, 22, 1, 0], [92, 23, 2, 0], [94, 23.5, 1, 0], [96, 24, 0, 0], [100, 25, 1, 0], [102, 25.5, 0, 0], [104, 26, 1, 0], [108, 27, 2, 0], [110, 27.5, 1, 0], [112, 28, 0, 0], [116, 29, 1, 0], [118, 29.5, 0, 0], [120, 30, 1, 0], [124, 31, 2, 0], [126, 31.5, 1, 0]], B: [[0, 0, 0, 0], [4, 1, 1, 0], [6, 1.5, 2, 0], [12, 3, 1, 0], [16, 4, 0, 0], [20, 5, 1, 0], [24, 6, 2, 0], [32, 8, 1, 0], [36, 9, 2, 0], [38, 9.5, 1, 0], [42, 10.5, 1, 0], [44, 11, 0, 0], [48, 12, 0, 0]], S: [[0, 0, 0, 0], [4, 1, 1, 0], [6, 1.5, 0, 0], [8, 2, 1, 0], [12, 3, 2, 0], [14, 3.5, 1, 0], [16, 4, 0, 0], [20, 5, 1, 0], [22, 5.5, 0, 0], [24, 6, 1, 0], [28, 7, 2, 0], [30, 7.5, 1, 0], [32, 8, 0, 0], [36, 9, 1, 0], [38, 9.5, 0, 0], [40, 10, 1, 0], [44, 11, 2, 0], [46, 11.5, 1, 0], [48, 12, 0, 0], [52, 13, 1, 0], [54, 13.5, 0, 0], [56, 14, 1, 0], [60, 15, 2, 0], [62, 15.5, 1, 0], [64, 16, 0, 0], [68, 17, 1, 0], [70, 17.5, 0, 0], [72, 18, 1, 0], [76, 19, 2, 0], [78, 19.5, 1, 0], [80, 20, 0, 0], [84, 21, 1, 0], [86, 21.5, 0, 0], [88, 22, 1, 0], [92, 23, 2, 0], [94, 23.5, 1, 0], [96, 24, 0, 0], [100, 25, 1, 0], [102, 25.5, 0, 0], [104, 26, 1, 0], [108, 27, 2, 0], [110, 27.5, 1, 0], [112, 28, 0, 0], [116, 29, 1, 0], [118, 29.5, 0, 0], [120, 30, 1, 0], [124, 31, 2, 0], [126, 31.5, 1, 0]], F: [[0, 0, 0, 0]], R: [[0, 0, 0, 0], [2, 0.5, 1, 0], [4, 1, 2, 0], [6, 1.5, 0, 0], [8, 2, 1, 0], [10, 2.5, 2, 0], [12, 3, 0, 0], [14, 3.5, 1, 0], [16, 4, 0, 0], [18, 4.5, 1, 0], [20, 5, 2, 0], [22, 5.5, 0, 0], [24, 6, 1, 0], [26, 6.5, 2, 0]], G: [[0, 0, 0, 0], [8, 2, 1, 0], [16, 4, 2, 0]], X: [[0, 0, 0, 0], [2, 0.5, 1, 0], [4, 1, 2, 0], [6, 1.5, 0, 0], [8, 2, 1, 0], [10, 2.5, 2, 0], [12, 3, 0, 0], [14, 3.5, 1, 0], [16, 4, 0, 0], [18, 4.5, 1, 0], [20, 5, 2, 0], [22, 5.5, 0, 0], [24, 6, 1, 0], [26, 6.5, 2, 0], [28, 7, 0, 0], [30, 7.5, 1, 0], [32, 8, 0, 0], [34, 8.5, 1, 0], [36, 9, 2, 0], [38, 9.5, 0, 0], [40, 10, 1, 0], [42, 10.5, 2, 0], [44, 11, 0, 0], [46, 11.5, 1, 0], [48, 12, 0, 0], [50, 12.5, 1, 0], [52, 13, 2, 0], [54, 13.5, 0, 0], [56, 14, 1, 0], [58, 14.5, 2, 0], [60, 15, 0, 0], [62, 15.5, 1, 0], [64, 16, 0, 0], [66, 16.5, 1, 0], [68, 17, 2, 0], [70, 17.5, 0, 0], [72, 18, 1, 0], [74, 18.5, 2, 0], [76, 19, 0, 0], [78, 19.5, 1, 0], [80, 20, 0, 0], [82, 20.5, 1, 0], [84, 21, 2, 0], [86, 21.5, 0, 0], [88, 22, 1, 0], [90, 22.5, 2, 0]], P: [[0, 0, 0, 0]] } } } };

  // src/datos/canciones.js
  var INSTRUMENTOS = {
    bateria: { nombre: "Batería", musico: "Rita", texto: "El pulso de la banda" },
    bajo: { nombre: "Bajo", musico: "Tito", texto: "Lo que hace mover el cuerpo" },
    guitarra: { nombre: "Guitarra", musico: "Nuri", texto: "Acordes y actitud" },
    teclado: { nombre: "Teclado", musico: "Biel", texto: "Color y melodía" }
  };
  var ORDEN = ["guitarra", "bajo", "bateria", "teclado"];
  var CANCIONES = [
    { id: "cable", nombre: "Cable pelado", estilo: "Hard rock" },
    { id: "amplis", nombre: "Amplis al once", estilo: "Boogie rápido" },
    { id: "glories", nombre: "Noche en Glòries", estilo: "Rock pesado" },
    { id: "ultima", nombre: "La última ronda", estilo: "Rock and roll", bloqueada: true }
  ].map((c) => ({ ...c, ...temas_default[c.id] }));
  var FORMAS = { calle: ["A", "B", "S"], reto: ["A", "B", "R", "F"], ensayo: ["A", "B", "S", "R", "F"], show: ["A", "B", "A", "S", "B", "X", "P"] };
  var RETOS = ["glories", "cable", "amplis"];
  var forma = (momento) => FORMAS[momento];
  var cancion = (id) => CANCIONES.find((c) => c.id === id) || CANCIONES[0];

  // src/datos/ciudad.js
  var MUNDO = { ancho: 2060, inicio: 640, arenaHasta: 400 };
  var ZONAS = [[0, "Platja del Bogatell"], [420, "Rambla del Poblenou"], [1010, "Calle de las fábricas"], [1370, "Glòries"], [1730, "La plaza"]];
  var SITIOS_MUSICOS = [150, 905, 1520];
  var SALA = 1192;
  var ESCENARIO = 1900;
  var PUAS = [[60, 0], [265, 42], [345, 0], [490, 40], [745, 0], [810, 42], [1060, 0], [1330, 40], [1420, 0], [1640, 42]];
  var NEON = { x: 1420, alto: 70 };
  var PROPS = [
    ["chiringuito", 235],
    ["palmera", 40],
    ["palmera", 120],
    ["palmera", 330],
    ["palmera", 392],
    ["edificio", 425, { w: 92, h: 104, t: "crema", rot: "BODEGA" }],
    ["edificio", 517, { w: 76, h: 122, t: "mostaza", rot: "FORN" }],
    ["edificio", 655, { w: 96, h: 112, t: "verde", rot: "DISCOS" }],
    ["edificio", 751, { w: 84, h: 128, t: "rojo", rot: "BAR" }],
    ["edificio", 835, { w: 110, h: 100, t: "crema", rot: "CASINO" }],
    ["metro", 612],
    ["arbol", 470],
    ["arbol", 575],
    ["arbol", 720],
    ["arbol", 840],
    ["arbol", 975],
    ["fabrica", 1e3, { w: 130, h: 78, mural: true }],
    ["sala", 1130],
    ["fabrica", 1262, { w: 104, h: 70, chimenea: true }],
    ["edificio", 1385, { w: 70, h: 70, t: "verde", rot: "TALLER" }],
    ["torre", 1590],
    ["farola", 1455],
    ["farola", 1550],
    ["farola", 1690],
    ["edificio", 1655, { w: 80, h: 110, t: "mostaza", rot: "VINILOS" }],
    ["escenario", 1800]
  ];
  var DIALOGOS = {
    bateria: { hola: ["Llevo una hora tocando sola para las gaviotas.", "¿Tocas {tu}? Va, probemos. Yo marco y tú me sigues."], si: "¡Eso! Contigo sí. ¿Dónde ensayamos?", no: "Casi. Respira, escucha el pulso y otra vez." },
    bajo: { hola: ["Busco banda desde septiembre. Ya he visto tres grupos de WhatsApp morir.", "Si me sigues con {tu}, me apunto ahora mismo."], si: "Esto suena a banda. Me voy contigo.", no: "Se nos ha ido el tempo. ¿Otra?" },
    guitarra: { hola: ["Tengo mil riffs y nadie que los toque conmigo.", "Saca {tu} y vemos si encajamos."], si: "¡Por fin! Llévame a esa sala.", no: "Hay algo ahí. Vamos otra vez." },
    teclado: { hola: ["Sé tocar de todo, pero siempre en mi habitación.", "¿Probamos una con {tu}? Empiezo yo."], si: "Qué ganas de tocar con gente. Voy.", no: "Me he puesto nervioso. ¿Repetimos?" },
    sala: {
      falta: ["Sala Golpe Creator. Aquí ensayan las bandas.", "Todavía os falta gente. Busca músicos por la calle: suenan desde lejos."],
      lista: ["¡Ya sois cuatro! Pasad, la sala está montada.", "Elegid un tema y ensayadlo. Después, al escenario."],
      hecha: ["Os ha quedado bien. ¿Otra vuelta antes del show?"]
    },
    escenario: { cerrado: ["Esta noche hay concierto en la plaza.", "Vuelve con tu banda y un tema ensayado en Golpe Creator."], abierto: ["Prueba de sonido hecha. La plaza se está llenando.", "¿Subimos?"] }
  };
  var ARTICULO = { bateria: "la batería", bajo: "el bajo", guitarra: "la guitarra", teclado: "el teclado" };

  // src/sim/partitura.js
  function componer(cancion2, forma2, { jugador = null, nivel = null } = {}) {
    const pulso = 60 / cancion2.bpm, eventos = [], notas = [];
    let compas = 0, paso = -99, antes2 = -99, cierre = null;
    for (const [k, n] of forma2.entries()) {
      const { compases, inicio } = cancion2.secciones[n], t0 = compas * 4 * pulso;
      const ruido2 = n === "R" || n === "X";
      if (ruido2) cierre = { desde: t0, pam: t0 + compases * 4 * pulso, pulso, golpe: forma2[k + 1], grande: n === "X" };
      for (const inst of ORDEN) {
        const libre = cierre && inst === jugador;
        if (!libre || ruido2) eventos.push({ pista: true, inst, t: t0, desde: inicio, seg: compases * 4 * pulso + cancion2.cola });
        const lista2 = cancion2.notas[inst][n].map(([p, b, carril, extra]) => ({ inst, carril, extra: !!extra, paso: compas * 16 + p, t: t0 + b * pulso })).sort((x, y) => x.paso - y.paso || y.carril - x.carril);
        if (!libre) for (const e of lista2) {
          const vale = inst === jugador && nivel && (!e.extra || nivel.extras) && e.paso - paso >= nivel.separacion && e.t - antes2 >= nivel.minimo && (nivel.separacion < 4 || e.paso % 2 === 0);
          if (vale) {
            paso = e.paso;
            antes2 = e.t;
            notas.push({ t: e.t, carril: e.carril, estado: null });
          } else eventos.push(e);
        }
      }
      compas += compases;
    }
    eventos.sort((x, y) => x.t - y.t);
    return { cancion: cancion2.id, jugador, eventos, notas, cierre, dur: compas * 4 * pulso, pulso, compases: compas };
  }

  // src/sim/ciudad.js
  var Paseo = class {
    constructor({ x = MUNDO.inicio, puas = [], banda = [] } = {}) {
      this.x = x;
      this.y = 0;
      this.vy = 0;
      this.dir = 1;
      this.andando = false;
      this.fase = 0;
      this.puas = new Set(puas);
      this.banda = banda.map((id, i) => ({ id, x: x - 30 * (i + 1), dir: 1, andando: false, fase: i * 0.3 }));
    }
    sumar(id, x) {
      this.banda.push({ id, x, dir: 1, andando: false, fase: 0 });
    }
    saltar() {
      if (this.y === 0 && !this.vy) {
        this.vy = ANDAR.salto;
        return true;
      }
      return false;
    }
    avanzar(dt, mando) {
      this.andando = mando !== 0;
      if (mando) {
        this.dir = mando;
        this.x = Math.max(16, Math.min(MUNDO.ancho - 24, this.x + mando * ANDAR.velocidad * dt));
        this.fase += dt * 8;
      }
      if (this.vy || this.y > 0) {
        this.y += this.vy * dt;
        this.vy -= ANDAR.gravedad * dt;
        if (this.y <= 0) {
          this.y = 0;
          this.vy = 0;
        }
      }
      this.banda.forEach((b, i) => {
        const meta = this.x - this.dir * ANDAR.separacionBanda * (i + 1), d = meta - b.x;
        b.andando = Math.abs(d) > (b.andando ? 2 : 14);
        if (b.andando) {
          b.dir = Math.sign(d);
          b.x += Math.sign(d) * Math.min(Math.abs(d), ANDAR.velocidad * 1.12 * dt);
          b.fase += dt * 8;
        }
      });
      const nuevas = [];
      PUAS.forEach(([px, py], i) => {
        if (!this.puas.has(i) && Math.abs(px - this.x) < 14 && Math.abs(py - this.y) < 22) {
          this.puas.add(i);
          nuevas.push(i);
        }
      });
      return nuevas;
    }
  };

  // src/render/fondos.js
  var R = (g, c, x, y, w, h) => {
    g.fillStyle = c;
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };
  var disco = (g, c, cx, cy, r) => {
    for (let y = -r; y <= r; y++) {
      const w = Math.floor(Math.sqrt(r * r + r * 0.8 - y * y));
      if (w >= 0) R(g, c, cx - w, cy + y, w * 2 + 1, 1);
    }
  };
  var rasgado = (g, c, y, W, alto, r) => {
    for (let x = 0; x < W; x += 6) R(g, c, x, y - Math.floor(r() * alto / 3) * 3, 6, 400);
    for (let i = 0; i < W / 9; i++) R(g, c, Math.floor(r() * W / 6) * 6, y - alto - Math.floor(r() * 4) * 3, 6 + Math.floor(r() * 3) * 6, 3);
  };
  var cache = /* @__PURE__ */ new Map();
  var guarda = (k, f) => {
    if (!cache.has(k)) {
      if (cache.size > 24) cache.clear();
      cache.set(k, f());
    }
    return cache.get(k);
  };
  var cielo = (W, suelo2) => guarda(`cielo${W}x${suelo2}`, () => {
    const [c, g] = nuevoLienzo(W, suelo2), r = azar(7);
    R(g, COLOR.noche, 0, 0, W, suelo2);
    for (let i = 0; i < W * suelo2 / 900; i++) R(g, r() < 0.3 ? COLOR.sol : COLOR.gris, r() * W, r() * (suelo2 - 110), 1, 1);
    rasgado(g, COLOR.petroleo, suelo2 - 104, W, 9, r);
    rasgado(g, COLOR.rojo, suelo2 - 82, W, 12, r);
    rasgado(g, COLOR.naranja, suelo2 - 62, W, 9, r);
    rasgado(g, COLOR.sol, suelo2 - 42, W, 9, r);
    return c;
  });
  var torreSF = (g, x, b, h, w) => {
    for (let i = 0; i < h; i++) {
      const a = Math.max(1, Math.round(w * Math.min(1, 0.25 + i / h)));
      R(g, COLOR.hoja, x - a / 2, b - h + i, a, 1);
    }
    R(g, COLOR.sol, x - 1, b - h - 3, 2, 3);
    for (let y = b - h + 12; y < b - 10; y += 6) R(g, COLOR.verde2, x - 1, y, 1, 3);
  };
  var lejos = () => guarda("lejos", () => {
    const [c, g] = nuevoLienzo(900, 90);
    for (let x = 0; x < 900; x++) {
      const h = 26 + 11 * Math.sin(x / 70) + 6 * Math.sin(x / 23 + 1) + 16 * Math.exp(-(((x - 180) / 70) ** 2));
      R(g, COLOR.hoja, x, 90 - h, 1, h);
    }
    R(g, COLOR.hoja, 174, 34, 12, 12);
    R(g, COLOR.hoja, 177, 27, 6, 8);
    R(g, COLOR.hoja, 179, 21, 2, 7);
    R(g, COLOR.hoja, 226, 26, 1, 22);
    R(g, COLOR.hoja, 224, 32, 5, 4);
    for (const [x, h, w] of [[452, 46, 7], [461, 54, 7], [473, 66, 9], [485, 54, 7], [494, 46, 7]]) torreSF(g, x, 90, h, w);
    R(g, COLOR.hoja, 448, 68, 52, 22);
    for (let x = 640; x < 830; x += 2) {
      const h = 30 + 14 * Math.sin((x - 640) / 190 * Math.PI);
      R(g, COLOR.hoja, x, 90 - h, 2, h);
    }
    return c;
  });
  var medio = () => guarda("medio", () => {
    const [c, g] = nuevoLienzo(1200, 74), r = azar(21);
    let x = 0;
    while (x < 1200) {
      const w = 26 + Math.floor(r() * 5) * 6, h = 34 + Math.floor(r() * 6) * 6;
      R(g, COLOR.verde2, x, 74 - h, w, h);
      R(g, COLOR.verde, x + w - 2, 74 - h, 2, h);
      if (r() < 0.4) {
        R(g, COLOR.verde2, x + 6, 74 - h - 8, 8, 8);
        R(g, COLOR.verde2, x + 20, 74 - h - 11, 1, 11);
        R(g, COLOR.verde2, x + 18, 74 - h - 9, 5, 1);
      }
      for (let yy = 74 - h + 6; yy < 66; yy += 9) for (let xx = x + 5; xx < x + w - 6; xx += 7) R(g, r() < 0.33 ? COLOR.sol : COLOR.verde, xx, yy, 3, 5);
      x += w + (r() < 0.15 ? 8 : 0);
    }
    return c;
  });
  var FACHADA = { crema: [COLOR.arena, "#a89f85", COLOR.rojo], mostaza: [COLOR.mostaza, COLOR.ocre, COLOR.verde], verde: [COLOR.hoja, COLOR.verde2, COLOR.sol], rojo: [COLOR.rojo, COLOR.granate, COLOR.crema] };
  var letrero = (g, s, x, y, c) => {
    g.font = "8px Pixel";
    g.textBaseline = "top";
    g.textAlign = "center";
    g.fillStyle = c;
    g.fillText(s, x, y);
    g.textAlign = "left";
  };
  var dibuja = {
    edificio(g, x, b, { w, h, t, rot }) {
      const [c, s, tl] = FACHADA[t];
      R(g, COLOR.tinta, x, b - h, w, h);
      R(g, c, x + 1, b - h + 1, w - 2, h - 1);
      R(g, s, x + w - 5, b - h + 1, 4, h - 1);
      R(g, s, x + 1, b - h + 6, w - 2, 2);
      for (let i = x + 3; i < x + w - 6; i += 6) R(g, s, i, b - h + 8, 3, 2);
      const n = Math.floor((w - 10) / 20), m = (w - n * 20) / 2;
      for (let y = b - h + 16; y < b - 50; y += 25) for (let i = 0; i < n; i++) {
        const vx = x + m + i * 20 + 5, luz = (i * 7 + y * 3 + w) % 5 < 2;
        R(g, COLOR.tinta, vx - 1, y, 11, 17);
        R(g, COLOR.tinta, vx + 1, y - 1, 7, 1);
        R(g, luz ? COLOR.sol : COLOR.verde, vx, y + 1, 9, 16);
        R(g, luz ? COLOR.mostaza : COLOR.noche, vx + 4, y + 1, 1, 16);
        if (!luz) {
          R(g, s, vx, y + 1, 3, 16);
          R(g, s, vx + 6, y + 1, 3, 16);
        }
        R(g, COLOR.tinta, vx - 3, y + 17, 15, 1);
        for (let k = 0; k < 15; k += 2) R(g, COLOR.tinta, vx - 3 + k, y + 11, 1, 6);
        R(g, COLOR.tinta, vx - 3, y + 10, 15, 1);
        if ((i + y) % 3 === 0) {
          R(g, COLOR.hoja, vx, y + 8, 4, 3);
          R(g, COLOR.rojo, vx + 1, y + 7, 1, 1);
        }
      }
      R(g, COLOR.tinta, x + 5, b - 28, w - 10, 28);
      R(g, COLOR.verde, x + 6, b - 27, w - 28, 25);
      R(g, COLOR.sol, x + 9, b - 20, w - 34, 14);
      R(g, COLOR.mostaza, x + 9, b - 11, w - 34, 5);
      R(g, COLOR.ocre, x + w - 19, b - 24, 11, 24);
      R(g, COLOR.sol, x + w - 17, b - 21, 7, 9);
      for (let i = 0; i < w - 6; i += 6) {
        R(g, i % 12 ? COLOR.crema : tl, x + 3 + i, b - 32, 6, 7);
        R(g, i % 12 ? COLOR.arena : COLOR.tinta, x + 3 + i, b - 25, 6, 1);
      }
      R(g, COLOR.tinta, x + w / 2 - rot.length * 4 - 4, b - 44, rot.length * 8 + 8, 11);
      letrero(g, rot, x + w / 2 + 1, b - 42, COLOR.crema);
    },
    fabrica(g, x, b, { w, h, chimenea, mural }, v) {
      if (chimenea) {
        for (let i = 0; i < 128; i++) {
          const a = 9 + Math.floor(i / 22);
          R(g, COLOR.tinta, x + w - 22 - a / 2 - 1, b - 128 + i, a + 2, 1);
          R(g, i % 4 ? COLOR.rojo : COLOR.granate, x + w - 22 - a / 2, b - 128 + i, a, 1);
        }
        R(g, COLOR.crema, x + w - 28, b - 118, 12, 3);
        R(g, COLOR.tinta, x + w - 29, b - 129, 14, 3);
      }
      for (let d = 0; d < w; d += 26) for (let i = 0; i < 14; i++) {
        R(g, COLOR.tinta, x + d + i * 1.85, b - h - 14 + i, 26 - i * 1.85, 1);
      }
      R(g, COLOR.tinta, x, b - h, w, h);
      R(g, COLOR.rojo, x + 1, b - h + 1, w - 2, h - 1);
      for (let y = b - h + 4; y < b; y += 4) for (let i = y / 4 % 2 * 5; i < w - 6; i += 10) R(g, COLOR.granate, x + 2 + i, y, 6, 1);
      if (mural) {
        R(g, COLOR.tinta, x + 5, b - h + 5, w - 10, 65);
        R(g, COLOR.verde, x + 6, b - h + 6, w - 12, 63);
        v.img("mural", x + w / 2, b - h + 68, { g });
      } else for (let i = 10; i < w - 26; i += 30) {
        R(g, COLOR.tinta, x + i, b - h + 14, 20, 30);
        R(g, COLOR.verde, x + i + 1, b - h + 15, 18, 28);
        R(g, COLOR.sol, x + i + 1, b - h + 15, 8, 8);
        R(g, COLOR.mostaza, x + i + 10, b - h + 25, 9, 8);
        R(g, COLOR.tinta, x + i, b - h + 24, 20, 1);
        R(g, COLOR.tinta, x + i + 9, b - h + 14, 1, 30);
      }
      R(g, COLOR.tinta, x + 1, b - 12, w - 2, 1);
    },
    sala(g, x, b, _, v) {
      const w = 124, h = 116;
      R(g, COLOR.tinta, x, b - h, w, h);
      R(g, COLOR.verde, x + 1, b - h + 1, w - 2, h - 1);
      R(g, COLOR.verde2, x + 1, b - h + 1, w - 2, 4);
      for (let y = b - h + 8; y < b; y += 6) R(g, COLOR.noche, x + 2, y, w - 4, 1);
      R(g, COLOR.tinta, x + 15, b - h + 9, 94, 60);
      R(g, COLOR.noche, x + 17, b - h + 11, 90, 56);
      v.img("logo-mini", x + 62, b - h + 39, { ancla: "centro", g });
      for (let i = 0; i < 90; i += 6) {
        R(g, i % 12 ? COLOR.sol : COLOR.crema, x + 17 + i, b - h + 9, 2, 2);
        R(g, i % 12 ? COLOR.crema : COLOR.sol, x + 17 + i, b - h + 67, 2, 2);
      }
      R(g, COLOR.tinta, x + 43, b - 41, 38, 41);
      R(g, COLOR.sol, x + 45, b - 39, 34, 39);
      R(g, COLOR.mostaza, x + 62, b - 39, 17, 39);
      R(g, COLOR.tinta, x + 61, b - 39, 2, 39);
      R(g, COLOR.rojo, x + 57, b - 21, 3, 3);
      R(g, COLOR.rojo, x + 64, b - 21, 3, 3);
      for (const d of [12, 88]) {
        R(g, COLOR.tinta, x + d, b - 36, 24, 22);
        R(g, COLOR.sol, x + d + 1, b - 35, 22, 20);
        R(g, COLOR.ocre, x + d + 6, b - 26, 4, 11);
        R(g, COLOR.rojo, x + d + 13, b - 24, 7, 9);
      }
    },
    torre(g, x, b) {
      for (let i = 0; i < 158; i++) {
        const k = i / 158, a = Math.round(25 * Math.sqrt(1 - (1 - Math.min(1, k * 1.9)) ** 2) * (1 - Math.max(0, k - 0.7) * 0.25));
        R(g, COLOR.tinta, x - a - 1, b - 158 + i, a * 2 + 3, 1);
        R(g, COLOR.petroleo, x - a, b - 158 + i, a * 2 + 1, 1);
      }
      const r = azar(5);
      for (let y = 6; y < 152; y += 5) {
        const k = y / 158, a = Math.round(25 * Math.sqrt(1 - (1 - Math.min(1, k * 1.9)) ** 2) * (1 - Math.max(0, k - 0.7) * 0.25)) - 2;
        for (let i = -a; i < a - 2; i += 5) {
          const q = r() + (y / 158 - 0.5) * 0.7;
          R(g, q > 0.85 ? COLOR.sol : q > 0.6 ? COLOR.naranja : q > 0.4 ? COLOR.rojo : q > 0.15 ? COLOR.hoja : COLOR.verde2, x + i, b - 158 + y, 4, 4);
        }
      }
    },
    arbol(g, x, b) {
      R(g, COLOR.tinta, x - 3, b - 46, 7, 46);
      R(g, COLOR.ocre, x - 2, b - 46, 5, 46);
      R(g, COLOR.arena, x - 1, b - 30, 2, 5);
      R(g, COLOR.arena, x, b - 14, 2, 4);
      for (const [dx, dy, r] of [[-13, -52, 12], [13, -54, 12], [0, -66, 15]]) disco(g, COLOR.tinta, x + dx, b + dy, r + 1);
      for (const [dx, dy, r] of [[-13, -52, 12], [13, -54, 12], [0, -66, 15]]) {
        disco(g, COLOR.verde2, x + dx, b + dy, r);
        disco(g, COLOR.hoja, x + dx - 2, b + dy - 3, r - 4);
      }
    },
    palmera(g, x, b) {
      for (let i = 0; i < 74; i++) {
        const d = Math.round(5 * Math.sin(i / 40));
        R(g, COLOR.tinta, x + d - 3, b - i, 6, 1);
        R(g, i % 5 ? COLOR.ocre : COLOR.mostaza, x + d - 2, b - i, 4, 1);
      }
      for (const s of [-1, 1]) for (const [l, c] of [[24, 0.035], [20, 8e-3], [15, 0.09]]) for (let i = 0; i < l; i++) {
        const y = b - 76 + c * i * i - (c < 0.02 ? i * 0.5 : 0);
        R(g, COLOR.tinta, x + 5 + s * i, y - 1, 2, 6);
        R(g, i % 3 ? COLOR.hoja : COLOR.verde2, x + 5 + s * i, y, 2, 4 - i % 2);
      }
    },
    farola(g, x, b) {
      R(g, COLOR.tinta, x - 1, b - 62, 3, 62);
      R(g, COLOR.tinta, x - 3, b - 6, 7, 6);
      R(g, COLOR.tinta, x - 9, b - 62, 19, 2);
      for (const d of [-9, 6]) {
        R(g, COLOR.tinta, x + d - 1, b - 72, 6, 10);
        R(g, COLOR.sol, x + d, b - 71, 4, 8);
      }
    },
    metro(g, x, b) {
      R(g, COLOR.tinta, x - 1, b - 54, 3, 54);
      R(g, COLOR.tinta, x - 22, b - 66, 45, 14);
      R(g, COLOR.rojo, x - 21, b - 65, 43, 12);
      letrero(g, "METRO", x + 1, b - 63, COLOR.blanco);
      R(g, COLOR.tinta, x - 22, b - 18, 45, 18);
      R(g, COLOR.gris, x - 20, b - 16, 41, 2);
      for (let i = 0; i < 40; i += 5) R(g, COLOR.gris, x - 20 + i, b - 14, 1, 14);
    },
    chiringuito(g, x, b) {
      R(g, COLOR.tinta, x - 34, b - 38, 68, 38);
      R(g, COLOR.ocre, x - 33, b - 26, 66, 26);
      for (let i = -30; i < 32; i += 6) R(g, COLOR.mostaza, x + i, b - 25, 4, 25);
      R(g, COLOR.sol, x - 30, b - 38, 60, 13);
      R(g, COLOR.rojo, x - 24, b - 32, 3, 6);
      R(g, COLOR.hoja, x - 18, b - 33, 3, 7);
      R(g, COLOR.crema, x + 12, b - 31, 5, 5);
      for (let i = -40; i < 40; i += 8) {
        R(g, i / 8 % 2 ? COLOR.crema : COLOR.rojo, x + i, b - 50, 8, 12);
        R(g, COLOR.tinta, x + i, b - 38, 8, 1);
      }
      R(g, COLOR.tinta, x - 40, b - 51, 80, 1);
    },
    escenario(g, x, b, _, v) {
      const w = 210;
      R(g, COLOR.tinta, x, b - 122, w, 122);
      R(g, COLOR.verde, x + 8, b - 112, w - 16, 100);
      for (let i = 0; i < 9; i++) R(g, i % 2 ? COLOR.granate : COLOR.rojo, x + 8 + i * 3, b - 112, 3, 98 - i * 2), R(g, i % 2 ? COLOR.granate : COLOR.rojo, x + w - 11 - i * 3, b - 112, 3, 98 - i * 2);
      v.img("logo-mini", x + w / 2, b - 74, { ancla: "centro", g });
      for (const d of [0, w - 7]) for (let y = 0; y < 122; y += 8) {
        R(g, COLOR.gris, x + d, b - 122 + y, 7, 1);
        R(g, COLOR.gris, x + d + (y / 8 % 2 ? 1 : 5), b - 122 + y, 1, 8);
      }
      for (let i = 14; i < w - 10; i += 18) {
        R(g, COLOR.gris, x + i, b - 122, 6, 6);
        R(g, [COLOR.sol, COLOR.naranja, COLOR.crema][i / 2 % 3 | 0], x + i + 1, b - 116, 4, 3);
      }
      R(g, COLOR.ocre, x - 4, b - 14, w + 8, 3);
      R(g, COLOR.tinta, x - 4, b - 11, w + 8, 11);
      for (let i = 0; i < w; i += 14) R(g, COLOR.verde, x + i, b - 9, 10, 8);
      for (const d of [30, w - 52]) {
        R(g, COLOR.tinta, x + d, b - 38, 22, 24);
        disco(g, COLOR.gris, x + d + 11, b - 23, 6);
        disco(g, COLOR.gris, x + d + 11, b - 33, 3);
      }
    }
  };
  var calle = (v) => guarda("calle", () => {
    const [c, g] = nuevoLienzo(MUNDO.ancho, 170);
    for (const [t, x, o] of PROPS) dibuja[t](g, x, 170, o, v);
    return c;
  });
  var suelo = (alto) => guarda(`suelo${alto}`, () => {
    const [c, g] = nuevoLienzo(MUNDO.ancho, alto), r = azar(3), S = MUNDO.arenaHasta;
    R(g, COLOR.arena, 0, 0, MUNDO.ancho, alto);
    R(g, COLOR.tinta, S, 0, MUNDO.ancho, 1);
    for (let x = S; x < MUNDO.ancho; x += 14) for (let y = 1; y < 24; y += 11) {
      R(g, "#a89f85", x, y, 1, 11);
      R(g, "#a89f85", x, y, 14, 1);
      for (const [a, b] of [[7, 2], [7, 8], [4, 5], [10, 5]]) R(g, "#a89f85", x + a - 1, y + b, 2, 1);
      R(g, "#a89f85", x + 7, y + 5, 1, 1);
    }
    R(g, COLOR.crema, S, 23, MUNDO.ancho, 3);
    R(g, COLOR.tinta, S, 26, MUNDO.ancho, alto);
    R(g, COLOR.noche, S, 27, MUNDO.ancho, alto);
    for (let x = S + 20; x < MUNDO.ancho; x += 60) R(g, COLOR.gris, x, 44, 30, 3);
    R(g, COLOR.mostaza, 0, 0, S, alto);
    for (let i = 0; i < 500; i++) R(g, r() < 0.5 ? COLOR.ocre : COLOR.sol, r() * S, r() * alto, 2, 1);
    for (let i = 0; i < 14; i++) R(g, COLOR.mostaza, S - 2 + i * 2, 0, 2, 22 - i);
    return c;
  });
  function ciudad(v, cam, base2, t, sol = true) {
    const g = v.g, W = v.W, H = v.H;
    g.drawImage(cielo(W, base2), 0, 0);
    if (sol) v.img("sol", Math.round(W * 0.68), base2 - 118, { ancla: "centro" });
    const cinta = (c2, k, y) => {
      let x = -(cam * k) % c2.width;
      if (x > 0) x -= c2.width;
      for (; x < W; x += c2.width) g.drawImage(c2, Math.round(x), y);
    };
    cinta(lejos(), 0.12, base2 - 90 + 6);
    cinta(medio(), 0.4, base2 - 74);
    const mar = MUNDO.arenaHasta + 24 - cam;
    if (mar > 0) {
      R(g, COLOR.petroleo, 0, base2 - 26, mar, 26);
      R(g, COLOR.tinta, mar, base2 - 26, 1, 26);
      for (let i = 0; i < 26; i++) {
        const x = (i * 53 + Math.floor(t * 3 + i) % 4 * 3 - cam * 0.8) % 460;
        if (x < mar - 14) R(g, i % 3 ? COLOR.hoja : COLOR.sol, x, base2 - 24 + i * 7 % 22, 6 + i % 7, 1);
      }
      R(g, COLOR.crema, 0, base2 - 2, mar, 2);
    }
    const c = calle(v), s = suelo(Math.max(1, H - base2));
    g.drawImage(c, cam, 0, W, 170, 0, base2 - 170, W, 170);
    g.drawImage(s, cam, 0, W, s.height, 0, base2, W, s.height);
    const nx = NEON.x - cam, ny = base2 - NEON.alto;
    if (nx > -40 && nx < W + 40) {
      for (const d of [-18, 14]) R(g, COLOR.tinta, nx + d, ny - 5, 3, 5);
      R(g, COLOR.gris, nx - 36, ny - 57, 72, 53);
      R(g, COLOR.tinta, nx - 35, ny - 56, 70, 51);
      v.img("neon", nx, ny - 7, { alfa: !quieto.matches && t % 5 < 0.5 && Math.floor(t * 12) % 2 ? 0.35 : 1 });
    }
  }
  var tarima = (v, lugar, piso) => guarda(`${lugar}${v.W}x${v.H}x${piso}`, () => {
    const [c, g] = nuevoLienzo(v.W, v.H), W = v.W, H = v.H, r = azar(11);
    if (lugar === "sala") {
      R(g, COLOR.verde, 0, 0, W, H);
      for (let y = 0; y < piso; y += 14) for (let x = 0; x < W; x += 14) {
        R(g, COLOR.verde2, x + 1, y + 1, 12, 12);
        R(g, COLOR.noche, x + 3, y + 4, 8, 1);
        R(g, COLOR.noche, x + 3, y + 8, 8, 1);
      }
      R(g, COLOR.tinta, 0, piso - 26, W, 26);
      R(g, COLOR.granate, 0, piso - 24, W, 24);
      for (const x of [14, W - 14 - 34]) {
        R(g, COLOR.tinta, x, piso - 72, 34, 72);
        R(g, COLOR.noche, x + 2, piso - 70, 30, 68);
        R(g, COLOR.mostaza, x + 3, piso - 69, 28, 7);
        disco(g, COLOR.gris, x + 17, piso - 44, 12);
        disco(g, COLOR.tinta, x + 17, piso - 44, 8);
        disco(g, COLOR.gris, x + 17, piso - 16, 11);
        disco(g, COLOR.tinta, x + 17, piso - 16, 7);
      }
      R(g, COLOR.tinta, 0, piso, W, H);
      R(g, COLOR.ocre, 0, piso + 1, W, H);
      for (let y = piso + 8; y < H; y += 9) {
        R(g, "#8a5f14", 0, y, W, 1);
        for (let x = y * 13 % 40; x < W; x += 40) R(g, "#8a5f14", x, y, 1, 9);
      }
      R(g, COLOR.tinta, W * 0.06, piso + 5, W * 0.88, 24);
      R(g, COLOR.rojo, W * 0.06 + 1, piso + 6, W * 0.88 - 2, 22);
      R(g, COLOR.sol, W * 0.06 + 4, piso + 9, W * 0.88 - 8, 1);
      R(g, COLOR.sol, W * 0.06 + 4, piso + 24, W * 0.88 - 8, 1);
    } else {
      R(g, COLOR.noche, 0, 0, W, H);
      for (let x = 0; x < W; x += 8) {
        R(g, x / 8 % 2 ? COLOR.verde : "#12301f", x, 0, 8, piso);
      }
      for (let i = 0; i < 40; i++) R(g, COLOR.verde2, r() * W, r() * piso, 1, 6 + r() * 10);
      for (let x = 0; x < W; x += 12) {
        R(g, COLOR.gris, x, 26, 12, 1);
        R(g, COLOR.gris, x, 36, 12, 1);
        for (let i = 0; i < 10; i++) R(g, COLOR.gris, x + (x / 12 % 2 ? i : 10 - i), 26 + i, 1, 1);
      }
      R(g, COLOR.tinta, 0, piso, W, H);
      R(g, COLOR.ocre, 0, piso, W, 3);
      R(g, COLOR.granate, 0, piso + 3, W, 16);
      for (let x = 6; x < W; x += 16) R(g, COLOR.rojo, x, piso + 5, 10, 12);
      if (v.vertical) {
        if (piso > 150) v.img("mural", W / 2, piso - 72, { g });
        else v.img("corro", W / 2, 86, { g, alfa: 0.45 });
      } else if (piso > 110) {
        const q = (W / 2 - 57) / 2;
        v.img("corro", q, 92, { g, alfa: 0.45 });
        v.img("telon-salto", W - q, 98, { g, alfa: 0.45 });
      }
    }
    return c;
  });
  function salto(v, piso, k) {
    const g = v.g, W = v.W, cy = piso - 66, ax = Math.round(v.vertical ? W / 2 : (W / 2 - 57) / 2), ry = Math.round(34 * Math.min(1, k * 6, (1 - k) * 6)), x = -50 + (W + 100) * k, y = cy + 8 - Math.sin(k * Math.PI) * 14;
    const aro = (lado) => {
      for (let i = -ry; i <= ry; i++) R(g, COLOR.sol, ax + lado * Math.round(8 * Math.sqrt(1 - (i / (ry || 1)) ** 2)), cy + i, lado < 0 ? 1 : 2, 1);
    };
    aro(-1);
    v.img("salta", x, y, { ancla: "centro" });
    aro(1);
  }
  function focos(v, piso, pulso, fuerza) {
    const g = v.g, n = v.vertical ? 4 : 6, col = [COLOR.sol, COLOR.naranja, COLOR.crema, COLOR.rojo];
    for (let i = 0; i < n; i++) {
      const x0 = (i + 0.5) * v.W / n, d = Math.sin(pulso * 0.8 + i * 1.9) * 46;
      g.globalAlpha = 0.1 + 0.12 * fuerza * Math.max(0, 1 - pulso % 1 * 1.6);
      g.fillStyle = col[(i + Math.floor(pulso / 4)) % 4];
      for (let y = 40; y < piso; y += 2) {
        const k = (y - 40) / (piso - 40), a = 3 + k * 19;
        g.fillRect(Math.round(x0 + d * k - a), y, Math.round(a * 2), 2);
      }
      g.globalAlpha = 1;
      R(g, COLOR.tinta, x0 - 5, 32, 10, 9);
      R(g, col[(i + Math.floor(pulso / 4)) % 4], x0 - 3, 38, 6, 3);
    }
  }

  // src/escenas/paseo.js
  var Ciudad = class {
    constructor(j2) {
      this.j = j2;
    }
    entrar(d = {}) {
      const p = this.p = this.j.datos.partida;
      this.mundo = new Paseo({ x: p.x ?? MUNDO.inicio, puas: p.puas, banda: p.banda });
      this.faltan = ORDEN.filter((i) => i !== p.instrumento);
      this.dialogo = null;
      this.aviso = 0;
      this.zona = null;
      this.zonaT = 0;
      if (d.unido) this.hablar(INSTRUMENTOS[d.unido].musico, [DIALOGOS[d.unido].si], p.banda.length === 3 ? () => this.hablar("Tu banda", ["¡Ya estáis todos! Id a la sala Golpe Creator, la puerta mostaza."]) : null);
      else if (d.fallo) this.hablar(INSTRUMENTOS[d.fallo].musico, [DIALOGOS[d.fallo].no], null, [["Otra vez", () => this.reto(d.fallo)], ["Luego", null]]);
      this.musica();
    }
    musica() {
      const { motor } = this.j, token = this.token = {}, parte = componer(cancion("glories"), forma("calle"));
      motor.despertar();
      motor.empuje(1);
      motor.preparar(parte.cancion).then((pistas) => {
        if (token === this.token) motor.reproducir(parte, { bucle: true, pistas, suena: (e) => e.inst === this.p.instrumento || this.p.banda.includes(e.inst) ? 0.85 : 0.3 });
      }).catch(() => {
      });
    }
    salir() {
      this.token = null;
      this.j.motor.parar();
      this.guardar();
    }
    oculto() {
      this.j.entrada.soltarTodo();
      this.guardar();
    }
    guardar() {
      this.p.x = Math.round(this.mundo.x);
      this.p.puas = [...this.mundo.puas];
      this.j.guardar();
    }
    hablar(quien, lineas, alFinal = null, opciones = null) {
      this.dialogo = { quien, lineas, i: 0, letras: 0, alFinal, opciones };
      this.j.ui.reiniciar();
      this.j.entrada.soltarTodo();
    }
    get cerca() {
      const x = this.mundo.x, dentro = (q) => Math.abs(q - x) < ANDAR.alcance;
      for (let k = 0; k < 3; k++) if (!this.p.banda.includes(this.faltan[k]) && dentro(SITIOS_MUSICOS[k])) return { id: this.faltan[k], x: SITIOS_MUSICOS[k], txt: "Hablar" };
      if (dentro(SALA)) return { id: "sala", x: SALA, txt: "Entrar" };
      if (dentro(ESCENARIO)) return { id: "escenario", x: ESCENARIO, txt: this.p.ensayado ? "Subir" : "Mirar" };
      return null;
    }
    accion() {
      if (this.dialogo) return this.pasar();
      const c = this.cerca, D = DIALOGOS;
      if (!c) {
        if (this.mundo.saltar()) this.j.motor.efecto("salto", 0.6);
        return;
      }
      this.j.motor.efecto("ok");
      if (c.id === "sala") {
        if (this.p.banda.length < 3) return this.hablar("Sala Golpe Creator", D.sala.falta);
        return this.hablar("Sala Golpe Creator", this.p.ensayado ? D.sala.hecha : D.sala.lista, null, [["Ensayar", () => this.j.maquina.ir("temas", { modo: "ensayo" })], ["Luego", null]]);
      }
      if (c.id === "escenario") {
        if (!this.p.ensayado) return this.hablar("La plaza", D.escenario.cerrado);
        return this.hablar("La plaza", D.escenario.abierto, null, [["¡Subimos!", () => this.concierto("show", this.p.tema)], ["Luego", null]]);
      }
      this.mundo.x = c.x - 46;
      this.mundo.dir = 1;
      this.hablar(INSTRUMENTOS[c.id].musico, D[c.id].hola.map((s) => s.replace("{tu}", ARTICULO[this.p.instrumento])), null, [["¡Vamos!", () => this.reto(c.id)], ["Luego", null]]);
    }
    concierto(modo, tema, companeros = this.p.banda, extra = {}) {
      this.j.maquina.ir("countdown", { modo, cancion: tema, nivel: this.p.nivel, jugador: this.p.instrumento, companeros: [...companeros], puas: this.mundo.puas.size, ...extra });
    }
    reto(id) {
      this.concierto("reto", RETOS[this.p.banda.length], [id], { npc: id, x: SITIOS_MUSICOS[this.faltan.indexOf(id)] });
    }
    pasar() {
      const d = this.dialogo, l = d.lineas[d.i];
      if (d.letras < l.length) {
        d.letras = 999;
        return;
      }
      if (d.i < d.lineas.length - 1) {
        d.i++;
        d.letras = 0;
        return;
      }
      if (d.opciones) return;
      this.dialogo = null;
      d.alFinal?.();
    }
    actualizar(dt) {
      const { motor, vista: v } = this.j;
      motor.planificar();
      this.aviso = Math.max(0, this.aviso - dt);
      this.zonaT = Math.max(0, this.zonaT - dt);
      if (this.dialogo) {
        const d = this.dialogo, a = Math.floor(d.letras / 3);
        d.letras += dt * 48;
        if (Math.floor(d.letras / 3) !== a && d.letras < d.lineas[d.i].length) motor.efecto("voz", 0.7);
      }
      const nuevas = this.mundo.avanzar(dt, this.dialogo ? 0 : this.j.entrada.andar);
      if (nuevas.length) {
        motor.efecto("pua");
        this.aviso = 1.6;
        const s = this.camara();
        v.chispas(this.mundo.x - s, this.base - 30, [COLOR.sol, COLOR.naranja, COLOR.blanco], 8, 70);
      }
      const z = [...ZONAS].reverse().find((q) => this.mundo.x >= q[0])[1];
      if (z !== this.zona) {
        this.zona = z;
        this.zonaT = 2.6;
      }
    }
    camara() {
      return Math.round(Math.max(0, Math.min(MUNDO.ancho - this.j.vista.W, this.mundo.x - this.j.vista.W / 2)));
    }
    get base() {
      const v = this.j.vista;
      return v.vertical ? Math.round(v.H * 0.62) : v.H - 30;
    }
    tecla(e) {
      if (e.nav === "atras") {
        if (this.dialogo?.opciones) {
          this.dialogo = null;
          return;
        }
        return this.j.maquina.ir("menu");
      }
      if (this.dialogo && this.j.ui.botones.some((b) => b.foco) && this.j.ui.tecla(e.nav)) return;
      if (e.nav === "ok" || e.nav === "arriba") this.accion();
    }
    puntero(p) {
      const b = this.j.ui.puntero(p);
      if (b) return b;
      if (this.dialogo) {
        this.pasar();
        return null;
      }
      return { mantiene: p.x < this.mundo.x - this.camara() ? "izq" : "der" };
    }
    dibujar() {
      const { vista: v, ui, entrada, reloj } = this.j, { W, H } = v, cam = this.camara(), b = this.base, m = this.mundo, pie = b + 9;
      ciudad(v, cam, b, reloj);
      PUAS.forEach(([x2, y], i) => {
        if (!m.puas.has(i)) v.img("nota-naranja", x2 - cam, pie - 16 - y + Math.round(Math.sin(reloj * 3 + i) * 2), { ancla: "centro" });
      });
      const beat = Math.floor(reloj * 3.33) % 2, sombra = (x2) => {
        v.g.fillStyle = "rgba(8,22,15,.4)";
        v.g.fillRect(Math.round(x2 - 13), pie - 2, 26, 3);
      };
      this.faltan.forEach((i, k) => {
        if (this.p.banda.includes(i)) return;
        const x2 = SITIOS_MUSICOS[k] - cam;
        if (x2 < -40 || x2 > W + 40) return;
        sombra(x2);
        v.img(`${i}-toca${beat}`, x2, pie, { voltea: m.x < SITIOS_MUSICOS[k] });
        v.img(`mini-${["mostaza", "crema", "naranja"][k]}`, x2 + 24 + (reloj * 14 + k * 5) % 12, pie - 58 - (reloj * 14 + k * 5) % 12, { ancla: "centro" });
      });
      [...m.banda].reverse().forEach((q) => {
        const x2 = q.x - cam;
        sombra(x2);
        v.img(q.andando ? `${q.id}-anda${Math.floor(q.fase) % 4}` : `${q.id}-quieto`, x2, pie - (q.andando ? 0 : beat), { voltea: q.dir < 0 });
      });
      const x = m.x - cam, yo = this.p.instrumento;
      sombra(x);
      v.img(m.y > 0 ? `${yo}-anda0` : m.andando ? `${yo}-anda${Math.floor(m.fase) % 4}` : `${yo}-quieto`, x, pie - m.y, { voltea: m.dir < 0 });
      const meta = this.p.banda.length < 3 ? SITIOS_MUSICOS[[0, 1, 2].filter((k) => !this.p.banda.includes(this.faltan[k])).sort((a, c) => Math.abs(SITIOS_MUSICOS[a] - m.x) - Math.abs(SITIOS_MUSICOS[c] - m.x))[0]] : this.p.ensayado ? ESCENARIO : SALA;
      if (!this.dialogo) {
        v.g.globalAlpha = 0.6;
        v.g.fillStyle = COLOR.tinta;
        v.g.fillRect(2, 4, W < 220 ? W - 34 : 172, 32);
        v.g.globalAlpha = 1;
        const n = this.p.banda.length, obj = n < 3 ? `${W < 220 ? "Tu banda" : "Busca a tu banda"} ${n + 1}/4` : this.p.ensayado ? "Al escenario" : "A la sala Golpe";
        ui.texto(obj, 7, 8, COLOR.crema);
        v.img("nota-naranja", 15, 28, { ancla: "centro" });
        ui.texto(`${m.puas.size}/${PUAS.length}`, 27, 24, COLOR.sol);
        ui.boton("", W - 27, 5, 22, () => this.j.maquina.ir("menu"), { foco: false, dibuja: (a, y) => {
          v.g.fillStyle = COLOR.crema;
          for (const d of [6, 10, 14]) v.g.fillRect(a + 6, y + d, 10, 2);
        } });
        const s = meta - cam;
        if (s < 0 || s > W) {
          const der = s > W, ax = der ? W - 12 : 12, ay = b - 60, o = Math.round(Math.sin(reloj * 5) * 2) * (der ? 1 : -1);
          v.g.fillStyle = COLOR.tinta;
          for (let i = 0; i < 9; i++) v.g.fillRect(ax + o + (der ? i - 5 : 4 - i), ay - 9 + i, 2, 19 - i * 2);
          v.g.fillStyle = COLOR.sol;
          for (let i = 0; i < 7; i++) v.g.fillRect(ax + o + (der ? i - 4 : 3 - i), ay - 7 + i, 1, 15 - i * 2);
        }
        const c = this.cerca;
        if (c) {
          const w = c.txt.length * 8 + 14, cx = Math.max(w / 2 + 3, Math.min(W - w / 2 - 3, c.x - cam)), cy = pie - 92 + Math.round(Math.sin(reloj * 4));
          ui.boton(c.txt, cx - w / 2, cy, w, () => this.accion(), { h: 20, tipo: "rojo", foco: false });
        }
        if (this.zonaT > 0) {
          v.g.globalAlpha = Math.min(1, this.zonaT);
          ui.pastilla(this.zona, W / 2, v.vertical ? 60 : H - 12);
          v.g.globalAlpha = 1;
        }
        if (this.aviso > 0 && !this.cerca) ui.texto("+1 público", x, pie - 84, COLOR.sol, { a: "centro" });
        if (entrada.tactil) {
          const y = v.vertical ? Math.min(H - 52, b + 60) : H - 42, fl = (d) => (a, yy, w, h) => {
            v.g.fillStyle = COLOR.crema;
            for (let i = 0; i < 8; i++) v.g.fillRect(a + w / 2 + (d < 0 ? 4 - i : i - 4), yy + h / 2 - 8 + i, 1, 16 - i * 2);
          };
          ui.boton("", 6, y, 42, () => {
          }, { h: 36, foco: false, mantiene: "izq", dibuja: fl(-1) });
          ui.boton("", 52, y, 42, () => {
          }, { h: 36, foco: false, mantiene: "der", dibuja: fl(1) });
          ui.boton(c ? c.txt : "Saltar", W - 68, y, 62, () => this.accion(), { h: 36, tipo: "rojo", foco: false });
        } else if (m.x === MUNDO.inicio && !m.andando && !this.p.banda.length && !this.zonaT) ui.pastilla("Flechas: andar y saltar", W / 2, H - 12);
      } else this.dibujarDialogo();
    }
    dibujarDialogo() {
      const { vista: v, ui } = this.j, d = this.dialogo, w = Math.min(v.W - 16, 300), x = (v.W - w) / 2, l = d.lineas[d.i], ls = ui.partir(l, w - 20), op = d.opciones && d.i === d.lineas.length - 1 && d.letras >= l.length, y = v.vertical ? 40 : 7;
      ui.caja(x, y, w, 30 + ls.length * 12 + (d.opciones ? 28 : 0));
      ui.texto(d.quien, x + 10, y + 9, COLOR.sol);
      let q = Math.floor(d.letras);
      ls.forEach((s, i) => {
        ui.texto(s.slice(0, Math.max(0, q)), x + 10, y + 23 + i * 12, COLOR.crema);
        q -= s.length + 1;
      });
      if (op) {
        const a = (w - 28) / 2;
        d.opciones.forEach(([s, f], i) => ui.boton(s, x + 10 + i * (a + 8), y + 25 + ls.length * 12, a, () => {
          this.dialogo = null;
          this.j.motor.efecto("ok");
          f?.();
        }, { tipo: i ? "normal" : "rojo" }));
      } else if (Math.floor(this.j.reloj * 3) % 2) v.img("mini-naranja", x + w - 10, y + 12, { ancla: "centro" });
    }
  };

  // src/sim/ritmo.js
  var Ritmo = class {
    constructor({ notas, puedeFallar = false, castigo = 1, medidor = MEDIDOR.inicio }) {
      this.notas = notas.map((n) => ({ ...n, estado: null }));
      this.puedeFallar = puedeFallar;
      this.castigo = castigo;
      this.medidor = medidor;
      this.combo = 0;
      this.comboMax = 0;
      this.puntos = 0;
      this.golpe = false;
      this.caido = false;
      this.cuenta = { perfecto: 0, bien: 0, fallo: 0, vacio: 0 };
      this.desvios = [];
      this.desde = 0;
    }
    get multiplicador() {
      return Math.min(PUNTOS.multiplicadorMaximo, 1 + Math.floor(this.combo / PUNTOS.comboPorMultiplicador)) * (this.golpe ? 2 : 1);
    }
    get acierto() {
      const c = this.cuenta, n = c.perfecto + c.bien + c.fallo;
      return n ? (c.perfecto + c.bien * 0.7) / n : 0;
    }
    get estrellas() {
      return this.caido ? 0 : ESTRELLAS.filter((e) => this.acierto >= e).length;
    }
    #medir(d) {
      this.medidor = Math.max(0, Math.min(100, this.medidor + (d < 0 ? d * this.castigo : d)));
      if (this.medidor >= MEDIDOR.golpe) this.golpe = true;
      else if (this.medidor < MEDIDOR.finGolpe) this.golpe = false;
      if (this.medidor === 0 && this.puedeFallar) this.caido = true;
    }
    /** Un toque en un carril. Devuelve { tipo: 'perfecto' | 'bien' | 'vacio', nota, desvio } */
    tocar(t, carril) {
      if (this.caido) return { tipo: "vacio" };
      for (let i = this.desde; i < this.notas.length; i++) {
        const n = this.notas[i], d = t - n.t;
        if (d < -VENTANAS.bien) break;
        if (n.estado || n.carril !== carril || d > VENTANAS.bien) continue;
        const tipo = Math.abs(d) <= VENTANAS.perfecto ? "perfecto" : "bien";
        n.estado = tipo;
        this.cuenta[tipo]++;
        this.desvios.push(d);
        this.combo++;
        this.comboMax = Math.max(this.comboMax, this.combo);
        this.puntos += PUNTOS[tipo] * this.multiplicador;
        this.#medir(MEDIDOR[tipo]);
        return { tipo, nota: n, desvio: d };
      }
      this.cuenta.vacio++;
      this.#medir(MEDIDOR.vacio);
      return { tipo: "vacio" };
    }
    /** Marca como falladas las notas que ya pasaron. Devuelve las que acaban de fallar. */
    avanzar(t) {
      const f = [];
      while (this.desde < this.notas.length && this.notas[this.desde].t < t - VENTANAS.bien) {
        const n = this.notas[this.desde++];
        if (!n.estado && !this.caido) {
          n.estado = "fallo";
          this.cuenta.fallo++;
          this.combo = 0;
          this.#medir(MEDIDOR.fallo);
          f.push(n);
        }
      }
      return f;
    }
  };

  // src/sim/cierre.js
  var Cierre = class {
    constructor({ desde, pam, pulso, golpe = "F", grande = false }) {
      Object.assign(this, { desde, pam, pulso, golpe, grande });
      this.ruidos = 0;
      this.puntos = 0;
      this.hecho = null;
      this.ultimo = -9;
      this.energia = 0;
      this.tick = -1;
    }
    /** ¿Estamos ya en el final? A partir de aquí los toques no pasan por el juicio normal. */
    activo(t) {
      return t >= this.desde - CIERRE.margen;
    }
    /** De 0 al empezar el ruido a 1 en el golpe. */
    avance(t) {
      return Math.max(0, Math.min(1, (t - this.desde) / (this.pam - this.desde)));
    }
    /** Volumen de tu parte: 0 si has parado de tocar; más fuerte cuanto más insistes. */
    volumen(t) {
      return t - this.ultimo > CIERRE.aguanta * this.pulso ? 0 : 0.7 + 0.3 * this.energia;
    }
    /** Segundo en que cae el acento de este toque, en la rejilla de corcheas, o null si esa corchea ya tiene uno. */
    #acento(t) {
      const c = this.pulso / 2, n = Math.max(0, Math.ceil((t - this.desde - CIERRE.gracia) / c)), s = this.desde + n * c;
      if (n <= this.tick || s > this.pam - c + 1e-6) return null;
      this.tick = n;
      return s;
    }
    /** Devuelve { tipo: 'ruido', acento } o { tipo: 'pam' }, o null si ya no cuenta. Un cierre algo adelantado vale: suena a tiempo igual. */
    tocar(t) {
      if (this.hecho || t > this.pam + CIERRE.tarde) return null;
      if (t < this.pam - CIERRE.pronto) {
        this.energia = Math.min(1, Math.max(0, this.energia - (t - this.ultimo) * 0.8) + 0.15);
        this.ultimo = t;
        this.ruidos++;
        if (this.ruidos <= CIERRE.maxRuidos) this.puntos += CIERRE.puntosRuido;
        return { tipo: "ruido", acento: this.#acento(t) };
      }
      this.hecho = Math.abs(t - this.pam) <= CIERRE.clavado ? "clavado" : "bien";
      this.puntos += CIERRE.puntos[this.hecho];
      return { tipo: "pam" };
    }
  };

  // src/render/pirotecnia.js
  var az = (n) => {
    const x = Math.sin(n * 127.1 + 11.7) * 43758.5453;
    return x - Math.floor(x);
  };
  var COLS = [COLOR.sol, COLOR.naranja, COLOR.crema, COLOR.rojo];
  function llamas(v, xs, piso, pulso, fuerza) {
    const g = v.g;
    xs.forEach((x, i) => {
      const f = quieto.matches ? 0.5 : (1 - pulso % 1) * ((Math.floor(pulso) + i) % 2 ? 0.55 : 1), h = Math.round(fuerza * f * (v.vertical ? 46 : 74));
      if (h < 3) return;
      for (const [c, ancho, alto] of [[COLOR.rojo, 8, 1], [COLOR.naranja, 6, 0.82], [COLOR.sol, 4, 0.6], [COLOR.crema, 2, 0.32]]) {
        g.fillStyle = c;
        for (let y = 0; y < h * alto; y += 2) {
          const k = y / (h * alto), a = Math.max(1, Math.round(ancho * Math.sqrt(1 - k) * (0.75 + 0.25 * Math.sin(k * 8 - pulso * 16 + i))));
          g.fillRect(Math.round(x - a + Math.sin(y * 0.11 - pulso * 12 + i * 2) * k * 4), piso - y - 2, a * 2, 2);
        }
      }
      g.fillStyle = COLOR.tinta;
      g.fillRect(Math.round(x) - 5, piso - 2, 10, 4);
    });
  }
  function fuegos(v, techo, s) {
    const g = v.g;
    for (let i = 0; i < 9; i++) {
      const t = s - i * 0.32;
      if (t < 0 || t > 0.9) continue;
      const x = v.W * (0.08 + 0.84 * az(i * 3 + 1)), y = techo * (0.22 + 0.4 * az(i * 3 + 2)), r = (1 - (1 - t / 0.9) ** 3) * (30 + 24 * az(i)), c = COLS[i % 4];
      for (let k = 0; k < 16; k++) {
        const a = k * Math.PI / 8 + i, largo = k % 2 ? 0.62 : 1;
        g.fillStyle = k % 2 ? COLOR.crema : c;
        g.globalAlpha = Math.min(1, (0.9 - t) * 2.5);
        for (const q of [1, 0.82, 0.64]) g.fillRect(Math.round(x + Math.cos(a) * r * largo * q), Math.round(y + Math.sin(a) * r * largo * q + t * t * 14), q === 1 ? 3 : 2, q === 1 ? 3 : 2);
      }
    }
    g.globalAlpha = 1;
  }
  function confeti(v, s) {
    if (quieto.matches) return;
    const g = v.g, n = v.vertical ? 90 : 130;
    for (let i = 0; i < n; i++) {
      const y = (s - az(i) * 1.4) * (75 + 60 * az(i + 200)) - 6;
      if (y < -4 || y > v.H) continue;
      const gira = Math.sin(s * 7 + i);
      g.fillStyle = COLS[i % 4];
      g.fillRect(Math.round(v.W * az(i + 400) + Math.sin(s * 2.2 + i) * 7), Math.round(y), gira > 0 ? 3 : 1, gira > 0 ? 2 : 3);
    }
  }

  // src/escenas/concierto.js
  var JUICIO = { perfecto: ["¡CLAVADO!", COLOR.sol], bien: ["BIEN", COLOR.blanco], fallo: ["UY", "#ff8a70"] };
  var Concierto = class {
    constructor(j2) {
      this.j = j2;
    }
    entrar(d, previo) {
      if (this.j.maquina.estado !== "countdown" || previo === "paused") return;
      this.d = d;
      const nivel = NIVELES[d.nivel], c = cancion(d.cancion), banda = /* @__PURE__ */ new Set([d.jugador, ...d.companeros]);
      this.c = c;
      this.nivel = nivel;
      this.partitura = componer(c, forma(d.modo === "libre" ? "show" : d.modo), { jugador: d.jugador, nivel });
      const puas = d.modo === "show" ? (d.puas || 0) * 2 : 0;
      this.r = new Ritmo({ notas: this.partitura.notas, puedeFallar: nivel.puedeFallar && (d.modo === "show" || d.modo === "libre"), castigo: nivel.castigo, medidor: MEDIDOR.inicio + puas });
      this.musicos = ORDEN.filter((i) => banda.has(i));
      this.golpes = Object.fromEntries(ORDEN.map((i) => [i, 0]));
      this.luz = [0, 0, 0];
      this.juicio = [null, null, null];
      this.fin = 0;
      this.reanuda = 0;
      this.latidoCombo = 0;
      this.iEv = 0;
      this.cierre = this.partitura.cierre && new Cierre(this.partitura.cierre);
      this.pamT = 0;
      this.ola = 0;
      this.salto = 0;
      this.enGolpe = false;
      this.listo = false;
      const token = this.token = {};
      this.j.motor.despertar();
      this.j.motor.empuje(1);
      this.j.motor.preparar(c.id).catch(() => null).then((pistas) => {
        if (token !== this.token) return;
        this.listo = true;
        this.j.motor.reproducir(this.partitura, { cuenta: AUDIO.cuenta, metronomo: true, pistas, suena: (e) => banda.has(e.inst) ? 1 : 0.3 });
        if (this.j.maquina.estado === "paused") this.j.motor.pausar();
      });
    }
    salir(a) {
      if (a === "ajustes") return;
      this.token = null;
      this.j.motor.parar();
      this.j.motor.seguir();
    }
    get t() {
      return this.listo ? this.j.motor.tiempo - this.j.datos.ajustes.desfase / 1e3 : -9;
    }
    pausar() {
      if (["countdown", "playing"].includes(this.j.maquina.estado) && !this.fin) {
        this.j.maquina.ir("paused");
        this.reanuda = 0;
        this.j.ui.reiniciar();
        this.j.motor.pausar();
      }
    }
    oculto() {
      if (this.j.maquina.estado === "paused") this.reanuda = 0;
      else this.pausar();
    }
    seguir() {
      this.reanuda = 1.8;
    }
    actualizar(dt) {
      const { maquina: m, motor, vista: v } = this.j;
      for (let i = 0; i < 3; i++) {
        this.luz[i] = Math.max(0, this.luz[i] - dt * 5);
        if (this.juicio[i] && (this.juicio[i].t -= dt) <= 0) this.juicio[i] = null;
      }
      this.latidoCombo = Math.max(0, this.latidoCombo - dt * 6);
      for (const i of ORDEN) this.golpes[i] = Math.max(0, this.golpes[i] - dt);
      if (m.estado === "paused") {
        if (this.reanuda > 0 && (this.reanuda -= dt) <= 0) {
          motor.seguir();
          m.ir(this.t < 0 ? "countdown" : "playing");
        }
        return;
      }
      this.salto = Math.max(0, this.salto - dt);
      if (!this.listo) return;
      motor.planificar();
      const t = this.t;
      if (m.estado === "countdown" && t >= -0.05) m.ir("playing");
      for (const ev = this.partitura.eventos; this.iEv < ev.length && ev[this.iEv].t <= t; this.iEv++) if (!ev[this.iEv].pista) this.golpes[ev[this.iEv].inst] = 0.11;
      this.pamT = Math.max(0, (this.pamT || 0) - dt);
      if (this.cierre && !this.cierre.sono && t >= this.cierre.pam) {
        this.cierre.sono = true;
        if (!this.cierre.hecho) motor.cortarSuelto();
        this.pam();
      }
      this.animar(t);
      if (this.cierre?.activo(t) && !this.cierre.volumen(t) && this.cierre.abierto !== false) {
        this.cierre.abierto = false;
        motor.abrir(false, 1, 0.1);
      }
      const fallos = this.r.avanzar(t);
      if (fallos.length) {
        for (const n of fallos) this.juicio[n.carril] = { tipo: "fallo", t: 0.4 };
        motor.abrir(false);
        motor.empuje(0.8);
        this.vigilarGolpe();
      }
      if (this.r.caido && !this.fin) {
        this.fin = 1.4;
        motor.parar();
        motor.efecto("apagado", 2);
        motor.efecto("crash", 0.6);
        v.temblar(5);
        this.tFin = t;
      } else if (!this.fin && t > this.partitura.dur + 0.2) {
        this.fin = 1.7;
        motor.efecto("publico", this.d.modo === "reto" || this.d.modo === "ensayo" ? 0.35 : 1);
      }
      if (this.fin && (this.fin -= dt) <= 0) {
        this.fin = -1;
        m.ir("results", { ...this.d, r: this.r });
      }
    }
    vigilarGolpe() {
      const { vista: v, motor } = this.j;
      if (this.r.golpe && !this.enGolpe) {
        if (!quieto.matches) this.salto = SALTO;
        v.destello = 0.16;
        v.temblar(3);
        motor.efecto("publico", 0.7);
        for (let i = 0; i < 6; i++) v.chispas(v.W * (i + 0.5) / 6, v.H * 0.5, [COLOR.sol, COLOR.naranja, COLOR.crema], 9, 110);
      }
      this.enGolpe = this.r.golpe;
    }
    tocar(carril, ts) {
      if (!this.listo || this.fin) return;
      const { motor, vista: v } = this.j, retraso = Math.max(0, Math.min(0.06, (performance.now() - ts) / 1e3));
      const t = this.t - retraso;
      if (t < -0.3) return;
      if (this.cierre?.activo(t)) return this.tocarCierre(t, carril);
      const q = this.r.tocar(t, carril), p = this.pista();
      this.luz[carril] = 1;
      if (q.tipo === "vacio") {
        motor.efecto("apagado", 0.8);
        return;
      }
      motor.abrir();
      this.juicio[carril] = { tipo: q.tipo, t: 0.4 };
      this.golpes[this.d.jugador] = 0.13;
      this.latidoCombo = 1;
      v.chispas(p.x + p.a * (carril + 0.5), p.y, q.tipo === "perfecto" ? [CARRILES[carril].hex, COLOR.sol, COLOR.blanco] : [CARRILES[carril].hex], q.tipo === "perfecto" ? 8 : 4);
      if (q.tipo === "perfecto" && carril === 2) v.temblar(1);
      if (this.r.combo % 10 === 0) motor.empuje(Math.min(1.25, 1 + this.r.combo / 120));
      this.vigilarGolpe();
    }
    tocarCierre(t, carril) {
      const { motor, vista: v } = this.j, c = this.c, x = this.cierre, antes2 = x.puntos, q = x.tocar(t), p = this.pista(), S = c.secciones;
      if (!q) return;
      this.r.puntos += x.puntos - antes2;
      this.luz[carril] = 1;
      this.golpes[this.d.jugador] = 0.13;
      if (q.tipo === "ruido") {
        const medio2 = 120 / c.bpm;
        x.abierto = true;
        motor.abrir(true, x.volumen(t), 0.03);
        if (q.acento !== null) motor.suelto(S.G.inicio + medio2 * carril, medio2 * 0.97, motor.instante(q.acento), 0.6);
        v.chispas(p.x + p.a * (carril + 0.5), p.y, [CARRILES[carril].hex, COLOR.sol, COLOR.blanco], 6, 110);
        v.temblar(1.5);
      } else motor.suelto(S[x.golpe].inicio, S[x.golpe].compases * 240 / c.bpm + c.cola, motor.instante(x.pam), 1, t - x.pam > 0.05 ? t - x.pam : 0);
    }
    /** El público va subiendo durante el ruido del show. */
    animar(t) {
      const x = this.cierre;
      if (!x?.grande || t < x.desde || t >= x.pam) return;
      const n = 1 + Math.floor(x.avance(t) * 3);
      if (n > this.ola) {
        this.ola = n;
        this.j.motor.efecto("publico", 0.3 + n * 0.2);
      }
    }
    /** El golpe de cierre, a la vez para toda la banda. */
    pam() {
      const { vista: v, motor } = this.j;
      const G = this.cierre.grande;
      this.pamT = 1.6;
      v.destello = G ? 0.5 : 0.25;
      v.temblar(G ? 11 : 5);
      motor.efecto("publico", G ? 1.3 : 0.4);
      if (G) motor.efecto("canon", 1);
      for (let i = 0; i < (G ? 8 : 4); i++) v.chispas(v.W * (i + 0.5) / (G ? 8 : 4), v.H * 0.55, [COLOR.sol, COLOR.naranja, COLOR.crema, COLOR.rojo], 14, 150);
      for (const i of this.musicos) if (i !== this.d.jugador || this.cierre.hecho) this.golpes[i] = 0.5;
    }
    tecla(e) {
      const { maquina: m, ui } = this.j;
      if (m.estado === "paused") {
        if (this.reanuda) return;
        if (e.nav === "atras") this.seguir();
        else ui.tecla(e.nav);
        return;
      }
      if (e.nav === "atras") return this.pausar();
      if (e.carril !== void 0) this.tocar(e.carril, e.ts);
    }
    puntero(p) {
      const { maquina: m, ui, vista: v } = this.j, b = ui.puntero(p);
      if (b || m.estado === "paused") return b;
      this.tocar(Math.max(0, Math.min(2, Math.floor(p.x / v.W * 3))), p.ts);
    }
    /** Geometría de la pista de notas. */
    pista() {
      const v = this.j.vista;
      if (v.vertical) {
        const a = Math.min(58, Math.floor((v.W - 12) / 3));
        return { a, x: Math.round((v.W - a * 3) / 2), y: v.H - 62, y0: 146, piso: 128 };
      }
      return { a: 36, x: Math.round(v.W / 2 - 54), y: v.H - 30, y0: 0, piso: v.H - 38 };
    }
    dibujar() {
      const { vista: v, ui, maquina: m } = this.j, { g, W, H } = v, p = this.pista(), t = this.t, pulso = Math.max(0, t / this.partitura.pulso), lat = 1 - pulso % 1, show = this.d.modo === "show" || this.d.modo === "libre";
      const R2 = (c, x, y, w, h) => {
        g.fillStyle = c;
        g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
      };
      const x0 = this.cierre, s = x0?.grande ? t - x0.pam : -99, fiesta = x0?.grande && t >= x0.desde && !this.r.caido ? Math.max(0.05, x0.avance(t)) : 0;
      if (this.d.modo === "reto") ciudad(v, Math.max(0, Math.min(2060 - W, this.d.x - W / 2)), p.piso, this.j.reloj);
      else {
        g.drawImage(tarima(v, show ? "escenario" : "sala", p.piso), 0, 0);
        if (show) focos(v, p.piso, pulso * (fiesta ? 2 : 1), (this.r.golpe ? 2 : 1) + fiesta * 1.5);
      }
      if (fiesta) {
        const l = p.x, xs = v.vertical ? [0.02, 0.26, 0.5, 0.74, 0.98].map((k) => k * W) : [8, l - 14, W - l + 14, W - 8];
        if (s < 0) llamas(v, xs, p.piso + 1, pulso, 0.3 + 0.7 * fiesta);
        else {
          llamas(v, xs, p.piso + 1, s * 1.1, Math.max(0, 1.5 - s * 0.45));
        }
      }
      if (this.salto > 0) salto(v, p.piso, 1 - this.salto / SALTO);
      const n = this.musicos.length, lado = p.x;
      this.musicos.forEach((i, k) => {
        let x, y = p.piso + (show ? 1 : 6);
        if (v.vertical) x = W * (k + 0.5) / n * 0.96 + W * 0.02;
        else {
          const izq = k < n / 2, c = Math.ceil(n / 2), q = izq ? k : k - c;
          x = (c === 1 ? 0.5 : lado >= 104 ? [0.26, 0.75][q] : [0.3, 0.66][q]) * lado;
          if (!izq) x += lado + p.a * 3;
          if (c > 1 && lado < 104 && q === 0) y -= 16;
        }
        const toca = this.golpes[i] > 0, salto2 = fiesta && !quieto.matches ? s >= 0 ? Math.max(0, Math.round(Math.sin(Math.min(1, s / 0.5) * Math.PI) * 14)) : lat > 0.5 && (k + Math.floor(pulso)) % 2 ? 5 : 0 : this.r.golpe && lat > 0.6 ? 3 : 0;
        v.img("publico00", x, y + 1, { alfa: 0 });
        R2("rgba(8,22,15,.45)", x - 17, y - 2, 34, 3);
        v.img(`${i}-toca${toca ? 1 : 0}`, x, y - salto2);
        if (i === this.d.jugador) {
          const yy = y - 72 - Math.round(2 * Math.abs(Math.sin(pulso * Math.PI)));
          ui.texto("Tú", x + 1, yy, COLOR.sol, { a: "centro" });
        }
      });
      if (this.r.golpe && Math.random() < 0.3 && m.estado === "playing") v.chispas(Math.random() * W, p.piso, [COLOR.sol, COLOR.naranja], 2, 80);
      if (show) {
        const y = v.vertical ? p.piso + 30 : H + 6, m2 = this.r.medidor;
        for (let f = 2; f >= 0; f--) for (let x = f * 9 - 6, k = 0; x < W + 10; x += 25, k++) {
          if (!v.vertical && x > p.x - 12 && x < p.x + p.a * 3 + 12) continue;
          const anima = m2 > 30 + (k * 37 + f * 11) % 50;
          v.img(`publico${2 - f}${anima && lat > 0.5 ? 1 : 0}`, x, y - f * 5 - (anima && lat > 0.7 ? 3 : 0));
        }
      }
      const an = p.a * 3;
      R2(COLOR.tinta, p.x - 3, p.y0, an + 6, H);
      R2(this.r.golpe ? COLOR.naranja : COLOR.crema, p.x - 2, p.y0, 1, H);
      R2(this.r.golpe ? COLOR.naranja : COLOR.crema, p.x + an + 1, p.y0, 1, H);
      for (let i = 0; i < 3; i++) {
        R2(i % 2 ? "#0d2219" : "#10291d", p.x + i * p.a, p.y0, p.a, H);
        if (this.luz[i] > 0) {
          g.globalAlpha = this.luz[i] * 0.3;
          for (let k = 0; k < 5; k++) R2(CARRILES[i].hex, p.x + i * p.a, p.y - 14 * (k + 1), p.a, 14 * (k + 1));
          g.globalAlpha = 1;
        }
      }
      const alto = p.y - p.y0, yDe = (tt) => p.y - (tt - t) / this.nivel.bajada * alto;
      for (let b = Math.ceil(t / this.partitura.pulso); b * this.partitura.pulso < t + this.nivel.bajada; b++) if (b >= 0) {
        const y = yDe(b * this.partitura.pulso);
        if (y > p.y0) R2(b % 4 ? COLOR.verde : COLOR.gris, p.x, y, an, 1);
      }
      for (let i = 0; i < 3; i++) {
        const x = p.x + i * p.a, k = CARRILES[i], c = this.juicio[i] ? JUICIO[this.juicio[i].tipo][1] : k.hex, h = this.luz[i] > 0.5 ? 1 : 0;
        R2(c, x + 3, p.y - 9 + h, p.a - 6, 1);
        R2(c, x + 3, p.y + 9 - h, p.a - 6, 1);
        R2(c, x + 2, p.y - 8, 1, 17);
        R2(c, x + p.a - 3, p.y - 8, 1, 17);
        v.img("nota-verde", x + p.a / 2, p.y, { ancla: "centro" });
        if (!this.juicio.some(Boolean)) ui.texto(this.j.entrada.tactil ? "" : k.tecla, x + p.a / 2, p.y + 14, k.hex, { a: "centro" });
      }
      if (this.listo) for (let i = this.r.desde; i < this.r.notas.length; i++) {
        const q = this.r.notas[i], y = yDe(q.t);
        if (y < p.y0 - 10) break;
        if (q.estado && q.estado !== "fallo") continue;
        if (y > p.y0 + 4 || !v.vertical) v.img(`nota-${CARRILES[q.carril].color}`, p.x + (q.carril + 0.5) * p.a, y, { ancla: "centro" });
      }
      const ult = this.juicio.filter(Boolean).sort((a, b) => b.t - a.t)[0];
      if (ult) {
        const [s2, c] = JUICIO[ult.tipo];
        ui.texto(s2, p.x + an / 2, p.y + 13, c, { a: "centro" });
      }
      if (this.cierre) this.dibujarCierre(R2, p, t, yDe);
      if (fiesta && s >= 0) {
        fuegos(v, v.vertical ? H * 0.75 : p.piso, s);
        confeti(v, s);
        if (this.pamT > 0.7) this.rotulo(p);
      }
      this.hud(R2, p, t, show);
      if (m.estado === "countdown" || m.estado === "playing" && t < 0.4) this.cuentaAtras(t, p);
      if (this.r.caido) this.cartel("SE FUE LA LUZ", COLOR.rojo);
      else if (this.fin > 0) this.cartel(this.d.modo === "reto" ? "¡Y FIN!" : "¡GRACIAS BARCELONA!", COLOR.verde2);
      if (m.estado === "paused") this.menuPausa();
    }
    dibujarCierre(R2, p, t, yDe) {
      const { vista: v, ui } = this.j, x = this.cierre, an = p.a * 3, cx = p.x + an / 2, y = yDe(x.pam), late = Math.abs(Math.floor((t - x.pam) / x.pulso)) % 2, k = x.avance(t);
      if (y > p.y0 - 12 && t < x.pam + 0.1) {
        R2(COLOR.tinta, p.x, y - 9, an, 18);
        R2(COLOR.rojo, p.x + 1, y - 8, an - 2, 16);
        R2(COLOR.sol, p.x + 1, y - 8, an - 2, 2);
        R2(COLOR.sol, p.x + 1, y + 6, an - 2, 2);
        ui.texto("¡PAM!", cx, y - 4, COLOR.blanco, { a: "centro" });
      }
      if (x.activo(t) && t < x.pam) {
        const yy = p.y0 + (p.y - p.y0) * 0.3;
        ui.caja(cx - 50, yy - 6, 100, 32, late ? COLOR.rojo : COLOR.granate, COLOR.sol);
        ui.texto(x.grande && k > 0.7 ? "¡A TOPE!" : x.grande && k > 0.35 ? "¡MÁS FUERTE!" : "¡HAZ RUIDO!", cx, yy, COLOR.sol, { a: "centro" });
        ui.texto(x.ruidos ? `x${x.ruidos}` : "¡A todo!", cx, yy + 12, COLOR.blanco, { a: "centro" });
      }
      if (this.pamT > 0.7 && !x.grande) this.rotulo(p);
    }
    rotulo(p) {
      this.j.ui.texto("¡PAM!", p.x + p.a * 1.5, p.y0 + (p.y - p.y0) * 0.4, COLOR.sol, { a: "centro", t: this.cierre.grande && this.j.vista.vertical ? 3 : 2 });
    }
    hud(R2, p, t, show) {
      const { vista: v, ui, maquina: m } = this.j, { W, g } = v, w = v.vertical ? W - 88 : Math.min(96, p.x - 14), r = this.r, y = 8, lleno = Math.round((w - 4) * r.medidor / 100);
      g.globalAlpha = 0.6;
      R2(COLOR.tinta, 2, 4, w + 8, v.vertical ? 29 : 50);
      g.globalAlpha = 1;
      R2(COLOR.tinta, 5, y - 1, w + 2, 14);
      R2(COLOR.crema, 6, y, w, 12);
      R2(COLOR.tinta, 7, y + 1, w - 2, 10);
      R2(r.golpe ? Math.floor(this.j.reloj * 8) % 2 ? COLOR.sol : COLOR.naranja : r.medidor < 25 ? COLOR.rojo : r.medidor < 60 ? COLOR.mostaza : COLOR.hoja, 8, y + 2, lleno, 8);
      R2(COLOR.crema, 6 + w * MEDIDOR.golpe / 100, y, 1, 12);
      ui.texto(r.golpe ? "¡GOLPE!" : "BANDA", 8, y + 15, r.golpe ? COLOR.sol : COLOR.crema);
      const pts = String(r.puntos).padStart(6, "0");
      ui.texto(pts, W - 32, 8, COLOR.crema, { a: "der" });
      if (r.combo > 1) {
        const s = `${r.combo}`, big = this.latidoCombo > 0.5 ? 1 : 0;
        if (v.vertical) ui.texto(`COMBO ${s} x${r.multiplicador}`, W - 32, 23 - big, COLOR.sol, { a: "der" });
        else {
          ui.texto(s, 8, 34 - big, COLOR.sol, { t: 2 });
          ui.texto(`x${r.multiplicador}`, 12 + s.length * 16, 40, COLOR.naranja);
        }
      }
      R2(COLOR.verde2, 0, 0, W, 2);
      R2(COLOR.sol, 0, 0, W * Math.max(0, Math.min(1, t / this.partitura.dur)), 2);
      if (m.estado !== "paused" && !this.fin) ui.boton("", W - 27, 5, 22, () => this.pausar(), { foco: false, dibuja: (x, yy) => {
        R2(COLOR.crema, x + 7, yy + 6, 3, 10);
        R2(COLOR.crema, x + 12, yy + 6, 3, 10);
      } });
    }
    cartel(s, c) {
      const { vista: v, ui } = this.j, l = ui.partir(s, v.W - 40), w = Math.max(...l.map((x) => x.length)) * 8 + 24;
      ui.caja((v.W - w) / 2, v.H * 0.4 - 8, w, l.length * 12 + 18, c, COLOR.crema);
      l.forEach((x, i) => ui.texto(x, v.W / 2, v.H * 0.4 + 3 + i * 12, COLOR.blanco, { a: "centro" }));
    }
    cuentaAtras(t, p) {
      const { ui, vista: v } = this.j, k = Math.ceil(-t / this.partitura.pulso), s = !this.listo ? "AFINANDO" : t > -0.05 ? "¡DALE!" : k <= 4 ? String(5 - k) : "";
      const y = p.y0 + (p.y - p.y0) * 0.38;
      if (s) ui.texto(s, v.W / 2, y, COLOR.sol, { a: "centro", t: 2 * (s.length > 2 && !v.vertical ? 0.5 : 1) });
    }
    menuPausa() {
      const { vista: v, ui, maquina: m, motor } = this.j, w = 150, x = (v.W - w) / 2, y = Math.max(6, v.H / 2 - 82);
      if (this.reanuda > 0) {
        ui.texto(String(Math.ceil(this.reanuda / 0.6)), v.W / 2, v.H * 0.35, COLOR.sol, { a: "centro", t: 3 });
        return;
      }
      v.g.globalAlpha = 0.7;
      v.g.fillStyle = COLOR.tinta;
      v.g.fillRect(0, 0, v.W, v.H);
      v.g.globalAlpha = 1;
      ui.caja(x - 10, y, w + 20, 164);
      ui.texto("PAUSA", v.W / 2, y + 12, COLOR.sol, { a: "centro" });
      const volver = this.d.modo === "libre" ? "menu" : "ciudad";
      ui.boton("Seguir", x, y + 30, w, () => this.seguir(), { tipo: "rojo" });
      ui.boton("Reiniciar", x, y + 57, w, () => {
        motor.parar();
        motor.seguir();
        const d = this.d;
        this.listo = false;
        m.ir("countdown");
        this.entrar(d, null);
      });
      ui.boton("Ajustes", x, y + 84, w, () => m.ir("ajustes", { vuelve: "paused" }));
      ui.boton("Dejarlo", x, y + 111, w, () => m.ir(volver));
      ui.texto(this.c.nombre, v.W / 2, y + 144, COLOR.arena, { a: "centro" });
    }
  };

  // src/escenas/menus.js
  var abrirWeb = () => {
    const a = document.createElement("a");
    a.href = WEB;
    a.target = "_blank";
    a.rel = "noopener";
    document.body.append(a);
    a.click();
    a.remove();
  };
  var CREDITOS = ["Música original hecha con IA para Golpe Creator", "Guitarra y bajo: FreePats, dominio público", "Drum samples provided by DrumGizmo.org", "MuldjordKit, de Lars Muldjord (CC BY 4.0)"];
  var Pantalla = class {
    constructor(j2) {
      this.j = j2;
    }
    entrar(d) {
      this.d = d;
      this.t = 0;
      this.j.ui.reiniciar();
      this.abrir?.(d);
    }
    actualizar(dt) {
      this.t += dt;
    }
    tecla(e) {
      if (e.nav === "atras") this.atras?.();
      else if (this.j.ui.tecla(e.nav)) this.j.motor.efecto(e.nav === "ok" ? "ok" : "menu", 0.7);
    }
    puntero(p) {
      const b = this.j.ui.puntero(p);
      if (b?.accion) this.j.motor.efecto("ok", 0.7);
      return b;
    }
    velo(a = 0.6) {
      const { g, W, H } = this.j.vista;
      g.globalAlpha = a;
      g.fillStyle = COLOR.tinta;
      g.fillRect(0, 0, W, H);
      g.globalAlpha = 1;
    }
    fondoCiudad(vel = 14) {
      const v = this.j.vista, r = this.j.reloj * vel % ((MUNDO.ancho - v.W) * 2), cam = Math.round(r > MUNDO.ancho - v.W ? (MUNDO.ancho - v.W) * 2 - r : r);
      this.base = v.vertical ? Math.round(v.H * 0.8) : v.H - 24;
      ciudad(v, cam, this.base, this.j.reloj, false);
      return r > MUNDO.ancho - v.W ? -1 : 1;
    }
  };
  var Menu = class extends Pantalla {
    dibujar() {
      const { vista: v, ui, datos: d, maquina: m, reloj } = this.j, { W, H } = v, dir = this.fondoCiudad();
      ORDEN.forEach((i, k) => v.img(`${i}-anda${Math.floor(reloj * 7 + k) % 4}`, W / 2 + (k - 1.5) * (v.vertical ? 42 : 58), this.base + 10, { voltea: dir < 0 }));
      const g = v.g;
      g.globalAlpha = 0.55;
      g.fillStyle = COLOR.tinta;
      if (v.vertical) g.fillRect(0, 0, W, H * 0.8 - 62);
      else g.fillRect(0, 0, W, 116);
      g.globalAlpha = 1;
      const op = [], seguir = d.partida.instrumento;
      if (seguir) op.push(["Continuar", () => m.ir("ciudad")]);
      op.push([seguir ? "Nueva partida" : "Jugar", () => m.ir("eleccion", { para: "ciudad" })]);
      if (d.shows) op.push(["Tocar un tema", () => m.ir("eleccion", { para: "temas" })]);
      op.push(["Ajustes", () => m.ir("ajustes", { vuelve: "menu" })]);
      if (v.vertical) {
        const y = Math.max(14, H * 0.09);
        this.logo(W / 2, y);
        ui.texto("BUSCA TU BANDA", W / 2, y + 112, COLOR.sol, { a: "centro" });
        op.forEach(([s, f], i) => ui.boton(s, W / 2 - 66, y + 134 + i * 28, 132, f, { h: 24, tipo: i ? "normal" : "rojo" }));
      } else {
        const cx = W * 0.3;
        this.logo(cx, 0);
        ui.texto("BUSCA TU BANDA", W * 0.76, 7, COLOR.sol, { a: "centro" });
        const h = op.length > 3 ? 20 : 22, y = 20 + (4 - op.length) * 10;
        op.forEach(([s, f], i) => ui.boton(s, W * 0.76 - 58, y + i * (h + 4), 116, f, { h, tipo: i ? "normal" : "rojo" }));
      }
      if (this.j.motor.callado && this.t > 1) ui.pastilla("Toca para oír", W / 2, H - 12);
      else if (matchMedia("(pointer: coarse)").matches && !d.shows) ui.pastilla("Juega con sonido", W / 2, H - 12);
      if (d.seguidores) ui.pastilla(`${d.seguidores} seguidores`, W / 2, H - 12);
    }
    logo(cx, y) {
      const v = this.j.vista, h = v.tam("logo")[1];
      v.img("logo", cx, (v.vertical ? y : 2) + h);
    }
  };
  var Eleccion = class extends Pantalla {
    abrir() {
      this.inst = this.j.datos.partida.instrumento || "guitarra";
      this.nivel = this.j.datos.partida.nivel || 0;
    }
    atras() {
      this.j.maquina.ir("menu");
    }
    dibujar() {
      const { vista: v, ui, datos: datos2, maquina: m, reloj } = this.j, { W, H } = v;
      v.g.drawImage(tarima(v, "sala", v.vertical ? 250 : 112), 0, 0);
      this.velo(0.55);
      ui.texto("¿Qué tocas?", W / 2, v.vertical ? 14 : 7, COLOR.sol, { a: "centro" });
      const col = v.vertical ? 2 : 4, hu = W < 310 ? 3 : 6, a = Math.min(76, Math.floor((W - 6) / col) - hu), al = v.vertical ? 88 : 84, x0 = (W - (a + hu) * col + hu) / 2, y0 = v.vertical ? 30 : 20;
      ORDEN.forEach((i, k) => {
        const x = x0 + k % col * (a + hu), y2 = y0 + Math.floor(k / col) * (al + 6), el = i === this.inst;
        ui.boton("", x, y2, a, () => {
          this.inst = i;
        }, { h: al, elegido: el, dibuja: (bx, by) => {
          v.img(`${i}-toca${el ? Math.floor(reloj * 5) % 2 : 0}`, bx + a / 2, by + 68, { alfa: el ? 1 : 0.75 });
          ui.texto(a < 66 ? { guitarra: "Guita", bajo: "Bajo", bateria: "Bate", teclado: "Tecla" }[i] : INSTRUMENTOS[i].nombre, bx + a / 2, by + al - 13, el ? COLOR.noche : COLOR.crema, { a: "centro", sombra: null });
        } });
      });
      let y = y0 + (v.vertical ? 2 : 1) * (al + 6) + 2;
      const b = Math.min(84, Math.floor((W - 4) / 3) - 4), xb = (W - (b + 4) * 3 + 4) / 2;
      NIVELES.forEach((n, i) => ui.boton(n.nombre, xb + i * (b + 4), y, b, () => {
        this.nivel = i;
      }, { elegido: i === this.nivel, h: 20 }));
      y += 26;
      const l = ui.parrafo(NIVELES[this.nivel].texto, W / 2, y, W - 16, COLOR.crema, { a: "centro" });
      y += l + 3;
      const otra = this.d.para === "ciudad" && datos2.partida.instrumento, bw = Math.min(110, W / 2 - 10);
      ui.boton("Volver", W / 2 - bw - 3, y, bw, () => this.atras(), { h: v.vertical ? 26 : 22 });
      ui.boton("¡A tocar!", W / 2 + 3, y, bw, () => {
        if (this.d.para === "temas") return m.ir("temas", { modo: "libre", jugador: this.inst, nivel: this.nivel });
        datos2.partida = { ...partidaNueva(), instrumento: this.inst, nivel: this.nivel };
        this.j.guardar();
        m.ir("ciudad");
      }, { tipo: "rojo", h: v.vertical ? 26 : 22 });
      if (otra && v.vertical) ui.parrafo("Empezar de nuevo borra tu banda actual, no tus récords.", W / 2, y + 36, W - 16, COLOR.arena, { a: "centro" });
    }
  };
  var Temas = class extends Pantalla {
    atras() {
      this.j.maquina.ir(this.d.modo === "libre" ? "menu" : "ciudad");
    }
    dibujar() {
      const { vista: v, ui, datos: D, maquina: m } = this.j, { W, H } = v, p = D.partida, libre = this.d.modo === "libre";
      v.g.drawImage(tarima(v, libre ? "escenario" : "sala", v.vertical ? 200 : 120), 0, 0);
      this.velo(0.55);
      const a = Math.min(W - 16, 270), al = v.vertical ? 38 : 33, dy = v.vertical ? 9 : 7;
      let y = v.vertical ? 34 : 20;
      ui.texto(libre ? "Elige tema" : "Elegid tema", W / 2, v.vertical ? 14 : 6, COLOR.sol, { a: "centro" });
      for (const c of CANCIONES) {
        const jug = libre ? this.d.jugador : p.instrumento, niv = libre ? this.d.nivel : p.nivel, no = c.bloqueada && !D.shows, rec = D.records[`${c.id}|${jug}|${niv}`];
        ui.boton("", (W - a) / 2, y, a, () => m.ir("countdown", { modo: libre ? "libre" : "ensayo", cancion: c.id, nivel: niv, jugador: jug, companeros: libre ? ORDEN.filter((i) => i !== jug) : [...p.banda], puas: 0 }), { h: al, activo: !no, dibuja: (x, yy) => {
          ui.texto(no ? "???" : c.nombre, x + 9, yy + dy, no ? COLOR.gris : COLOR.blanco);
          ui.texto(no ? "Se abre tras un show" : c.estilo, x + 9, yy + (al < 38 ? 20 : 22), no ? COLOR.gris : COLOR.arena);
          if (!no) for (let k = 0; k < 3; k++) v.img(rec && rec.estrellas > k ? "mini-mostaza" : "mini-verde", x + a - 38 + k * 13, yy + (al < 38 ? 22 : 26), { ancla: "centro" });
        } });
        y += al + (al < 38 ? 2 : 5);
      }
      ui.boton("Volver", W / 2 - 50, y + (v.vertical ? 2 : 0), 100, () => this.atras(), { h: v.vertical ? 26 : 19 });
    }
  };
  var Resultados = class extends Pantalla {
    abrir(d) {
      const { datos: D } = this.j, p = D.partida, r = d.r;
      this.gana = 0;
      this.nuevo = false;
      this.pasa = d.modo === "reto" ? r.acierto >= RETO.aciertoMinimo : d.modo === "ensayo" || !r.caido && r.acierto >= RETO.showMinimo;
      this.primero = false;
      if (d.modo === "reto" && this.pasa && !p.banda.includes(d.npc)) {
        p.banda.push(d.npc);
        p.x = d.x - 46;
      }
      if (d.modo === "ensayo") {
        p.ensayado = true;
        p.tema = d.cancion;
      }
      if ((d.modo === "show" || d.modo === "libre") && this.pasa) {
        const k = `${d.cancion}|${d.jugador}|${d.nivel}`, prev = D.records[k];
        this.nuevo = !prev || r.puntos > prev.puntos;
        D.records[k] = { puntos: Math.max(r.puntos, prev?.puntos || 0), estrellas: Math.max(r.estrellas, prev?.estrellas || 0) };
        this.gana = Math.round(r.puntos / 100) + r.estrellas * 25;
        D.seguidores += this.gana;
        this.primero = D.shows === 0;
        D.shows++;
        if (d.modo === "show") p.tocado = true;
      }
      this.j.guardar();
      this.j.motor.efecto(this.pasa ? "ok" : "apagado");
      this.listo = false;
      this.ultimo = 0;
    }
    // Quien llega aporreando no debe saltarse su resultado: los botones se activan cuando para (o al llegar al tope)
    actualizar(dt) {
      super.actualizar(dt);
      if (!this.listo && this.t >= RESULTADOS.espera && (this.t - this.ultimo >= RESULTADOS.calma || this.t >= RESULTADOS.tope)) this.listo = true;
    }
    tecla(e) {
      if (this.listo) super.tecla(e);
      else this.ultimo = this.t;
    }
    puntero(p) {
      if (this.listo) return super.puntero(p);
      this.ultimo = this.t;
      return null;
    }
    atras() {
      this.seguir();
    }
    seguir() {
      const { maquina: m } = this.j, d = this.d;
      if (d.modo === "libre") return m.ir("menu");
      if (d.modo === "reto") return m.ir("ciudad", this.pasa ? { unido: d.npc } : { fallo: d.npc });
      if (d.modo === "show" && this.pasa) return m.ir("final");
      m.ir("ciudad");
    }
    dibujar() {
      const { vista: v, ui, maquina: m } = this.j, { W, H } = v, d = this.d, r = d.r, show = d.modo === "show" || d.modo === "libre", piso = v.H - 38;
      if (d.modo === "reto") this.fondoCiudad(0);
      else v.g.drawImage(tarima(v, show ? "escenario" : "sala", piso), 0, 0);
      if (show && this.pasa) focos(v, piso, this.j.reloj * 1.6, 1);
      this.velo(0.5);
      const tit = show && !this.pasa ? "El público se ha ido" : d.modo === "reto" ? this.pasa ? `¡${INSTRUMENTOS[d.npc].musico} se une!` : "No habéis encajado" : d.modo === "ensayo" ? r.estrellas > 1 ? "¡Suena a banda!" : "Ensayo hecho" : ["Show terminado", "¡Buen show!", "¡Menudo show!", "¡Show de leyenda!"][r.estrellas];
      const w = Math.min(W - 12, 250), x = (W - w) / 2, y = v.vertical ? H * 0.16 : 8, al = v.vertical ? 214 : 130;
      ui.caja(x, y, w, al);
      ui.texto(tit, W / 2, y + 10, this.pasa ? COLOR.sol : "#ff8a70", { a: "centro" });
      for (let k = 0; k < 3; k++) {
        const ok = r.estrellas > k && this.t > 0.3 + k * 0.28;
        if (ok && !this[`s${k}`]) {
          this[`s${k}`] = 1;
          v.chispas(W / 2 + (k - 1) * 28, y + 36, [COLOR.sol, COLOR.naranja], 8, 70);
          this.j.motor.efecto("pua", 0.8);
        }
        v.img(ok ? "nota-mostaza" : "nota-verde", W / 2 + (k - 1) * 28, y + 36, { ancla: "centro" });
      }
      const filas = [["Precisión", `${Math.round(r.acierto * 100)}%`], ["Mejor combo", r.comboMax], [this.nuevo && show ? "¡Récord!" : "Puntos", r.puntos]];
      if (this.gana) filas.push(["Seguidores", `+${this.gana}`]);
      const paso = v.vertical ? 18 : 14;
      filas.forEach(([a, b], i) => {
        ui.texto(a, x + 12, y + 56 + i * paso, COLOR.arena);
        ui.texto(String(b), x + w - 12, y + 56 + i * paso, COLOR.blanco, { a: "der" });
      });
      const n = r.desvios.length, media = n ? r.desvios.reduce((a, b) => a + b, 0) / n * 1e3 : 0;
      const pista = r.caido ? "Si el medidor se vacía, se acaba el show." : show && !this.pasa ? `Toca al menos el ${RETO.showMinimo * 100}% de las notas.` : d.modo === "reto" && !this.pasa ? `Necesitas un ${RETO.aciertoMinimo * 100}% de precisión.` : n > 8 && Math.abs(media) > 45 ? `Vas ${media > 0 ? "tarde" : "antes"}: usa Calibrar.` : "";
      if (pista) ui.parrafo(pista, W / 2, y + 60 + filas.length * paso, w - 16, COLOR.sol, { a: "centro" });
      const bw = (w - 8) / 2, by = y + al + 7, repetir = () => {
        for (const k of [0, 1, 2]) this[`s${k}`] = 0;
        const { r: _, ...o } = d;
        m.ir("countdown", o);
      };
      const seguir = () => {
        for (const k of [0, 1, 2]) this[`s${k}`] = 0;
        this.seguir();
      };
      const orden = this.pasa ? [["Repetir", repetir], ["Seguir", seguir]] : [["Dejarlo", seguir], ["Otra vez", repetir]];
      if (d.modo === "reto" && this.pasa) ui.boton("Seguir", x, by, w, seguir, { activo: this.listo, tipo: "rojo", h: v.vertical ? 28 : 24 });
      else orden.forEach(([s, f], i) => ui.boton(s, x + i * (bw + 8), by, bw, f, { activo: this.listo, tipo: i ? "rojo" : "normal", h: v.vertical ? 28 : 24 }));
    }
  };
  var Final = class extends Pantalla {
    atras() {
      this.j.maquina.ir("menu");
    }
    dibujar() {
      const { vista: v, ui, maquina: m, reloj } = this.j, { W, H } = v, piso = v.vertical ? Math.round(H * 0.46) : 92;
      v.g.drawImage(tarima(v, "escenario", piso), 0, 0);
      focos(v, piso, reloj * 1.6, 1);
      ORDEN.forEach((i, k) => v.img(`${i}-toca${Math.floor(reloj * 3 + k) % 2}`, W / 2 + (k - 1.5) * (v.vertical ? 46 : 66), piso + 1 - Math.abs(Math.round(Math.sin(reloj * 5 + k) * 3))));
      if (Math.random() < 0.12) v.chispas(Math.random() * W, 10, [COLOR.sol, COLOR.naranja, COLOR.crema], 5, 50);
      ui.texto("¡YA SOIS UNA BANDA!", W / 2, 8, COLOR.sol, { a: "centro" });
      let y = piso + 8;
      v.g.fillStyle = COLOR.noche;
      v.g.fillRect(0, piso + 3, W, H);
      y += ui.parrafo("Se abre un tema nuevo.", W / 2, y, W - 16, COLOR.crema, { a: "centro" }) + 3;
      y += ui.parrafo("En la vida real también: en Golpe Creator te montamos la banda.", W / 2, y, W - 16, COLOR.arena, { a: "centro" }) + 5;
      const a = Math.min(W - 16, 300);
      if (v.vertical) {
        ui.boton("Ver The Game", W / 2 - a / 2, y, a, () => abrirWeb(), { tipo: "rojo", h: 28 });
        ui.boton("Seguir tocando", W / 2 - a / 2, y + 34, a, () => m.ir("menu"), { h: 28 });
      } else {
        ui.boton("Seguir tocando", W / 2 - a / 2, y, a / 2 - 3, () => m.ir("menu"));
        ui.boton("Ver The Game", W / 2 + 3, y, a / 2 - 3, () => abrirWeb(), { tipo: "rojo" });
      }
    }
  };
  var Ajustes = class extends Pantalla {
    abrir() {
      this.cal = null;
      this.cred = false;
    }
    atras() {
      if (this.cred) {
        this.cred = false;
        this.j.ui.reiniciar();
        return;
      }
      if (this.cal) {
        this.cerrar();
        return;
      }
      this.j.guardar();
      this.j.maquina.ir(this.d.vuelve);
    }
    cerrar() {
      this.j.motor.parar();
      this.cal = null;
      this.j.ui.reiniciar();
    }
    calibrar() {
      const m = this.j.motor;
      this.cal = { d: [] };
      m.reproducir({ eventos: [{ t: 999, inst: "bateria", son: "crash" }], dur: 1e3, pulso: 0.6 }, { cuenta: 40 });
    }
    toque(ts) {
      const m = this.j.motor, t = m.tiempo - Math.max(0, Math.min(0.06, (performance.now() - ts) / 1e3)), d = t - Math.round(t / 0.6) * 0.6;
      if (m.tiempo < -40 * 0.6 + 1.2) return;
      this.cal.d.push(d);
      if (this.cal.d.length >= 10) {
        const o = this.cal.d.slice(2).sort((a, b) => a - b), med = (o[3] + o[4]) / 2;
        this.j.datos.ajustes.desfase = Math.round(med * 200) * 5;
        this.j.guardar();
        this.cerrar();
        this.hecho = 3;
      }
    }
    actualizar(dt) {
      super.actualizar(dt);
      this.hecho = Math.max(0, (this.hecho || 0) - dt);
      if (this.cal) this.j.motor.planificar();
    }
    tecla(e) {
      if (this.cal && e.nav !== "atras") return this.toque(e.ts);
      super.tecla(e);
    }
    puntero(p) {
      if (this.cal) {
        this.toque(p.ts);
        return null;
      }
      return super.puntero(p);
    }
    dibujar() {
      const { vista: v, ui, datos: D, motor } = this.j, { W, H } = v, a = D.ajustes;
      v.g.fillStyle = COLOR.noche;
      v.g.fillRect(0, 0, W, H);
      const y0 = v.vertical ? 40 : 8;
      if (this.cal) {
        ui.texto("Calibrar", W / 2, y0, COLOR.sol, { a: "centro" });
        ui.parrafo("Cierra los ojos y toca al oír cada clic. Vale cualquier tecla o la pantalla.", W / 2, y0 + 20, W - 24, COLOR.crema, { a: "centro" });
        v.img("logo-mini", W / 2, H / 2 + 34, { ancla: "centro" });
        for (let i = 0; i < 10; i++) v.img(i < this.cal.d.length ? "mini-mostaza" : "mini-verde", W / 2 + (i - 4.5) * 15, H - 30, { ancla: "centro" });
        return;
      }
      if (this.cred) {
        ui.texto("Créditos", W / 2, y0, COLOR.sol, { a: "centro" });
        let y2 = y0 + 18;
        for (const [i, l] of CREDITOS.entries()) y2 += ui.parrafo(l, W / 2, y2, W - 16, i % 2 ? COLOR.arena : COLOR.crema, { a: "centro" }) + 5;
        ui.boton("Volver", W / 2 - 50, Math.min(y2 + 4, H - 24), 100, () => this.atras(), { tipo: "rojo" });
        return;
      }
      ui.texto("Ajustes", W / 2, y0, COLOR.sol, { a: "centro" });
      const w = Math.min(W - 16, 270), x = (W - w) / 2, paso = v.vertical ? 32 : 25;
      let y = y0 + 16;
      const fila = (s, val, menos, mas) => {
        ui.texto(s, x, y + 7, COLOR.crema);
        ui.boton("-", x + w - 108, y, 26, menos);
        ui.texto(val, x + w - 54, y + 7, COLOR.blanco, { a: "centro" });
        ui.boton("+", x + w - 26, y, 26, mas);
        y += paso;
      }, vol = (k, d, s) => () => {
        a[k] = Math.round(Math.max(0, Math.min(1, a[k] + d)) * 10) / 10;
        motor.volumenes();
        motor.efecto(s);
      };
      for (const [k, s] of [["pista", "Música"], ["efectos", "Efectos"], ["metronomo", "Pulso"]]) fila(s, a[k] ? String(Math.round(a[k] * 10)) : "No", vol(k, -0.1, "menu"), vol(k, 0.1, "menu"));
      const des = (d) => () => {
        a.desfase = Math.max(-300, Math.min(300, a.desfase + d));
      };
      fila("Desfase", `${a.desfase}ms`.slice(0, 6), des(-5), des(5));
      if (this.d.vuelve === "menu") {
        ui.boton(this.hecho ? "¡Listo!" : "Calibrar desfase", x, y, w, () => this.calibrar(), { elegido: !!this.hecho });
        y += paso;
      }
      {
        const m = (w - 6) / 2;
        ui.boton("Volver", x, y, m, () => this.atras(), { tipo: "rojo" });
        ui.boton("Créditos", x + m + 6, y, m, () => {
          this.cred = true;
          ui.reiniciar();
        });
      }
      if (v.vertical) ui.parrafo("Calibra si usas auriculares Bluetooth o si las notas no te cuadran con la música.", W / 2, y + 36, W - 20, COLOR.arena, { a: "centro" });
    }
  };

  // src/main.js
  var canvas = document.getElementById("juego");
  var vista = new Vista(canvas);
  var datos = cargar();
  var j = { vista, datos, ui: new UI(vista), motor: new Motor(datos.ajustes), reloj: 0, guardar: () => guardar(datos) };
  var concierto = new Concierto(j);
  j.maquina = new Maquina({ menu: new Menu(j), eleccion: new Eleccion(j), ciudad: new Ciudad(j), temas: new Temas(j), countdown: concierto, playing: concierto, paused: concierto, results: new Resultados(j), final: new Final(j), ajustes: new Ajustes(j) });
  var lista = false;
  j.entrada = new Entrada(canvas, vista, { tecla: (e) => lista && j.maquina.escena.tecla(e), puntero: (p) => lista ? j.maquina.escena.puntero(p) : null, suelta: () => {
  }, primero: () => j.motor.despertar() });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      j.maquina.escena?.oculto?.();
      j.motor.dormir();
    } else if (j.motor.ctx) j.motor.despertar();
  });
  addEventListener("blur", () => {
    if (["countdown", "playing"].includes(j.maquina.estado)) concierto.pausar();
  });
  var antes = 0;
  function cuadro(ahora) {
    requestAnimationFrame(cuadro);
    vista.medir();
    const dt = Math.min(VISTA.dtMaximo, Math.max(0, (ahora - antes) / 1e3));
    antes = ahora;
    j.reloj += dt;
    j.maquina.escena.actualizar(dt);
    const g = vista.g, f = vista.fuerza;
    g.setTransform(1, 0, 0, 1, f > 0.5 ? Math.round((Math.random() - 0.5) * f) : 0, f > 0.5 ? Math.round((Math.random() - 0.5) * f) : 0);
    j.ui.empezar();
    j.maquina.escena.dibujar();
    vista.efectos(dt);
    g.setTransform(1, 0, 0, 1, 0, 0);
  }
  vista.cargar().then(() => {
    lista = true;
    j.maquina.ir("menu");
    requestAnimationFrame(cuadro);
  });
  if (location.hash === "#prueba") window.__golpe = j;
})();
