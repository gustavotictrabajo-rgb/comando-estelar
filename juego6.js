const asteroides = Array.from({ length: 6 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, r: Math.random() * 12 + 8, v: Math.random() * 0.8 + 0.3, rot: Math.random() * 6 }));
let combo = 0, tiempoCombo = 0;

function dibujarVideoCampeon(f) {
    const cv = document.getElementById('canvasResumenFinal');
    if (!cv) return;
    const cx = cv.getContext('2d');
    cx.save();
    cx.fillStyle = '#070414';
    cx.fillRect(0, 0, cv.width, cv.height);

    for (let i = 0; i < 24; i++) {
        const sx = (i * 37) % cv.width;
        const sy = ((i * 53) + f * 4) % cv.height;
        cx.fillStyle = i % 2 === 0 ? '#ffcc00' : '#00f3ff';
        cx.fillRect(sx, sy, 2, 4);
    }

    [60, 150, 240].forEach((fx, idx) => {
        const ciclo = (f + idx * 20) % 60;
        const fy = 45 + (idx % 2) * 20;
        for (let a = 0; a < 10; a++) {
            const ang = (a / 10) * Math.PI * 2;
            const rad = ciclo * 0.7;
            cx.fillStyle = ['#ffcc00', '#ff00aa', '#00ff88'][idx];
            cx.globalAlpha = Math.max(0, 1 - ciclo / 60);
            cx.beginPath();
            cx.arc(fx + Math.cos(ang) * rad, fy + Math.sin(ang) * rad, 2.2, 0, Math.PI * 2);
            cx.fill();
        }
    });
    cx.globalAlpha = 1;

    const nx = cv.width / 2 + Math.sin(f * 0.06) * 45;
    const ny = 92 + Math.cos(f * 0.08) * 8;
    dibujarJugador(cx, nx, ny, mejoras.naveActiva);

    cx.strokeStyle = '#ffcc00';
    cx.lineWidth = 2;
    cx.beginPath();
    cx.arc(nx, ny, 34, 0, Math.PI * 2);
    cx.stroke();

    cx.fillStyle = '#ffcc00';
    cx.font = 'bold 11px sans-serif';
    cx.textAlign = 'center';
    cx.fillText(`🌌 30/30 GALAXIAS  |  🏆 ${pts} PTS`, cv.width / 2, 146);
    cx.restore();
}

