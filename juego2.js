const FIREBASE_DB_URL = 'https://' + 'comando-estelar-6c10d-default-rtdb' + '.firebaseio.com';

const fondosNivel = [
    'radial-gradient(circle at 50% 30%, #1a0b36 0%, #070b1e 60%, #020206 100%)',
    'radial-gradient(circle at 50% 30%, #2d0b38 0%, #12041c 60%, #050108 100%)',
    'radial-gradient(circle at 50% 30%, #360b1c 0%, #14040a 60%, #050102 100%)',
    'radial-gradient(circle at 50% 30%, #2b2406 0%, #120e02 60%, #050401 100%)',
    'radial-gradient(circle at 50% 30%, #0b361a 0%, #04170b 60%, #010502 100%)'
];

let vibracionActiva = localStorage.getItem('vibEstelar') !== 'false';
function vibrar(patron) { if (vibracionActiva && navigator.vibrate) navigator.vibrate(patron); }
function vibrarMadre() { vibrar([200, 100, 350]); }
function toggleVibracion() {
    vibracionActiva = !vibracionActiva;
    localStorage.setItem('vibEstelar', vibracionActiva);
    const btn = document.getElementById('btnVibracion');
    if (btn) btn.innerText = vibracionActiva ? '📳' : '📴';
    if (vibracionActiva) vibrar(60);
}

function actualizarVidasUI() { document.getElementById('vidasTxt').innerText = vidas > 0 ? '❤️'.repeat(Math.min(vidas, 5)) + (vidas > 5 ? ` +${vidas - 5}` : '') : '0'; }
function mostrarAviso(texto, color = '#00ff88') { const el = document.getElementById('alertaJefe'); el.innerText = texto; el.style.color = color; el.style.textShadow = `0 0 15px ${color}`; el.style.display = 'block'; setTimeout(() => { el.style.display = 'none'; }, 3000); }
function togglePantallaCompleta() { if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {}); else document.exitFullscreen().catch(() => {}); }

function pintarListaRanking(tabla) {
    const cont = document.getElementById('listaRanking');
    if (!cont) return;
    if (!tabla || tabla.length === 0) {
        cont.innerHTML = `<div style="text-align:center; color:#889;">${t('sinRecords')}</div>`;
        return;
    }
    const medallas = ['🥇', '🥈', '🥉', '4.', '5.', '6.', '7.', '8.', '9.', '10.'];
    cont.innerHTML = tabla.slice(0, 10).map((item, i) =>
        `<div style="display:flex; justify-content:space-between; border-bottom:1px solid rgba(255,255,255,0.06); padding:2px 0;">
            <span>${medallas[i] || (i + 1) + '.'} <b>${item.nombre}</b> <span style="color:#889; font-size:10px;">[${item.lang || 'ES'} · G${item.gal || 1}]</span></span>
            <span style="color:#00ff88; font-weight:bold;">${item.pts} PTS</span>
        </div>`
    ).join('');
}

async function registrarPuntajeTabla(puntosPartida) {
    if (!puntosPartida || puntosPartida <= 0) return;
    const nom = (perfil && perfil.nombre ? perfil.nombre : t('jugadorDef')).trim().slice(0, 16);
    const bandera = (typeof idiomaActual !== 'undefined' ? idiomaActual : 'es').toUpperCase();
    const nuevoRegistro = { nombre: nom, pts: puntosPartida, gal: galaxia, lang: bandera, fecha: Date.now() };

    const tablaLocal = JSON.parse(localStorage.getItem('rankingEstelar')) || [];
    tablaLocal.push(nuevoRegistro);
    tablaLocal.sort((a, b) => b.pts - a.pts);
    localStorage.setItem('rankingEstelar', JSON.stringify(tablaLocal.slice(0, 10)));

    try {
        await fetch(`${FIREBASE_DB_URL}/ranking.json`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(nuevoRegistro)
        });
        renderizarTablaRanking();
    } catch (e) {
        pintarListaRanking(tablaLocal);
    }
}

