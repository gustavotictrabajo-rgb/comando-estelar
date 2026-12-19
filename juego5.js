const listaGalaxias = [
    "Vía Láctea", "Andrómeda (M31)", "Galaxia del Triángulo (M33)", "Gran Nube de Magallanes",
    "Pequeña Nube de Magallanes", "Galaxia del Remolino (M51)", "Galaxia del Sombrero (M104)",
    "Galaxia del Cigarro (M82)", "Galaxia de Bode (M81)", "M87 (Virgo A)", "Centaurus A (NGC 5128)",
    "Galaxia del Ojo Negro (M64)", "Galaxia del Girasol (M63)", "Galaxia Rueda de Carro",
    "Galaxias de las Antenas", "Galaxia del Escultor (NGC 253)", "Galaxia de la Aguja",
    "Objeto de Hoag", "Galaxia del Cóndor", "Cosmos Redshift 7", "Galaxia de Barnard (NGC 6822)",
    "Galaxia de Leo I", "Galaxia del Fénix", "Galaxia de los Ratones (NGC 4676)",
    "Galaxia del Molinete Austral (M83)", "Galaxia de la Ballena (NGC 4631)",
    "Galaxia del Renacuajo (UGC 10214)", "Galaxia del Calamar Gigante",
    "Galaxia Ojo de Cocodrilo (M94)", "GN-z11"
];

function obtenerNombreGalaxia(num) { return listaGalaxias[(num - 1) % listaGalaxias.length]; }

function refrescarCartelGalaxia() {
    const nomP = perfil ? perfil.nombre : t('jugadorDef'), r = obtenerRangoMilitar();
    document.getElementById('textoGalaxia').innerHTML = t('msgGalaxia').replace('{r}', r).replace('{p}', nomP).replace('{g}', obtenerNombreGalaxia(galaxia)).replace('{g2}', obtenerNombreGalaxia(galaxia + 1));
}

function refrescarCartelNivel() {
    const nomP = perfil ? perfil.nombre : t('jugadorDef'), r = obtenerRangoMilitar();
    document.getElementById('tituloNivelVencido').innerText = t('nivelVencido').replace('{n}', nivel);
    document.getElementById('textoNivel').innerHTML = t('msgNivel').replace('{r}', r).replace('{p}', nomP).replace('{n}', nivel).replace('{g}', obtenerNombreGalaxia(galaxia)).replace('{n2}', nivel + 1);
}

function explosionGiganteJefe(jx, jy) {
    temblor = 38; vibrarMadre(); tocarSonido('boomJefe', sonido);
    const coloresExp = ['#ffffff', '#ffcc00', '#ff0055', '#00f3ff', '#ff6600'];
    for (let k = 0; k < 5; k++) {
        setTimeout(() => {
            const ox = jx + (Math.random() - 0.5) * 140, oy = jy + (Math.random() - 0.5) * 70;
            explotar(ox, oy, coloresExp[k % coloresExp.length], 35);
            ondas.push({ x: ox, y: oy, r: 8 + k * 6, vida: 36 });
        }, k * 150);
    }
}