function actualizarEnemigosYPremios() {
    if (tiempoCombo > 0) { tiempoCombo--; if (tiempoCombo === 0) combo = 0; }
    ctx.fillStyle = '#ff3300';
    for (let i = balasJefe.length - 1; i >= 0; i--) {
        const bj = balasJefe[i]; bj.y += bj.vy; bj.x += (bj.vx || 0);
        ctx.beginPath(); ctx.arc(bj.x, bj.y, 6, 0, Math.PI * 2); ctx.fill();
        if (Math.hypot(nave.x - bj.x, nave.y - bj.y) < 24) { balasJefe.splice(i, 1); combo = 0; recibirImpacto(); }
        else if (bj.y > c.height + 20) balasJefe.splice(i, 1);
    }

    for (let i = malos.length - 1; i >= 0; i--) {
        const m = malos[i]; m.y += m.v;
        if (nivel >= 2) { m.x += Math.sin((m.y + i * 40) * 0.03) * Math.min(3.5, 1 + nivel * 0.35); m.x = Math.max(25, Math.min(c.width - 25, m.x)); }
        if (galaxia >= 2 && m.duro && f % Math.max(70, 140 - nivel * 6) === 0 && m.y > 40 && m.y < c.height * 0.6) balasJefe.push({ x: m.x, y: m.y + 18, vx: 0, vy: 5.5 });
        dibujarEnemigo(ctx, m.x, m.y, m.duro);
        if (Math.hypot(nave.x - m.x, nave.y - m.y) < 30) { malos.splice(i, 1); combo = 0; recibirImpacto(); continue; }
        for (let j = balas.length - 1; j >= 0; j--) {
            const area = (balas[j].tipo === 'onda' || balas[j].tipo === 'vortice') ? 42 : 22;
            if (Math.hypot(balas[j].x - m.x, balas[j].y - m.y) < area) {
                const dano = (balas[j].tipo === 'onda' || balas[j].tipo === 'vortice' || balas[j].tipo === 'supernova') ? 3 : 1;
                m.hp -= dano;
                if (balas[j].tipo !== 'onda' && balas[j].tipo !== 'vortice') balas.splice(j, 1);
                break;
            }
        }
        if (m.hp <= 0) {
            temblor = 5; tocarSonido('boom', sonido); explotar(m.x, m.y, m.duro ? '#9d00ff' : '#ff2255');
            combo++; tiempoCombo = 120;
            const mult = combo >= 10 ? 3 : (combo >= 5 ? 2 : 1);
            if (combo === 5 || combo === 10) crearTexto(m.x, m.y - 16, `🔥 COMBO x${mult}!`, '#00ff88');
            mision.prog++;
            if (mision.prog >= mision.meta) { monedas += 100; mision.prog = 0; mision.meta += 5; mostrarAviso('🎯 +100 🪙!', '#ffcc00'); actualizarTienda(); }
            if (Math.random() < 0.42) premios.push({ x: m.x, y: m.y, tipo: 'moneda' });
            malos.splice(i, 1); pts += (m.duro ? 20 : 10) * mult; document.getElementById('pts').innerText = pts;
        } else if (m.y > c.height + 25) malos.splice(i, 1);
    }
    for (let i = premios.length - 1; i >= 0; i--) {
        const p = premios[i]; p.y += 2.5;
        if (nave.imanActivo && Math.hypot(nave.x - p.x, nave.y - p.y) < 250) { p.x += (nave.x - p.x) * 0.14; p.y += (nave.y - p.y) * 0.14; }
        dibujarComodinItem(ctx, p);
        if (Math.hypot(nave.x - p.x, nave.y - p.y) < 32) {
            if (p.tipo === 'moneda') {
                monedas += 25; crearTexto(p.x, p.y, '+25 🪙', '#ffcc00');
                if (monedas >= 1000) { monedas -= 1000; vidas++; actualizarVidasUI(); tocarSonido('vidaExtra', sonido); mostrarAviso('🎉 1000 🪙 = +1 ❤️!', '#ffcc00'); }
                else tocarSonido('moneda', sonido);
                actualizarTienda();
            } else {
                tocarSonido('power', sonido); crearTexto(p.x, p.y, `¡${p.tipo.toUpperCase()}!`, '#00ff88');
                if (p.tipo === 'escudo') nave.escudo = true;
                else nave[p.tipo] = 450;
            }
            premios.splice(i, 1);
        } else if (p.y > c.height + 25) premios.splice(i, 1);
    }

    for (let i = chispas.length - 1; i >= 0; i--) { const ch = chispas[i]; ch.x += ch.vx; ch.y += ch.vy; ch.vida--; ctx.fillStyle = ch.color; ctx.globalAlpha = ch.vida / 26; ctx.fillRect(ch.x, ch.y, 4, 4); if (ch.vida <= 0) chispas.splice(i, 1); }
    for (let i = ondas.length - 1; i >= 0; i--) { const o = ondas[i]; o.r += 12; o.vida--; ctx.strokeStyle = '#ff0055'; ctx.lineWidth = 4; ctx.globalAlpha = o.vida / 30; ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2); ctx.stroke(); if (o.vida <= 0) ondas.splice(i, 1); }
    for (let i = textos.length - 1; i >= 0; i--) { const tx = textos[i]; tx.y -= 1.2; tx.vida--; ctx.fillStyle = tx.color; ctx.globalAlpha = tx.vida / 35; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(tx.txt, tx.x, tx.y); if (tx.vida <= 0) textos.splice(i, 1); }
    ctx.globalAlpha = 1;
}

