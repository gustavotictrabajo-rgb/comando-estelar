function dibujarJugador(ctx, x, y, tipoNave = 0) {
    ctx.save(); ctx.translate(x, y);
    const llama = 14 + Math.random() * 9;
    [-6, 6].forEach(px => {
        const gF = ctx.createLinearGradient(px, 16, px, 16 + llama);
        gF.addColorStop(0, '#fff7cc'); gF.addColorStop(0.45, '#ff8800'); gF.addColorStop(1, 'transparent');
        ctx.fillStyle = gF; ctx.beginPath(); ctx.moveTo(px - 4.2, 16); ctx.lineTo(px, 16 + llama); ctx.lineTo(px + 4.2, 16); ctx.closePath(); ctx.fill();
    });

    const colorAla = tipoNave === 1 ? '#b8004c' : (tipoNave === 2 ? '#5a00a8' : '#8e1ee6');
    const colorAlaBorde = tipoNave === 1 ? '#ff66a3' : '#c966ff';
    ctx.fillStyle = colorAla; ctx.strokeStyle = colorAlaBorde; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-7, -6); ctx.lineTo(-27, 15); ctx.lineTo(-13, 13); ctx.lineTo(-7, 16); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(7, -6); ctx.lineTo(27, 15); ctx.lineTo(13, 13); ctx.lineTo(7, 16); ctx.closePath(); ctx.fill(); ctx.stroke();

    [-13.5, 10.5].forEach(cx => {
        const gOro = ctx.createLinearGradient(cx, -8, cx + 3, 12);
        gOro.addColorStop(0, '#ffe666'); gOro.addColorStop(0.5, '#ffaa00'); gOro.addColorStop(1, '#995500');
        ctx.fillStyle = gOro; ctx.fillRect(cx, -7, 3.2, 18); ctx.strokeStyle = '#331a00'; ctx.lineWidth = 0.8; ctx.strokeRect(cx, -7, 3.2, 18);
    });

    const gMetal = ctx.createLinearGradient(-10, -28, 10, 18);
    gMetal.addColorStop(0, '#ffffff'); gMetal.addColorStop(0.55, '#dce3f2'); gMetal.addColorStop(1, '#8c99b8');
    ctx.fillStyle = gMetal;
    ctx.beginPath(); ctx.moveTo(0, -29); ctx.lineTo(10, 8); ctx.lineTo(6, 17); ctx.lineTo(0, 14); ctx.lineTo(-6, 17); ctx.lineTo(-10, 8); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#4a5578'; ctx.lineWidth = 1.2; ctx.stroke();

    const gCabina = ctx.createRadialGradient(-1.5, -8, 1, 0, -5, 8);
    gCabina.addColorStop(0, '#ff99dd'); gCabina.addColorStop(0.5, '#ff0088'); gCabina.addColorStop(1, '#660033');
    ctx.fillStyle = gCabina; ctx.beginPath(); ctx.ellipse(0, -5, 4.2, 8.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#33001a'; ctx.lineWidth = 1; ctx.stroke();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)'; ctx.beginPath(); ctx.ellipse(-1.4, -8, 1.2, 3.2, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
}

