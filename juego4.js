let ultimoDisparo = 0;

function continuarSiguienteNivel() {
    nivel++;
    monedas += 100;
    document.getElementById('nvl').innerText = nivel;
    document.getElementById('mon').innerText = monedas;
    c.style.background = fondosNivel[(nivel - 1) % fondosNivel.length];
    document.getElementById('nivelCompletado').style.display = 'none';
    actualizarTienda();
    guardarProgresoPartida();
    nave.invulnerable = 60;
    estado = 'jugando';
}

function viajarNuevaGalaxia() {
    nivel++;
    galaxia = Math.floor((nivel - 1) / 5) + 1;
    monedas += 250;
    document.getElementById('nvl').innerText = nivel;
    document.getElementById('gal').innerText = galaxia;
    document.getElementById('mon').innerText = monedas;
    c.style.background = fondosNivel[(nivel - 1) % fondosNivel.length];
    document.getElementById('victoriaGalaxia').style.display = 'none';
    actualizarTienda();
    guardarProgresoPartida();
    nave.invulnerable = 75;
    estado = 'jugando';
    mostrarAviso(`🌌 ${obtenerNombreGalaxia(galaxia).toUpperCase()}`, '#00f3ff');
}

function explotar(x, y, color, cantidad = 16) {
    for (let i = 0; i < cantidad; i++) {
        const ang = Math.random() * Math.PI * 2;
        const vel = Math.random() * 4.5 + 1;
        chispas.push({ x, y, vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel, color, vida: 26 });
    }
}

function crearTexto(x, y, txt, color = '#fff') {
    textos.push({ x, y, txt, color, vida: 35 });
}

function recibirImpacto() {
    if (nave.invulnerable > 0) return;
    if (nave.escudo) {
        nave.escudo = false;
        nave.invulnerable = 45;
        temblor = 10;
        tocarSonido('power', sonido);
        mostrarAviso(t('escudoRoto'), '#00f3ff');
        return;
    }
    vidas--;
    nave.imanActivo = false;
    actualizarVidasUI();
    temblor = 18;
    vibrar([150, 80, 150]);
    tocarSonido('boom', sonido);
    explotar(nave.x, nave.y, '#ff3355', 28);

    if (vidas <= 0) {
        estado = 'gameover';
        if (typeof btnDisp !== 'undefined' && btnDisp) btnDisp.style.display = 'none';
        if (pts > rec) { rec = pts; localStorage.setItem('recEstelar', rec); }
        localStorage.removeItem('partidaGuardadaEstelar');
        document.getElementById('fpts').innerText = pts;
        document.getElementById('frec').innerText = rec;
        actualizarBotonAnuncioVida();
        document.getElementById('over').style.display = 'block';
    } else {
        nave.invulnerable = 90;
    }
}

function verAnuncioVida() {
    if (anunciosVidaRestantes <= 0) return;
    anunciosVidaRestantes--;
    vidas = 1;
    nave.invulnerable = 110;
    nave.escudo = true;
    actualizarVidasUI();
    tocarSonido('vidaExtra', sonido);
    document.getElementById('over').style.display = 'none';
    if (typeof btnDisp !== 'undefined' && btnDisp) {
        btnDisp.style.display = ('ontouchstart' in window || navigator.maxTouchPoints > 0) ? 'flex' : 'none';
    }
    estado = 'jugando';
}

function dispararJugador(esPulsoManual = false) {
    const cadenciaMs = esPulsoManual ? 45 : Math.max(85, 260 - (mejoras.cad - 1) * 35);
    const ahora = performance.now();
    if (ahora - ultimoDisparo < cadenciaMs) return;
    ultimoDisparo = ahora;

    tocarSonido('laser', sonido);
    const x = nave.x, y = nave.y - 22;

    if (nave.supernova > 0) {
        balas.push({ x, y, vx: 0, vy: -12, tipo: 'supernova' });
        balas.push({ x: x - 18, y: y + 6, vx: -1.5, vy: -11, tipo: 'plasma' });
        balas.push({ x: x + 18, y: y + 6, vx: 1.5, vy: -11, tipo: 'plasma' });
    } else if (nave.vortice > 0) {
        balas.push({ x, y, vx: 0, vy: -10, tipo: 'vortice' });
    } else if (nave.foton > 0) {
        for (let a = -2; a <= 2; a++) balas.push({ x: x + a * 10, y, vx: a * 1.4, vy: -12, tipo: 'foton' });
    } else if (nave.plasma > 0) {
        balas.push({ x: x - 12, y, vx: -0.5, vy: -11, tipo: 'plasma' });
        balas.push({ x: x + 12, y, vx: 0.5, vy: -11, tipo: 'plasma' });
    } else if (nave.tormenta > 0) {
        for (let a = -1; a <= 1; a++) balas.push({ x: x + a * 14, y, vx: a * 2.2, vy: -11, tipo: 'tormenta' });
    } else if (nave.onda > 0) {
        balas.push({ x, y, vx: 0, vy: -9, tipo: 'onda' });
    } else if (nave.misil > 0) {
        balas.push({ x, y, vx: 0, vy: -11, tipo: 'laser' });
        balas.push({ x: x - 18, y: y + 8, vx: -1, vy: -9, tipo: 'misil' });
        balas.push({ x: x + 18, y: y + 8, vx: 1, vy: -9, tipo: 'misil' });
    } else if (nave.laser > 0) {
        balas.push({ x, y, vx: 0, vy: -14, tipo: 'laser' });
    } else if (nave.triple > 0 || mejoras.naveActiva === 2) {
        balas.push({ x, y, vx: 0, vy: -10, tipo: 'normal' });
        balas.push({ x: x - 14, y: y + 6, vx: -1.6, vy: -9.5, tipo: 'normal' });
        balas.push({ x: x + 14, y: y + 6, vx: 1.6, vy: -9.5, tipo: 'normal' });
    } else if (mejoras.naveActiva === 1) {
        balas.push({ x: x - 10, y, vx: 0, vy: -10.5, tipo: 'normal' });
        balas.push({ x: x + 10, y, vx: 0, vy: -10.5, tipo: 'normal' });
    } else {
        balas.push({ x, y, vx: 0, vy: -10, tipo: 'normal' });
    }
}

