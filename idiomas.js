const banderasSVG = {
    es: '<svg width="16" height="11" viewBox="0 0 3 2"><rect width="3" height="2" fill="#c60b1e"/><rect width="3" height="1" y="0.5" fill="#ffc400"/></svg>',
    en: '<svg width="16" height="11" viewBox="0 0 19 10"><rect width="19" height="10" fill="#b22234"/><path d="M0 1.5h19M0 3.5h19M0 5.5h19M0 7.5h19M0 9.5h19" stroke="#fff" stroke-width="0.8"/><rect width="8" height="5.5" fill="#3c3b6e"/></svg>',
    pt: '<svg width="16" height="11" viewBox="0 0 20 14"><rect width="20" height="14" fill="#009c3b"/><polygon points="10,2 18,7 10,12 2,7" fill="#ffdf00"/><circle cx="10" cy="7" r="3" fill="#002776"/></svg>',
    fr: '<svg width="16" height="11" viewBox="0 0 3 2"><rect width="1" height="2" fill="#002395"/><rect width="1" height="2" x="1" fill="#fff"/><rect width="1" height="2" x="2" fill="#ed2939"/></svg>',
    zh: '<svg width="16" height="11" viewBox="0 0 30 20"><rect width="30" height="20" fill="#de2910"/><polygon points="5,2 6.2,5.8 3,3.5 7,3.5 3.8,5.8" fill="#ffde00"/></svg>'
};

