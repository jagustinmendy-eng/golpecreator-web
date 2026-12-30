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
  var atlas_default2 = { logo: [0, 0, 150, 101], "bateria-toca0": [151, 0, 56, 62], "bateria-toca1": [208, 0, 56, 62], "bateria-anda0": [265, 0, 56, 62], "bateria-anda1": [322, 0, 56, 62], "bateria-anda2": [379, 0, 56, 62], "bateria-anda3": [436, 0, 56, 62], "bateria-quieto": [0, 102, 56, 62], "bajo-toca0": [57, 102, 56, 62], "bajo-toca1": [114, 102, 56, 62], "bajo-anda0": [171, 102, 56, 62], "bajo-anda1": [228, 102, 56, 62], "bajo-anda2": [285, 102, 56, 62], "bajo-anda3": [342, 102, 56, 62], "bajo-quieto": [399, 102, 56, 62], "guitarra-toca0": [456, 102, 56, 62], "guitarra-toca1": [0, 165, 56, 62], "guitarra-anda0": [57, 165, 56, 62], "guitarra-anda1": [114, 165, 56, 62], "guitarra-anda2": [171, 165, 56, 62], "guitarra-anda3": [228, 165, 56, 62], "guitarra-quieto": [285, 165, 56, 62], "teclado-toca0": [342, 165, 56, 62], "teclado-toca1": [399, 165, 56, 62], "teclado-anda0": [456, 165, 56, 62], "teclado-anda1": [0, 228, 56, 62], "teclado-anda2": [57, 228, 56, 62], "teclado-anda3": [114, 228, 56, 62], "teclado-quieto": [171, 228, 56, 62], "logo-mini": [228, 228, 76, 51], publico00: [305, 228, 30, 34], publico01: [336, 228, 30, 34], publico10: [367, 228, 30, 34], publico11: [398, 228, 30, 34], publico20: [429, 228, 30, 34], publico21: [460, 228, 30, 34], "nota-mostaza": [491, 228, 19, 19], "nota-crema": [0, 291, 19, 19], "nota-naranja": [20, 291, 19, 19], "nota-verde": [40, 291, 19, 19], "nota-rojo": [60, 291, 19, 19], "mini-mostaza": [80, 291, 13, 13], "mini-crema": [94, 291, 13, 13], "mini-naranja": [108, 291, 13, 13], "mini-verde": [122, 291, 13, 13], "mini-rojo": [136, 291, 13, 13] };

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
  var hz = (n) => 440 * 2 ** ((n - 69) / 12);
  var membrana = (seg, f0, f1, cf, c, golpe) => {
    const d = crear(seg), l = bajos(2500);
    let f = 0;
    for (let i = 0; i < d.length; i++) {
      const t = i / SR;
      f += TAU * (f1 + (f0 - f1) * Math.exp(-t / cf)) / SR;
      d[i] = (Math.tanh(1.6 * Math.sin(f) * Math.exp(-t / c)) + l(ruido()) * golpe * Math.exp(-t / 0.012)) * Math.min(1, (seg - t) / 0.03);
    }
    return d;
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
  var cuerda = (nota, seg, brillo, apaga) => {
    const d = crear(seg), per = SR / hz(nota) - 0.5, n = Math.floor(per), fr = per - n, b = new Float32Array(n + 1), l = bajos(brillo);
    for (let i = 0; i <= n; i++) b[i] = l(ruido());
    let p = 0, pr = 0;
    for (let i = 0; i < d.length; i++) {
      const s = (p + 1) % (n + 1), x = b[s] * (1 - fr) + b[p] * fr;
      d[i] = x * Math.min(1, (d.length - i) / 900);
      b[p] = (x + pr) * 0.5 * apaga;
      pr = x;
      p = s;
    }
    return d;
  };
  var sumar = (a, b, o = 0, v = 1) => {
    for (let i = 0; i < b.length && i + o < a.length; i++) a[i + o] += b[i] * v;
    return a;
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
    bombo: () => normal(membrana(0.5, 170, 48, 0.035, 0.16, 0.9), 0.95),
    caja: () => {
      const d = crear(0.32), h = altos(1400), l = bajos(9e3);
      for (let i = 0; i < d.length; i++) {
        const t = i / SR;
        d[i] = (0.55 * Math.sin(TAU * 190 * t + 2 * (1 - Math.exp(-t / 0.02))) + 0.3 * Math.sin(TAU * 335 * t)) * Math.exp(-t / 0.055) + l(h(ruido())) * 0.9 * Math.exp(-t / 0.085);
      }
      return normal(d, 0.8);
    },
    charles: () => normal(metal(0.14, 0.035, 1, 7e3, 0.45), 0.38),
    crash: () => normal(metal(2.2, 0.55, 0.83, 3800, 0.65), 0.5),
    palmas: () => {
      const d = crear(0.22), h = altos(900), l = bajos(3800);
      for (let i = 0; i < d.length; i++) {
        const t = i / SR;
        let e = 0;
        for (const o of [0, 9e-3, 0.02]) if (t >= o) e += Math.exp(-(t - o) / (o === 0.02 ? 0.05 : 6e-3));
        d[i] = l(h(ruido())) * e;
      }
      return normal(d, 0.6);
    },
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
  var NOTAS = {
    bajo: (e) => {
      const d = normal(cuerda(e.nota, e.seg * 0.95, 1400, 0.996), 0.8);
      let f = 0;
      for (let j2 = 0; j2 < d.length; j2++) {
        f += TAU * hz(e.nota) / SR;
        d[j2] += 0.5 * Math.sin(f) * Math.min(1, j2 / 200) * Math.min(1, (d.length - j2) / 900);
      }
      return normal(d, 0.75);
    },
    guitarra: (e) => {
      const seg = e.seg * 0.95, d = crear(seg + 0.05);
      if (e.estilo === "limpia") {
        sumar(d, cuerda(e.nota, seg, 6500, 0.998));
        return normal(d, 0.8);
      }
      if (e.estilo === "quinta" || e.estilo === "solo") {
        const solo = e.estilo === "solo", corta = e.seg < 0.3;
        for (const [i, v] of solo ? [[0, 1]] : [[0, 1], [7, 0.8], [12, 0.5]]) sumar(d, cuerda(e.nota + i, seg, solo ? 7e3 : corta ? 2600 : 5200, solo ? 0.9995 : corta ? 0.99 : 0.998), 0, v);
        normal(d, 1);
        const l12 = bajos(solo ? 4800 : 3400), l22 = bajos(5600), h2 = altos(solo ? 200 : 90);
        for (let i = 0; i < d.length; i++) d[i] = l22(l12(Math.tanh((solo ? 12 : 8) * h2(d[i])))) * Math.min(1, (d.length - i) / 900);
        return normal(d, solo ? 0.6 : 0.55);
      }
      if (e.estilo === "riff") {
        sumar(d, cuerda(e.nota - 12, seg, 5e3, 0.998));
        sumar(d, cuerda(e.nota, seg, 5e3, 0.998), 0, 0.8);
        normal(d, 1);
        const l12 = bajos(3600), l22 = bajos(5200), h2 = altos(110);
        for (let i = 0; i < d.length; i++) d[i] = l22(l12(Math.tanh(6 * h2(d[i])))) * Math.min(1, (d.length - i) / 900);
        return normal(d, 0.55);
      }
      if (e.estilo === "rumba") {
        [e.acorde.r + 12, ...e.acorde.v].forEach((n, k) => sumar(d, cuerda(n, seg, 7e3, 0.994), Math.round(k * 8e-3 * SR), 0.8));
        return normal(d, 0.6);
      }
      [12, 19, 24].forEach((i, k) => sumar(d, cuerda(e.acorde.r + i, seg, 5e3, 0.998), k * 200));
      normal(d, 1);
      const l1 = bajos(3600), l2 = bajos(5200), h = altos(110);
      for (let i = 0; i < d.length; i++) d[i] = l2(l1(Math.tanh(7 * h(d[i])))) * Math.min(1, (d.length - i) / 900);
      return normal(d, 0.5);
    },
    // Órgano con un poco de vibrato en las notas largas: la voz que lleva la melodía
    silbido: (e) => {
      const seg = e.seg * 0.92, d = crear(seg + 0.06), l = altos(900);
      let f = 0;
      for (let i = 0; i < d.length; i++) {
        const t = i / SR;
        f += TAU * hz(e.nota + 12) * (1 + 6e-3 * Math.sin(TAU * 5.5 * t) * Math.min(1, t / 0.15) - 0.03 * Math.exp(-t / 0.02)) / SR;
        d[i] = (Math.sin(f) + 0.04 * l(ruido())) * Math.min(1, t / 0.025) * (t > seg ? Math.exp(-(t - seg) / 0.015) : 1) * Math.min(1, (d.length - i) / 400);
      }
      return normal(d, 0.4);
    },
    teclado: (e) => {
      if (e.estilo === "solista" || e.estilo === "organo") {
        const seg2 = e.seg * 0.88, d2 = crear(seg2 + 0.18);
        let f = 0;
        for (let i = 0; i < d2.length; i++) {
          const t = i / SR;
          f += TAU * hz(e.notas[0]) * (1 + 4e-3 * Math.sin(TAU * 5.8 * t) * Math.min(1, t / 0.3)) / SR;
          d2[i] = (Math.sin(f) + 0.5 * Math.sin(2 * f) + 0.3 * Math.sin(3 * f) + 0.15 * Math.sin(4 * f) + 0.35 * Math.sin(f / 2)) * Math.min(1, t / 4e-3) * (0.7 + 0.3 * Math.exp(-t / 0.12)) * (t > seg2 ? Math.exp(-(t - seg2) / 0.04) : 1) * Math.min(1, (d2.length - i) / 400);
        }
        if (e.estilo === "organo") for (let i = 0; i < d2.length; i++) d2[i] = Math.tanh(1.3 * d2[i]);
        return normal(d2, 0.5);
      }
      const seg = e.seg * 0.9, d = crear(seg + 0.2);
      for (const n of e.notas) {
        const f = TAU * hz(n) / SR;
        for (let i = 0; i < d.length; i++) {
          const t = i / SR;
          d[i] += Math.sin(f * i + 1.4 * Math.exp(-t / 0.25) * Math.sin(f * i) + 0.25 * Math.exp(-t / 0.04) * Math.sin(f * 14 * i)) * Math.min(1, t / 3e-3) * Math.exp(-t / 0.9) * (t > seg ? Math.exp(-(t - seg) / 0.05) : 1);
        }
      }
      return normal(d, 0.5);
    }
  };
  var memoria = /* @__PURE__ */ new Map();
  var clave = (e) => e.son || `${e.inst}|${e.nota || ""}|${e.acorde?.n || ""}|${e.estilo || ""}|${e.notas || ""}|${e.seg.toFixed(3)}`;
  function sonido(e) {
    const k = clave(e);
    if (!memoria.has(k)) memoria.set(k, e.son ? GOLPES[e.son]() : NOTAS[e.inst](e));
    return memoria.get(k);
  }

  // src/audio/motor.js
  var MEZCLA = { bateria: 0.85, bajo: 0.8, guitarra: 0.55, teclado: 0.7, silbido: 0.4 };
  var CAPAS = Object.keys(MEZCLA);
  var Motor = class {
    constructor(ajustes) {
      this.ajustes = ajustes;
      this.ctx = null;
      this.buffers = /* @__PURE__ */ new Map();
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
    #buffer(e) {
      const k = clave(e);
      let b = this.buffers.get(k);
      if (!b) {
        const d = sonido(e);
        b = this.ctx.createBuffer(1, d.length, SR);
        b.getChannelData(0).set(d);
        this.buffers.set(k, b);
      }
      return b;
    }
    #lanzar(e, cuando, destino, vol = 1) {
      const s = this.ctx.createBufferSource(), g = this.ctx.createGain();
      s.buffer = this.#buffer(e);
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
    tuNota(e) {
      if (this.ctx) this.#lanzar(e, 0, this.tu, MEZCLA[e.inst] * 1.3);
    }
    /** Calcula los sonidos por tandas, para que no se congele la pantalla. */
    async preparar(eventos) {
      let t = performance.now();
      for (const e of eventos) {
        sonido(e);
        if (performance.now() - t > 12) {
          await new Promise((r) => setTimeout(r));
          t = performance.now();
        }
      }
    }
    /** Arranca una partitura. `suena(evento)` decide en el momento si entra: así se suman capas sin parar la música. */
    reproducir({ eventos, dur, pulso }, { bucle = false, cuenta = 0, suena = () => true, metronomo = false } = {}) {
      this.parar();
      if (!this.ctx) return;
      this.sec = { eventos: bucle ? eventos.filter((e) => !e.final) : eventos, dur, pulso, bucle, suena, metronomo, i: 0, vuelta: 0, pulsoN: -cuenta, t0: this.ctx.currentTime + 0.12 + cuenta * pulso };
      this.planificar();
    }
    planificar() {
      const s = this.sec;
      if (!s || !this.ctx) return;
      const tope = this.ctx.currentTime + AUDIO.horizonte;
      for (; ; ) {
        if (s.i >= s.eventos.length) {
          if (!s.bucle) break;
          s.i = 0;
          s.vuelta++;
        }
        const e = s.eventos[s.i], t = s.t0 + s.vuelta * s.dur + e.t;
        if (t > tope) break;
        s.i++;
        if (t > this.ctx.currentTime - 0.05 && s.suena(e)) this.#lanzar(e, t, this.capa[e.inst]);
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
    /** Agacha la banda un instante (fallo) o la deja llena según el combo. El pulso de la batería nunca se corta. */
    agachar() {
      if (this.ctx) for (const i of CAPAS) {
        if (i === "bateria") continue;
        const g = this.capa[i].gain, t = this.ctx.currentTime;
        g.cancelScheduledValues(t);
        g.setTargetAtTime(MEZCLA[i] * 0.45, t, 0.02);
        g.setTargetAtTime(MEZCLA[i] * this.lleno, t + 0.18, 0.12);
      }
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

  // src/datos/canciones.js
  var INSTRUMENTOS = {
    bateria: { nombre: "Batería", musico: "Rita", texto: "El pulso de la banda" },
    bajo: { nombre: "Bajo", musico: "Tito", texto: "Lo que hace mover el cuerpo" },
    guitarra: { nombre: "Guitarra", musico: "Nuri", texto: "Acordes y actitud" },
    teclado: { nombre: "Teclado", musico: "Biel", texto: "Color y melodía" }
  };
  var ORDEN = ["guitarra", "bajo", "bateria", "teclado"];
  var A = {
    // raíz del bajo y voces del acorde (notas MIDI)
    Em: { r: 40, v: [64, 67, 71] },
    C: { r: 36, v: [64, 67, 72] },
    G: { r: 43, v: [62, 67, 71] },
    D: { r: 38, v: [62, 66, 69] },
    Am: { r: 45, v: [64, 69, 72] },
    F: { r: 41, v: [65, 69, 72] },
    E: { r: 40, v: [64, 68, 71] },
    Dm: { r: 38, v: [62, 65, 69] },
    A: { r: 45, v: [64, 69, 73] },
    "F#m": { r: 42, v: [66, 69, 73] },
    B: { r: 47, v: [66, 71, 75] },
    Bm: { r: 35, v: [66, 71, 74] },
    "F#": { r: 30, v: [66, 70, 73] },
    si: { r: 35, v: [66, 71, 74] },
    dos: { r: 37, v: [65, 68, 73] },
    do: { r: 36, v: [64, 67, 72] },
    re: { r: 38, v: [66, 69, 74] }
    // bajos sueltos del tema de Grieg
  };
  var ac = (s) => s.split(" ").map((c) => {
    const p = c.split("/").map((n) => ({ n, ...A[n] }));
    return [p[0], p[1] || p[0]];
  });
  var CANCIONES = [
    {
      id: "cable",
      rock: true,
      organo: true,
      nombre: "Cable pelado",
      estilo: "Hard rock",
      bpm: 118,
      guitarra: "rock",
      platillo: "charles",
      acordes: { A: ac("Em Em Em Em"), B: ac("C G D Em") },
      riff: {
        A: { sonido: "quinta", compases: [[[0, 40, 3], [3, 40, 1], [4, 43, 2], [6, 45, 4], [10, 43, 2], [12, 40, 2], [14, 38, 2]], [[0, 40, 3], [3, 40, 1], [4, 43, 2], [6, 46, 2], [8, 45, 2], [10, 43, 2], [12, 40, 4]], [[0, 40, 3], [3, 40, 1], [4, 43, 2], [6, 45, 4], [10, 43, 2], [12, 40, 2], [14, 38, 2]], [[0, 40, 3], [3, 40, 1], [4, 47, 2], [6, 50, 4], [10, 47, 2], [12, 45, 2], [14, 43, 2]]] },
        B: { sonido: "solo", compases: [[[0, 67, 4], [4, 64, 2], [6, 67, 4], [10, 69, 2], [12, 71, 4]], [[0, 71, 6], [6, 69, 2], [8, 67, 4], [12, 62, 4]], [[0, 66, 4], [4, 69, 2], [6, 74, 4], [10, 72, 2], [12, 69, 4]], [[0, 71, 8], [8, 69, 2], [10, 67, 2], [12, 64, 4]]] }
      },
      melodia: {
        inst: ["teclado"],
        A: [[[0, 76, 6], [6, 79, 2], [8, 76, 4], [12, 74, 4]], [[0, 71, 6], [6, 74, 2], [8, 76, 8]], [[0, 76, 6], [6, 79, 2], [8, 76, 4], [12, 74, 4]], [[0, 83, 4], [4, 81, 2], [6, 79, 4], [10, 76, 2], [12, 74, 4]]],
        B: [[[0, 79, 4], [4, 76, 2], [6, 79, 4], [10, 81, 2], [12, 83, 4]], [[0, 83, 6], [6, 81, 2], [8, 79, 4], [12, 74, 4]], [[0, 78, 4], [4, 81, 2], [6, 86, 4], [10, 84, 2], [12, 81, 4]], [[0, 83, 8], [8, 81, 2], [10, 79, 2], [12, 76, 4]]]
      },
      bateria: { A: ["x.x.x.x.x.x.x.x.", "....x.......x...", "x.....x...x....."], B: ["..x...x...x...x.", "....x.......x.oo", "x.....x.x.x....."] },
      bajo: { A: "riff", B: [[0, 0, 2, 0], [2, 0, 2, 0], [4, 7, 2, 1], [6, 0, 2, 0], [8, 0, 2, 0], [10, 7, 2, 1], [12, 12, 2, 2], [14, 7, 2, 1]] }
    },
    {
      id: "glories",
      rock: true,
      organo: true,
      nombre: "Noche en Glòries",
      estilo: "Rock indie",
      bpm: 96,
      guitarra: "rock",
      platillo: "charles",
      acordes: { A: ac("Am F C G"), B: ac("F C G Am") },
      riff: {
        A: { sonido: "limpia", compases: [[[0, 57, 2], [2, 64, 2], [4, 69, 2], [6, 72, 2], [8, 71, 2], [10, 69, 2], [12, 64, 4]], [[0, 53, 2], [2, 60, 2], [4, 65, 2], [6, 69, 2], [8, 72, 2], [10, 69, 2], [12, 65, 4]], [[0, 60, 2], [2, 64, 2], [4, 67, 2], [6, 72, 2], [8, 74, 2], [10, 72, 2], [12, 67, 4]], [[0, 55, 2], [2, 62, 2], [4, 67, 2], [6, 71, 2], [8, 74, 2], [10, 71, 2], [12, 67, 4]]] },
        B: { sonido: "solo", compases: [[[0, 72, 4], [4, 72, 2], [6, 74, 2], [8, 76, 4], [12, 77, 4]], [[0, 79, 6], [6, 76, 2], [8, 72, 8]], [[0, 74, 4], [4, 74, 2], [6, 76, 2], [8, 74, 4], [12, 71, 4]], [[0, 72, 6], [6, 71, 2], [8, 69, 8]]] }
      },
      melodia: {
        inst: ["teclado"],
        A: [[[0, 76, 6], [6, 74, 2], [8, 72, 4], [12, 74, 4]], [[0, 72, 10], [12, 69, 4]], [[0, 76, 6], [6, 77, 2], [8, 79, 4], [12, 76, 4]], [[0, 74, 10], [12, 71, 4]]],
        B: [[[0, 84, 4], [4, 84, 2], [6, 86, 2], [8, 88, 4], [12, 89, 4]], [[0, 88, 6], [6, 86, 2], [8, 84, 8]], [[0, 86, 4], [4, 86, 2], [6, 88, 2], [8, 86, 4], [12, 83, 4]], [[0, 84, 6], [6, 83, 2], [8, 81, 8]]]
      },
      bateria: { A: ["x.x.x.x.x.x.x.x.", "....x.......x...", "x.......x.o....."], B: ["x...x...x...x...", "....x..o....x..o", "x.....x.x.x....."] },
      bajo: { A: [[0, 0, 6, 0], [6, 0, 2, 0], [8, 7, 4, 1], [12, 12, 4, 2]], B: [[0, 0, 2, 0], [2, 0, 2, 0], [4, 0, 2, 0], [6, 7, 2, 1], [8, 12, 2, 2], [10, 12, 2, 2], [12, 7, 2, 1], [14, 0, 2, 0]] },
      formas: { show: [["A", 4], ["B", 4], ["A", 4], ["B", 8]] }
    },
    {
      id: "amplis",
      rock: true,
      organo: true,
      nombre: "Amplis al once",
      estilo: "Punk metal",
      bpm: 152,
      guitarra: "rock",
      platillo: "charles",
      acordes: { A: ac("Em Em Em C"), B: ac("Em C D B") },
      riff: {
        A: { sonido: "quinta", compases: [[[0, 40, 2], [2, 40, 2], [4, 40, 2], [6, 43, 2], [8, 40, 2], [10, 40, 2], [12, 45, 2], [14, 43, 2]], [[0, 40, 2], [2, 40, 2], [4, 40, 2], [6, 46, 2], [8, 45, 2], [10, 43, 2], [12, 38, 4]], [[0, 40, 2], [2, 40, 2], [4, 40, 2], [6, 43, 2], [8, 40, 2], [10, 40, 2], [12, 45, 2], [14, 43, 2]], [[0, 48, 4], [4, 47, 4], [8, 45, 4], [12, 43, 4]]] },
        B: { sonido: "solo", compases: [[[0, 71, 4], [4, 76, 4], [8, 79, 6], [14, 78, 2]], [[0, 76, 4], [4, 72, 4], [8, 76, 8]], [[0, 74, 4], [4, 78, 4], [8, 81, 6], [14, 79, 2]], [[0, 78, 4], [4, 75, 4], [8, 71, 8]]] }
      },
      melodia: {
        inst: ["teclado"],
        A: [[[0, 76, 8], [8, 79, 4], [12, 78, 4]], [[0, 76, 8], [8, 74, 4], [12, 71, 4]], [[0, 76, 8], [8, 79, 4], [12, 78, 4]], [[0, 84, 4], [4, 83, 4], [8, 81, 4], [12, 79, 4]]],
        B: [[[0, 83, 4], [4, 88, 4], [8, 83, 6], [14, 81, 2]], [[0, 79, 4], [4, 76, 4], [8, 79, 8]], [[0, 78, 4], [4, 81, 4], [8, 86, 6], [14, 83, 2]], [[0, 83, 4], [4, 78, 4], [8, 75, 8]]]
      },
      bateria: { A: ["x...x...x...x...", "....x.......x...", "x.x...x.x.x...o."], B: ["..x...x...x...x.", "....x.......x.oo", "x.......x.x....."] },
      bajo: { A: "riff", B: [[0, 0, 2, 0], [2, 0, 2, 0], [4, 7, 2, 1], [6, 7, 2, 1], [8, 12, 2, 2], [10, 12, 2, 2], [12, 7, 2, 1], [14, 0, 2, 0]] },
      formas: { reto: [["A", 4], ["B", 4]], ensayo: [["A", 4], ["B", 4], ["A", 4], ["B", 4]], show: [["A", 8], ["B", 8], ["A", 4], ["B", 8]] }
    },
    {
      id: "rambla",
      nombre: "Rambla Rock",
      estilo: "Rock de barrio",
      bpm: 100,
      guitarra: "rock",
      platillo: "charles",
      melodia: {
        inst: ["teclado"],
        A: [[[0, 76, 3], [3, 79, 3], [6, 78, 2], [8, 76, 4], [12, 71, 4]], [[0, 72, 3], [3, 76, 3], [6, 74, 2], [8, 72, 6], [14, 71, 2]], [[0, 71, 3], [3, 74, 3], [6, 76, 2], [8, 74, 4], [12, 71, 4]], [[0, 69, 3], [3, 74, 3], [6, 78, 2], [8, 76, 6], [14, 74, 2]]],
        B: [[[0, 79, 4], [4, 76, 2], [6, 79, 4], [10, 78, 2], [12, 76, 4]], [[0, 78, 4], [4, 74, 2], [6, 78, 4], [10, 79, 2], [12, 81, 4]], [[0, 83, 6], [6, 81, 2], [8, 79, 4], [12, 78, 4]], [[0, 76, 10], [12, 74, 2], [14, 78, 2]]]
      },
      acordes: { A: ac("Em C G D"), B: ac("C D Em Em") },
      bateria: { A: ["x.o.x.o.x.o.x.o.", "....x.......x...", "x......x..x....."], B: ["..x...x...x...x.", "....x.......x..o", "x.....x.x.x....."] },
      bajo: { A: [[0, 0, 3, 0], [3, 0, 2, 0], [6, 0, 2, 0], [8, 7, 2, 1], [10, 12, 2, 2], [12, 7, 2, 1], [14, 10, 2, 2]], B: [[0, 0, 2, 0], [2, 0, 2, 0], [4, 7, 2, 1], [6, 0, 2, 0], [8, 12, 2, 2], [10, 12, 2, 2], [12, 7, 2, 1], [14, 0, 2, 0]] },
      guitarraPartes: { A: [[0, 5, 0], [6, 1.5, 1], [8, 2, 2], [10, 3.5, 1], [14, 1.6, 2]], B: [[0, 3.5, 0], [4, 2, 1], [6, 2, 1], [8, 3.5, 2], [12, 2, 1], [14, 2, 0]] }
    },
    {
      id: "rumba",
      nombre: "Rumba del Bogatell",
      estilo: "Rumba catalana",
      bpm: 108,
      guitarra: "rumba",
      platillo: "palmas",
      melodia: {
        inst: ["teclado"],
        A: [[[0, 76, 3], [3, 76, 1], [4, 77, 2], [6, 76, 2], [8, 74, 2], [10, 72, 2], [12, 74, 4]], [[0, 74, 3], [3, 74, 1], [4, 76, 2], [6, 74, 2], [8, 72, 2], [10, 71, 2], [12, 72, 4]], [[0, 72, 3], [3, 72, 1], [4, 74, 2], [6, 72, 2], [8, 71, 2], [10, 69, 2], [12, 71, 4]], [[0, 68, 4], [4, 71, 4], [8, 76, 6], [14, 74, 2]]],
        B: [[[0, 77, 4], [4, 76, 2], [6, 74, 2], [8, 77, 4], [12, 81, 4]], [[0, 76, 6], [6, 74, 2], [8, 72, 4], [12, 69, 4]], [[0, 71, 4], [4, 74, 2], [6, 72, 2], [8, 71, 4], [12, 68, 4]], [[0, 69, 8], [8, 72, 2], [10, 74, 2], [12, 76, 4]]]
      },
      acordes: { A: ac("Am G F E"), B: ac("Dm Am E Am") },
      bateria: { A: ["..x...x...x...x.", "....x..o....x...", "x.....o.x.o....."], B: ["..x..ox...x..ox.", "....x.......x.o.", "x..o....x.x....."] },
      bajo: { A: [[0, 0, 3, 0], [4, 7, 2, 1], [6, 7, 2, 1], [8, 0, 3, 0], [12, 12, 2, 2], [14, 7, 2, 1]], B: [[0, 0, 2, 0], [3, 0, 2, 0], [6, 7, 2, 1], [8, 12, 3, 2], [12, 7, 2, 1], [14, 12, 2, 2]] },
      guitarraPartes: { A: [[0, 2, 0], [3, 1, 2], [4, 1.5, 1], [6, 1.5, 2], [8, 2, 0], [10, 1.5, 2], [12, 1.5, 1], [14, 1.5, 2]], B: [[0, 2, 0], [2, 1.5, 2], [4, 1.5, 1], [6, 1.5, 2], [7, 1, 2], [8, 2, 0], [12, 1.5, 1], [14, 1.5, 2]] }
    },
    {
      id: "ultima",
      nombre: "La última ronda",
      estilo: "Punk para cerrar",
      bpm: 126,
      guitarra: "rock",
      platillo: "charles",
      bloqueada: true,
      melodia: {
        inst: ["teclado"],
        A: [[[0, 73, 4], [4, 76, 4], [8, 76, 2], [10, 78, 2], [12, 76, 4]], [[0, 73, 4], [4, 69, 4], [8, 73, 6], [14, 71, 2]], [[0, 69, 4], [4, 74, 4], [8, 74, 2], [10, 76, 2], [12, 74, 4]], [[0, 71, 4], [4, 68, 4], [8, 71, 8]]],
        B: [[[0, 78, 4], [4, 78, 2], [6, 76, 2], [8, 74, 8]], [[0, 76, 4], [4, 76, 2], [6, 74, 2], [8, 71, 8]], [[0, 73, 2], [2, 74, 2], [4, 76, 4], [8, 81, 8]], [[0, 76, 4], [4, 73, 4], [8, 69, 8]]]
      },
      acordes: { A: ac("A F#m D E"), B: ac("D E A A") },
      bateria: { A: ["..x...x...x...x.", "....x.......x...", "x.o.....x.x....."], B: ["..x...x...x...x.", "....x.......x.oo", "x.....x.x......."] },
      bajo: { A: [[0, 0, 2, 0], [2, 0, 2, 0], [4, 0, 2, 0], [6, 0, 2, 0], [8, 7, 2, 1], [10, 7, 2, 1], [12, 12, 2, 2], [14, 7, 2, 1]], B: [[0, 0, 2, 0], [2, 7, 2, 1], [4, 12, 2, 2], [6, 7, 2, 1], [8, 0, 2, 0], [10, 7, 2, 1], [12, 12, 2, 2], [14, 12, 2, 2]] },
      guitarraPartes: { A: [[0, 2, 0], [2, 2, 0], [4, 2, 1], [6, 2, 1], [8, 2, 2], [10, 2, 2], [12, 2, 1], [14, 2, 0]], B: [[0, 4, 0], [4, 2, 1], [6, 2, 2], [8, 4, 0], [12, 2, 1], [14, 2, 2]] }
    }
  ];
  var corcheas = (base2, ...n) => {
    let p = 0;
    return n.map((x) => {
      const [t, d] = Array.isArray(x) ? x : [x, 1], e = [p * 2, base2 + t, d * 2];
      p += d;
      return e;
    });
  };
  CANCIONES.push(
    {
      id: "grieg",
      nombre: "El rey de la montaña",
      estilo: "Grieg, 1875",
      bpm: 112,
      guitarra: "rock",
      platillo: "charles",
      melodia: {
        inst: ["guitarra", "teclado"],
        A: [corcheas(71, 0, 2, 3, 5, 7, 3, [7, 2]), corcheas(71, 6, 2, [6, 2], 5, 1, [5, 2]), corcheas(71, 0, 2, 3, 5, 7, 3, 7, 12), corcheas(71, 10, 7, 3, 7, [10, 4])],
        B: [corcheas(71, 7, 9, 10, 12, 14, 10, [14, 2]), corcheas(71, 15, 11, [15, 2], 14, 11, [14, 2]), corcheas(71, 7, 9, 10, 12, 14, 10, [14, 2]), corcheas(71, 15, 11, [15, 2], [14, 4])]
      },
      acordes: { A: ac("si dos/do si re"), B: ac("F# re/F# F# re/F#") },
      bateria: { A: ["..x...x...x...x.", "....x.......x...", "x.......x.x....."], B: ["..x...x...x...x.", "....x.......x..o", "x.....x.x.x....."] },
      bajo: { A: [[0, 0, 2, 0], [2, 0, 2, 0], [4, 0, 2, 0], [6, 7, 2, 1], [8, 0, 2, 0], [10, 0, 2, 0], [12, 12, 2, 2], [14, 7, 2, 1]], B: [[0, 0, 2, 0], [2, 7, 2, 1], [4, 12, 2, 2], [6, 7, 2, 1], [8, 0, 2, 0], [10, 7, 2, 1], [12, 12, 2, 2], [14, 7, 2, 1]] },
      formas: { reto: [["A", 4], ["B", 4]], show: [["A", 4], ["B", 4], ["A", 4], ["B", 4], ["A", 8]] }
    }
  );
  var FORMAS = {
    calle: [["A", 4], ["B", 4]],
    reto: [["A", 4], ["B", 2]],
    ensayo: [["A", 4], ["B", 4], ["A", 4]],
    show: [["A", 4], ["A", 4], ["B", 4], ["A", 4], ["B", 8]]
  };
  var RETOS = ["glories", "cable", "amplis"];
  var forma = (c, momento) => c.formas?.[momento] || FORMAS[momento];
  var cancion = (id) => CANCIONES.find((c) => c.id === id) || CANCIONES[0];

  // src/datos/ciudad.js
  var MUNDO = { ancho: 2060, inicio: 640, arenaHasta: 400 };
  var ZONAS = [[0, "Platja del Bogatell"], [420, "Rambla del Poblenou"], [1010, "Calle de las fábricas"], [1370, "Glòries"], [1730, "La plaza"]];
  var SITIOS_MUSICOS = [150, 905, 1520];
  var SALA = 1192;
  var ESCENARIO = 1900;
  var PUAS = [[60, 0], [265, 42], [345, 0], [490, 40], [745, 0], [810, 42], [1060, 0], [1330, 40], [1420, 0], [1640, 42]];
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
    ["fabrica", 1e3, { w: 130, h: 78 }],
    ["sala", 1130],
    ["fabrica", 1262, { w: 104, h: 70, chimenea: true }],
    ["edificio", 1385, { w: 70, h: 96, t: "verde", rot: "TALLER" }],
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
  var PIEZAS = ["charles", "caja", "bombo"];
  var mitad = (a, paso) => a[paso < 8 ? 0 : 1];
  var alturas = (compases) => {
    const n = [...new Set(compases.flat().map((x) => x[1]))].sort((a, b) => a - b);
    return (h) => Math.min(2, Math.floor(n.indexOf(h) * 3 / n.length));
  };
  var cantar = (c, s, k, hacer, m = c.melodia[s]) => {
    const carril = alturas(m);
    return m[k % m.length].map(([paso, nota, dur]) => ({ paso, dur, carril: carril(nota), ...hacer(nota) }));
  };
  var lleva = (c, inst) => c.melodia.inst.includes(inst);
  var acompanar = (c, s, a, k) => lleva(c, "guitarra") ? cantar(c, s, k, (n) => ({ nota: n - 12, estilo: "riff" })) : c.guitarraPartes[s].map(([paso, dur, carril]) => ({ paso, carril, acorde: mitad(a, paso), dur, estilo: c.guitarra }));
  var extraer = {
    bateria: (c, s) => c.bateria[s].flatMap((linea, carril) => [...linea].flatMap((x, paso) => x === "." ? [] : [{ paso, carril, extra: x === "o", son: carril ? PIEZAS[carril] : c.platillo }])),
    bajo: (c, s, a, k) => c.bajo[s] === "riff" ? cantar(c, s, k, (n) => ({ nota: n }), c.riff[s].compases) : c.bajo[s].map(([paso, i, dur, carril]) => ({ paso, carril, nota: mitad(a, paso).r + i, dur })),
    guitarra: (c, s, a, k) => {
      if (!c.riff) return acompanar(c, s, a, k);
      const { sonido: sonido2, compases } = c.riff[s], lider = cantar(c, s, k, (n) => ({ nota: n, estilo: sonido2 }), compases);
      return sonido2 === "solo" ? [...lider, ...[0, 8].map((paso) => ({ paso, dur: 8, carril: 0, acorde: mitad(a, paso), estilo: "rock", vol: 0.55, fondo: true }))] : lider;
    },
    teclado: (c, s, a, k) => cantar(c, s, k, (n) => ({ notas: [n], ...c.organo ? { estilo: "organo", vol: 0.75 } : { estilo: "solista" } })),
    silbido: (c, s, a, k) => cantar(c, s, k, (n) => ({ nota: n }))
  };
  function componer(cancion2, forma2, { jugador = null, nivel = null, silbido = false } = {}) {
    const semi = 60 / cancion2.bpm / 4, eventos = [], notas = [];
    let compas = 0, ultimo = -99;
    for (const [seccion, n] of forma2) for (let k = 0; k < n; k++, compas++) {
      const base2 = compas * 16, acorde = cancion2.acordes[seccion][k % cancion2.acordes[seccion].length];
      if (k === 0) eventos.push({ t: base2 * semi, inst: "bateria", son: "crash", vol: 0.5 });
      for (const inst of silbido ? [...ORDEN, "silbido"] : ORDEN) {
        const lista2 = extraer[inst](cancion2, seccion, acorde, k).map((e) => ({ ...e, inst, t: (base2 + e.paso) * semi, seg: (e.dur || 0) * semi }));
        if (inst !== jugador || !nivel) {
          eventos.push(...lista2);
          continue;
        }
        lista2.sort((x, y) => x.paso - y.paso || y.carril - x.carril);
        for (const e of lista2) {
          const abs = base2 + e.paso, vale = !e.fondo && (!e.extra || nivel.extras) && abs - ultimo >= nivel.separacion && (abs - ultimo) * semi >= nivel.minimo && (nivel.separacion < 4 || e.paso % 2 === 0);
          if (vale) {
            ultimo = abs;
            notas.push({ t: e.t, carril: e.carril, evento: e, estado: null });
          } else eventos.push(e);
        }
      }
    }
    const dur = compas * 16 * semi;
    eventos.push({ t: dur, inst: "bateria", son: "crash", vol: 0.7, final: true });
    eventos.sort((x, y) => x.t - y.t);
    return { eventos, notas, dur, pulso: semi * 4, compases: compas };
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
    disco(g, COLOR.blanco, Math.round(W * 0.68), suelo2 - 58, 15);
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
    fabrica(g, x, b, { w, h, chimenea }) {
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
      for (let i = 10; i < w - 26; i += 30) {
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
  function ciudad(v, cam, base2, t) {
    const g = v.g, W = v.W, H = v.H;
    g.drawImage(cielo(W, base2), 0, 0);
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
    }
    return c;
  });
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
      const { motor } = this.j, token = this.token = {}, parte = componer(cancion("glories"), forma(cancion("glories"), "calle"), { silbido: true });
      motor.despertar();
      motor.empuje(1);
      motor.preparar(parte.eventos).then(() => {
        if (token === this.token) motor.reproducir(parte, { bucle: true, suena: (e) => e.son !== "crash" && (e.inst === "silbido" && ![this.p.instrumento, ...this.p.banda].includes("teclado") || e.inst === this.p.instrumento || this.p.banda.includes(e.inst)) });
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
      this.partitura = componer(c, forma(c, d.modo === "libre" ? "show" : d.modo), { jugador: d.jugador, nivel, silbido: d.modo === "reto" });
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
      this.listo = false;
      const token = this.token = {};
      this.j.motor.despertar();
      this.j.motor.empuje(1);
      this.j.motor.preparar([...this.partitura.eventos, ...this.partitura.notas.map((n) => n.evento)]).then(() => {
        if (token !== this.token) return;
        this.listo = true;
        this.j.motor.reproducir(this.partitura, { cuenta: AUDIO.cuenta, metronomo: true, suena: (e) => e.son === "crash" || e.inst === "silbido" && !c.melodia.inst.some((i) => banda.has(i)) || banda.has(e.inst) || d.modo === "reto" && !banda.has("bateria") && e.son === c.platillo });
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
      if (!this.listo) return;
      motor.planificar();
      const t = this.t;
      if (m.estado === "countdown" && t >= -0.05) m.ir("playing");
      for (const ev = this.partitura.eventos; this.iEv < ev.length && ev[this.iEv].t <= t; this.iEv++) if (ev[this.iEv].inst !== this.d.jugador || ev[this.iEv].t > 0) this.golpes[ev[this.iEv].inst] = 0.11;
      const fallos = this.r.avanzar(t);
      if (fallos.length) {
        for (const n of fallos) this.juicio[n.carril] = { tipo: "fallo", t: 0.4 };
        motor.agachar();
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
      const q = this.r.tocar(t, carril), p = this.pista();
      this.luz[carril] = 1;
      if (q.tipo === "vacio") {
        motor.efecto("apagado", 0.8);
        return;
      }
      motor.tuNota(q.nota.evento);
      this.juicio[carril] = { tipo: q.tipo, t: 0.4 };
      this.golpes[this.d.jugador] = 0.13;
      this.latidoCombo = 1;
      v.chispas(p.x + p.a * (carril + 0.5), p.y, q.tipo === "perfecto" ? [CARRILES[carril].hex, COLOR.sol, COLOR.blanco] : [CARRILES[carril].hex], q.tipo === "perfecto" ? 8 : 4);
      if (q.tipo === "perfecto" && carril === 2) v.temblar(1);
      if (this.r.combo % 10 === 0) motor.empuje(Math.min(1.25, 1 + this.r.combo / 120));
      this.vigilarGolpe();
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
      if (this.d.modo === "reto") ciudad(v, Math.max(0, Math.min(2060 - W, this.d.x - W / 2)), p.piso, this.j.reloj);
      else {
        g.drawImage(tarima(v, show ? "escenario" : "sala", p.piso), 0, 0);
        if (show) focos(v, p.piso, pulso, this.r.golpe ? 2 : 1);
      }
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
        const toca = this.golpes[i] > 0, salto = this.r.golpe && lat > 0.6 ? 3 : 0;
        v.img("publico00", x, y + 1, { alfa: 0 });
        R2("rgba(8,22,15,.45)", x - 17, y - 2, 34, 3);
        v.img(`${i}-toca${toca ? 1 : 0}`, x, y - salto);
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
        const [s, c] = JUICIO[ult.tipo];
        ui.texto(s, p.x + an / 2, p.y + 13, c, { a: "centro" });
      }
      this.hud(R2, p, t, show);
      if (m.estado === "countdown" || m.estado === "playing" && t < 0.4) this.cuentaAtras(t, p);
      if (this.r.caido) this.cartel("SE FUE LA LUZ", COLOR.rojo);
      else if (this.fin > 0) this.cartel(this.d.modo === "reto" ? "¡Y FIN!" : "¡GRACIAS BARCELONA!", COLOR.verde2);
      if (m.estado === "paused") this.menuPausa();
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
      ciudad(v, cam, this.base, this.j.reloj);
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
    abrir() {
      this.rock = true;
    }
    atras() {
      this.j.maquina.ir(this.d.modo === "libre" ? "menu" : "ciudad");
    }
    dibujar() {
      const { vista: v, ui, datos: D, maquina: m } = this.j, { W, H } = v, p = D.partida, libre = this.d.modo === "libre";
      v.g.drawImage(tarima(v, libre ? "escenario" : "sala", v.vertical ? 200 : 120), 0, 0);
      this.velo(0.55);
      const a = Math.min(W - 16, 270), mw = (a - 6) / 2;
      let y = v.vertical ? 62 : 28;
      if (v.vertical) ui.texto(libre ? "Elige tema" : "Elegid tema", W / 2, 14, COLOR.sol, { a: "centro" });
      [["Rock", true], ["Más temas", false]].forEach(([s, c], i) => ui.boton(s, (W - a) / 2 + i * (mw + 6), v.vertical ? 32 : 4, mw, () => {
        this.rock = c;
      }, { h: v.vertical ? 24 : 19, elegido: this.rock === c }));
      const lista2 = CANCIONES.filter((q) => !!q.rock === this.rock), al = lista2.length > 3 && !v.vertical ? 29 : 38, dy = al < 38 ? 5 : 9;
      for (const c of lista2) {
        const jug = libre ? this.d.jugador : p.instrumento, niv = libre ? this.d.nivel : p.nivel, no = c.bloqueada && !D.shows, rec = D.records[`${c.id}|${jug}|${niv}`];
        ui.boton("", (W - a) / 2, y, a, () => m.ir("countdown", { modo: libre ? "libre" : "ensayo", cancion: c.id, nivel: niv, jugador: jug, companeros: libre ? ORDEN.filter((i) => i !== jug) : [...p.banda], puas: 0 }), { h: al, activo: !no, dibuja: (x, yy) => {
          ui.texto(no ? "???" : c.nombre, x + 9, yy + dy, no ? COLOR.gris : COLOR.blanco);
          ui.texto(no ? "Se abre tras un show" : c.estilo, x + 9, yy + (al < 38 ? 17 : 22), no ? COLOR.gris : COLOR.arena);
          if (!no) for (let k = 0; k < 3; k++) v.img(rec && rec.estrellas > k ? "mini-mostaza" : "mini-verde", x + a - 38 + k * 13, yy + (al < 38 ? 20 : 26), { ancla: "centro" });
        } });
        y += al + (al < 38 ? 3 : 5);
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
      const filas = [["Precisión", `${Math.round(r.acierto * 100)}%`], ["Mejor combo", r.comboMax], ["Puntos", r.puntos + (this.nuevo && show ? " ¡récord!" : "")]];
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
      if (d.modo === "reto" && this.pasa) ui.boton("Seguir", x, by, w, seguir, { tipo: "rojo", h: v.vertical ? 28 : 24 });
      else orden.forEach(([s, f], i) => ui.boton(s, x + i * (bw + 8), by, bw, f, { tipo: i ? "rojo" : "normal", h: v.vertical ? 28 : 24 }));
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
    }
    atras() {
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
      ui.boton("Volver", x, y, w, () => this.atras(), { tipo: "rojo" });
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
      j.motor.ctx?.suspend();
    } else if (!j.motor.enPausa) j.motor.ctx?.resume();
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