async function renderizarTablaRanking() {
    const tablaLocal = JSON.parse(localStorage.getItem('rankingEstelar')) || [];
    pintarListaRanking(tablaLocal);
    try {
        const res = await fetch(`${FIREBASE_DB_URL}/ranking.json`);
        if (!res.ok) return;
        const data = await res.json();
        if (!data) return;
        const listaGlobal = Object.values(data).filter(x => x && typeof x.pts === 'number');
        listaGlobal.sort((a, b) => b.pts - a.pts);
        const top10 = listaGlobal.slice(0, 10);
        if (top10.length > 0) {
            localStorage.setItem('rankingEstelar', JSON.stringify(top10));
            pintarListaRanking(top10);
        }
    } catch (e) {}
}
function actualizarBotonAnuncioVida() {
    const btn = document.getElementById('btnAnuncioVida');
    if (!btn) return;
    if (anunciosVidaRestantes > 0) {
        btn.disabled = false;
        btn.innerText = t('anuncioVida').replace('{r}', anunciosVidaRestantes);
    } else {
        btn.disabled = true;
        btn.innerText = t('sinAnuncios');
    }
}

function reclamarCofreDiario() {
    const hoy = new Date().toDateString();
    if (localStorage.getItem('cofreDiarioEstelar') === hoy) return;
    localStorage.setItem('cofreDiarioEstelar', hoy);
    monedas += 200;
    tocarSonido('vidaExtra', sonido);
    actualizarTienda();
}

function anuncioArmaInicial() {
    if (mejoras.tripleInicio) return;
    mejoras.tripleInicio = true;
    tocarSonido('power', sonido);
    actualizarTienda();
}

const nombresNaves = ['Caza Estelar', 'Interceptor Fénix', 'Titán Galáctico'];
function actualizarTienda() {
    document.getElementById('mon').innerText = monedas; document.getElementById('rec').innerText = rec;
    const rangoEl = document.getElementById('rangoPilotoUI');
    if (rangoEl && typeof obtenerRangoMilitar === 'function') rangoEl.innerText = obtenerRangoMilitar();
    const btnVib = document.getElementById('btnVibracion');
    if (btnVib) btnVib.innerText = vibracionActiva ? '📳' : '📴';

    renderizarTablaRanking();

    const btnCofre = document.getElementById('btnCofreDiario');
    if (btnCofre) {
        const hoy = new Date().toDateString();
        const reclamado = localStorage.getItem('cofreDiarioEstelar') === hoy;
        btnCofre.disabled = reclamado;
        btnCofre.innerText = reclamado ? t('cofreListo') : t('cofreDiario');
    }

    const btnArma = document.getElementById('btnVideoArma');
    if (btnArma) {
        btnArma.disabled = !!mejoras.tripleInicio;
        btnArma.innerText = mejoras.tripleInicio ? t('armaLista') : t('videoArma');
    }

    document.getElementById('misionTexto').innerText = t('misionMeta').replace('{m}', mision.meta);
    document.getElementById('misionProg').innerText = `${mision.prog}/${mision.meta}`;
    document.getElementById('nombreNave').innerText = nombresNaves[mejoras.naveActiva];
    const guardada = JSON.parse(localStorage.getItem('partidaGuardadaEstelar'));
    const btnCont = document.getElementById('btnContinuarGuardado');
    if (btnCont && guardada && guardada.vidas > 0) {
        btnCont.innerText = t('continuarGuardada').replace('{g}', guardada.galaxia).replace('{n}', guardada.nivel).replace('{p}', guardada.pts);
    }
    const bNave = document.getElementById('btnNave');
    if (mejoras.naveMax === 0) { bNave.innerText = 'FÉNIX 🪙1000'; bNave.disabled = monedas < 1000; }
    else if (mejoras.naveMax === 1) { bNave.innerText = 'TITÁN 🪙2500'; bNave.disabled = monedas < 2500; }
    else { bNave.innerText = '🔄'; bNave.disabled = false; }

    document.getElementById('lvlCad').innerText = mejoras.cad;
    const cCad = mejoras.cad * 200, bCad = document.getElementById('btnCad'), bIman = document.getElementById('btnIman'), bEsc = document.getElementById('btnEsc');
    bCad.innerText = mejoras.cad >= 5 ? 'MAX' : `🪙 ${cCad}`; bCad.disabled = mejoras.cad >= 5 || monedas < cCad;
    bIman.innerText = mejoras.imanListo ? '✅' : '🪙 300'; bIman.disabled = mejoras.imanListo || monedas < 300;
    bEsc.innerText = mejoras.esc ? '✅' : '🪙 300'; bEsc.disabled = mejoras.esc || monedas < 300;
    localStorage.setItem('mejEstelar', JSON.stringify(mejoras)); localStorage.setItem('monEstelar', monedas); localStorage.setItem('misionEstelar', JSON.stringify(mision));
}