function actualizarCombate() {
    const vel = mejoras.naveActiva === 1 ? 11 : (mejoras.naveActiva === 2 ? 10 : 9.5);
    if (teclas.izq) nave.x -= vel;
    if (teclas.der) nave.x += vel;
    if (teclas.arr) nave.y -= vel;
    if (teclas.abj) nave.y += vel;
    nave.x = Math.max(25, Math.min(c.width - 25, nave.x));
    nave.y = Math.max(50, Math.min(c.height - 45, nave.y));

    if (teclas.esp || disparandoBoton || disparandoMouse) dispararJugador(false);

    const tasaAparicion = Math.max(18, 46 - nivel * 2);
    if (!jefe && f % tasaAparicion === 0) {
        const esDuro = Math.random() < Math.min(0.65, 0.2 + nivel * 0.04);
        malos.push({
            x: Math.random() * (c.width - 60) + 30,
            y: -25,
            v: Math.min(6.2, 2.2 + nivel * 0.18 + Math.random() * 1.2),
            duro: esDuro,
            hp: esDuro ? (2 + Math.floor(nivel / 4)) : 1
        });
    }

    if (!jefe && f % 480 === 0) {
        comodines.push({ x: Math.random() * (c.width - 80) + 40, y: -30, v: 2.2, hp: 3 });
        mostrarAviso(t('suministros'), '#ffcc00');
    }

    if (!jefe && pts >= proxJefe) {
        const hpJefe = 35 + nivel * 18;
        jefe = { x: c.width / 2, y: -70, vx: Math.min(4.5, 1.8 + nivel * 0.15), hp: hpJefe, maxHp: hpJefe };
        vibrarMadre();
        tocarSonido('alarmaJefe', sonido);
        mostrarAviso(t('naveMadre'), '#ff0055');
    }

    ['triple', 'laser', 'misil', 'onda', 'tormenta', 'plasma', 'foton', 'vortice', 'supernova'].forEach(k => {
        if (nave[k] > 0) nave[k]--;
    });
    if (nave.invulnerable > 0) nave.invulnerable--;

    if (nave.invulnerable === 0 || f % 4 < 2) dibujarJugador(ctx, nave.x, nave.y, mejoras.naveActiva);

    if (nave.escudo) {
        ctx.save(); ctx.strokeStyle = '#00f3ff'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(nave.x, nave.y, 34, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    }

    const coloresBala = { laser: '#d500f9', misil: '#ff6600', onda: '#ff00aa', tormenta: '#ff3366', plasma: '#00ffcc', foton: '#ffff00', vortice: '#9d00ff', supernova: '#ff2200', normal: '#00f3ff' };
    for (let i = balas.length - 1; i >= 0; i--) {
        const b = balas[i];
        b.x += b.vx || 0; b.y += b.vy;
        ctx.save();
        ctx.fillStyle = coloresBala[b.tipo] || '#00f3ff';
        ctx.shadowBlur = 10; ctx.shadowColor = ctx.fillStyle;
        if (b.tipo === 'onda' || b.tipo === 'vortice') {
            ctx.beginPath(); ctx.arc(b.x, b.y, 12, 0, Math.PI * 2); ctx.fill();
        } else {
            ctx.fillRect(b.x - 2.5, b.y - 10, 5, 16);
        }
        ctx.restore();
        if (b.y < -30 || b.x < -30 || b.x > c.width + 30) balas.splice(i, 1);
    }
}