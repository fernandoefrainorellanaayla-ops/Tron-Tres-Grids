/* ==========================================================================
   TRON: LAS TRES GRIDS — intro.js
   Introducción estilo Tron: Ares.
   FASE 1 · Terminal: Julian Dillinger "escribe". El usuario pulsa CUALQUIER tecla
            y la terminal teclea por él un guion ya preparado.
   FASE 2 · Génesis: cada Grid se va creando (rejilla que se expande, estructuras
            que se alzan desde el suelo) con la estética de su era.
   ========================================================================== */
(function (TG) {
    'use strict';
    const U = TG.U, G = TG.G;

    // Guion de la terminal (texto original, inspirado en la premisa de Ares)
    const SCRIPT = [
        '// DILLINGER SYSTEMS // TERMINAL SEGURA v9.2',
        '// operador: Julian Dillinger · acceso: NIVEL 9',
        '> ssh root@dillinger-core --sin-registro',
        '  conexión establecida ............ [ok]',
        '> cd /grid/genesis && ls',
        '  ares.core   athena.core   permanencia.lock   plantillas/',
        '> nano genesis.cfg',
        '  GRIDS_A_CREAR    = 3',
        '  MATERIALIZAR     = verdadero',
        '  PERMANENCIA      = pendiente',
        '  LIMITE_DE_VIDA   = 29 minutos',
        '// Mi abuelo empezó esto. Yo voy a terminarlo.',
        '> cat plantillas/crear_grid.fn',
        '  funcion crear_grid(era, estilo):',
        '      rejilla = trazar(era.mapa)',
        '      ciudad  = alzar(era.estructuras)',
        '      luz     = encender(estilo.neon)',
        '      return digitalizar(rejilla, ciudad, luz)',
        '> compilar genesis.cfg',
        '  analizando plantillas ........... [ok]',
        '  verificando firmas .............. [ok]',
        '  desactivando limites ............ [ok]',
        '> crear_grid("ENCOM 1982",     estilo.vectorial_azul)',
        '> crear_grid("FLYNN 2010",     estilo.cristal_cian)',
        '> crear_grid("DILLINGER 2025", estilo.hexagonal_rojo)',
        '  sembrando programas ............. [ok]',
        '  enlazando portales .............. [ok]',
        '// Que empiece la simulación.',
        '> ejecutar genesis --todo'
    ].join('\n');

    const ERAS = [
        { era: '1982', title: 'GRID ENCOM · 1982', sub: 'El sistema original del Programa de Control Maestro', cx: 1150, cy: 1150, steps: ['trazando rejilla vectorial', 'alzando estructuras del MCP', 'encendiendo neón azul', 'sembrando programas', 'enlazando portales'] },
        { era: '2010', title: 'GRID DE FLYNN · 2010', sub: 'Tron City, Argón y las Outlands', cx: 2800, cy: 2300, steps: ['pulimentando suelo de cristal', 'alzando Tron City y Argón', 'encendiendo neón cian', 'sembrando programas', 'enlazando portales'] },
        { era: '2025', title: 'GRID DE DILLINGER · 2025', sub: 'Dillinger Systems y el mundo real', cx: 2300, cy: 1450, steps: ['tejiendo teselas hexagonales', 'alzando la torre Dillinger', 'encendiendo rojo de combate', 'sembrando programas', 'enlazando portales'] }
    ];
    const T_ERA = 5.2;   // segundos por Grid


    // =====================================================================================
    // SECUENCIA «INIT» (inspirada en la apertura de Tron: Ares): cursor de bloque, comandos en letras gigantes, explosión de líneas rojas,
    // sala de rejilla láser donde se construye el programa (RECOPILANDO DATOS · 100%) y el cierre `--start` / `_desplegar_`.
    // =====================================================================================
    const WHITE = '#EAF2F7', RED = '#FF2A3D';
    const SHOTS = [
        { t: './iniciar_las_grids', c: WHITE, tilt: -0.10, panel: true },
        { t: 'sembrando_programas', c: RED, tilt: 0.06 },
        { t: '--limite_de_vida=29min', c: WHITE, tilt: -0.05 },
        { t: '_ejecutar_', c: RED, tilt: 0.0 }
    ];
    const TOTAL = SHOTS.reduce((a, s) => a + s.t.length, 0);
    const SHOTS2 = [{ t: '--start', c: WHITE, a: 0.3, b: 2.3 }, { t: '_desplegar_grids_', c: RED, a: 2.3, b: 4.6 }];
    const WARP_T = 17, ROOM_T = 13, CMD_T = 4.8;
    const CAPS = [
        [0.6, 3.6, 'DILLINGER SYSTEMS PRESENTA', 'c'], [3.8, 6.8, 'UN PROGRAMA DE JULIAN DILLINGER', 'r'], [7.2, 10.2, 'TRON · LAS GRIDS', 'l'],
        [10.5, 13.0, 'GRID ENCOM · 1982', 'r'], [13.2, 15.2, 'GRID DE FLYNN · 2010', 'l'], [15.4, 17.0, 'GRID DE DILLINGER · 2025', 'r']
    ];

    class Intro {
        constructor(game) {
            this.g = game; this.phase = 'idle'; this.pos = 0; this.done = null; this.t = 0; this.idle = 0; this.lastType = 0;
            this.el = {
                scr: document.getElementById('terminal-screen'), out: document.getElementById('term-out'), hint: document.getElementById('term-hint'),
                skip: document.getElementById('intro-skip'), pct: document.getElementById('term-pct'), box: document.getElementById('term-box'),
                gut: document.getElementById('term-gutter'), mode: document.getElementById('term-mode'), ln: document.getElementById('term-ln'), cv: document.getElementById('term-ares'), log: document.getElementById('term-log'),
                mComp: document.getElementById('m-comp'), mInt: document.getElementById('m-int'), mMem: document.getElementById('m-mem')
            };
            this.auto = false; this.autoAcc = 0; this.logs = []; this.logT = 0; this.cdT = 0;
            this._key = (e) => this.onKey(e);
            this._ptr = (e) => { if (e.target === this.el.skip) return; this.press(false); };
            this.el.skip.addEventListener('click', () => this.finish());
        }
        start(onDone) {
            this.done = onDone; this.phase = 'type'; this.pos = 0; this.t = 0; this.idle = 0; this.auto = !!(TG.platform && TG.platform.touch); this.autoAcc = 0;
            this.cut = 0; this.shake = 0; this.flash = 0; this.endT = 0; this.cmdPos = 0; this.pct = 0; this.silC = null;
            this.g.state = 'intro'; this.el.scr.classList.remove('hidden', 'fadeout', 'glitch'); this.el.scr.classList.add('init'); this.el.skip.classList.remove('hidden');
            this.setHint(); window.addEventListener('keydown', this._key); this.el.scr.addEventListener('pointerdown', this._ptr);
        }
        setHint() {
            const h = this.el.hint; if (!h) return; h.classList.remove('blink');
            h.textContent = this.phase === 'type' ? (this.auto ? 'La secuencia se escribe sola… (toca o pulsa una tecla para acelerar · Tab: modo manual)' : 'Teclea cualquier cosa… (mantén una tecla para ir más rápido · Tab: escritura automática)') : 'Espacio o toque: saltar escena · Esc: saltar la introducción';
        }
        setMode(a) { this.auto = a; this.setHint(); }
        onKey(e) {
            if (this.phase === 'idle' || this.phase === 'genesis' || this.phase === 'exec') return;
            if (e.code === 'Escape') { this.finish(); return; }
            if (e.code === 'Tab') { e.preventDefault(); this.setMode(!this.auto); return; }
            if (['ShiftLeft', 'ShiftRight', 'ControlLeft', 'ControlRight', 'AltLeft', 'AltRight', 'MetaLeft', 'MetaRight', 'CapsLock'].includes(e.code) || /^F\d+$/.test(e.code)) return;
            e.preventDefault(); this.press();
        }
        press() {
            TG.sound.ensure();
            if (this.phase === 'type') this.typeChars(1 + Math.floor(Math.random() * 3));
            else if (this.t > 1.2) this.stageAdvance();   // en las demás escenas se salta con espacio / toque
        }
        shotAt(p) { let k = 0; for (let i = 0; i < SHOTS.length; i++) { k += SHOTS[i].t.length; if (p < k || i === SHOTS.length - 1) return i; } return 0; }
        typeChars(n) {
            const before = this.shotAt(this.pos); this.pos = Math.min(TOTAL, this.pos + n); TG.sound.tone(1100 + Math.random() * 900, 0.025, 'square', 0.018);
            if (this.shotAt(this.pos) !== before) { this.flash = 0.45; this.shake = 0.3; TG.sound.tone(140, 0.2, 'sawtooth', 0.06, { slide: 320 }); }
        }
        stageAdvance() {
            const order = ['type', 'warp', 'room', 'cmd'], i = order.indexOf(this.phase); if (i < 0) return;
            if (i === order.length - 1) { this.toGenesis(); return; }
            this.phase = order[i + 1]; this.t = 0; this.flash = 1; this.shake = 0.5; this.setHint();
            if (this.phase === 'warp') TG.sound.digitize(3); else if (this.phase === 'room') TG.sound.charge(); else if (this.phase === 'cmd') { this.cmdPos = 0; TG.sound.tone(90, 0.5, 'sawtooth', 0.06, { slide: 400 }); }
        }
        toGenesis() { this.phase = 'exec'; this.el.hint.textContent = ''; this.el.scr.classList.add('hidden'); this.beginGenesis(); }
        updateInit(dt) {
            this.t += dt; this.flash = Math.max(0, this.flash - dt * 2.2); this.shake = Math.max(0, this.shake - dt);
            if (this.phase === 'type') {
                if (this.auto) { this.autoAcc += dt * 9; if (this.autoAcc >= 1) { const n = Math.floor(this.autoAcc); this.autoAcc -= n; this.typeChars(n); } }
                if (this.pos >= TOTAL) { this.endT += dt; if (this.endT > 1.0) this.stageAdvance(); }
            } else if (this.phase === 'warp') { if (this.t > WARP_T) this.stageAdvance(); }
            else if (this.phase === 'room') { if (this.t > ROOM_T) this.stageAdvance(); }
            else if (this.phase === 'cmd') { if (this.t > CMD_T) this.stageAdvance(); else if (Math.floor(this.t * 10) !== Math.floor((this.t - dt) * 10) && this.t < 4.5) TG.sound.tone(1200 + Math.random() * 600, 0.02, 'square', 0.015); }
        }
        // ------------------------------------------------------------------ dibujo de la secuencia
        renderInit(ctx, cm) {
            const W = cm.w, H = cm.h, t = this.t; ctx.save();
            if (this.shake > 0) ctx.translate((Math.random() - 0.5) * 14 * this.shake, (Math.random() - 0.5) * 10 * this.shake);
            if (this.phase === 'type') this.rType(ctx, W, H, t); else if (this.phase === 'warp') this.rWarp(ctx, W, H, t); else if (this.phase === 'room') this.rRoom(ctx, W, H, t); else if (this.phase === 'cmd') this.rCmd(ctx, W, H, t);
            ctx.restore();
            if (this.flash > 0.01) { ctx.fillStyle = `rgba(255,236,220,${Math.min(0.85, this.flash)})`; ctx.fillRect(0, 0, W, H); }
        }
        giant(ctx, W, H, text, color, typed, tilt, drift) {   // frase enorme de «cámara macro»: la cámara sigue al cursor de bloque blanco; inclinación y deriva suaves
            const fs = Math.min(H * 0.42, W * 0.105); ctx.save();
            ctx.translate(W / 2 + Math.sin(this.t * 0.5) * 14 * (drift ? 1 : 0), H / 2 + Math.cos(this.t * 0.4) * 8 * (drift ? 1 : 0)); ctx.transform(1, tilt * 0.5, tilt, 1, 0, 0);
            ctx.font = `500 ${fs}px "Share Tech Mono", ui-monospace, Menlo, Consolas, monospace`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
            const cw = ctx.measureText('M').width, shown = text.slice(0, typed), red = color === RED; let x0 = -W * 0.44; const cur = x0 + shown.length * cw, lim = W * 0.28; if (cur > lim) x0 -= (cur - lim);   // la cámara avanza con el texto
            ctx.shadowColor = red ? 'rgba(255,40,60,.85)' : 'rgba(210,235,255,.7)'; ctx.shadowBlur = fs * 0.25; ctx.fillStyle = color; for (let i = 0; i < shown.length; i++) ctx.fillText(shown[i], x0 + i * cw, 0);
            if (Math.floor(this.t * 2.2) % 2 === 0 || typed < text.length) { ctx.fillStyle = '#F4F8FF'; ctx.shadowColor = 'rgba(220,240,255,.9)'; ctx.shadowBlur = fs * 0.2; ctx.fillRect(x0 + shown.length * cw + cw * 0.08, -fs * 0.45, cw * 0.62, fs * 0.9); }
            ctx.restore();
        }
        rType(ctx, W, H, t) {
            const bg = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) * 0.7); bg.addColorStop(0, '#07101a'); bg.addColorStop(1, '#010305'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
            const i = this.shotAt(this.pos); let k = 0; for (let j = 0; j < i; j++) k += SHOTS[j].t.length; const sh = SHOTS[i];
            if (sh.panel) this.panel(ctx, W, H, t); this.giant(ctx, W, H, sh.t, sh.c, Math.max(0, this.pos - k), sh.tilt, true);
            ctx.fillStyle = 'rgba(255,255,255,.05)'; for (let n = 0; n < 40; n++) ctx.fillRect(U.hash2(n, Math.floor(t * 6)) * W, U.hash2(n, 7 + Math.floor(t * 6)) * H, 2, 2);
            ctx.fillStyle = 'rgba(255,255,255,.015)'; for (let y = (t * 40) % 6; y < H; y += 6) ctx.fillRect(0, y, W, 1);
            ctx.fillStyle = 'rgba(255,40,60,.7)'; ctx.fillRect(0, H - 3, W * (this.pos / TOTAL), 3);
        }
        panel(ctx, W, H, t) {   // panel de equipo en perspectiva, como en el plano inicial
            ctx.save(); ctx.translate(W * 0.16, H * 0.1); ctx.transform(1, -0.05, 0.35, 1, 0, 0); const pw = W * 0.5, ph = H * 0.1;
            ctx.fillStyle = 'rgba(12,20,28,.92)'; ctx.fillRect(0, 0, pw, ph); ctx.strokeStyle = 'rgba(160,200,230,.35)'; ctx.lineWidth = 1.5; ctx.strokeRect(0, 0, pw, ph);
            ctx.font = `${Math.max(9, ph * 0.22)}px "Share Tech Mono", monospace`; ctx.fillStyle = 'rgba(190,220,245,.7)'; ctx.textBaseline = 'alphabetic'; ctx.fillText('ARES-PR · ALERTA', ph * 0.3, ph * 0.45);
            ctx.fillStyle = Math.floor(t * 3) % 2 ? '#ff3a4a' : '#5a1018'; ctx.fillRect(pw - ph * 0.5, ph * 0.28, ph * 0.22, ph * 0.22); ctx.fillStyle = 'rgba(160,200,230,.25)'; for (let n = 0; n < 18; n++) ctx.fillRect(ph * 0.3 + n * pw * 0.05, ph * 0.65, pw * 0.03, 3); ctx.restore();
        }
        rWarp(ctx, W, H, t) {
            const cx = W / 2, cy = H / 2, R = Math.hypot(W, H) * 0.6; ctx.fillStyle = '#0a0102'; ctx.fillRect(0, 0, W, H);
            const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.55); g.addColorStop(0, 'rgba(255,120,30,.55)'); g.addColorStop(0.4, 'rgba(160,20,10,.35)'); g.addColorStop(1, 'rgba(20,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
            ctx.save(); ctx.globalCompositeOperation = 'lighter';
            if (t < 6.5) this.drawBurst(ctx, cx, cy, R, t); else if (t < 11.5) this.drawCity(ctx, W, H, t - 6.5); else this.drawHorizon(ctx, W, H, t - 11.5);
            ctx.restore(); this.captions(ctx, W, H, t);
        }
        drawBurst(ctx, cx, cy, R, t) {
            const cols = ['255,58,26', '255,138,31', '255,208,64']; ctx.lineCap = 'round';
            for (let i = 0; i < 260; i++) {
                const a = U.hash2(i, 1) * Math.PI * 2, p = (t * (0.35 + U.hash2(i, 2) * 0.5) + U.hash2(i, 5)) % 1, r0 = p * p * R * 0.95, len = R * (0.03 + 0.5 * p * p * U.hash2(i, 9)), c = cols[Math.floor(U.hash2(i, 3) * 3)];
                ctx.strokeStyle = `rgba(${c},${0.2 + 0.75 * p})`; ctx.lineWidth = 0.6 + 2.6 * p; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); ctx.lineTo(cx + Math.cos(a) * (r0 + len), cy + Math.sin(a) * (r0 + len)); ctx.stroke();
            }
            const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.09); core.addColorStop(0, 'rgba(255,250,220,.95)'); core.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = core; ctx.beginPath(); ctx.arc(cx, cy, R * 0.09, 0, 7); ctx.fill();
        }
        drawCity(ctx, W, H, u) {   // rascacielos de circuitos que suben, como en el plano de la ciudad de datos
            for (let i = 0; i < 110; i++) {
                const x = U.hash2(i, 1) * W, sp = 0.25 + U.hash2(i, 3) * 0.8, hh = H * (0.25 + U.hash2(i, 2) * 0.9), y = H * 1.1 - ((u * H * sp * 0.6 + U.hash2(i, 4) * H * 2) % (H * 1.9)), c = U.hash2(i, 7) > 0.6 ? '255,170,60' : '255,50,30';
                ctx.strokeStyle = `rgba(${c},${0.25 + 0.55 * U.hash2(i, 8)})`; ctx.lineWidth = 1 + U.hash2(i, 9) * 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - hh * 0.5); ctx.stroke();
                if (U.hash2(i, 10) > 0.7) { ctx.beginPath(); ctx.moveTo(x - 30, y - hh * 0.25); ctx.lineTo(x + 30, y - hh * 0.25); ctx.stroke(); }
            }
        }
        drawHorizon(ctx, W, H, u) {   // horizonte curvo con fulgor y anillos que se expanden
            const cx = W / 2, R = Math.hypot(W, H) * 0.6; ctx.fillStyle = 'rgba(0,0,0,.65)'; ctx.fillRect(0, 0, W, H);
            const g = ctx.createLinearGradient(0, H * 0.55, 0, H); g.addColorStop(0, 'rgba(255,90,30,.0)'); g.addColorStop(0.5, 'rgba(255,110,40,.35)'); g.addColorStop(1, 'rgba(255,230,160,.55)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, H * 2.35, W * 1.35, H * 1.55, 0, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = 'rgba(255,190,120,.9)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(cx, H * 2.35, W * 1.35, H * 1.55, 0, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
            for (let k = 0; k < 9; k++) { const p = ((u * 0.32 + k / 9) % 1), r = p * p * R; ctx.strokeStyle = `rgba(255,${80 + p * 100 | 0},40,${(1 - p) * 0.7})`; ctx.lineWidth = 1 + p * 4; ctx.beginPath(); ctx.ellipse(cx, H * 0.42, r, r * 0.5, 0, 0, Math.PI * 2); ctx.stroke(); }
            const fl = ctx.createRadialGradient(cx + Math.sin(u) * W * 0.15, H * 0.9, 0, cx, H * 0.9, W * 0.3); fl.addColorStop(0, 'rgba(255,255,230,.9)'); fl.addColorStop(1, 'rgba(255,140,50,0)'); ctx.fillStyle = fl; ctx.fillRect(0, H * 0.5, W, H * 0.5);
        }
        captions(ctx, W, H, t) {
            ctx.save(); ctx.font = `500 ${Math.max(12, W * 0.016)}px Orbitron, "Share Tech Mono", sans-serif`; ctx.textBaseline = 'alphabetic'; if ('letterSpacing' in ctx) ctx.letterSpacing = Math.max(3, W * 0.004) + 'px';
            for (const [a, b, text, pos] of CAPS) { if (t < a || t > b) continue; const al = Math.min(1, (t - a) / 0.45, (b - t) / 0.45); ctx.globalAlpha = al; ctx.shadowColor = 'rgba(255,40,40,.95)'; ctx.shadowBlur = 14; ctx.fillStyle = '#FFE9E0'; const w = ctx.measureText(text).width; ctx.fillText(text, pos === 'l' ? W * 0.08 : pos === 'r' ? W * 0.92 - w : W / 2 - w / 2, H * 0.86); }
            ctx.restore();
        }
        rRoom(ctx, W, H, t) {
            ctx.fillStyle = '#080102'; ctx.fillRect(0, 0, W, H); const vx = W / 2, vy = H * 0.46; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(255,50,40,.5)'; ctx.lineWidth = 1.5; ctx.beginPath();
            for (let i = 0; i <= 18; i++) { const f = i / 18; ctx.moveTo(vx, vy); ctx.lineTo(f * W, 0); ctx.moveTo(vx, vy); ctx.lineTo(f * W, H); } for (let i = 1; i < 9; i++) { const f = i / 9; ctx.moveTo(vx, vy); ctx.lineTo(0, f * H); ctx.moveTo(vx, vy); ctx.lineTo(W, f * H); } ctx.stroke();
            for (let i = 0; i < 12; i++) { const p = ((i / 12) + t * 0.12) % 1, s = 0.04 + p * p * 1.2; ctx.strokeStyle = `rgba(255,${60 + p * 80 | 0},40,${0.15 + 0.6 * p})`; ctx.lineWidth = 1 + p * 3; ctx.strokeRect(vx - W * s / 2, vy - H * s / 2, W * s, H * s); }
            ctx.restore();
            const prog = U.clamp(t / 7.2, 0, 1); this.pct = Math.round(prog * 100); this.silhouette(ctx, W, H, prog, t);
            ctx.save(); ctx.font = `500 ${Math.max(12, W * 0.015)}px Orbitron, "Share Tech Mono", sans-serif`; if ('letterSpacing' in ctx) ctx.letterSpacing = '3px'; ctx.shadowColor = 'rgba(255,40,40,.9)'; ctx.shadowBlur = 12; ctx.fillStyle = '#FFE9E0';
            if (t < 7.8) { ctx.fillText('RECOPILANDO DATOS', W * 0.58, H * 0.74); ctx.fillText(this.pct + '%', W * 0.58, H * 0.74 + W * 0.022); }
            if (t >= 7.4 && t < 10.4) { const w = W * 0.34, h = H * 0.26, x = W / 2 - w / 2, y = H / 2 - h / 2; ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(150,12,16,.92)'; ctx.fillRect(x, y, w, h); ctx.strokeStyle = '#ff6a6a'; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h); ctx.fillStyle = '#F1EEF0'; ctx.font = `800 ${h * 0.62}px Orbitron, sans-serif`; if ('letterSpacing' in ctx) ctx.letterSpacing = '0px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('100%', W / 2, H / 2 + 4); }
            ctx.restore();
        }
        silhouette(ctx, W, H, prog, t) {   // el programa se construye en bloques que se afinan hasta quedar nítido
            if (!this.silC) { const c = document.createElement('canvas'); c.width = 260; c.height = 340; const k = c.getContext('2d'); k.translate(130, 0); k.lineJoin = 'round'; k.fillStyle = '#0b0405'; k.strokeStyle = '#ff2a2a'; k.lineWidth = 3; k.shadowColor = '#ff2a2a'; k.shadowBlur = 8;
                const poly = (pts) => { k.beginPath(); pts.forEach(([x, y], i) => i ? k.lineTo(x, y) : k.moveTo(x, y)); k.closePath(); k.fill(); k.stroke(); };
                k.beginPath(); k.ellipse(0, 46, 30, 38, 0, 0, 7); k.fill(); k.stroke(); poly([[-62, 100], [62, 100], [74, 170], [40, 210], [-40, 210], [-74, 170]]); poly([[-62, 104], [-96, 190], [-80, 250], [-62, 250], [-58, 190], [-50, 110]]); poly([[62, 104], [96, 190], [80, 250], [62, 250], [58, 190], [50, 110]]); poly([[-40, 210], [-48, 330], [-14, 330], [-8, 214]]); poly([[40, 210], [48, 330], [14, 330], [8, 214]]);
                k.shadowBlur = 0; k.strokeStyle = '#ff5a4a'; k.lineWidth = 2; k.beginPath(); k.moveTo(0, 12); k.lineTo(0, 84); k.moveTo(-34, 120); k.lineTo(0, 150); k.lineTo(34, 120); k.moveTo(-8, 152); k.lineTo(-8, 205); k.moveTo(8, 152); k.lineTo(8, 205); k.stroke(); this.silC = c; }
            const sc = H * 0.62 / 340, bw = 260 * sc, bh = 340 * sc, x = W / 2 - bw / 2, y = H * 0.44 - bh * 0.4, block = Math.max(1, Math.round(60 * Math.pow(1 - prog, 1.6)));
            const tmp = this._tmp || (this._tmp = document.createElement('canvas')); tmp.width = Math.max(2, Math.ceil(260 / block)); tmp.height = Math.max(2, Math.ceil(340 / block)); const tk = tmp.getContext('2d'); tk.imageSmoothingEnabled = true; tk.clearRect(0, 0, tmp.width, tmp.height); tk.drawImage(this.silC, 0, 0, tmp.width, tmp.height);
            ctx.save(); ctx.globalAlpha = 0.12 + 0.88 * prog; ctx.imageSmoothingEnabled = block <= 1; ctx.drawImage(tmp, 0, 0, tmp.width, tmp.height, x, y, bw, bh); ctx.restore();
            ctx.save(); ctx.globalCompositeOperation = 'lighter'; const sy = y + bh * (1 - prog); ctx.fillStyle = 'rgba(255,60,50,.55)'; ctx.fillRect(x - 20, sy, bw + 40, 2); ctx.restore();
        }
        rCmd(ctx, W, H, t) {
            ctx.fillStyle = '#020305'; ctx.fillRect(0, 0, W, H); const sh = t < SHOTS2[1].a ? SHOTS2[0] : SHOTS2[1]; this.giant(ctx, W, H, sh.t, sh.c, Math.floor((t - sh.a) * 10), sh === SHOTS2[0] ? -0.04 : 0.05, true);
            ctx.fillStyle = 'rgba(255,255,255,.015)'; for (let y = (t * 40) % 6; y < H; y += 6) ctx.fillRect(0, y, W, 1);
        }
        // ------------------------------------------------------------- génesis
        beginGenesis() {
            if (this.phase !== 'exec') return;
            this.phase = 'genesis'; this.t = 0; this.cur = -1; this.flash = 0; this.feed = [];
            window.removeEventListener('keydown', this._key); this.el.scr.removeEventListener('pointerdown', this._ptr);
            window.addEventListener('keydown', this._skipKey = (e) => { if (e.code === 'Escape' || e.code === 'Space' || e.code === 'Enter') this.finish(); });
        }
        update(dt) {
            if (this.phase !== 'genesis') { if (this.phase !== 'idle' && this.phase !== 'exec') this.updateInit(dt); return; }
            
            this.t += dt;
            const idx = Math.min(ERAS.length, Math.floor(this.t / T_ERA));
            if (idx >= ERAS.length) { if (this.t > T_ERA * ERAS.length + 2.6) this.finish(); return; }
            if (idx !== this.cur) {
                this.cur = idx; this.flash = 1; const e = ERAS[idx]; this.feed = [];
                this.g.hud.applyTheme(e.era); this.g.ambient.reset(e.era); TG.sound.digitize(1.6); TG.sound.setAmbient(e.era);
            }
            this.flash = Math.max(0, this.flash - dt * 2.2);
            const lt = this.t - this.cur * T_ERA, e = ERAS[this.cur];
            const want = Math.min(e.steps.length, Math.floor(lt / 0.8));
            while (this.feed.length < want) { this.feed.push(e.steps[this.feed.length]); TG.sound.tone(700 + this.feed.length * 140, 0.06, 'triangle', 0.03); }
        }
        render() {
            const g = this.g, cm = g.cm, ctx = cm.ctx, cam = g.camera;
            ctx.fillStyle = '#000'; ctx.fillRect(0, 0, cm.w, cm.h);
            if (this.phase !== 'genesis') { if (this.phase !== 'idle') this.renderInit(ctx, cm); return; }
            const total = T_ERA * ERAS.length;
            if (this.t >= total) { this.renderFinale(ctx, cm); return; }
            if (this.cur < 0 || !ERAS[this.cur]) return;   // primer fotograma de la génesis: aún no se eligió la Grid
            const e = ERAS[this.cur], grid = TG.GRIDS[e.era], th = G.THEME[e.era], lt = this.t - this.cur * T_ERA, T = g.time;
            cam.x = e.cx - cam.w / 2 + lt * 22; cam.y = e.cy - cam.h / 2 - lt * 10; cam.ox = cam.x; cam.oy = cam.y;
            document.body.dataset.era = e.era;
            const R = U.easeOut(lt / 2.0) * Math.hypot(cam.w, cam.h) * 0.62;
            ctx.save(); ctx.beginPath(); ctx.arc(cam.w / 2, cam.h / 2, R, 0, Math.PI * 2); ctx.clip();
            G.drawFloor(ctx, grid, cam, T);
            const locs = TG.LOCATIONS[e.era].filter(l => !l.hidden && cam.onScreen(l.x, l.y, l.r + 360));
            for (const l of locs) G.drawLocationBase(ctx, l, grid, cam, T, true);
            locs.sort((a, b) => a.y - b.y);
            for (const l of locs) {
                const dist = Math.hypot(l.x - (cam.ox + cam.w / 2), l.y - (cam.oy + cam.h / 2));
                const gp = U.clamp((lt - (0.7 + dist / 1100 * 1.4)) / 1.15, 0, 1); if (gp <= 0) continue;
                const sx = l.x - cam.ox, sy = l.y - cam.oy, hgt = U.easeOut(gp) * (l.r + 560), baseY = sy + l.r * 0.85;
                ctx.save(); ctx.beginPath(); ctx.rect(sx - l.r * 2.4 - 120, baseY - hgt, l.r * 4.8 + 240, hgt + 80); ctx.clip();
                G.drawStructure(ctx, l, grid, cam, T, true); ctx.restore();
                if (gp < 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = U.rgba('#ffffff', 0.9); ctx.fillRect(sx - l.r * 1.3, baseY - hgt, l.r * 2.6, 2); ctx.fillStyle = U.rgba(th.glow, 0.35); ctx.fillRect(sx - l.r * 1.3, baseY - hgt - 8, l.r * 2.6, 10); ctx.restore(); }
            }
            if (lt > 3.2) { ctx.globalAlpha = U.clamp((lt - 3.2) / 1.0, 0, 1); G.drawAirborne(ctx, grid, cam, T); ctx.globalAlpha = 1; }
            ctx.restore();
            // frente de onda de la creación
            if (R < Math.hypot(cam.w, cam.h) * 0.6) { ctx.beginPath(); ctx.arc(cam.w / 2, cam.h / 2, R, 0, Math.PI * 2); G.stroke(ctx, th.glow, 3, 0.95); }
            g.ambient.era = e.era; g.ambient.render(cam, T, false);
            g.post.apply(e.era, 1);
            this.renderOverlay(ctx, cm, e, lt, th);
            if (this.flash > 0.01) {
                ctx.fillStyle = `rgba(255,255,255,${this.flash * 0.85})`; ctx.fillRect(0, 0, cm.w, cm.h);
                ctx.fillStyle = U.rgba(th.glow, this.flash * 0.5); for (let i = 0; i < 7; i++) ctx.fillRect(0, Math.random() * cm.h, cm.w, 3 + Math.random() * 10);
            }
        }
        renderOverlay(ctx, cm, e, lt, th) {
            ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
            ctx.font = '12px "Share Tech Mono", monospace';
            ctx.fillStyle = U.rgba('#FF1744', 0.9); ctx.fillText('● J. DILLINGER · genesis --todo', 24, 28);
            for (let i = 0; i < this.feed.length; i++) { ctx.fillStyle = U.rgba(th.major, 0.9); ctx.fillText('> ' + this.feed[i] + ' ..... [ok]', 24, cm.h - 150 + i * 18); }
            const alpha = U.clamp(lt / 0.7, 0, 1) * (lt > T_ERA - 0.5 ? U.clamp((T_ERA - lt) / 0.5, 0, 1) : 1);
            ctx.globalAlpha = alpha; ctx.textAlign = 'center';
            ctx.font = `800 ${Math.round(Math.min(44, cm.w * 0.036))}px Orbitron, sans-serif`; ctx.fillStyle = '#fff'; ctx.shadowColor = th.glow; ctx.shadowBlur = 26; ctx.fillText(e.title, cm.w / 2, cm.h * 0.14);
            ctx.shadowBlur = 0; ctx.font = '14px "Share Tech Mono", monospace'; ctx.fillStyle = U.rgba(th.major, 0.95); ctx.fillText(e.sub, cm.w / 2, cm.h * 0.14 + 34);
            const nL = TG.LOCATIONS[e.era].length, nN = TG.NPCS.filter(n => n.grid === e.era).length;
            ctx.font = '12px "Share Tech Mono", monospace'; ctx.fillStyle = U.rgba('#ffffff', 0.7); ctx.fillText(`lugares: ${Math.round(nL * U.clamp(lt / 3.4, 0, 1))}   programas: ${Math.round(nN * U.clamp(lt / 3.4, 0, 1))}`, cm.w / 2, cm.h * 0.14 + 58);
            ctx.globalAlpha = 1;
            // indicador de Grids
            for (let i = 0; i < ERAS.length; i++) { const x = cm.w / 2 + (i - 1) * 56; ctx.fillStyle = i <= this.cur ? G.THEME[ERAS[i].era].glow : 'rgba(255,255,255,0.18)'; ctx.fillRect(x - 20, cm.h - 40, 40, 4); }
            ctx.restore();
        }
        renderFinale(ctx, cm) {
            const lt = this.t - T_ERA * ERAS.length, T = this.g.time;
            const a = U.clamp(lt / 0.8, 0, 1), out = U.clamp((lt - 1.9) / 0.7, 0, 1);
            ctx.save(); ctx.globalAlpha = a * (1 - out); ctx.textAlign = 'center';
            for (let i = 0; i < 3; i++) { const th = G.THEME[ERAS[i].era], x = cm.w / 2 + (i - 1) * Math.min(260, cm.w * 0.22), y = cm.h * 0.5 + 70;
                G.glow(ctx, x, y - 70, 120, th.glow, 0.35 * a); ctx.fillStyle = th.glow; ctx.font = '800 30px Orbitron, sans-serif'; ctx.shadowColor = th.glow; ctx.shadowBlur = 24; ctx.fillText(ERAS[i].era, x, y - 64); ctx.shadowBlur = 0;
                ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.font = '11px "Share Tech Mono", monospace'; ctx.fillText('ONLINE', x, y - 38); }
            ctx.fillStyle = '#fff'; ctx.shadowColor = '#FF1744'; ctx.shadowBlur = 30; ctx.font = `800 ${Math.round(Math.min(64, cm.w * 0.06))}px Orbitron, sans-serif`;
            ctx.fillText('LAS TRES GRIDS', cm.w / 2, cm.h * 0.5 - 40); ctx.shadowBlur = 0;
            ctx.font = '13px "Share Tech Mono", monospace'; ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillText('simulación iniciada', cm.w / 2, cm.h * 0.5 + 12);
            ctx.restore();
        }
        // ------------------------------------------------------------- fin
        finish() {
            if (this.phase === 'idle') return;
            this.phase = 'idle'; this.cur = -1;
            window.removeEventListener('keydown', this._key); if (this._skipKey) window.removeEventListener('keydown', this._skipKey);
            this.el.scr.removeEventListener('pointerdown', this._ptr);
            this.el.scr.classList.add('hidden'); this.el.skip.classList.add('hidden');
            this.g.era = '1982'; this.g.setEra('1982'); this.g.hud.applyTheme('1982'); this.g.ambient.reset('1982'); TG.sound.setAmbient('1982');
            this.g.state = 'menu';
            if (this.done) { const d = this.done; this.done = null; d(); }
        }
    }
    TG.Intro = Intro;

})(window.TG = window.TG || {});
