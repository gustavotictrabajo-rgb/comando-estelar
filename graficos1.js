const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
let pasoMusica = 0, vocesCargadas = [];

function cargarVoces() { if ('speechSynthesis' in window) vocesCargadas = window.speechSynthesis.getVoices(); }
cargarVoces();
if ('speechSynthesis' in window) window.speechSynthesis.onvoiceschanged = cargarVoces;

function pitidoRadio(apertura = true) {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const t = audioCtx.currentTime, osc = audioCtx.createOscillator(), g = audioCtx.createGain();
    osc.type = 'sawtooth'; osc.frequency.setValueAtTime(apertura ? 980 : 1680, t); osc.frequency.exponentialRampToValueAtTime(apertura ? 1680 : 780, t + 0.08);
    g.gain.setValueAtTime(0.18, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
    osc.connect(g); g.connect(audioCtx.destination); osc.start(t); osc.stop(t + 0.11);
}

function hablarComandante(texto, sonido, alTerminar = null) {
    if (!sonido || !('speechSynthesis' in window)) { if (alTerminar) alTerminar(); return; }
    pitidoRadio(true);
    setTimeout(() => {
        window.speechSynthesis.cancel();
        if (vocesCargadas.length === 0) cargarVoces();
        const textoGrito = texto.toUpperCase().replace(/!/g, '! ').replace(/\s+/g, ' ').trim();
        const u = new SpeechSynthesisUtterance(textoGrito);
        const lang = t('voz'), prefix = lang.slice(0, 2).toLowerCase();
        const delIdioma = vocesCargadas.filter(v => v.lang.toLowerCase().startsWith(prefix));
        const esFem = v => /female|mujer|sabina|helena|laura|zira|maria|lucia|paloma|salome|dalia|elena|camila|sofia|francisca|denise|xiaoxiao|xiaoyi|amelie|elvira|isabela/i.test(v.name);
        const esMasc = v => /male|hombre|jorge|alvaro|carlos|alonso|tomas|diego|raul|pablo|miguel|guy|andrew|brian|david|antonio|henri|yunxi|yunjian|yunyang/i.test(v.name);
        const vozVaron = delIdioma.find(v => /natural|neural|online/i.test(v.name) && esMasc(v) && !esFem(v)) || delIdioma.find(v => esMasc(v) && !esFem(v)) || delIdioma.find(v => !esFem(v)) || delIdioma[0];
        if (vozVaron) { u.voice = vozVaron; u.lang = vozVaron.lang; } else { u.lang = lang; }
        u.rate = 1.18; u.pitch = 0.82; u.volume = 1.0;
        u.onend = () => { pitidoRadio(false); if (alTerminar) alTerminar(); };
        u.onerror = () => { if (alTerminar) alTerminar(); };
        window.speechSynthesis.speak(u);
    }, 150);
}

function tocarTriunfoCampeon(sonido) {
    if (!sonido) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const t = audioCtx.currentTime, durApl = 4.2, bufSize = audioCtx.sampleRate * durApl;
    const buf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate), data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * (0.6 + 0.4 * Math.sin(i * 0.0018) * Math.cos(i * 0.0041));
    const noise = audioCtx.createBufferSource(); noise.buffer = buf;
    const filtro = audioCtx.createBiquadFilter(); filtro.type = 'bandpass'; filtro.frequency.value = 1100; filtro.Q.value = 0.7;
    const gApl = audioCtx.createGain(); gApl.gain.setValueAtTime(0.01, t); gApl.gain.linearRampToValueAtTime(0.22, t + 0.4); gApl.gain.setValueAtTime(0.22, t + 3.0); gApl.gain.exponentialRampToValueAtTime(0.001, t + durApl);
    noise.connect(filtro); filtro.connect(gApl); gApl.connect(audioCtx.destination); noise.start(t);
    [[261.63, 0, 0.25], [329.63, 0.25, 0.25], [392, 0.5, 0.25], [523.25, 0.75, 0.55], [392, 1.35, 0.25], [523.25, 1.65, 0.9], [659.25, 1.65, 0.9], [783.99, 1.65, 0.9]].forEach(([freq, ini, dur]) => {
        const o = audioCtx.createOscillator(), g = audioCtx.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(freq, t + ini);
        g.gain.setValueAtTime(0.18, t + ini); g.gain.exponentialRampToValueAtTime(0.001, t + ini + dur);
        o.connect(g); g.connect(audioCtx.destination); o.start(t + ini); o.stop(t + ini + dur);
    });
}
function dibujarAvatar(ctx, id, w, h, anim = 0, sonriendo = false) {
    ctx.save(); ctx.clearRect(0, 0, w, h);
    const sc = w / 90, resp = Math.sin(anim * 0.08) * 1.4, cy = 44 + resp; ctx.scale(sc, sc);
    const bg = ctx.createRadialGradient(45, 32, 4, 45, 45, 52); bg.addColorStop(0, id === 0 ? '#99186e' : '#361585'); bg.addColorStop(0.6, '#14082b'); bg.addColorStop(1, '#05020d');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 90, 90);
    if (id === 0) {
        const gPelo = ctx.createRadialGradient(38, cy - 10, 4, 38, cy - 6, 26); gPelo.addColorStop(0, '#a62c21'); gPelo.addColorStop(1, '#290704'); ctx.fillStyle = gPelo;
        ctx.beginPath(); ctx.arc(38, cy - 12, 21, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(22, cy + 6, 9, 18, 0.25, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(54, cy + 6, 9, 18, -0.25, 0, Math.PI * 2); ctx.fill();
    }
    const gTraje = ctx.createLinearGradient(12, 48, 64, 90); gTraje.addColorStop(0, id === 0 ? '#ff4d88' : '#3399ff'); gTraje.addColorStop(0.5, id === 0 ? '#b8004c' : '#0044aa'); gTraje.addColorStop(1, '#120826');
    ctx.fillStyle = gTraje; ctx.beginPath(); ctx.roundRect(13, 51 + resp * 0.4, 50, 40, 14); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = '#ffcc00'; ctx.fillRect(25, 55 + resp * 0.4, 26, 7); ctx.fillStyle = '#00f3ff'; ctx.fillRect(28, 57 + resp * 0.4, 8, 3);
    const gPiel = ctx.createRadialGradient(34, cy - 16, 2, 38, cy - 12, 15); gPiel.addColorStop(0, '#ffe6d5'); gPiel.addColorStop(0.65, '#e8a87c'); gPiel.addColorStop(1, '#8c4e2a');
    ctx.fillStyle = gPiel; ctx.beginPath(); ctx.arc(38, cy - 12, 13.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = id === 0 ? '#6e1912' : '#1f1612'; ctx.beginPath(); ctx.arc(38, cy - 16, 14, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(33, cy - 12, 2, 0, Math.PI * 2); ctx.arc(43, cy - 12, 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(32.3, cy - 12.7, 0.8, 0, Math.PI * 2); ctx.arc(42.3, cy - 12.7, 0.8, 0, Math.PI * 2); ctx.fill();
    if (sonriendo) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(38, cy - 8, 5, 0.1, Math.PI - 0.1); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#802b15'; ctx.lineWidth = 1.2; ctx.stroke(); }
    else { ctx.strokeStyle = '#803920'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(38, cy - 8, 3.8, 0.2, Math.PI - 0.2); ctx.stroke(); }
    const hx = 66, hy = 65 - resp * 0.5, gCasco = ctx.createRadialGradient(hx - 5, hy - 5, 2, hx, hy, 17); gCasco.addColorStop(0, '#a3b8d9'); gCasco.addColorStop(0.6, '#3b4a6b'); gCasco.addColorStop(1, '#111624');
    ctx.fillStyle = gCasco; ctx.beginPath(); ctx.arc(hx, hy, 16, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#ffcc00'; ctx.lineWidth = 2; ctx.stroke();
    const gVisor = ctx.createLinearGradient(hx - 8, hy - 9, hx + 10, hy + 9); gVisor.addColorStop(0, '#fff5b8'); gVisor.addColorStop(0.5, '#ff8800'); gVisor.addColorStop(1, '#662200');
    ctx.fillStyle = gVisor; ctx.beginPath(); ctx.arc(hx + 2, hy - 1, 11, -1.2, 1.2); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(hx + 1, hy - 2, 8, -0.9, -0.1); ctx.stroke();
    ctx.fillStyle = '#e8a87c'; ctx.beginPath(); ctx.arc(53, hy + 3, 5.2, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}

function sonidoRayoPotente() {
    const t = audioCtx.currentTime, oscSub = audioCtx.createOscillator(), gSub = audioCtx.createGain();
    oscSub.type = 'sawtooth'; oscSub.frequency.setValueAtTime(110, t); oscSub.frequency.exponentialRampToValueAtTime(34, t + 0.24);
    gSub.gain.setValueAtTime(0.26, t); gSub.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
    oscSub.connect(gSub); gSub.connect(audioCtx.destination); oscSub.start(t); oscSub.stop(t + 0.24);
    const oscZap = audioCtx.createOscillator(), gZap = audioCtx.createGain();
    oscZap.type = 'square'; oscZap.frequency.setValueAtTime(1450, t); oscZap.frequency.exponentialRampToValueAtTime(220, t + 0.16);
    gZap.gain.setValueAtTime(0.14, t); gZap.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    oscZap.connect(gZap); gZap.connect(audioCtx.destination); oscZap.start(t); oscZap.stop(t + 0.16);
}

function tocarSonido(tipo, sonido, nivel = 1, hayJefe = false, galaxia = 1) {
    if (!sonido) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const t = audioCtx.currentTime;
    if (tipo === 'musica') {
        const idx = pasoMusica++, baseFreq = 65.4 + ((galaxia * 7) % 35), intervalos = [1, 1.125, 1.25, 1.333, 1.5, 1.667, 1.875, 2], patron = (idx * (galaxia + 2) + nivel) % intervalos.length;
        const notaB = hayJefe ? (idx % 2 === 0 ? 58.27 : 61.74) : baseFreq * intervalos[patron], notaL = hayJefe ? (220 + (idx % 5) * 28) : baseFreq * 2 * intervalos[(patron + galaxia) % intervalos.length];
        const oscB = audioCtx.createOscillator(), gainB = audioCtx.createGain(); oscB.type = galaxia % 3 === 0 ? 'triangle' : 'sawtooth'; oscB.frequency.setValueAtTime(notaB, t);
        gainB.gain.setValueAtTime(0.08, t); gainB.gain.exponentialRampToValueAtTime(0.001, t + 0.19); oscB.connect(gainB); gainB.connect(audioCtx.destination); oscB.start(t); oscB.stop(t + 0.19);
        const oscL = audioCtx.createOscillator(), gainL = audioCtx.createGain(); oscL.type = hayJefe ? 'square' : (galaxia % 2 === 0 ? 'sine' : 'triangle'); oscL.frequency.setValueAtTime(notaL, t);
        gainL.gain.setValueAtTime(0.055, t); gainL.gain.exponentialRampToValueAtTime(0.001, t + 0.17); oscL.connect(gainL); gainL.connect(audioCtx.destination); oscL.start(t); oscL.stop(t + 0.17); return;
    }
    if (tipo === 'alarmaMensaje') {
        [0, 0.34, 0.68].forEach(d => { const oscA = audioCtx.createOscillator(), gA = audioCtx.createGain(); oscA.type = 'sawtooth'; oscA.frequency.setValueAtTime(840, t + d); oscA.frequency.setValueAtTime(1480, t + d + 0.12); gA.gain.setValueAtTime(0.25, t + d); gA.gain.exponentialRampToValueAtTime(0.001, t + d + 0.28); oscA.connect(gA); gA.connect(audioCtx.destination); oscA.start(t + d); oscA.stop(t + d + 0.28); }); return;
    }
    if (tipo === 'boomJefe') {
        [0, 0.18, 0.36].forEach(d => { const o = audioCtx.createOscillator(), g = audioCtx.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(120 - d * 100, t + d); o.frequency.exponentialRampToValueAtTime(18, t + d + 0.45); g.gain.setValueAtTime(0.32, t + d); g.gain.exponentialRampToValueAtTime(0.001, t + d + 0.45); o.connect(g); g.connect(audioCtx.destination); o.start(t + d); o.stop(t + d + 0.45); }); return;
    }
    if (tipo === 'laser') { sonidoRayoPotente(); return; }
    const osc = audioCtx.createOscillator(), gain = audioCtx.createGain(); osc.connect(gain); gain.connect(audioCtx.destination);
    const armasSonido = { tiro: ['triangle', 760, 190, 0.08, 0.05], triple: ['sawtooth', 960, 240, 0.09, 0.06], misil: ['sawtooth', 260, 1180, 0.18, 0.09], onda: ['sine', 210, 42, 0.26, 0.18], tormenta: ['square', 1350, 290, 0.07, 0.065], plasma: ['sine', 520, 1650, 0.13, 0.09], foton: ['triangle', 1750, 380, 0.09, 0.08], vortice: ['sawtooth', 140, 860, 0.22, 0.11], supernova: ['square', 380, 48, 0.28, 0.16], boom: ['sawtooth', 145, 22, 0.3, 0.2], power: ['sine', 460, 1120, 0.18, 0.12], moneda: ['sine', 880, 1340, 0.16, 0.12] };
    if (armasSonido[tipo]) { const [forma, f1, f2, dur, vol] = armasSonido[tipo]; osc.type = forma; osc.frequency.setValueAtTime(f1, t); osc.frequency.exponentialRampToValueAtTime(f2, t + dur); gain.gain.setValueAtTime(vol, t); gain.gain.exponentialRampToValueAtTime(0.001, t + dur); osc.start(t); osc.stop(t + dur); }
    else if (tipo === 'vidaExtra') { osc.type = 'sine'; osc.frequency.setValueAtTime(523.2, t); osc.frequency.setValueAtTime(659.2, t + 0.1); osc.frequency.setValueAtTime(1046.5, t + 0.2); gain.gain.setValueAtTime(0.18, t); gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45); osc.start(t); osc.stop(t + 0.45); }
}