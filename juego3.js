const nave = {
    x: c.width / 2, y: c.height - 90,
    triple: 0, laser: 0, misil: 0, onda: 0, tormenta: 0,
    plasma: 0, foton: 0, vortice: 0, supernova: 0,
    escudo: false, invulnerable: 0, imanDisponible: false, imanActivo: false
};

let balas = [], balasJefe = [], malos = [], comodines = [], premios = [], chispas = [], textos = [], ondas = [], jefe = null, proxJefe = 600;
const cols = ['#ffffff', '#ffcc00', '#ff00aa', '#9d00ff'];
let estrellas = Array.from({ length: 65 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, v: Math.random() * 2.5 + 0.5, s: Math.random() * 2 + 1, col: cols[Math.floor(Math.random() * 4)] }));

const teclas = {};
window.addEventListener('keydown', e => { teclas[e.code] = true; if (e.code === 'KeyP') togglePausa(); if (e.code === 'KeyM') activarImanPartida(); });
window.addEventListener('keyup', e => teclas[e.code] = false);
function moverLibre(cx, cy) { if (estado !== 'jugando') return; const r = c.getBoundingClientRect(); nave.x = Math.max(25, Math.min(c.width - 25, cx - r.left)); nave.y = Math.max(60, Math.min(c.height - 30, cy - r.top)); }
c.addEventListener('mousemove', e => moverLibre(e.clientX, e.clientY));
c.addEventListener('touchmove', e => { e.preventDefault(); moverLibre(e.touches[0].clientX, e.touches[0].clientY - 35); }, { passive: false });

function explotar(x, y, color, cant = 12) { for (let i = 0; i < cant; i++) chispas.push({ x, y, vx: (Math.random() - 0.5) * 9, vy: (Math.random() - 0.5) * 9, vida: 26, color }); }
function crearTexto(x, y, txt, color) { textos.push({ x, y, txt, color, vida: 35 }); }

function recibirImpacto() {
    if (nave.invulnerable > 0) return;
    temblor = 10;
    if (nave.escudo) {
        nave.escudo = false; nave.invulnerable = 60;
        tocarSonido('boom', sonido); explotar(nave.x, nave.y, '#ffcc00', 18);
        crearTexto(nave.x, nave.y - 20, t('escudoRoto'), '#ffcc00');
        return;
    }
    vibrar(220);
    vidas--; nave.imanActivo = false; actualizarVidasUI(); guardarProgresoPartida();
    tocarSonido('boom', sonido); explotar(nave.x, nave.y, '#ff3366', 25);
    if (vidas > 0) {
        nave.invulnerable = 110;
        mostrarAviso(`💔 ❤️ x${vidas}`, '#ffcc00');
    } else {
        estado = 'over';
        if (pts > rec) { rec = pts; localStorage.setItem('recEstelar', rec); }
        actualizarTienda();
        actualizarBotonAnuncioVida();
        document.getElementById('fpts').innerText = pts;
        const frecEl = document.getElementById('frec');
        if (frecEl) frecEl.innerText = rec;
        document.getElementById('over').style.display = 'block';
    }
}

function verAnuncioVida() {
    if (anunciosVidaRestantes <= 0) return;
    anunciosVidaRestantes--;
    vidas++;
    actualizarVidasUI();
    guardarProgresoPartida();
    tocarSonido('vidaExtra', sonido);
    malos = []; balasJefe = [];
    nave.x = c.width / 2; nave.y = c.height - 90;
    nave.invulnerable = 130; nave.triple = 350;
    document.getElementById('over').style.display = 'none';
    estado = 'jugando';
    mostrarAviso(`❤️ +1 (${anunciosVidaRestantes}/3)`, '#00ff88');
}

function continuarSiguienteNivel() {
    monedas += 100; actualizarTienda(); nivel++;
    document.getElementById('nvl').innerText = nivel;
    c.style.background = fondosNivel[(nivel - 1) % fondosNivel.length];
    guardarProgresoPartida();
    document.getElementById('nivelCompletado').style.display = 'none';
    estado = 'jugando';
}

function viajarNuevaGalaxia() {
    galaxia++; nivel++;
    document.getElementById('gal').innerText = galaxia;
    document.getElementById('nvl').innerText = nivel;
    c.style.background = fondosNivel[(nivel - 1) % fondosNivel.length];
    guardarProgresoPartida();
    document.getElementById('victoriaGalaxia').style.display = 'none';
    estado = 'jugando';
    mostrarAviso(`🌌 ${obtenerNombreGalaxia(galaxia).toUpperCase()}`, '#00f3ff');
}