function dibujarEnemigo(ctx, x, y, duro) {
    ctx.save(); ctx.translate(x, y);
    const gEnem = ctx.createLinearGradient(-22, -18, 22, 22);
    if (duro) {
        gEnem.addColorStop(0, '#c77dff'); gEnem.addColorStop(0.5, '#6a00b8'); gEnem.addColorStop(1, '#240046');
    } else {
        gEnem.addColorStop(0, '#ff4d6d'); gEnem.addColorStop(0.5, '#b5002a'); gEnem.addColorStop(1, '#4a0010');
    }
    ctx.fillStyle = gEnem; ctx.strokeStyle = duro ? '#00f3ff' : '#ff8fa3'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(0, 22); ctx.lineTo(22, -14); ctx.lineTo(8, -8); ctx.lineTo(0, -18); ctx.lineTo(-8, -8); ctx.lineTo(-22, -14); ctx.closePath(); ctx.fill(); ctx.stroke();

    ctx.fillStyle = duro ? 'rgba(0, 243, 255, 0.25)' : 'rgba(255, 77, 109, 0.25)';
    ctx.beginPath(); ctx.moveTo(0, 15); ctx.lineTo(8, -6); ctx.lineTo(-8, -6); ctx.closePath(); ctx.fill();

    ctx.fillStyle = '#ffaa00'; ctx.beginPath(); ctx.arc(0, 2, 5.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
}

function dibujarJefe(ctx, jefe, f) {
    ctx.save(); ctx.translate(jefe.x, jefe.y);
    const gal = typeof galaxia !== 'undefined' ? galaxia : 1;
    const modelo = (gal - 1) % 6;
    const escala = Math.min(1.22, 1 + (gal - 1) * 0.015);
    ctx.scale(escala, escala);

    const paletas = [
        ['#3b0014', '#b80038', '#ff2a6d', '#ffcc00'],
        ['#1e003b', '#6f00cc', '#d500f9', '#00f3ff'],
        ['#3b1200', '#b83d00', '#ff6b00', '#ffe600'],
        ['#00283b', '#0077b6', '#00f3ff', '#ff0055'],
        ['#2b0000', '#800000', '#ff0022', '#ffaa00'],
        ['#14002b', '#4b0082', '#ff00aa', '#00ff88']
    ][modelo];

    ctx.shadowBlur = 24; ctx.shadowColor = paletas[2];
    const grad = ctx.createLinearGradient(-105, -45, 105, 50);
    grad.addColorStop(0, paletas[0]); grad.addColorStop(0.5, paletas[1]); grad.addColorStop(1, paletas[0]);
    ctx.fillStyle = grad; ctx.strokeStyle = paletas[2]; ctx.lineWidth = 3;

    ctx.beginPath();
    if (modelo === 0) {
        ctx.moveTo(-98, -12); ctx.lineTo(-55, -44); ctx.lineTo(55, -44); ctx.lineTo(98, -12);
        ctx.lineTo(80, 42); ctx.lineTo(40, 24); ctx.lineTo(0, 48); ctx.lineTo(-40, 24); ctx.lineTo(-80, 42);
    } else if (modelo === 1) {
        ctx.moveTo(-110, -28); ctx.lineTo(-35, -48); ctx.lineTo(35, -48); ctx.lineTo(110, -28);
        ctx.lineTo(92, 50); ctx.lineTo(60, 14); ctx.lineTo(0, 42); ctx.lineTo(-60, 14); ctx.lineTo(-92, 50);
    } else if (modelo === 2) {
        ctx.moveTo(-70, -48); ctx.lineTo(70, -48); ctx.lineTo(108, 0); ctx.lineTo(75, 48);
        ctx.lineTo(25, 32); ctx.lineTo(0, 52); ctx.lineTo(-25, 32); ctx.lineTo(-75, 48); ctx.lineTo(-108, 0);
    } else if (modelo === 3) {
        ctx.moveTo(-115, 14); ctx.lineTo(-75, -44); ctx.lineTo(0, -26); ctx.lineTo(75, -44);
        ctx.lineTo(115, 14); ctx.lineTo(70, 46); ctx.lineTo(0, 22); ctx.lineTo(-70, 46);
    } else if (modelo === 4) {
        ctx.moveTo(0, -52); ctx.lineTo(105, -14); ctx.lineTo(80, 50); ctx.lineTo(30, 30);
        ctx.lineTo(0, 54); ctx.lineTo(-30, 30); ctx.lineTo(-80, 50); ctx.lineTo(-105, -14);
    } else {
        ctx.moveTo(-105, -38); ctx.lineTo(-45, -50); ctx.lineTo(45, -50); ctx.lineTo(105, -38);
        ctx.lineTo(100, 42); ctx.lineTo(50, 52); ctx.lineTo(0, 32); ctx.lineTo(-50, 52); ctx.lineTo(-100, 42);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Placas de blindaje oscuras y líneas de energía neón
    ctx.strokeStyle = paletas[3]; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-55, -24); ctx.lineTo(-32, 22); ctx.moveTo(55, -24); ctx.lineTo(32, 22); ctx.stroke();

    // Núcleo principal + núcleos auxiliares en galaxias superiores
    ctx.fillStyle = f % 10 < 5 ? paletas[3] : paletas[2];
    ctx.beginPath(); ctx.arc(0, 4, 16, 0, Math.PI * 2); ctx.fill();
    if (gal >= 2) {
        [-48, 48].forEach(nx => { ctx.beginPath(); ctx.arc(nx, 2, 7, 0, Math.PI * 2); ctx.fill(); });
    }

    // Cañones pesados
    ctx.fillStyle = '#12081c';
    [-78, -42, 42, 78].forEach(dx => ctx.fillRect(dx - 4.5, 24, 9, 18));
    ctx.restore();
}

function dibujarNaveComodin(ctx, x, y, f) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(f * 0.1) * 0.15);
    ctx.shadowBlur = 14; ctx.shadowColor = '#ffcc00';
    const gOro = ctx.createLinearGradient(-24, -10, 24, 10);
    gOro.addColorStop(0, '#fff0b3'); gOro.addColorStop(0.5, '#ffaa00'); gOro.addColorStop(1, '#995500');
    ctx.fillStyle = gOro; ctx.beginPath(); ctx.ellipse(0, 0, 24, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#00f3ff'; ctx.beginPath(); ctx.arc(0, -4, 10, Math.PI, 0); ctx.fill();
    ctx.restore();
}

function dibujarComodinItem(ctx, p) {
    ctx.save(); ctx.translate(p.x, p.y);
    if (p.tipo === 'moneda') {
        ctx.shadowBlur = 12; ctx.shadowColor = '#ffcc00'; ctx.fillStyle = '#ffd633';
        ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ff8800'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#1a0d00'; ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('$', 0, 1);
        ctx.restore(); return;
    }
    const estilos = {
        triple: ['#00ff88', '🔱'], escudo: ['#00f3ff', '🛡️'], laser: ['#d500f9', '⚡'], misil: ['#ff6600', '🚀'],
        onda: ['#ff00aa', '🌀'], tormenta: ['#ff3366', '🔥'], plasma: ['#00ffcc', '💠'], foton: ['#ffff00', '✨'],
        vortice: ['#9d00ff', '🌌'], supernova: ['#ff2200', '💥']
    };
    const [col, ico] = estilos[p.tipo] || ['#ffffff', '⭐'];
    ctx.shadowBlur = 10; ctx.shadowColor = col; ctx.fillStyle = 'rgba(15, 10, 35, 0.9)'; ctx.strokeStyle = col; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.font = '14px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(ico, 0, 1);
    ctx.restore();
}