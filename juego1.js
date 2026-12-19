const c = document.getElementById('juego'), ctx = c.getContext('2d');
function ajustar() { c.width = Math.min(window.innerWidth, 480); c.height = window.innerHeight; }
window.addEventListener('resize', ajustar); ajustar();

let estado = 'perfil', f = 0, pts = 0, nivel = 1, galaxia = 1, vidas = 2, sonido = true, temblor = 0;
let anunciosVidaRestantes = 3;
let rec = parseInt(localStorage.getItem('recEstelar')) || 0;
let monedas = parseInt(localStorage.getItem('monEstelar')) || 0;
let mejoras = JSON.parse(localStorage.getItem('mejEstelar')) || { cad: 1, imanListo: false, esc: false, naveMax: 0, naveActiva: 0 };
if (mejoras.naveMax === undefined) { mejoras.naveMax = mejoras.nave ? 1 : 0; mejoras.naveActiva = mejoras.nave ? 1 : 0; }
let mision = JSON.parse(localStorage.getItem('misionEstelar')) || { meta: 15, prog: 0 };
let perfil = JSON.parse(localStorage.getItem('perfilEstelar')) || null;
let avatarSeleccionado = perfil ? perfil.avatar : 1;

const estrellas = Array.from({ length: 70 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, v: Math.random() * 1.5 + 0.5, s: Math.random() * 2 + 0.5, col: ['#fff', '#aaf', '#ffd'][Math.floor(Math.random() * 3)] }));
let balas = [], balasJefe = [], malos = [], comodines = [], premios = [], chispas = [], textos = [], ondas = [], jefe = null, proxJefe = 600;
const nave = { x: c.width / 2, y: c.height - 90, invulnerable: 0, escudo: false, imanDisponible: false, imanActivo: false, triple: 0, laser: 0, misil: 0, onda: 0, tormenta: 0, plasma: 0, foton: 0, vortice: 0, supernova: 0 };
const teclas = { izq: false, der: false, arr: false, abj: false, esp: false };
let disparandoBoton = false, disparandoMouse = false;

window.addEventListener('keydown', e => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') teclas.izq = true;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') teclas.der = true;
    if (e.code === 'ArrowUp' || e.code === 'KeyW') teclas.arr = true;
    if (e.code === 'ArrowDown' || e.code === 'KeyS') teclas.abj = true;
    if (e.code === 'Space') { e.preventDefault(); if (!teclas.esp && typeof dispararJugador === 'function') dispararJugador(true); teclas.esp = true; }
    if (e.code === 'KeyP' || e.code === 'Escape') togglePausa();
});
window.addEventListener('keyup', e => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') teclas.izq = false;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') teclas.der = false;
    if (e.code === 'ArrowUp' || e.code === 'KeyW') teclas.arr = false;
    if (e.code === 'ArrowDown' || e.code === 'KeyS') teclas.abj = false;
    if (e.code === 'Space') teclas.esp = false;
});

c.addEventListener('mousemove', e => {
    if (estado === 'jugando') {
        const rect = c.getBoundingClientRect();
        nave.x = Math.max(25, Math.min(c.width - 25, e.clientX - rect.left));
        nave.y = Math.max(50, Math.min(c.height - 45, e.clientY - rect.top));
    }
});
c.addEventListener('mousedown', e => {
    if (estado === 'jugando' && e.button === 2) {
        disparandoMouse = true;
        if (typeof dispararJugador === 'function') dispararJugador(true);
    }
});
window.addEventListener('mouseup', e => {
    if (e.button === 2) disparandoMouse = false;
    disparandoBoton = false;
    if (btnDisp) btnDisp.classList.remove('presionado');
});
c.addEventListener('contextmenu', e => e.preventDefault());

function esZonaBotonDisparo(t) {
    return (t.clientX < 115 && t.clientY > window.innerHeight - 115);
}

let dedoMovId = null;
c.addEventListener('touchstart', e => {
    if (estado !== 'jugando') return;
    for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        if (esZonaBotonDisparo(t)) continue;
        if (dedoMovId === null) {
            dedoMovId = t.identifier;
            moverToque(t);
            break;
        }
    }
}, { passive: false });

c.addEventListener('touchmove', e => {
    if (estado === 'jugando' && dedoMovId !== null) {
        for (let i = 0; i < e.touches.length; i++) {
            const t = e.touches[i];
            if (t.identifier === dedoMovId) {
                e.preventDefault();
                if (!esZonaBotonDisparo(t)) moverToque(t);
                break;
            }
        }
    }
}, { passive: false });

c.addEventListener('touchend', e => {
    for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === dedoMovId) { dedoMovId = null; break; }
    }
});

function moverToque(t) {
    const rect = c.getBoundingClientRect();
    const destX = Math.max(25, Math.min(c.width - 25, t.clientX - rect.left));
    const destY = Math.max(50, Math.min(c.height - 45, t.clientY - rect.top - 40));
    nave.x += (destX - nave.x) * 0.25;
    nave.y += (destY - nave.y) * 0.25;
}

const btnDisp = document.getElementById('btnDisparoMovil');
if (btnDisp) {
    btnDisp.addEventListener('touchstart', e => {
        e.preventDefault(); e.stopPropagation();
        disparandoBoton = true; btnDisp.classList.add('presionado');
        if (typeof dispararJugador === 'function') dispararJugador(true);
    }, { passive: false });
    btnDisp.addEventListener('touchend', e => {
        e.preventDefault(); e.stopPropagation();
        disparandoBoton = false; btnDisp.classList.remove('presionado');
    }, { passive: false });
}

function salirDelJuego() {
    if (typeof guardarProgresoPartida === 'function') guardarProgresoPartida();
    window.close();
    setTimeout(() => {
        if (navigator.app && navigator.app.exitApp) navigator.app.exitApp();
        else history.back();
    }, 150);
}

function seleccionarAvatar(id) { avatarSeleccionado = id; document.getElementById('card_1').classList.toggle('activo', id === 1); document.getElementById('card_0').classList.toggle('activo', id === 0); }
function confirmarPerfil() { const nom = document.getElementById('inputNombre').value.trim() || t('jugadorDef'); perfil = { avatar: avatarSeleccionado, nombre: nom }; localStorage.setItem('perfilEstelar', JSON.stringify(perfil)); mostrarHangar(); }
function cambiarPiloto() { document.getElementById('inicio').style.display = 'none'; document.getElementById('perfilPanel').style.display = 'block'; estado = 'perfil'; }
function mostrarHangar() {
    document.getElementById('perfilPanel').style.display = 'none'; document.getElementById('universoLiberado').style.display = 'none';
    document.getElementById('inicio').style.display = 'block'; document.getElementById('nombrePilotoUI').innerText = perfil.nombre;
    if (btnDisp) btnDisp.style.display = 'none';
    const guardada = JSON.parse(localStorage.getItem('partidaGuardadaEstelar'));
    document.getElementById('btnContinuarGuardado').style.display = (guardada && guardada.vidas > 0) ? 'block' : 'none';
    estado = 'inicio'; actualizarTienda();
}
function guardarProgresoPartida() { if (vidas > 0) localStorage.setItem('partidaGuardadaEstelar', JSON.stringify({ pts, nivel, galaxia, vidas, proxJefe, anunciosVidaRestantes })); }
if (perfil) { mostrarHangar(); }