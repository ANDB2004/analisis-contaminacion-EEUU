/* =====================================================
   Carrusel 3D con las tarjetas de Descriptiva
   Archivo nuevo: cargarlo antes de </body>
   Dos modos: "coverflow" (la tarjeta del centro es la más grande)
              "tunel"     (como el video: las de los bordes son las más grandes)
   ===================================================== */
(function () {
    "use strict";

    /* ---------- 1. Tarjetas (una línea por tarjeta) ----------
       Para agregar o quitar una, copia o borra una línea.
       insignia: texto del distintivo (O₃, CO, SO₂, NO₂) o un ícono con "icon:fa-solid fa-xxx"
       El color de acento sale de la insignia.                                           */
    var TARJETAS = [
        { titulo: "REGIÓN", insignia: "icon:fa-solid fa-map-location-dot", img: "img/region.jpg", linea: "Dirección, estado, condado y ciudad", iconoLinea: "fa-map-pin", dato1: ["fa-tags", "Nominal"], dato2: ["fa-layer-group", "Agrupa 4 variables"], url: "https://rpubs.com/Sam_PV/1475532" },
        { titulo: "FECHA", insignia: "icon:fa-solid fa-calendar-days", img: "img/fecha.jpg", linea: "Periodo", iconoLinea: "fa-clock", dato1: ["fa-arrow-down-1-9", "Ordinal"], dato2: ["fa-ruler", "Unidad: día/mes/año"], url: "https://rpubs.com/Sam_PV/1475540" },

        { titulo: "PRIMERA HORA MÁXIMA DE O₃", insignia: "O₃", img: "img/o3-hora-maxima.jpg", linea: "Ozono", iconoLinea: "fa-smog", dato1: ["fa-list-ol", "Discreta"], dato2: ["fa-clock", "Unidad: hora"], url: "https://rpubs.com/Angonzalez/1478088" },
        { titulo: "PRIMERA HORA MÁXIMA DE CO", insignia: "CO", img: "img/co-hora-maxima.jpg", linea: "Monóxido de carbono", iconoLinea: "fa-smog", dato1: ["fa-list-ol", "Discreta"], dato2: ["fa-clock", "Unidad: hora"], url: "https://rpubs.com/Angonzalez/1478092" },
        { titulo: "PRIMERA HORA MÁXIMA DE SO₂", insignia: "SO₂", img: "img/so2-hora-maxima.jpg", linea: "Dióxido de azufre", iconoLinea: "fa-smog", dato1: ["fa-list-ol", "Discreta"], dato2: ["fa-clock", "Unidad: hora"], url: "https://rpubs.com/Angonzalez/1478094" },
        { titulo: "PRIMERA HORA MÁXIMA DE NO₂", insignia: "NO₂", img: "img/no2-hora-maxima.jpg", linea: "Dióxido de nitrógeno", iconoLinea: "fa-smog", dato1: ["fa-list-ol", "Discreta"], dato2: ["fa-clock", "Unidad: hora"], url: "https://rpubs.com/Angonzalez/1478095" },

        { titulo: "PROMEDIO DE O₃", insignia: "O₃", img: "img/o3-promedio.jpg", linea: "Ozono · fotometría UV", iconoLinea: "fa-smog", dato1: ["fa-wave-square", "Continua"], dato2: ["fa-ruler", "Unidad: ppm"], url: "https://rpubs.com/as_BorjaH/1481569" },
        { titulo: "PRIMER VALOR MÁXIMO DE O₃", insignia: "O₃", img: "img/o3-maximo.jpg", linea: "Ozono · fotometría UV", iconoLinea: "fa-smog", dato1: ["fa-wave-square", "Continua"], dato2: ["fa-ruler", "Unidad: ppm"], url: "https://rpubs.com/as_BorjaH/1478242" },
        { titulo: "PROMEDIO DE CO", insignia: "CO", img: "img/co-promedio.jpg", linea: "Monóxido de carbono · NDIR", iconoLinea: "fa-smog", dato1: ["fa-wave-square", "Continua"], dato2: ["fa-ruler", "Unidad: ppm"], url: "https://rpubs.com/as_BorjaH/1478243" },
        { titulo: "PRIMER VALOR MÁXIMO DE CO", insignia: "CO", img: "img/co-maximo.jpg", linea: "Monóxido de carbono · NDIR", iconoLinea: "fa-smog", dato1: ["fa-wave-square", "Continua"], dato2: ["fa-ruler", "Unidad: ppm"], url: "https://rpubs.com/as_BorjaH/1478244" },
        { titulo: "PROMEDIO DE SO₂", insignia: "SO₂", img: "img/so2-promedio.jpg", linea: "Dióxido de azufre · fluorescencia UV", iconoLinea: "fa-smog", dato1: ["fa-wave-square", "Continua"], dato2: ["fa-ruler", "Unidad: ppb"], url: "https://rpubs.com/Gabrielch/1478284" },
        { titulo: "PRIMER VALOR MÁXIMO DE SO₂", insignia: "SO₂", img: "img/so2-maximo.jpg", linea: "Dióxido de azufre", iconoLinea: "fa-smog", dato1: ["fa-wave-square", "Continua"], dato2: ["fa-ruler", "Unidad: ppb"], url: "https://rpubs.com/as_BorjaH/1481566" },
        { titulo: "PROMEDIO DE NO₂", insignia: "NO₂", img: "img/no2-promedio.jpg", linea: "Dióxido de nitrógeno", iconoLinea: "fa-smog", dato1: ["fa-wave-square", "Continua"], dato2: ["fa-ruler", "Unidad: ppb"], url: "https://rpubs.com/Gabrielch/1478911" },
        { titulo: "PRIMER VALOR MÁXIMO DE NO₂", insignia: "NO₂", img: "img/no2-maximo.jpg", linea: "Dióxido de nitrógeno", iconoLinea: "fa-smog", dato1: ["fa-wave-square", "Continua"], dato2: ["fa-ruler", "Unidad: ppb"], url: "https://rpubs.com/as_BorjaH/1481565" },
        { titulo: "ICA O₃", insignia: "O₃", img: "img/ica-o3.jpg", linea: "Índice de calidad del aire", iconoLinea: "fa-gauge-high", dato1: ["fa-wave-square", "Continua"], dato2: ["fa-ruler", "Unidad: Adimensional"], url: "https://rpubs.com/Alexbenjamin03/analisis-aqi-o3" },
        { titulo: "ICA CO", insignia: "CO", img: "img/ica-co.jpg", linea: "Índice de calidad del aire", iconoLinea: "fa-gauge-high", dato1: ["fa-wave-square", "Continua"], dato2: ["fa-ruler", "Unidad: Adimensional"], url: "https://rpubs.com/Alexbenjamin03/analisis-aqi-co" },
        { titulo: "ICA SO₂", insignia: "SO₂", img: "img/ica-so2.jpg", linea: "Índice de calidad del aire", iconoLinea: "fa-gauge-high", dato1: ["fa-wave-square", "Continua"], dato2: ["fa-ruler", "Unidad: Adimensional"], url: "https://rpubs.com/Alexbenjamin03/analisis-aqi-so2" },
        { titulo: "ICA NO₂", insignia: "NO₂", img: "img/ica-no2.jpg", linea: "Índice de calidad del aire", iconoLinea: "fa-gauge-high", dato1: ["fa-wave-square", "Continua"], dato2: ["fa-ruler", "Unidad: Adimensional"], url: "https://rpubs.com/Alexbenjamin03/analisis-no2-aqi-2000-2023" }
    ];

    /* Color de acento por contaminante (formato "rojo, verde, azul") */
    var COLORES = {
        "O₃": "79, 216, 240",     // cian
        "CO": "244, 197, 66",     // ámbar
        "SO₂": "255, 122, 69",    // naranja
        "NO₂": "167, 139, 250"    // violeta
    };
    var COLOR_NEUTRO = "217, 191, 154";   // beige (Región y Fecha)

    /* ---------- 2. Ajustes del efecto (se pueden tocar) ---------- */
    var MODO = "coverflow";      // "coverflow" = la del centro es la más grande · "tunel" = como el video

    // Modo coverflow
    var CF_VISIBLES_PC = 3;    // tarjetas visibles a cada lado (computador)
    var CF_VISIBLES_MOVIL = 1.7; // lo mismo en celular
    var CF_ESCALA_ACTIVA = 1.25; // tamaño de la tarjeta del centro
    var CF_GIRO = 25;            // grados que se giran las laterales

    // Modo túnel
    var VISIBLES_PC = 3.2;       // tarjetas visibles a cada lado (computador)
    var VISIBLES_MOVIL = 2.4;    // lo mismo en celular
    var ESCALA_CENTRO_PC = 0.28; // tamaño de la tarjeta del centro (1 = tamaño de los bordes)
    var ESCALA_CENTRO_MOVIL = 0.38;
    var CURVA = 1.7;             // qué tan rápido crecen las tarjetas hacia los bordes
    var GIRO = 38;               // grados que se giran las tarjetas de los bordes
    var HUECO = 10;              // separación entre tarjetas (px)

    var PAUSA_AUTO = 3500;       // milisegundos entre avances automáticos (0 = sin avance automático)
    var ANCHO_BASE = 300;        // debe coincidir con .tunnel-slide { width } del CSS

    var stage = document.getElementById("tunnel");
    if (!stage) return;
    var track = stage.querySelector(".tunnel-track");
    var N = TARJETAS.length;
    var cf = MODO === "coverflow";
    stage.classList.add(cf ? "modo-coverflow" : "modo-tunel");

    /* ---------- 3. Crear las tarjetas ---------- */
    function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"); }
    function insignia(v) { return v.indexOf("icon:") === 0 ? '<i class="' + v.slice(5) + '"></i>' : esc(v); }
    function colorDe(t) { return COLORES[t.insignia] || COLOR_NEUTRO; }

    var slides = TARJETAS.map(function (t, i) {
        var el = document.createElement("div");
        el.className = "tunnel-slide";
        el.setAttribute("data-i", i);
        el.style.setProperty("--acento-rgb", colorDe(t));
        el.innerHTML =
            '<a class="var-link" href="' + esc(t.url) + '" target="_blank" rel="noopener" draggable="false" ' +
            'aria-label="' + esc(t.titulo) + ' (se abre en una pestaña nueva)">' +
            '<article class="var-card">' +
            '<div class="var-photo">' +
            '<img src="' + esc(t.img) + '" alt="' + esc(t.titulo) + '" draggable="false" onerror="this.style.display=\'none\'">' +
            '<span class="var-badge">' + insignia(t.insignia) + '</span>' +
            '</div>' +
            '<div class="var-body">' +
            '<h4 class="var-title">' + esc(t.titulo) + '</h4>' +
            '<p class="var-gas"><i class="fa-solid ' + t.iconoLinea + '"></i> ' + esc(t.linea) + '</p>' +
            '<div class="var-facts">' +
            '<span><i class="fa-solid ' + t.dato1[0] + '"></i> ' + esc(t.dato1[1]) + '</span>' +
            '<span><i class="fa-solid ' + t.dato2[0] + '"></i> ' + esc(t.dato2[1]) + '</span>' +
            '</div></div></article></a>';
        track.appendChild(el);
        return el;
    });

    /* ---------- 4. Indicadores ---------- */
    var nav = document.createElement("div");
    nav.className = "tunnel-dots";
    nav.setAttribute("role", "group");
    nav.setAttribute("aria-label", "Elegir variable");
    stage.insertAdjacentElement("afterend", nav);
    var dots = TARJETAS.map(function (t, i) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "tunnel-dot";
        b.setAttribute("aria-label", "Ir a " + t.titulo);
        b.addEventListener("click", function () { irA(i); });
        nav.appendChild(b);
        return b;
    });

    /* ---------- 5. Geometría ---------- */
    var TABLA = 400;
    var VISIBLES = cf ? CF_VISIBLES_PC : VISIBLES_PC;
    var ESCALA_CENTRO = ESCALA_CENTRO_PC;
    var ALCANCE = VISIBLES + 1;
    var tablaX = [];
    var baseK = 1;        // escala base para que todo quepa en el ancho del escenario
    var cw = ANCHO_BASE;  // ancho de referencia de las tarjetas (px)
    var movil = false;

    // --- túnel ---
    function f(a) { return ESCALA_CENTRO + (1 - ESCALA_CENTRO) * Math.pow(a, CURVA); }

    function calcularTunel(W) {
        VISIBLES = movil ? VISIBLES_MOVIL : VISIBLES_PC;
        ESCALA_CENTRO = movil ? ESCALA_CENTRO_MOVIL : ESCALA_CENTRO_PC;
        ALCANCE = VISIBLES + 1;
        var I = 0, i;
        for (i = 0; i < TABLA; i++) { I += f((i + 0.5) / TABLA) * VISIBLES / TABLA; }
        cw = (W / 2 - HUECO * I) / (I + 0.5);
        cw = Math.max(110, Math.min(cw, 300));
        tablaX = [0];
        var acum = 0, paso = ALCANCE / TABLA;
        for (i = 0; i < TABLA; i++) {
            acum += (cw + HUECO) * f((i + 0.5) * paso / VISIBLES) * paso;
            tablaX.push(acum);
        }
    }
    function xTunel(d) {
        var q = Math.min(d, ALCANCE) / ALCANCE * TABLA;
        var i = Math.floor(q), r = q - i;
        var a = tablaX[i], b = tablaX[Math.min(i + 1, TABLA)];
        return a + (b - a) * r;
    }

    // --- coverflow ---
    function calcularCF(W) {
        VISIBLES = movil ? CF_VISIBLES_MOVIL : CF_VISIBLES_PC;
        ALCANCE = VISIBLES + 1;
        cw = Math.min(ANCHO_BASE, movil ? W * 0.65 : Math.max(200, W / 5.15));
    }
    function xCF(d) {
        if (movil) return cw * 0.88 * d;
        if (d <= 1) return cw * 1.16 * d;
        if (d <= 2) return cw * (1.16 + (d - 1) * 0.94);
        return cw * (2.10 - 1.47 * Math.min(1, d - 2));
    }
    function sCF(d) {
        if (d <= 1) return CF_ESCALA_ACTIVA + (0.86 - CF_ESCALA_ACTIVA) * d;
        if (d <= 2) return 0.86 + 0.05 * (d - 1);
        return Math.max(0.48, 0.91 - 0.35 * (d - 2));
    }

    function calcular() {
        var W = stage.clientWidth;
        movil = W < 760;
        if (cf) calcularCF(W); else calcularTunel(W);
        baseK = cw / ANCHO_BASE;
        slides.forEach(function (s) { s.style.marginLeft = -ANCHO_BASE / 2 + "px"; s.style.marginTop = -s.offsetHeight / 2 + "px"; });
        var alto = Math.max.apply(null, slides.map(function (s) { return s.offsetHeight; })) * baseK;
        stage.style.height = Math.round(cf ? alto * CF_ESCALA_ACTIVA + 22 : alto * 1.12 + 50) + "px";
    }

    var actual = 0, objetivo = 0, activo = -1;

    function dibujar() {
        for (var i = 0; i < N; i++) {
            var p = i - actual;
            p = ((p + N / 2) % N + N) % N - N / 2;        // posición circular entre -N/2 y N/2
            var d = Math.abs(p), s = slides[i], lado = p < 0 ? -1 : 1;
            if (d > VISIBLES + 0.75) { s.style.visibility = "hidden"; s.style.opacity = 0; continue; }
            var x, giro, escala, op, z;
            var salida = Math.max(0, Math.min(1, VISIBLES + 0.75 - d));
            if (cf) {
                x = lado * xCF(d);
                giro = -lado * CF_GIRO * Math.min(d, 1);
                escala = baseK * sCF(d);
                op = (1 - 0.05 * d) * salida;
                z = 200 - Math.round(d * 20);
            } else {
                var a = d / VISIBLES;
                x = lado * xTunel(d);
                giro = -lado * GIRO * Math.pow(Math.min(a, 1), 0.9);
                escala = baseK * f(a);
                op = salida;
                z = Math.round(Math.min(a, 1.2) * 100);
            }
            s.style.visibility = "visible";
            s.style.opacity = op.toFixed(3);
            s.style.zIndex = z;
            s.style.transform = "translate3d(" + x.toFixed(1) + "px,0,0) " + (cf ? "perspective(680px) " : "") + "rotateY(" + giro.toFixed(2) + "deg) scale(" + escala.toFixed(4) + ")";
        }
        var act = ((Math.round(actual) % N) + N) % N;
        if (act !== activo) { activo = act; marcarActivo(); }
    }

    function marcarActivo() {
        slides.forEach(function (s, i) { s.classList.toggle("is-active", i === activo); });
        dots.forEach(function (b, i) {
            b.classList.toggle("is-active", i === activo);
            if (i === activo) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
        });
        var rgb = colorDe(TARJETAS[activo]);
        stage.style.setProperty("--acento-rgb", rgb);
    }

    /* ---------- 6. Animación suave ---------- */
    var corriendo = false, ultimo = 0;
    function bucle(t) {
        var dt = Math.min(0.05, (t - ultimo) / 1000 || 0.016); ultimo = t;
        var dif = objetivo - actual;
        if (Math.abs(dif) < 0.0005) { actual = objetivo; dibujar(); corriendo = false; return; }
        actual += dif * (1 - Math.exp(-dt * 7));
        dibujar();
        requestAnimationFrame(bucle);
    }
    function mover() {
        iniciarAuto();
        if (!corriendo) { corriendo = true; ultimo = performance.now(); requestAnimationFrame(bucle); }
    }
    function ir(n) { objetivo = Math.round(objetivo) + n; mover(); }
    function irA(i) {   // ir a la tarjeta i por el camino más corto
        var d = i - (((Math.round(objetivo) % N) + N) % N);
        if (d > N / 2) d -= N;
        if (d < -N / 2) d += N;
        objetivo = Math.round(objetivo) + d; mover();
    }

    /* ---------- 7. Arrastrar con mouse o dedo ---------- */
    var arrastrando = false, movio = false, x0 = 0, obj0 = 0, hist = [];
    function pasoPx() { return cf ? xCF(1) : (cw + HUECO); }

    stage.addEventListener("pointerdown", function (e) {
        if (e.button !== undefined && e.button !== 0) return;
        arrastrando = true; movio = false; x0 = e.clientX; obj0 = objetivo; hist = [[e.timeStamp, e.clientX]];
        detenerAuto();
    });
    window.addEventListener("pointermove", function (e) {
        if (!arrastrando) return;
        var dx = e.clientX - x0;
        if (!movio && Math.abs(dx) > 6) { movio = true; stage.classList.add("is-dragging"); }
        if (!movio) return;
        objetivo = obj0 - dx / pasoPx();
        hist.push([e.timeStamp, e.clientX]); if (hist.length > 6) hist.shift();
        mover();
    });
    function soltar() {
        if (!arrastrando) return;
        arrastrando = false; stage.classList.remove("is-dragging");
        if (movio) {
            var a = hist[0], b = hist[hist.length - 1], v = 0;
            if (b && a && b[0] > a[0]) v = -(b[1] - a[1]) / (b[0] - a[0]) / pasoPx();   // tarjetas por ms
            objetivo = Math.round(objetivo + v * 220);
            mover();
        }
        iniciarAuto();
    }
    window.addEventListener("pointerup", soltar);
    window.addEventListener("pointercancel", soltar);

    // Clic: si se arrastró no abre nada; en coverflow, tocar una tarjeta lateral la lleva al centro
    stage.addEventListener("click", function (e) {
        if (movio) { e.preventDefault(); e.stopPropagation(); movio = false; return; }
        if (cf) {
            var sl = e.target.closest ? e.target.closest(".tunnel-slide") : null;
            if (sl) {
                var i = parseInt(sl.getAttribute("data-i"), 10);
                if (i !== activo) { e.preventDefault(); e.stopPropagation(); irA(i); }
            }
        }
    }, true);

    /* ---------- 8. Rueda horizontal, teclado y botones ---------- */
    var snapT;
    stage.addEventListener("wheel", function (e) {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {   // el scroll vertical de la página no se toca
            e.preventDefault();
            objetivo += e.deltaX / 220; mover();
            clearTimeout(snapT); snapT = setTimeout(function () { objetivo = Math.round(objetivo); mover(); }, 160);
        }
    }, { passive: false });

    stage.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") { ir(1); e.preventDefault(); }
        if (e.key === "ArrowLeft") { ir(-1); e.preventDefault(); }
    });
    var prev = document.getElementById("tunnel-prev"), next = document.getElementById("tunnel-next");
    if (prev) prev.addEventListener("click", function () { ir(-1); });
    if (next) next.addEventListener("click", function () { ir(1); });

    /* ---------- 9. Avance automático ---------- */
    var timer = null;
    var reducir = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function iniciarAuto() { detenerAuto(); if (PAUSA_AUTO > 0 && !reducir && !arrastrando && !document.hidden) timer = setTimeout(function () { ir(1); }, PAUSA_AUTO); }
    function detenerAuto() { if (timer) { clearTimeout(timer); timer = null; } }
    document.addEventListener("visibilitychange", iniciarAuto);

    /* ---------- 10. Arranque ---------- */
    var rz;
    window.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(function () { calcular(); dibujar(); }, 120); });
    window.addEventListener("load", function () { calcular(); dibujar(); });
    calcular(); dibujar(); iniciarAuto();
})();