let ultimoFrame = 0;
function loop(tiempo = 0) {
    requestAnimationFrame(loop);
    if (tiempo - ultimoFrame < 15.5) return;
    ultimoFrame = tiempo;

    f++;
    if (estado === 'perfil') {
        dibujarAvatar(document.getElementById('av_1').getContext('2d'), 1, 90, 90, f, avatarSeleccionado === 1);
        dibujarAvatar(document.getElementById('av_0').getContext('2d'), 0, 90, 90, f, avatarSeleccionado === 0);
    }
    if (estado === 'inicio' && perfil) dibujarAvatar(document.getElementById('avatarMini').getContext('2d'), perfil.avatar, 50, 50, f, true);
    if (estado === 'universo') dibujarVideoCampeon(f);
    if (estado !== 'pausa') {
        ctx.save();
        if (temblor > 0) { ctx.translate((Math.random() - 0.5) * temblor, (Math.random() - 0.5) * temblor); temblor--; }
        ctx.clearRect(0, 0, c.width, c.height);
        estrellas.forEach(e => { e.y += e.v + (nivel * 0.25); if (e.y > c.height) { e.y = 0; e.x = Math.random() * c.width; } ctx.fillStyle = e.col; ctx.globalAlpha = 0.7; ctx.fillRect(e.x, e.y, e.s, e.s); });
        asteroides.forEach(a => {
            a.y += a.v; a.rot += 0.01; if (a.y > c.height + 20) { a.y = -20; a.x = Math.random() * c.width; }
            ctx.save(); ctx.translate(a.x, a.y); ctx.rotate(a.rot); ctx.fillStyle = 'rgba(70, 75, 95, 0.45)';
            ctx.beginPath(); ctx.moveTo(-a.r, 0); ctx.lineTo(-a.r * 0.5, -a.r * 0.8); ctx.lineTo(a.r * 0.7, -a.r * 0.6); ctx.lineTo(a.r, a.r * 0.3); ctx.lineTo(0, a.r); ctx.closePath(); ctx.fill(); ctx.restore();
        });
        ctx.globalAlpha = 1;
    }
    if (estado === 'jugando') { actualizarCombate(); actualizarJefesYComodines(); actualizarEnemigosYPremios(); }
    if (estado !== 'pausa') ctx.restore();
}

function arrancarMision(pGuardada = null) {
    const bonusTitan = mejoras.naveActiva === 2 ? 1 : 0;
    pts = pGuardada ? pGuardada.pts : 0; nivel = pGuardada ? pGuardada.nivel : 1; galaxia = pGuardada ? pGuardada.galaxia : 1;
    vidas = pGuardada ? pGuardada.vidas : (2 + bonusTitan);
    anunciosVidaRestantes = (pGuardada && typeof pGuardada.anunciosVidaRestantes === 'number') ? pGuardada.anunciosVidaRestantes : 3;
    proxJefe = pGuardada ? pGuardada.proxJefe : 600; jefe = null; combo = 0; tiempoCombo = 0;
    actualizarVidasUI(); document.getElementById('pts').innerText = pts; document.getElementById('nvl').innerText = nivel; document.getElementById('gal').innerText = galaxia;
    c.style.background = fondosNivel[(nivel - 1) % fondosNivel.length]; balas = []; balasJefe = []; malos = []; comodines = []; premios = []; chispas = []; textos = []; ondas = [];
    nave.x = c.width / 2; nave.y = c.height - 90;
    ['triple', 'laser', 'misil', 'onda', 'tormenta', 'plasma', 'foton', 'vortice', 'supernova'].forEach(k => nave[k] = 0);
    if (mejoras.tripleInicio) { nave.triple = 600; mejoras.tripleInicio = false; }
    nave.escudo = mejoras.esc || mejoras.naveActiva === 2; mejoras.esc = false; nave.imanDisponible = mejoras.imanListo; mejoras.imanListo = false; nave.imanActivo = false;
    document.getElementById('btnImanActivo').style.display = nave.imanDisponible ? 'inline-block' : 'none';
    const btnD = document.getElementById('btnDisparoMovil');
    if (btnD) btnD.style.display = ('ontouchstart' in window || navigator.maxTouchPoints > 0) ? 'flex' : 'none';
    actualizarTienda(); guardarProgresoPartida(); nave.invulnerable = 60; estado = 'jugando';
    document.getElementById('btnPausa').innerText = '⏸️'; document.getElementById('alertaJefe').style.display = 'none';
    ['inicio', 'nivelCompletado', 'victoriaGalaxia', 'universoLiberado', 'pausaPanel', 'over'].forEach(id => {
        const el = document.getElementById(id); if (el) el.style.display = 'none';
    });
    mostrarAviso(`🌌 ${obtenerNombreGalaxia(galaxia).toUpperCase()}`, '#00f3ff');
}
function iniciar() { arrancarMision(null); }
function continuarPartidaGuardada() { arrancarMision(JSON.parse(localStorage.getItem('partidaGuardadaEstelar'))); }
loop();