function accionNave() {
    if (mejoras.naveMax === 0 && monedas >= 1000) { monedas -= 1000; mejoras.naveMax = 1; mejoras.naveActiva = 1; tocarSonido('vidaExtra', sonido); }
    else if (mejoras.naveMax === 1 && monedas >= 2500) { monedas -= 2500; mejoras.naveMax = 2; mejoras.naveActiva = 2; tocarSonido('vidaExtra', sonido); }
    else if (mejoras.naveMax >= 1) { mejoras.naveActiva = (mejoras.naveActiva + 1) % (mejoras.naveMax + 1); tocarSonido('power', sonido); }
    actualizarTienda();
}

function comprarMejora(tipo) {
    if (tipo === 'cad' && mejoras.cad < 5 && monedas >= mejoras.cad * 200) { monedas -= mejoras.cad * 200; mejoras.cad++; }
    else if (tipo === 'iman' && !mejoras.imanListo && monedas >= 300) { monedas -= 300; mejoras.imanListo = true; }
    else if (tipo === 'esc' && !mejoras.esc && monedas >= 300) { monedas -= 300; mejoras.esc = true; }
    tocarSonido('power', sonido); actualizarTienda();
}

function activarImanPartida() {
    if (nave.imanDisponible && estado === 'jugando') {
        nave.imanDisponible = false; nave.imanActivo = true;
        document.getElementById('btnImanActivo').style.display = 'none';
        tocarSonido('power', sonido); mostrarAviso(t('imanActivo'), '#ffcc00');
    }
}

function anuncioMonedas() { monedas += 250; tocarSonido('moneda', sonido); actualizarTienda(); }
function reclamarBonusNivel() {
    vidas++;
    actualizarVidasUI();
    nave.escudo = true;
    tocarSonido('vidaExtra', sonido);
    document.getElementById('btnBonusNivel').style.display = 'none';
    continuarSiguienteNivel();
    mostrarAviso('❤️ +1 VIDA & 🛡️ ESCUDO!', '#00ff88');
}
function volverHangar() { registrarPuntajeTabla(pts); document.getElementById('over').style.display = 'none'; mostrarHangar(); }
function salirAlHangar() { guardarProgresoPartida(); document.getElementById('pausaPanel').style.display = 'none'; mostrarHangar(); }
function toggleSonido() { sonido = !sonido; document.getElementById('btnSonido').innerText = sonido ? '🔊' : '🔇'; }
function togglePausa() {
    if (estado === 'jugando') { guardarProgresoPartida(); estado = 'pausa'; document.getElementById('pausaPanel').style.display = 'block'; document.getElementById('btnPausa').innerText = '▶️'; }
    else if (estado === 'pausa') { estado = 'jugando'; document.getElementById('pausaPanel').style.display = 'none'; document.getElementById('btnPausa').innerText = '⏸️'; }
}