const textosIdioma = {
    es: {
        voz: 'es-MX', vidasLbl: 'VIDAS', usarIman: '🧲 USAR', titulo: 'COMANDO ESTELAR', subtitulo: 'DEFENSA INTERGALÁCTICA',
        eligeJugador: 'Elige piloto:', hombre: 'HOMBRE', mujer: 'MUJER', jugadorDef: 'Cadete', confirmar: 'CONFIRMAR Y ENTRAR 🚀',
        jugador: 'Piloto', cambiar: 'Cambiar', nave: 'Nave', cadencia: 'Cadencia Láser', iman: 'Imán (Hasta perder vida)',
        escudo: 'Escudo al Despegar', verAnuncioMon: '🎬 VER VIDEO (+250 🪙)', cofreDiario: '🎁 COFRE DIARIO (+200 🪙)', cofreListo: '✅ COFRE RECLAMADO',
        videoArma: '🎬 VIDEO: ARMA TRIPLE AL DESPEGAR 🔱', armaLista: '✅ ARMA TRIPLE LISTA AL DESPEGAR 🔱',
        tablaTit: '🏆 TOP PILOTOS (SALÓN DE LA FAMA)', sinRecords: 'Aún no hay récords registrados',
        jugarNueva: '🚀 JUGAR NUEVA MISIÓN', bonusNivel: '🎬 VER VIDEO (+1 VIDA ❤️ + ESCUDO 🛡️)', siguienteNivel: 'SIGUIENTE NIVEL (+100 🪙) 🚀',
        misionCumplidaTit: '🏆 ¡GALAXIA LIBERADA!', viajarGalaxia: '🚀 VIAJAR A LA NUEVA GALAXIA',
        universoTit: '👑 ¡CAMPEÓN DEL UNIVERSO! 👑', universoMsg: '¡GLORIA ETERNA, {r} <b>{p}</b>!<br>Conquistaste las 30 galaxias con <b>{pts} PTS</b>.<br>¡Eres la máxima leyenda del espacio!',
        volverLeyenda: '🏆 VOLVER AL INICIO COMO LEYENDA', pausaTit: 'JUEGO EN PAUSA', pausaDesc: 'Tu progreso está guardado automáticamente.',
        continuar: 'CONTINUAR', guardarSalir: 'GUARDAR Y VOLVER AL INICIO', naveDestruida: '¡NAVE DESTRUIDA!', puntos: 'Puntos', record: 'Récord',
        anuncioVida: '🎬 VER VIDEO (+1 VIDA ❤️) [{r}/3]', sinAnuncios: '❌ SIN VIDEOS DISPONIBLES', volverInicio: '🏠 VOLVER AL INICIO',
        misionMeta: 'Misión: Destruye {m} naves', continuarGuardada: '▶️ CONTINUAR (GAL {g} - NVL {n} | {p} PTS)',
        imanActivo: '🧲 ¡IMÁN ACTIVADO!', escudoRoto: '¡ESCUDO ROTO!', suministros: '🛸 ¡NAVE DE SUMINISTROS!', naveMadre: '⚠️ ¡ALERTA: NAVE MADRE! ⚠️',
        nivelVencido: '🎖️ ¡NIVEL {n} VENCIDO!',
        rangos: ['Cadete', 'Piloto', 'Teniente', 'Capitán', 'Mayor', 'Coronel', 'General', 'Comandante', 'Almirante', 'Mariscal Estelar', 'Leyenda Galáctica'],
        msgNivel: '¡Bien hecho, {r} <b>{p}</b>! Venciste el <b>Nivel {n}</b> en <b>{g}</b>.<br>Prepárate para el <b>Nivel {n2}</b>.',
        msgGalaxia: '¡Victoria total, {r} <b>{p}</b>! Ascendiste de rango.<br>Liberaste <b>{g}</b>.<br><br><span style="color:#ffcc00; font-weight:bold;">⚠️ TRANSMISIÓN URGENTE:</span><br>Refuerzos requeridos en <b>{g2}</b> (¡Nueva arma desbloqueada!).',
        vozGalaxia: '¡Atención tropa! ¡Misión cumplida, {r} {p}! ¡Galaxia liberada, avancemos!'
    },
    en: {
        voz: 'en-US', vidasLbl: 'LIVES', usarIman: '🧲 USE', titulo: 'STAR COMMAND', subtitulo: 'INTERGALACTIC DEFENSE',
        eligeJugador: 'Choose pilot:', hombre: 'MALE', mujer: 'FEMALE', jugadorDef: 'Cadet', confirmar: 'CONFIRM & LAUNCH 🚀',
        jugador: 'Pilot', cambiar: 'Change', nave: 'Ship', cadencia: 'Laser Fire Rate', iman: 'Magnet (Until losing life)',
        escudo: 'Shield on Launch', verAnuncioMon: '🎬 WATCH VIDEO (+250 🪙)', cofreDiario: '🎁 DAILY CHEST (+200 🪙)', cofreListo: '✅ CHEST CLAIMED',
        videoArma: '🎬 VIDEO: TRIPLE WEAPON ON LAUNCH 🔱', armaLista: '✅ TRIPLE WEAPON READY 🔱',
        tablaTit: '🏆 TOP PILOTS (HALL OF FAME)', sinRecords: 'No records saved yet',
        jugarNueva: '🚀 PLAY NEW MISSION', bonusNivel: '🎬 WATCH VIDEO (+1 LIFE ❤️ + SHIELD 🛡️)', siguienteNivel: 'NEXT LEVEL (+100 🪙) 🚀',
        misionCumplidaTit: '🏆 GALAXY LIBERATED!', viajarGalaxia: '🚀 WARP TO NEW GALAXY',
        universoTit: '👑 UNIVERSE CHAMPION! 👑', universoMsg: 'ETERNAL GLORY, {r} <b>{p}</b>!<br>You conquered all 30 galaxies with <b>{pts} PTS</b>.<br>You are the ultimate space legend!',
        volverLeyenda: '🏆 RETURN HOME AS LEGEND', pausaTit: 'GAME PAUSED', pausaDesc: 'Your progress is saved automatically.',
        continuar: 'RESUME', guardarSalir: 'SAVE & RETURN HOME', naveDestruida: 'SHIP DESTROYED!', puntos: 'Score', record: 'Best',
        anuncioVida: '🎬 WATCH VIDEO (+1 LIFE ❤️) [{r}/3]', sinAnuncios: '❌ NO VIDEOS LEFT', volverInicio: '🏠 BACK TO HOME',
        misionMeta: 'Mission: Destroy {m} ships', continuarGuardada: '▶️ RESUME (GAL {g} - LVL {n} | {p} PTS)',
        imanActivo: '🧲 MAGNET ACTIVATED!', escudoRoto: 'SHIELD BROKEN!', suministros: '🛸 SUPPLY SHIP!', naveMadre: '⚠️ ALERT: MOTHERSHIP! ⚠️',
        nivelVencido: '🎖️ LEVEL {n} CLEARED!',
        rangos: ['Cadet', 'Pilot', 'Lieutenant', 'Captain', 'Major', 'Colonel', 'General', 'Commander', 'Admiral', 'Star Marshal', 'Galactic Legend'],
        msgNivel: 'Outstanding, {r} <b>{p}</b>! You cleared <b>Level {n}</b> in <b>{g}</b>.<br>Brace for <b>Level {n2}</b>.',
        msgGalaxia: 'Total victory, {r} <b>{p}</b>! You ranked up.<br>You liberated <b>{g}</b>.<br><br><span style="color:#ffcc00; font-weight:bold;">⚠️ URGENT TRANSMISSION:</span><br>Backup needed in <b>{g2}</b> (New weapon unlocked!).',
        vozGalaxia: 'Attention squad! Mission accomplished, {r} {p}! Galaxy liberated, move out!'
    },
    pt: {
        voz: 'pt-BR', vidasLbl: 'VIDAS', usarIman: '🧲 USAR', titulo: 'COMANDO ESTELAR', subtitulo: 'DEFESA INTERGALÁCTICA',
        eligeJugador: 'Escolha o piloto:', hombre: 'HOMEM', mujer: 'MULHER', jugadorDef: 'Cadete', confirmar: 'CONFIRMAR E ENTRAR 🚀',
        jugador: 'Piloto', cambiar: 'Mudar', nave: 'Nave', cadencia: 'Cadência Laser', iman: 'Ímã (Até perder vida)',
        escudo: 'Escudo ao Decolar', verAnuncioMon: '🎬 VER VÍDEO (+250 🪙)', cofreDiario: '🎁 BAÚ DIÁRIO (+200 🪙)', cofreListo: '✅ BAÚ RESGATADO',
        videoArma: '🎬 VÍDEO: ARMA TRIPLA AO DECOLAR 🔱', armaLista: '✅ ARMA TRIPLA PRONTA 🔱',
        tablaTit: '🏆 TOP PILOTOS (HALL DA FAMA)', sinRecords: 'Nenhum recorde salvo ainda',
        jugarNueva: '🚀 JOGAR NOVA MISSÃO', bonusNivel: '🎬 VER VÍDEO (+1 VIDA ❤️ + ESCUDO 🛡️)', siguienteNivel: 'PRÓXIMO NÍVEL (+100 🪙) 🚀',
        misionCumplidaTit: '🏆 GALÁXIA LIBERTADA!', viajarGalaxia: '🚀 VIAJAR PARA NOVA GALÁXIA',
        universoTit: '👑 CAMPEÃO DO UNIVERSO! 👑', universoMsg: 'GLÓRIA ETERNA, {r} <b>{p}</b>!<br>Você conquistou todas as 30 galáxias com <b>{pts} PTS</b>.<br>Você é a maior lenda do espaço!',
        volverLeyenda: '🏆 VOLTAR AO INÍCIO COMO LENDA', pausaTit: 'JOGO PAUSADO', pausaDesc: 'Seu progresso é salvo automaticamente.',
        continuar: 'CONTINUAR', guardarSalir: 'SALVAR E VOLTAR AO INÍCIO', naveDestruida: 'NAVE DESTRUÍDA!', puntos: 'Pontos', record: 'Recorde',
        anuncioVida: '🎬 VER VÍDEO (+1 VIDA ❤️) [{r}/3]', sinAnuncios: '❌ SEM VÍDEOS RESTANTES', volverInicio: '🏠 VOLTAR AO INÍCIO',
        misionMeta: 'Missão: Destrua {m} naves', continuarGuardada: '▶️ CONTINUAR (GAL {g} - NVL {n} | {p} PTS)',
        imanActivo: '🧲 ÍMÃ ATIVADO!', escudoRoto: 'ESCUDO QUEBRADO!', suministros: '🛸 NAVE DE SUPRIMENTOS!', naveMadre: '⚠️ ALERTA: NAVE MÃE! ⚠️',
        nivelVencido: '🎖️ NÍVEL {n} VENCIDO!',
        rangos: ['Cadete', 'Piloto', 'Tenente', 'Capitão', 'Major', 'Coronel', 'General', 'Comandante', 'Almirante', 'Marechal Estelar', 'Lenda Galáctica'],
        msgNivel: 'Excelente, {r} <b>{p}</b>! Você venceu o <b>Nível {n}</b> em <b>{g}</b>.<br>Prepare-se para o <b>Nível {n2}</b>.',
        msgGalaxia: 'Vitória total, {r} <b>{p}</b>! Você subiu de patente.<br>Você libertou <b>{g}</b>.<br><br><span style="color:#ffcc00; font-weight:bold;">⚠️ TRANSMISSÃO URGENTE:</span><br>Reforços necessários em <b>{g2}</b> (Nova arma desbloqueada!).',
        vozGalaxia: 'Atenção esquadrão! Missão cumprida, {r} {p}! Galáxia libertada, avançar!'
    },
    fr: {
        voz: 'fr-FR', vidasLbl: 'VIES', usarIman: '🧲 ACTIVER', titulo: 'COMMANDEMENT STELLAIRE', subtitulo: 'DÉFENSE INTERGALACTIQUE',
        eligeJugador: 'Choisissez un pilote :', hombre: 'HOMME', mujer: 'FEMME', jugadorDef: 'Cadet', confirmar: 'CONFIRMER ET ENTRER 🚀',
        jugador: 'Pilote', cambiar: 'Changer', nave: 'Vaisseau', cadencia: 'Cadence Laser', iman: 'Aimant (Jusqu’à perdre vie)',
        escudo: 'Bouclier au Départ', verAnuncioMon: '🎬 VOIR VIDÉO (+250 🪙)', cofreDiario: '🎁 COFFRE DU JOUR (+200 🪙)', cofreListo: '✅ COFFRE RÉCLAMÉ',
        videoArma: '🎬 VIDÉO : ARME TRIPLE AU DÉPART 🔱', armaLista: '✅ ARME TRIPLE PRÊTE 🔱',
        tablaTit: '🏆 TOP PILOTES (PANTHÉON)', sinRecords: 'Aucun record enregistré',
        jugarNueva: '🚀 NOUVELLE MISSION', bonusNivel: '🎬 VOIR VIDÉO (+1 VIE ❤️ + BOUCLIER 🛡️)', siguienteNivel: 'NIVEAU SUIVANT (+100 🪙) 🚀',
        misionCumplidaTit: '🏆 GALAXIE LIBÉRÉE !', viajarGalaxia: '🚀 VOYAGER VERS LA NOUVELLE GALAXIE',
        universoTit: '👑 CHAMPION DE L’UNIVERS ! 👑', universoMsg: 'GLOIRE ÉTERNELLE, {r} <b>{p}</b> !<br>Vous avez conquis les 30 galaxies avec <b>{pts} PTS</b>.<br>Vous êtes la légende ultime !',
        volverLeyenda: '🏆 RETOUR EN TANT QUE LÉGENDE', pausaTit: 'JEU EN PAUSE', pausaDesc: 'Votre progression est sauvegardée.',
        continuar: 'CONTINUER', guardarSalir: 'SAUVEGARDER ET QUITTER', naveDestruida: 'VAISSEAU DÉTRUIT !', puntos: 'Score', record: 'Record',
        anuncioVida: '🎬 VOIR VIDÉO (+1 VIE ❤️) [{r}/3]', sinAnuncios: '❌ AUCUNE VIDÉO', volverInicio: '🏠 RETOUR À L’ACCUEIL',
        misionMeta: 'Mission : Détruire {m} vaisseaux', continuarGuardada: '▶️ REPRENDRE (GAL {g} - NIV {n} | {p} PTS)',
        imanActivo: '🧲 AIMANT ACTIVÉ !', escudoRoto: 'BOUCLIER BRISÉ !', suministros: '🛸 RAVITAILLEMENT !', naveMadre: '⚠️ ALERTE : VAISSEAU MÈRE ! ⚠️',
        nivelVencido: '🎖️ NIVEAU {n} TERMINÉ !',
        rangos: ['Cadet', 'Pilote', 'Lieutenant', 'Capitaine', 'Commandant', 'Colonel', 'Général', 'Commandant Suprême', 'Amiral', 'Maréchal Stellaire', 'Légende Galactique'],
        msgNivel: 'Bien joué, {r} <b>{p}</b> ! Vous avez vaincu le <b>Niveau {n}</b> dans <b>{g}</b>.<br>Préparez-vous pour le <b>Niveau {n2}</b>.',
        msgGalaxia: 'Victoire totale, {r} <b>{p}</b> ! Vous montez en grade.<br>Vous avez libéré <b>{g}</b>.<br><br><span style="color:#ffcc00; font-weight:bold;">⚠️ TRANSMISSION URGENTE :</span><br>Renforts requis dans <b>{g2}</b> (Nouvelle arme !).',
        vozGalaxia: 'Attention escadron ! Mission accomplie, {r} {p} ! Galaxie libérée, en avant !'
    },
    zh: {
        voz: 'zh-CN', vidasLbl: '生命', usarIman: '🧲 使用', titulo: '星际指挥官', subtitulo: '星系防御战',
        eligeJugador: '选择飞行员：', hombre: '男性', mujer: '女性', jugadorDef: '学员', confirmar: '确认并进入 🚀',
        jugador: '飞行员', cambiar: '更改', nave: '战机', cadencia: '激光射速', iman: '磁铁 (直到失去生命)',
        escudo: '开局护盾', verAnuncioMon: '🎬 观看视频 (+250 🪙)', cofreDiario: '🎁 每日宝箱 (+200 🪙)', cofreListo: '✅ 已领取宝箱',
        videoArma: '🎬 观看视频：开局三重火力 🔱', armaLista: '✅ 开局三重火力已就绪 🔱',
        tablaTit: '🏆 排行榜 (名人堂)', sinRecords: '暂无最高分记录',
        jugarNueva: '🚀 开始新任务', bonusNivel: '🎬 观看视频 (+1 生命 ❤️ + 护盾 🛡️)', siguienteNivel: '下一关 (+100 🪙) 🚀',
        misionCumplidaTit: '🏆 星系已解放！', viajarGalaxia: '🚀 前往新星系',
        universoTit: '👑 宇宙总冠军！ 👑', universoMsg: '永恒的荣耀，{r} <b>{p}</b>！<br>你以 <b>{pts} 分</b> 征服了全部30个星系。<br>你是宇宙中最伟大的传奇！',
        volverLeyenda: '🏆 以传奇身份返回主页', pausaTit: '游戏暂停', pausaDesc: '您的进度已自动保存。',
        continuar: '继续游戏', guardarSalir: '保存并返回主页', naveDestruida: '战机被摧毁！', puntos: '得分', record: '最高分',
        anuncioVida: '🎬 观看视频 (+1 生命 ❤️) [{r}/3]', sinAnuncios: '❌ 暂无可用视频', volverInicio: '🏠 返回主页',
        misionMeta: '任务：摧毁 {m} 艘敌机', continuarGuardada: '▶️ 继续任务 (星系 {g} - 第 {n} 关 | {p} 分)',
        imanActivo: '🧲 磁铁已激活！', escudoRoto: '护盾已破碎！', suministros: '🛸 补给舰出现！', naveMadre: '⚠️ 警报：敌方母舰来袭！ ⚠️',
        nivelVencido: '🎖️ 第 {n} 关胜利！',
        rangos: ['学员', '飞行员', '中尉', '上尉', '少校', '上校', '将军', '指挥官', '海军上将', '星际元帅', '银河传说'],
        msgNivel: '干得好，{r} <b>{p}</b>！你征服了 <b>{g}</b> 的 <b>第 {n} 关</b>。<br>准备迎接 <b>第 {n2} 关</b>。',
        msgGalaxia: '全面胜利，{r} <b>{p}</b>！你的军衔提升了。<br>你解放了 <b>{g}</b>。<br><br><span style="color:#ffcc00; font-weight:bold;">⚠️ 紧急通讯：</span><br><b>{g2}</b> 需要支援（新武器已解锁！）。',
        vozGalaxia: '全体注意！任务完成，{r} {p}！星系已解放，继续前进！'
    }
};