function actualizarJefesYComodines() {
    if (jefe) {
        if (jefe.y < 110) jefe.y += 1.5; else { jefe.x += jefe.vx; if (jefe.x < 105 || jefe.x > c.width - 105) jefe.vx *= -1; }
        dibujarJefe(ctx, jefe, f);
        ctx.fillStyle = '#222'; ctx.fillRect(jefe.x - 75, jefe.y - 52, 150, 9); ctx.fillStyle = '#ff0055'; ctx.fillRect(jefe.x - 75, jefe.y - 52, 150 * Math.max(0, jefe.hp / jefe.maxHp), 9);

        const cadenciaJefe = Math.max(36, 66 - Math.min(28, nivel * 2));
        const velBalaJefe = Math.min(8.2, 4.6 + nivel * 0.18);
        if (f % cadenciaJefe === 0 && jefe.y >= 105) {
            [-75, -42, 42, 75].forEach(dx => balasJefe.push({ x: jefe.x + dx, y: jefe.y + 38, vx: 0, vy: velBalaJefe }));
            if (nivel >= 3) { balasJefe.push({ x: jefe.x - 20, y: jefe.y + 45, vx: -1.6, vy: velBalaJefe * 0.92 }); balasJefe.push({ x: jefe.x + 20, y: jefe.y + 45, vx: 1.6, vy: velBalaJefe * 0.92 }); }
        }
        if (Math.abs(nave.x - jefe.x) < 95 && Math.abs(nave.y - jefe.y) < 50) recibirImpacto();
        for (let j = balas.length - 1; j >= 0; j--) {
            if (Math.abs(balas[j].x - jefe.x) < 95 && Math.abs(balas[j].y - jefe.y) < 42) {
                const dano = (balas[j].tipo === 'onda' || balas[j].tipo === 'vortice' || balas[j].tipo === 'supernova') ? 3 : 1;
                jefe.hp -= dano; balas.splice(j, 1); explotar(jefe.x + (Math.random() - 0.5) * 90, jefe.y + 20, '#ffcc00', 5);
            }
        }
        if (jefe && jefe.hp <= 0) {
            const jx = jefe.x, jy = jefe.y, nomP = perfil ? perfil.nombre : t('jugadorDef'), r = obtenerRangoMilitar();
            explosionGiganteJefe(jx, jy);
            pts += 250; proxJefe = pts + Math.min(4500, 600 + (nivel * 140)); document.getElementById('pts').innerText = pts;
            jefe = null; balasJefe = [];
            setTimeout(() => {
                if (nivel >= 150) {
                    estado = 'universo';
                    if (pts > rec) { rec = pts; localStorage.setItem('recEstelar', rec); }
                    localStorage.removeItem('partidaGuardadaEstelar');
                    document.getElementById('textoUniverso').innerHTML = t('universoMsg').replace('{r}', r).replace('{p}', nomP).replace('{pts}', pts);
                    document.getElementById('universoLiberado').style.display = 'block';
                    tocarTriunfoCampeon(sonido);
                    hablarComandante(t('vozGalaxia').replace('{r}', r).replace('{p}', nomP), sonido);
                } else if (nivel % 5 === 0) {
                    estado = 'victoria'; refrescarCartelGalaxia();
                    document.getElementById('victoriaGalaxia').style.display = 'block';
                    hablarComandante(t('vozGalaxia').replace('{r}', r).replace('{p}', nomP), sonido, () => tocarSonido('alarmaMensaje', sonido));
                } else {
                    tocarSonido('vidaExtra', sonido); estado = 'nivelCompletado';
                    document.getElementById('btnBonusNivel').style.display = 'block';
                    refrescarCartelNivel(); document.getElementById('nivelCompletado').style.display = 'block';
                }
            }, 950);
            premios.push({ x: jx, y: jy, tipo: 'triple' });
        }
    }

    for (let i = comodines.length - 1; i >= 0; i--) {
        const cm = comodines[i]; cm.y += cm.v; dibujarNaveComodin(ctx, cm.x, cm.y, f);
        for (let j = balas.length - 1; j >= 0; j--) { if (Math.hypot(balas[j].x - cm.x, balas[j].y - cm.y) < 28) { balas.splice(j, 1); cm.hp--; explotar(cm.x, cm.y, '#ffcc00', 4); break; } }
        if (cm.hp <= 0) {
            tocarSonido('power', sonido); explotar(cm.x, cm.y, '#ffcc00', 22);
            const armas = ['triple', 'escudo'];
            if (galaxia >= 2) armas.push('laser'); if (galaxia >= 3) armas.push('misil'); if (galaxia >= 4) armas.push('onda');
            if (galaxia >= 5) armas.push('tormenta'); if (galaxia >= 6) armas.push('plasma'); if (galaxia >= 7) armas.push('foton');
            if (galaxia >= 8) armas.push('vortice'); if (galaxia >= 9) armas.push('supernova');
            premios.push({ x: cm.x, y: cm.y, tipo: armas[Math.floor(Math.random() * armas.length)] });
            comodines.splice(i, 1);
        } else if (cm.y > c.height + 30) comodines.splice(i, 1);
    }
}