let idiomaActual = localStorage.getItem('idiomaEstelar') || 'es';
const ordenIdiomas = ['es', 'en', 'pt', 'fr', 'zh'];

function t(clave) { return (textosIdioma[idiomaActual] && textosIdioma[idiomaActual][clave]) || textosIdioma['es'][clave] || clave; }

function obtenerRangoMilitar() {
    const lista = t('rangos');
    const nvl = typeof nivel !== 'undefined' ? nivel : 1;
    const idx = Math.min(lista.length - 1, Math.floor((nvl - 1) / 5));
    return lista[idx] || lista[0];
}

function cambiarIdioma(lang) {
    idiomaActual = lang; localStorage.setItem('idiomaEstelar', lang);
    const btnUI = document.getElementById('btnIdiomaUI');
    if (btnUI) btnUI.innerHTML = banderasSVG[lang] + ' ' + lang.toUpperCase();
    document.querySelectorAll('.btn-bandera').forEach(b => b.classList.toggle('activo', b.dataset.lang === lang));
    document.querySelectorAll('[data-t]').forEach(el => { el.innerText = t(el.getAttribute('data-t')); });
    const inp = document.getElementById('inputNombre');
    if (inp && Object.values(textosIdioma).some(o => o.jugadorDef === inp.value)) inp.value = t('jugadorDef');
    if (typeof actualizarTienda === 'function') actualizarTienda();
    if (typeof actualizarBotonAnuncioVida === 'function') actualizarBotonAnuncioVida();
    if (typeof estado !== 'undefined' && estado === 'victoria' && typeof refrescarCartelGalaxia === 'function') refrescarCartelGalaxia();
    if (typeof estado !== 'undefined' && estado === 'nivelCompletado' && typeof refrescarCartelNivel === 'function') refrescarCartelNivel();
}

function rotarIdioma() { cambiarIdioma(ordenIdiomas[(ordenIdiomas.indexOf(idiomaActual) + 1) % ordenIdiomas.length]); }
window.addEventListener('DOMContentLoaded', () => cambiarIdioma(idiomaActual));
