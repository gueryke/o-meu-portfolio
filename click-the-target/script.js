window.addEventListener('DOMContentLoaded', function() {
    // --- INJEÇÃO AUTOMÁTICA DE HTML E CSS DAS ULTIMATES ---
    if (!document.getElementById('ult-auto-styles')) {
        const autoStyle = document.createElement('style');
        autoStyle.id = 'ult-auto-styles';
        autoStyle.textContent =
            '.epic-text { color: #b84dff !important; }' +
            '.epic-btn { border-color: #b84dff; color: #b84dff; background: #1e122b; }' +
            '.epic-btn:hover { background: #b84dff; color: #fff; }' +
            '.ult-slot { border-color: #b84dff; background: rgba(30, 18, 43, 0.9); }' +
            '#custom-cursor.angry-shake { filter: drop-shadow(0 0 12px #ff0000) sepia(1) saturate(800%) hue-rotate(320deg); animation: angryVibrate 0.06s infinite; }' +
            '@keyframes angryVibrate { 0% { transform: translate(-53%, -47%); } 50% { transform: translate(-47%, -53%); } 100% { transform: translate(-50%, -50%); } }' +
            '#custom-cursor.dark-red-pulse { animation: darkRedPulse 0.5s infinite alternate; }' +
            '@keyframes darkRedPulse { 0% { filter: drop-shadow(0 0 6px #660000) brightness(0.6) sepia(1) hue-rotate(320deg) saturate(600%); } 100% { filter: drop-shadow(0 0 16px #aa0000) brightness(0.9) sepia(1) hue-rotate(320deg) saturate(800%); } }' +
            '.dark-red-ghost { position: fixed; width: 38px; height: 38px; background-image: url("assets/cursor_tooslow.png"), url("assets/cursor.png"); background-size: contain; background-repeat: no-repeat; pointer-events: none; z-index: 9998; transform: translate(-50%, -50%); filter: drop-shadow(0 0 8px #770000) sepia(1) hue-rotate(320deg) saturate(700%) brightness(0.5); animation: ghostSectionFade 0.45s ease-out forwards; }' +
            '#fighter-overlay { position: fixed; inset: 0; background: rgba(15, 8, 25, 0.94); z-index: 8700; display: flex; flex-direction: column; align-items: center; padding-top: 25px; }' +
            '#fighter-shockwave { position: fixed; top: 50%; left: 50%; width: 40px; height: 40px; border: 8px solid #b84dff; border-radius: 50%; transform: translate(-50%, -50%); pointer-events: none; animation: shockwaveExpand 0.7s ease-out forwards; }' +
            '@keyframes shockwaveExpand { 0% { width: 40px; height: 40px; opacity: 1; } 100% { width: 160vw; height: 160vw; opacity: 0; } }' +
            '#fighter-arena { position: relative; width: 100%; height: 100%; }' +
            '.fighter-mini-target { position: absolute; width: 64px; height: 64px; background-image: url("assets/alvo.png"); background-size: contain; background-repeat: no-repeat; transform: translate(-50%, -50%); filter: hue-rotate(260deg) drop-shadow(0 0 8px #b84dff); }' +
            '#fighter-dropzone { position: absolute; top: 52%; left: 50%; transform: translate(-50%, -50%); width: 280px; height: 220px; border: 4px dashed #b84dff; background: rgba(184, 77, 255, 0.12); display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding: 15px; color: #b84dff; font-size: 0.7rem; }' +
            '.purple-triangle-shard { position: fixed; width: 0; height: 0; border-left: 7px solid transparent; border-right: 7px solid transparent; border-bottom: 14px solid #b84dff; pointer-events: none; z-index: 8750; filter: drop-shadow(0 0 6px #d580ff); animation: triangleExplode 0.75s cubic-bezier(0.1, 0.9, 0.2, 1) forwards; }' +
            '@keyframes triangleExplode { 0% { opacity: 1; transform: translate(0, 0) rotate(0deg) scale(1.2); } 100% { opacity: 0; transform: translate(var(--dx), var(--dy)) rotate(360deg) scale(0.3); } }' +
            '#fighter-letter-box { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); display: flex; flex-direction: column; align-items: center; gap: 25px; }' +
            '#fighter-spinning-target { width: 110px; height: 110px; background-image: url("assets/alvo.png"); background-size: contain; background-repeat: no-repeat; display: flex; align-items: center; justify-content: center; animation: continuousSpin 1.4s linear infinite; }' +
            '@keyframes continuousSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }' +
            '#fighter-current-letter { font-size: 2.2rem; color: #fff; text-shadow: 3px 3px 0 #000, 0 0 12px #b84dff; animation: counterSpin 1.4s linear infinite; }' +
            '@keyframes counterSpin { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }' +
            '#fighter-word-progress { font-size: 1.2rem; letter-spacing: 6px; color: #b84dff; }' +
            '#tooslow-overlay { position: fixed; inset: 0; background: #000; z-index: 8700; display: flex; align-items: center; justify-content: center; }' +
            '#tooslow-graph-scene { display: flex; flex-direction: column; align-items: center; justify-content: center; }' +
            '#l-chart-box { position: relative; width: 320px; height: 320px; background: #09090d; padding: 10px; }' +
            '.l-axis-y { position: absolute; left: 20px; top: 15px; bottom: 20px; width: 5px; background: #fff; }' +
            '.l-axis-x { position: absolute; left: 20px; right: 15px; bottom: 20px; height: 5px; background: #fff; }' +
            '#l-curve-svg { width: 100%; height: 100%; }' +
            '#chart-target-icon, #chart-cursor-icon { position: absolute; width: 36px; height: 36px; object-fit: contain; transform: translate(-50%, -50%); }' +
            '#chart-target-icon { left: 270px; top: 235px; }' +
            '#chart-cursor-icon { left: 35px; top: 275px; }' +
            '.screen-strobe-shake { animation: strobeShake 0.08s infinite; }' +
            '@keyframes strobeShake { 0% { transform: translate(-6px, 4px); background: #000; } 25% { transform: translate(6px, -4px); background: #222; } 50% { transform: translate(-4px, -6px); background: #fff; } 75% { transform: translate(4px, 6px); background: #111; } 100% { transform: translate(0, 0); background: #000; } }' +
            '.black-explosion-particle { position: fixed; width: 16px; height: 16px; background: #000; z-index: 8900; pointer-events: none; animation: explosionFly 0.8s ease-out forwards; }' +
            '#tooslow-white-dimension { position: fixed; inset: 0; background: #ffffff; z-index: 8720; }' +
            '#tooslow-dim-counter { position: absolute; top: 25px; left: 50%; transform: translateX(-50%); color: #000; font-size: 1.4rem; z-index: 10; pointer-events: none; }' +
            '#tooslow-dim-arena { width: 100%; height: 100%; position: relative; }' +
            '.dim-white-target { position: absolute; width: 60px; height: 60px; transform: translate(-50%, -50%); filter: grayscale(1) contrast(1.4); }';
        document.head.appendChild(autoStyle);
    }

    if (!document.getElementById('fighter-overlay')) {
        const fDiv = document.createElement('div');
        fDiv.id = 'fighter-overlay';
        fDiv.className = 'hidden';
        fDiv.innerHTML =
            '<div id="fighter-shockwave"></div>' +
            '<div class="ee-header" style="z-index: 20;">' +
                '<h2 class="epic-text" id="fighter-phase-title">THE FIGHTER - RODADA 1/3</h2>' +
                '<p id="fighter-phase-desc">CLIQUE NOS 5 ALVOS! TEMPO: <span id="fighter-timer">6.0</span>s</p>' +
            '</div>' +
            '<div id="fighter-arena">' +
                '<div id="fighter-dropzone" class="hidden">' +
                    '<span>ARRASTE AQUI</span>' +
                    '<button id="btn-fighter-destroy" class="pixel-btn epic-btn hidden">DESTRUIR (0/5)</button>' +
                '</div>' +
                '<div id="fighter-letter-box" class="hidden">' +
                    '<div id="fighter-spinning-target"><span id="fighter-current-letter">T</span></div>' +
                    '<p id="fighter-word-progress">_ _ _ _ _ _</p>' +
                '</div>' +
            '</div>';
        document.body.appendChild(fDiv);
    }

    if (!document.getElementById('tooslow-overlay')) {
        const tsDiv = document.createElement('div');
        tsDiv.id = 'tooslow-overlay';
        tsDiv.className = 'hidden';
        tsDiv.innerHTML =
            '<div id="tooslow-graph-scene" class="hidden">' +
                '<div id="l-chart-box">' +
                    '<div class="l-axis-y"></div><div class="l-axis-x"></div>' +
                    '<svg id="l-curve-svg" viewBox="0 0 300 300">' +
                        '<path id="target-curve" d="M 10 250 Q 150 245 280 230" stroke="#ff3b5c" stroke-width="4" fill="none"/>' +
                        '<path id="cursor-curve" d="M 10 280 Q 160 270 260 15" stroke="#ffffff" stroke-width="5" fill="none"/>' +
                    '</svg>' +
                    '<img id="chart-target-icon" src="assets/alvo.png" alt="Alvo">' +
                    '<img id="chart-cursor-icon" src="assets/cursor_tooslow.png" alt="Cursor">' +
                '</div>' +
                '<p class="danger-text" style="margin-top: 20px;">CRESCIMENTO EXPONENCIAL...</p>' +
            '</div>' +
            '<div id="tooslow-white-dimension" class="hidden">' +
                '<div id="tooslow-dim-counter">0 / 20</div>' +
                '<div id="tooslow-dim-arena"></div>' +
            '</div>';
        document.body.appendChild(tsDiv);
    }

    // --- ELEMENTOS DO DOM ---
    const cursor = document.getElementById('custom-cursor');
    const screens = document.querySelectorAll('.screen');
    const target = document.getElementById('target');
    const arena = document.getElementById('arena');
    const timerBar = document.getElementById('timer-bar');
    const timerBarContainer = document.getElementById('timer-bar-container');
    const statusMsg = document.getElementById('status-msg');
    const runCoinsEl = document.getElementById('run-coins');
    const btnCashout = document.getElementById('btn-cashout');

const secondChanceOverlay = document.getElementById('second-chance-overlay');
const policeOrb = document.getElementById('police-orb');
const bgGrid = document.getElementById('bg-parallax-grid');
const bgGlow = document.getElementById('bg-parallax-glow');
let slowmoVignette = document.getElementById('slowmo-vignette');
if (!slowmoVignette) {
slowmoVignette = document.createElement('div');
slowmoVignette.id = 'slowmo-vignette';
slowmoVignette.className = 'hidden';
document.body.prepend(slowmoVignette);
}
// --- EMBLEMAS ---
const BADGES_DATA = [
{
id: 'close_call',
title: '"Escuta aqui, seu-"',
desc: '"Tá achando engraçado brincar com a morte?" - Acerte três alvos consecutivos antes do timer atingir 0.5 ou menos.'
},
{
id: 'so_close',
title: '"Tão perto..."',
desc: '"Relaxa, você vai conseguir de novo." - Consiga uma quantidade considerável de moedas (50 ou mais) e perca.'
},
{
id: 'afraid_to_lose',
title: '"Tá com medo de perder, é?"',
desc: '"Danado..." - Use todo o seu dinheiro em perks.'
},
{
id: 'ee_shooting',
title: 'Mestre do Estande (Easter Egg)',
desc: 'Ativou a Hora do Tiro com a Mira de Canhão e destruiu todos os alvos em queda!'
},
{
id: 'ee_race',
title: 'Piloto Clandestino (Easter Egg)',
desc: 'Entrou na pista secreta com exatamente 7¢ no The Roller e coletou todas as moedas!'
}
];
// --- CATÁLOGO DA CAIXA SURPRESA ---
const CRATE_POOL = [
{ id: 'mrpercent', type: 'cursor', rarity: 'LENDÁRIO', color: '#ffd700', weight: 3, name: 'MR %', img: 'assets/cursor_mrpercent.png', desc: 'O ponteiro mais raro do jogo! Chances de ganhar 2¢, 50¢, 100¢, 250¢ ou até 1.000¢ num clique!' },
{ id: 'roller', type: 'cursor', rarity: 'ÉPICO', color: '#b84dff', weight: 7, name: 'THE ROLLER', img: 'assets/cursor_roller.png', desc: 'Carrinho 1.5x mais lento. Coleta alvos só passando por cima e deixa marcas de pneu!' },
{ id: 'midas', type: 'cursor', rarity: 'ÉPICO', color: '#b84dff', weight: 7, name: 'TOQUE DE MIDAS', img: 'assets/cursor_midas.png', desc: 'Transforma o alvo em ouro que despedaça e cai. 30% de chance de +2¢!' },
{ id: 'chased', type: 'cursor', rarity: 'ÉPICO', color: '#b84dff', weight: 7, name: 'CHASED', img: 'assets/cursor_chased.png', desc: 'Dá 2x ¢ por alvo, mas uma orbe policial te persegue. Se tocar, você perde!' },
{ id: 'sandevistan', type: 'cursor', rarity: 'RARO', color: '#00d8ff', weight: 10, name: 'SANDEVISTAN', img: 'assets/cursor_sandevistan.png', desc: 'Ponteiro azul com rastro seccionado estilo Cyberpunk!' },
{ id: 'canhao', type: 'cursor', rarity: 'RARO', color: '#00d8ff', weight: 10, name: 'MIRA DE CANHÃO', img: 'assets/cursor_canhao.png', desc: 'Mira de escopeta calibre 12 que ejeta cartuchos e causa explosões de 110 partículas!' },
{ id: 'lilbuttn', type: 'cursor', rarity: 'RARO', color: '#00d8ff', weight: 10, name: "LIL' BUTT'N", img: 'assets/cursor_lilbuttn.png', desc: 'Mira pequenininha e vermelha para precisão cirúrgica.' },
{ id: 'coins_70', type: 'coins', amount: 70, rarity: 'COMUM', color: '#cccccc', weight: 22, name: 'BAÚ DE 70 ¢', img: 'assets/moeda.png', desc: '70 moedinhas ¢ adicionadas direto ao seu banco!' },
{ id: 'coins_50', type: 'coins', amount: 50, rarity: 'COMUM', color: '#cccccc', weight: 25, name: 'SACO DE 50 ¢', img: 'assets/moeda.png', desc: '50 moedinhas ¢ adicionadas direto ao seu banco!' },
{ id: 'perk_pack_second', type: 'perk', perkKey: 'second', amount: 2, rarity: 'COMUM', color: '#cccccc', weight: 15, name: '2x SEGUNDA CHANCE', img: 'assets/coracao_asas.png', desc: '+2 Perks passivos Segunda Chance adicionados ao seu estoque!' },
{ id: 'perk_pack_gold', type: 'perk', perkKey: 'gold', amount: 3, rarity: 'COMUM', color: '#cccccc', weight: 15, name: '3x ALVO DOURADO', img: 'assets/moeda.png', desc: '+3 Perks Alvo Dourado adicionados ao seu estoque!' }
];
// --- ESTADO SALVO (LOCALSTORAGE) ---
const defaultSave = {
coins: 0,
bestCombo: 0,
perks: { big: 0, slow: 0, second: 0, gold: 0 },
unlockedCursors: ['default'],
equippedCursor: 'default',
unlockedTargets: ['default'],
equippedTarget: 'default',
unlockedBadges: new Array()
};
let gameData = JSON.parse(JSON.stringify(defaultSave));
function loadGame() {
try {
const saved = localStorage.getItem('clickTheTargetSave');
if (saved) {
const parsed = JSON.parse(saved);
gameData = Object.assign({}, defaultSave, parsed);
gameData.perks = Object.assign({}, defaultSave.perks, parsed.perks || {});
gameData.unlockedBadges = parsed.unlockedBadges || new Array();
}
} catch (e) {
gameData = JSON.parse(JSON.stringify(defaultSave));
}
applyCosmetics();
updateAllUI();
}
function saveGame() {
localStorage.setItem('clickTheTargetSave', JSON.stringify(gameData));
applyCosmetics();
updateAllUI();
}
function setTxt(id, val) {
const el = document.getElementById(id);
if (el) el.textContent = val;
}
function unlockBadge(badgeId) {
if (gameData.unlockedBadges.includes(badgeId)) return;
let badge = null;
for (let i = 0; i < BADGES_DATA.length; i++) {
if (BADGES_DATA[i].id === badgeId) {
badge = BADGES_DATA[i];
break;
}
}
if (!badge) return;
gameData.unlockedBadges.push(badgeId);
saveGame();
const toast = document.getElementById('badge-toast');
const toastTitle = document.getElementById('toast-title');
if (toast && toastTitle) {
toastTitle.textContent = badge.title;
toast.classList.remove('hidden');
toast.style.animation = 'none';
toast.offsetHeight;
toast.style.animation = null;
setTimeout(function() { toast.classList.add('hidden'); }, 3500);
}
}
function renderBadgesPage() {
const listEl = document.getElementById('badges-list');
if (!listEl) return;
listEl.innerHTML = '';
for (let i = 0; i < BADGES_DATA.length; i++) {
const badge = BADGES_DATA[i];
const isUnlocked = gameData.unlockedBadges.includes(badge.id);
const card = document.createElement('div');
card.className = isUnlocked ? 'badge-card unlocked' : 'badge-card';
card.innerHTML =
'' + (isUnlocked ? '★' : '?') + '' +
'' +
'' + badge.title + '' +
'' + badge.desc + '' +
'';
listEl.appendChild(card);
}
setTxt('badges-progress', gameData.unlockedBadges.length + ' / ' + BADGES_DATA.length);
setTxt('menu-badge-count', gameData.unlockedBadges.length + '/' + BADGES_DATA.length);
}
const targetAssets = {
default: 'assets/alvo.png',
navi: 'assets/alvo_navi.png',
peter: 'assets/alvo_peter.png',
esquivo: 'assets/alvo_esquivo.png',
stubborn: 'assets/alvo_stubborn.png',
adios: 'assets/alvo_adios.png'
};
// --- MOTOR DE EFEITOS ESPECIAIS (CARTUCHOS, TESLA, CHUVA DE SANGUE & CHOSEN ONE) ---
let chosenHits = 0;
let chosenStage = 0;
let chosenCutsceneActive = false;
let extraTargetsRemaining = 0;
let lastChosenWaveTime = 0;
let lastChosenTrailTime = 0;
let lastChosenTeslaTime = 0;
const teslaCanvas = document.getElementById('tesla-lightning-canvas');
const teslaCtx = teslaCanvas ? teslaCanvas.getContext('2d') : null;
const bloodCanvas = document.getElementById('blood-rain-canvas');
const bloodCtx = bloodCanvas ? bloodCanvas.getContext('2d') : null;
let teslaBolts = new Array();
let bloodDrops = new Array();
function resizeFxCanvases() {
if (teslaCanvas) {
teslaCanvas.width = window.innerWidth;
teslaCanvas.height = window.innerHeight;
}
if (bloodCanvas) {
bloodCanvas.width = window.innerWidth;
bloodCanvas.height = window.innerHeight;
}
}
window.addEventListener('resize', resizeFxCanvases);
resizeFxCanvases();
function spawnShotgunShell(x, y) {
const shell = document.createElement('div');
shell.className = 'shotgun-shell';
document.body.appendChild(shell);
let sx = x + 12;
let sy = y - 6;
let vx = 3.2 + Math.random() * 2.8;
let vy = -6.5 - Math.random() * 2.5;
let rot = Math.random() * 360;
let vRot = 12 + Math.random() * 14;
function animShell() {
vy += 0.48;
sx += vx;
sy += vy;
rot += vRot;
shell.style.left = sx + 'px';
shell.style.top = sy + 'px';
shell.style.transform = 'translate(-50%, -50%) rotate(' + rot + 'deg)';
if (sy < window.innerHeight + 40) {
requestAnimationFrame(animShell);
} else {
shell.remove();
}
}
requestAnimationFrame(animShell);
}
function spawnTeslaBolt(originX, originY) {
if (!teslaCanvas) return;
const angle = Math.random() * Math.PI * 2;
const dist = 55 + Math.random() * 95;
teslaBolts.push({
anchorX: originX + Math.cos(angle) * dist,
anchorY: originY + Math.sin(angle) * dist,
life: 1.0
});
}
function updateTeslaAndBloodCanvases() {
if (teslaCtx && teslaCanvas) {
teslaCtx.clearRect(0, 0, teslaCanvas.width, teslaCanvas.height);
for (let i = teslaBolts.length - 1; i >= 0; i--) {
const b = teslaBolts[i];
const d = Math.hypot(cursorX - b.anchorX, cursorY - b.anchorY);
if (d > 175 || b.life <= 0) {
teslaBolts.splice(i, 1);
continue;
}
b.life -= 0.035;
teslaCtx.save();
teslaCtx.strokeStyle = 'rgba(255, 60, 120, ' + b.life + ')';
teslaCtx.shadowColor = '#ff1e56';
teslaCtx.shadowBlur = 12;
teslaCtx.lineWidth = 2;
teslaCtx.beginPath();
teslaCtx.moveTo(cursorX, cursorY);
const segments = 6;
for (let s = 1; s < segments; s++) {
const t = s / segments;
const jx = cursorX + (b.anchorX - cursorX) * t + (Math.random() * 18 - 9);
const jy = cursorY + (b.anchorY - cursorY) * t + (Math.random() * 18 - 9);
teslaCtx.lineTo(jx, jy);
}
teslaCtx.lineTo(b.anchorX, b.anchorY);
teslaCtx.stroke();
teslaCtx.fillStyle = 'rgba(255, 180, 210, ' + b.life + ')';
teslaCtx.beginPath();
teslaCtx.arc(b.anchorX, b.anchorY, 3, 0, Math.PI * 2);
teslaCtx.fill();
teslaCtx.restore();
}
}
if (bloodCtx && bloodCanvas && !bloodCanvas.classList.contains('hidden')) {
bloodCtx.clearRect(0, 0, bloodCanvas.width, bloodCanvas.height);
if (bloodDrops.length < 130) {
for (let k = 0; k < 4; k++) {
bloodDrops.push({
x: Math.random() * bloodCanvas.width,
y: -20 - Math.random() * 100,
len: 14 + Math.random() * 20,
speed: 9 + Math.random() * 7,
alpha: 0.35 + Math.random() * 0.45
});
}
}
for (let i = bloodDrops.length - 1; i >= 0; i--) {
const drop = bloodDrops[i];
drop.y += drop.speed;
bloodCtx.strokeStyle = 'rgba(190, 0, 25, ' + drop.alpha + ')';
bloodCtx.lineWidth = 2;
bloodCtx.beginPath();
bloodCtx.moveTo(drop.x, drop.y);
bloodCtx.lineTo(drop.x - 1.5, drop.y + drop.len);
bloodCtx.stroke();
if (drop.y > bloodCanvas.height + 30) {
bloodDrops.splice(i, 1);
}
}
}
}
function applyCosmetics() {
if (cursor) {
cursor.className = '';
cursor.style.transform = 'translate(-50%, -50%)';
if (gameData.equippedCursor !== 'default') {
cursor.classList.add('cursor-' + gameData.equippedCursor);
}
if (gameData.equippedCursor === 'chosenone') {
cursor.classList.add('chosen-stage-' + chosenStage);
}
}
if (target) {
target.src = targetAssets[gameData.equippedTarget] || 'assets/alvo.png';
if (gameData.equippedTarget === 'esquivo') {
target.classList.add('esquivo-glide');
} else {
target.classList.remove('esquivo-glide');
}
}
}

// --- VARIÁVEIS DA PARTIDA ---
    let isPlaying = false;
    let isWaitingFirstClick = false;
    let isPausedForEvent = false;
    let currentRunCoins = 0;
    let timerInterval = null;
    let timeLeft = 1.5;
    let maxTime = 1.5;
    let secondChanceUsedThisMatch = false;
    let clutchStreak = 0;

    let ultCharge = 0;
    const ULT_MAX_CHARGE = 30;
    let tooSlowPrimed = false;
    let tooSlowFrozen = false;
    let tooSlowWhiteMode = false;

    let cannonFastStreak = 0;
    let shootingEEUsed = false;
    let raceEEUsed = false;

    let stubbornVX = 2.2;
    let stubbornVY = 1.8;

    let orbActive = false;
    let orbX = 0;
    let orbY = 0;
    let orbRespawnTurns = 0;

    let activeTurns = { big: 0, slow: 0, gold: 0, secondSlow: 0 };

    // --- FÍSICA DO PONTEIRO, PARALLAX & BOTÕES MAGNÉTICOS ---
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;
    let cursorAngle = 0;
    let lastTrailTime = 0;

    const sandevistanRainbow = [
        'drop-shadow(0 0 8px #00aaff) brightness(1.5) sepia(1) hue-rotate(175deg) saturate(600%)',
        'drop-shadow(0 0 8px #00ff55) brightness(1.5) sepia(1) hue-rotate(85deg) saturate(600%)',
        'drop-shadow(0 0 8px #ffee00) brightness(1.5) sepia(1) hue-rotate(15deg) saturate(600%)',
        'drop-shadow(0 0 8px #ff1133) brightness(1.5) sepia(1) hue-rotate(320deg) saturate(600%)',
        'drop-shadow(0 0 8px #ff44cc) brightness(1.5) sepia(1) hue-rotate(275deg) saturate(600%)',
        'drop-shadow(0 0 8px #aa22ff) brightness(1.5) sepia(1) hue-rotate(235deg) saturate(600%)'
    ];
    let rainbowIndex = 0;

    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;

        const normX = (e.clientX / window.innerWidth) - 0.5;
        const normY = (e.clientY / window.innerHeight) - 0.5;

        if (bgGrid) {
            bgGrid.style.transform = 'translate(' + (-normX * 26) + 'px, ' + (-normY * 26) + 'px)';
        }
        if (bgGlow) {
            bgGlow.style.transform = 'translate(' + (normX * 42) + 'px, ' + (normY * 42) + 'px)';
        }
    });

    document.addEventListener('mousedown', function() {
        if (cursor && !chosenCutsceneActive) {
            cursor.classList.add('cursor-click-pulse');
            setTimeout(function() { cursor.classList.remove('cursor-click-pulse'); }, 90);
        }
    });

    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    for (let i = 0; i < magneticBtns.length; i++) {
        (function(btn) {
            btn.addEventListener('mousemove', function(e) {
                const rect = btn.getBoundingClientRect();
                const offsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
                const offsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
                btn.style.transform = 'translate(' + offsetX + 'px, ' + offsetY + 'px) scale(1.03)';
            });
            btn.addEventListener('mouseleave', function() {
                btn.style.transform = '';
            });
        })(magneticBtns[i]);
    }

    function isGameScreenActive() {
        const gs = document.getElementById('game-screen');
        return gs && gs.classList.contains('active') && !isPausedForEvent;
    }

    function updateMainLoop() {
        const isSlowActive = activeTurns.slow > 0;
        const eqCursor = gameData.equippedCursor;
        const inGame = isGameScreenActive();
        const now = Date.now();

        updateTeslaAndBloodCanvases();

        if (!tooSlowFrozen && !chosenCutsceneActive) {
            let lerpFactor = 1.0;
            if (tooSlowWhiteMode) {
                lerpFactor = 0.08;
            } else if (eqCursor === 'roller') {
                lerpFactor = isSlowActive ? 0.06 : 0.09;
            } else if (isSlowActive) {
                lerpFactor = (eqCursor === 'sandevistan') ? 0.35 : 0.14;
            }

            const dx = mouseX - cursorX;
            const dy = mouseY - cursorY;
            cursorX += dx * lerpFactor;
            cursorY += dy * lerpFactor;

            if (cursor) {
                if (eqCursor === 'roller' && Math.hypot(dx, dy) > 1) {
                    cursorAngle = Math.atan2(dy, dx) * (180 / Math.PI);
                    cursor.style.transform = 'translate(-50%, -50%) rotate(' + cursorAngle + 'deg)';
                } else {
                    cursor.style.transform = 'translate(-50%, -50%)';
                }
                cursor.style.left = cursorX + 'px';
                cursor.style.top = cursorY + 'px';
            }

            const dist = Math.hypot(dx, dy);

            if (eqCursor === 'chosenone' && inGame && isPlaying) {
                if ((chosenStage === 1 || chosenStage === 2) && now - lastChosenWaveTime > 10000) {
                    lastChosenWaveTime = now;
                    const wave = document.createElement('div');
                    wave.className = 'chosen-pulse-wave';
                    wave.style.left = cursorX + 'px';
                    wave.style.top = cursorY + 'px';
                    document.body.appendChild(wave);
                    setTimeout(function() { wave.remove(); }, 2200);

                    const shadow = document.createElement('div');
                    shadow.className = 'chosen-pulse-shadow';
                    shadow.style.left = cursorX + 'px';
                    shadow.style.top = cursorY + 'px';
                    document.body.appendChild(shadow);
                    setTimeout(function() { shadow.remove(); }, 2200);
                }

                if (chosenStage === 2 && now - lastChosenTeslaTime > 4500) {
                    lastChosenTeslaTime = now + Math.random() * 3500;
                    spawnTeslaBolt(cursorX, cursorY);
                }

                if (chosenStage === 3 && dist > 2 && now - lastChosenTeslaTime > 140) {
                    lastChosenTeslaTime = now;
                    spawnTeslaBolt(cursorX, cursorY);
                }

                if (chosenStage === 4 && dist > 1.5 && now - lastChosenTrailTime > 700) {
                    lastChosenTrailTime = now;
                    const cg = document.createElement('div');
                    cg.className = 'chosen-section-ghost';
                    cg.style.left = cursorX + 'px';
                    cg.style.top = cursorY + 'px';
                    document.body.appendChild(cg);
                    setTimeout(function() { cg.remove(); }, 450);
                }

                if (chosenStage === 5 && dist > 1.5 && now - lastChosenTrailTime > 45) {
                    lastChosenTrailTime = now;
                    const cg = document.createElement('div');
                    cg.className = 'chosen-section-ghost';
                    cg.style.left = cursorX + 'px';
                    cg.style.top = cursorY + 'px';
                    document.body.appendChild(cg);
                    setTimeout(function() { cg.remove(); }, 450);
                }
            }

            if (now - lastTrailTime > 32) {
                if (tooSlowWhiteMode && dist > 1.5) {
                    lastTrailTime = now;
                    const g = document.createElement('div');
                    g.className = 'dark-red-ghost';
                    g.style.left = cursorX + 'px';
                    g.style.top = cursorY + 'px';
                    document.body.appendChild(g);
                    setTimeout(function() { g.remove(); }, 450);
                } else if (eqCursor === 'roller' && dist > 2) {
                    lastTrailTime = now;
                    spawnTireMark(cursorX, cursorY, cursorAngle);
                } else if ((eqCursor === 'sandevistan' || isSlowActive) && (dist > 1.5 || eqCursor === 'sandevistan')) {
                    lastTrailTime = now;
                    spawnCursorTrail(cursorX, cursorY, eqCursor === 'sandevistan', isSlowActive);
                }
            }
        }

        if (eqCursor === 'roller' && inGame && (isPlaying || isWaitingFirstClick)) {
            const tRect = target.getBoundingClientRect();
            const tCenterX = tRect.left + tRect.width / 2;
            const tCenterY = tRect.top + tRect.height / 2;
            const hitRadius = (tRect.width / 2) + 16;

            if (Math.hypot(cursorX - tCenterX, cursorY - tCenterY) <= hitRadius) {
                processTargetHit();
            }

            if (isPlaying && currentRunCoins === 7 && !raceEEUsed && timerBarContainer) {
                const barRect = timerBarContainer.getBoundingClientRect();
                if (cursorX >= barRect.left && cursorX <= barRect.right && cursorY >= barRect.top && cursorY <= barRect.bottom + 15) {
                    startRaceEasterEgg();
                }
            }
        }

        if (gameData.equippedTarget === 'stubborn' && inGame && isPlaying) {
            let tx = parseFloat(target.style.left) || window.innerWidth / 2;
            let ty = parseFloat(target.style.top) || window.innerHeight / 2;
            tx += stubbornVX;
            ty += stubbornVY;
            if (tx < 100 || tx > window.innerWidth - 100) stubbornVX *= -1;
            if (ty < 110 || ty > window.innerHeight - 110) stubbornVY *= -1;
            target.style.left = tx + 'px';
            target.style.top = ty + 'px';
        }

        if (eqCursor === 'chased' && inGame && isPlaying && orbActive) {
            const odx = cursorX - orbX;
            const ody = cursorY - orbY;
            const oDist = Math.hypot(odx, ody);
            const orbSpeed = isSlowActive ? 1.8 : 3.4;
            if (oDist > 1) {
                orbX += (odx / oDist) * orbSpeed;
                orbY += (ody / oDist) * orbSpeed;
            }
            policeOrb.style.left = orbX + 'px';
            policeOrb.style.top = orbY + 'px';

            if (oDist < 24) {
                handleMistake('A orbe policial te pegou!');
            }

}
requestAnimationFrame(updateMainLoop);
}
function spawnTireMark(x, y, angle) {
const mark = document.createElement('div');
mark.className = 'tire-mark';
mark.style.left = x + 'px';
mark.style.top = y + 'px';
mark.style.transform = 'translate(-50%, -50%) rotate(' + angle + 'deg)';
document.body.appendChild(mark);
setTimeout(function() { mark.remove(); }, 800);
}
function spawnCursorTrail(x, y, isSandevistan, isSlowActive) {
const ghost = document.createElement('div');
ghost.style.left = x + 'px';
ghost.style.top = y + 'px';
if (isSandevistan) {
ghost.className = 'sandevistan-ghost';
if (isSlowActive) {
ghost.style.filter = sandevistanRainbow[rainbowIndex];
rainbowIndex = (rainbowIndex + 1) % sandevistanRainbow.length;
}
} else if (isSlowActive && cursor) {
ghost.className = 'cursor-trail-ghost';
const computedStyle = window.getComputedStyle(cursor);
ghost.style.backgroundImage = computedStyle.backgroundImage;
ghost.style.width = computedStyle.width;
ghost.style.height = computedStyle.height;
ghost.style.filter = 'drop-shadow(0 0 6px #00b4ff) brightness(1.3)';
}
document.body.appendChild(ghost);
setTimeout(function() { ghost.remove(); }, 350);
}
requestAnimationFrame(updateMainLoop);
// =========================================================================
// CÁPSULA FUTURISTA (CAIXA SURPRESA)
// =========================================================================
let isOpeningCrate = false;
let ambientSparkleInterval = null;
function startLootboxAmbientSparkles() {
stopLootboxAmbientSparkles();
const layer = document.getElementById('lootbox-ambient-layer');
const crate = document.getElementById('mystery-crate');
if (!layer || !crate) return;
ambientSparkleInterval = setInterval(function() {
if (isOpeningCrate) return;
const rect = crate.getBoundingClientRect();
if (rect.width === 0) return;
const sp = document.createElement('div');
sp.className = 'midas-ambient-sparkle';
sp.style.left = (rect.left + Math.random() * rect.width) + 'px';
sp.style.top = (rect.top + Math.random() * rect.height) + 'px';
sp.style.setProperty('--drift-x', (Math.random() * 80 - 40) + 'px');
layer.appendChild(sp);
setTimeout(function() { sp.remove(); }, 2800);
}, 280);
}
function stopLootboxAmbientSparkles() {
if (ambientSparkleInterval) {
clearInterval(ambientSparkleInterval);
ambientSparkleInterval = null;
}
}
function rollCrateReward() {
const availablePool = new Array();
let totalWeight = 0;
for (let i = 0; i < CRATE_POOL.length; i++) {
const item = CRATE_POOL[i];
if (item.type === 'cursor' && gameData.unlockedCursors.includes(item.id)) {
continue;
}
availablePool.push(item);
totalWeight += item.weight;
}
let roll = Math.random() * totalWeight;
for (let i = 0; i < availablePool.length; i++) {
roll -= availablePool[i].weight;
if (roll <= 0) return availablePool[i];
}
return availablePool[availablePool.length - 1];
}
function openSurpriseCrate() {
if (isOpeningCrate) return;
if (gameData.coins < 100) {
alert('Você precisa de 100 ¢ para abrir a Cápsula!');
return;
}
gameData.coins -= 100;
const reward = rollCrateReward();
if (reward.type === 'cursor') {
gameData.unlockedCursors.push(reward.id);
} else if (reward.type === 'coins') {
gameData.coins += reward.amount;
} else if (reward.type === 'perk') {
gameData.perks[reward.perkKey] += (reward.amount || 1);
}
saveGame();
isOpeningCrate = true;
const backdrop = document.getElementById('lootbox-dark-backdrop');
const crate = document.getElementById('mystery-crate');
const targetSymbol = document.getElementById('crate-target-symbol');
const controls = document.getElementById('lootbox-controls');
const explosionLayer = document.getElementById('lootbox-explosion-layer');
explosionLayer.innerHTML = '';
controls.classList.add('hidden');
backdrop.classList.remove('hidden');
crate.className = 'futuristic-capsule crate-drop';
targetSymbol.className = 'futuristic-target';
setTimeout(function() { targetSymbol.classList.add('target-spin-fast'); }, 400);
setTimeout(function() {
crate.classList.remove('crate-drop');
crate.classList.add('crate-shake');
}, 1200);
setTimeout(function() {
crate.classList.remove('crate-shake');
crate.classList.add('opened');
const cRect = crate.getBoundingClientRect();
const originX = cRect.left + cRect.width / 2;
const originY = cRect.top + cRect.height / 2;
for (let i = 0; i < 65; i++) {
const p = document.createElement('div');
p.className = 'rarity-float-particle';
p.style.left = originX + 'px';
p.style.top = originY + 'px';
p.style.backgroundColor = reward.color;
p.style.boxShadow = '0 0 12px 3px ' + reward.color;
explosionLayer.appendChild(p);
(function(particle) {
setTimeout(function() {
const angle = Math.random() * Math.PI * 2;
const dist = 80 + Math.random() * (Math.min(window.innerWidth, window.innerHeight) * 0.45);
particle.style.transform = 'translate(' + (Math.cos(angle) * dist) + 'px, ' + (Math.sin(angle) * dist) + 'px)';
}, 20);
})(p);
}
const card = document.getElementById('reward-card');
const rarityEl = document.getElementById('reward-rarity');
const imgEl = document.getElementById('reward-img');
const nameEl = document.getElementById('reward-name');
const descEl = document.getElementById('reward-desc');
card.style.borderColor = reward.color;
rarityEl.textContent = reward.rarity;
rarityEl.style.color = reward.color;
imgEl.src = reward.img;
nameEl.textContent = reward.name;
nameEl.style.color = reward.color;
descEl.textContent = reward.desc;
card.classList.remove('hidden');
}, 2000);
}
function resetCrateStage() {
isOpeningCrate = false;
document.getElementById('lootbox-dark-backdrop').classList.add('hidden');
document.getElementById('reward-card').classList.add('hidden');
document.getElementById('lootbox-explosion-layer').innerHTML = '';
document.getElementById('lootbox-controls').classList.remove('hidden');
const crate = document.getElementById('mystery-crate');
const targetSymbol = document.getElementById('crate-target-symbol');
crate.className = 'futuristic-capsule';
targetSymbol.className = 'futuristic-target';
updateAllUI();
}
// =========================================================================
// ULTIMATE 1: THE FIGHTER
// =========================================================================
function activateFighterUltimate() {
const overlay = document.getElementById('fighter-overlay');
if (!overlay) return;
ultCharge = 0;
updateAllUI();
isPausedForEvent = true;
clearInterval(timerInterval);
const arenaF = document.getElementById('fighter-arena');
const titleEl = document.getElementById('fighter-phase-title');
const descEl = document.getElementById('fighter-phase-desc');
const dropzone = document.getElementById('fighter-dropzone');
const destroyBtn = document.getElementById('btn-fighter-destroy');
const letterBox = document.getElementById('fighter-letter-box');
const oldMinis = arenaF.querySelectorAll('.fighter-mini-target');
for (let i = 0; i < oldMinis.length; i++) oldMinis[i].remove();
dropzone.classList.add('hidden');
destroyBtn.classList.add('hidden');
letterBox.classList.add('hidden');
overlay.classList.remove('hidden');
let phaseInterval = null;
function failFighter() {
clearInterval(phaseInterval);
overlay.classList.add('hidden');
isPausedForEvent = false;
statusMsg.textContent = 'HABILIDADE FALHOU!';
spawnTarget();
startTimer();
}
function startRound1() {
let time = 6.0;
let remaining = 5;
titleEl.textContent = 'THE FIGHTER - RODADA 1/3';
descEl.innerHTML = 'CLIQUE NOS 5 ALVOS! TEMPO: 6.0s';
for (let i = 0; i < 5; i++) {
const t = document.createElement('div');
t.className = 'fighter-mini-target';
const angle = (i / 5) * Math.PI * 2;
t.style.left = (window.innerWidth / 2 + Math.cos(angle) * 240) + 'px';
t.style.top = (window.innerHeight / 2 + Math.sin(angle) * 160) + 'px';
t.onmousedown = function(e) {
e.stopPropagation();
this.remove();
remaining--;
if (remaining <= 0) {
clearInterval(phaseInterval);
startRound2();
}
};
arenaF.appendChild(t);
}
phaseInterval = setInterval(function() {
time -= 0.1;
setTxt('fighter-timer', Math.max(0, time).toFixed(1));
if (time <= 0) failFighter();
}, 100);
}
function startRound2() {
let time = 6.0;
let insideCount = 0;
titleEl.textContent = 'THE FIGHTER - RODADA 2/3';
descEl.innerHTML = 'ARRASTE OS 5 ALVOS PARA O QUADRADO! 6.0s';
dropzone.classList.remove('hidden');
dropzone.style.display = 'flex';
dropzone.style.zIndex = '15';
const dzLabel = dropzone.querySelector('span');
if (dzLabel) dzLabel.textContent = 'ARRASTE AQUI (0/5)';
destroyBtn.classList.add('hidden');
destroyBtn.style.display = 'none';
const dragTargets = new Array();
for (let i = 0; i < 5; i++) {
const t = document.createElement('div');
t.className = 'fighter-mini-target';
t.style.zIndex = '25';
const angle = (i / 5) * Math.PI * 2 + 0.5;
t.style.left = (window.innerWidth / 2 + Math.cos(angle) * 320) + 'px';
t.style.top = (window.innerHeight / 2 + Math.sin(angle) * 200) + 'px';
t.dataset.inZone = 'false';
let isDragging = false;
t.onmousedown = function(e) {
e.stopPropagation();
isDragging = true;
};
function onMove(e) {
if (!isDragging) return;
t.style.left = e.clientX + 'px';
t.style.top = e.clientY + 'px';
const dzRect = dropzone.getBoundingClientRect();
if (e.clientX >= dzRect.left && e.clientX <= dzRect.right && e.clientY >= dzRect.top && e.clientY <= dzRect.bottom) {
if (t.dataset.inZone === 'false') {
t.dataset.inZone = 'true';
t.style.filter = 'hue-rotate(120deg) drop-shadow(0 0 10px #00ff88)';
insideCount++;
if (dzLabel) dzLabel.textContent = 'ARRASTE AQUI (' + insideCount + '/5)';
if (insideCount >= 5) {
destroyBtn.classList.remove('hidden');
destroyBtn.style.display = 'block';
}
}
}
}
function onUp() { isDragging = false; }
window.addEventListener('mousemove', onMove);
window.addEventListener('mouseup', onUp);
dragTargets.push({ el: t, moveFn: onMove, upFn: onUp });
arenaF.appendChild(t);
}
destroyBtn.onclick = function(e) {
e.stopPropagation();
clearInterval(phaseInterval);
for (let i = 0; i < dragTargets.length; i++) {
window.removeEventListener('mousemove', dragTargets[i].moveFn);
window.removeEventListener('mouseup', dragTargets[i].upFn);
dragTargets[i].el.remove();
}
const dzRect = dropzone.getBoundingClientRect();
const cx = dzRect.left + dzRect.width / 2;
const cy = dzRect.top + dzRect.height / 2;
for (let i = 0; i < 60; i++) {
const tri = document.createElement('div');
tri.className = 'purple-triangle-shard';
tri.style.left = cx + 'px';
tri.style.top = cy + 'px';
const ang = Math.random() * Math.PI * 2;
const dist = 60 + Math.random() * 260;
tri.style.setProperty('--dx', (Math.cos(ang) * dist) + 'px');
tri.style.setProperty('--dy', (Math.sin(ang) * dist) + 'px');
document.body.appendChild(tri);
setTimeout(function() { tri.remove(); }, 750);
}
dropzone.classList.add('hidden');
dropzone.style.display = 'none';
setTimeout(startRound3, 500);
};
phaseInterval = setInterval(function() {
time -= 0.1;
setTxt('fighter-timer', Math.max(0, time).toFixed(1));
if (time <= 0) {
for (let i = 0; i < dragTargets.length; i++) {
window.removeEventListener('mousemove', dragTargets[i].moveFn);
window.removeEventListener('mouseup', dragTargets[i].upFn);
}
dropzone.style.display = 'none';
failFighter();
}
}, 100);
}
function startRound3() {
let time = 6.0;
const word = ['T', 'A', 'R', 'G', 'E', 'T'];
let index = 0;
titleEl.textContent = 'THE FIGHTER - RODADA 3/3';
descEl.innerHTML = 'DIGITE AS LETRAS NO TECLADO! 6.0s';
letterBox.classList.remove('hidden');
setTxt('fighter-current-letter', word[0]);
setTxt('fighter-word-progress', '_ _ _ _ _ _');
function onTypeKey(e) {
if (e.key.toUpperCase() === word[index]) {
index++;
let prog = '';
for (let i = 0; i < word.length; i++) {
prog += (i < index ? word[i] : '_') + ' ';
}
setTxt('fighter-word-progress', prog.trim());
if (index >= word.length) {
clearInterval(phaseInterval);
window.removeEventListener('keydown', onTypeKey);
letterBox.classList.add('hidden');
startFinal5Targets();
} else {
setTxt('fighter-current-letter', word[index]);
}
}
}
window.addEventListener('keydown', onTypeKey);
phaseInterval = setInterval(function() {
time -= 0.1;
setTxt('fighter-timer', Math.max(0, time).toFixed(1));
if (time <= 0) {
window.removeEventListener('keydown', onTypeKey);
failFighter();
}
}, 100);
}
function startFinal5Targets() {
let time = 3.0;
let leftCount = 5;
titleEl.textContent = 'GOLPE FINAL!';
descEl.innerHTML = 'DESTRUA OS 5 ALVOS FINAIS! 3.0s';
for (let i = 0; i < 5; i++) {
const t = document.createElement('div');
t.className = 'fighter-mini-target';
t.style.left = (150 + Math.random() * (window.innerWidth - 300)) + 'px';
t.style.top = (150 + Math.random() * (window.innerHeight - 300)) + 'px';
t.onmousedown = function(e) {
e.stopPropagation();
const r = this.getBoundingClientRect();
spawnHitEffects(r.left + 32, r.top + 32, 1, false);
this.remove();
leftCount--;
if (leftCount <= 0) {
clearInterval(phaseInterval);
overlay.classList.add('hidden');
isPausedForEvent = false;
currentRunCoins += 25;
runCoinsEl.textContent = currentRunCoins;
if (currentRunCoins >= 7) btnCashout.classList.remove('hidden');
statusMsg.textContent = 'THE FIGHTER COMPLETO! (+25 ¢)';
spawnTarget();
startTimer();
}
};
arenaF.appendChild(t);
}
phaseInterval = setInterval(function() {
time -= 0.1;
setTxt('fighter-timer', Math.max(0, time).toFixed(1));
if (time <= 0) failFighter();
}, 100);
}
startRound1();
}
// =========================================================================
// ULTIMATE 2: YOU'RE TOO SLOW.
// =========================================================================
function activateTooSlowUltimate() {
const overlay = document.getElementById('tooslow-overlay');
if (!overlay) return;
ultCharge = 0;
tooSlowPrimed = true;
updateAllUI();
statusMsg.textContent = 'TENTE CLICAR NO ALVO...';
}
function triggerTooSlowSequence() {
tooSlowPrimed = false;
isPausedForEvent = true;
clearInterval(timerInterval);
spawnTarget();
tooSlowFrozen = true;
cursor.classList.add('angry-shake');
statusMsg.textContent = 'ELE ESCAPOU...?!';
const overlay = document.getElementById('tooslow-overlay');
const graphScene = document.getElementById('tooslow-graph-scene');
const whiteDim = document.getElementById('tooslow-white-dimension');
const chartCursor = document.getElementById('chart-cursor-icon');
setTimeout(function() {
overlay.classList.remove('hidden');
graphScene.classList.remove('hidden');
whiteDim.classList.add('hidden');
let progress = 0;
const curveInterval = setInterval(function() {
progress += 0.04;
const x = 35 + progress * 225;
const y = 275 - Math.pow(progress, 3.2) * 260;
chartCursor.style.left = x + 'px';
chartCursor.style.top = y + 'px';
if (progress >= 0.65) {
overlay.classList.add('screen-strobe-shake');
}
if (progress >= 1.0) {
clearInterval(curveInterval);
overlay.classList.remove('screen-strobe-shake');
graphScene.classList.add('hidden');
cursor.classList.remove('angry-shake');
tooSlowFrozen = false;
for (let i = 0; i < 65; i++) {
const bp = document.createElement('div');
bp.className = 'black-explosion-particle';
bp.style.left = (window.innerWidth / 2) + 'px';
bp.style.top = (window.innerHeight / 2) + 'px';
const ang = Math.random() * Math.PI * 2;
const dist = 60 + Math.random() * 450;
bp.style.setProperty('--dx', (Math.cos(ang) * dist) + 'px');
bp.style.setProperty('--dy', (Math.sin(ang) * dist) + 'px');
document.body.appendChild(bp);
setTimeout(function() { bp.remove(); }, 800);
}
startTooSlowWhiteDimension();
}
}, 50);
}, 900);
}
function startTooSlowWhiteDimension() {
tooSlowWhiteMode = true;
cursor.classList.add('dark-red-pulse');
const overlay = document.getElementById('tooslow-overlay');
const whiteDim = document.getElementById('tooslow-white-dimension');
const dimArena = document.getElementById('tooslow-dim-arena');
const counterEl = document.getElementById('tooslow-dim-counter');
dimArena.innerHTML = '';
whiteDim.classList.remove('hidden');
let clicksCount = 0;
counterEl.textContent = '0 / 20';
function spawnWhiteDimTarget() {
const t = document.createElement('img');
t.src = targetAssets[gameData.equippedTarget] || 'assets/alvo.png';
t.className = 'dim-white-target';
t.style.left = (100 + Math.random() * (window.innerWidth - 200)) + 'px';
t.style.top = (100 + Math.random() * (window.innerHeight - 200)) + 'px';
t.onmousedown = function(e) {
e.stopPropagation();
clicksCount++;
counterEl.textContent = clicksCount + ' / 20';
spawnWhiteDimTarget();
spawnWhiteDimTarget();
if (clicksCount >= 20) {
const allTargets = dimArena.querySelectorAll('.dim-white-target');
for (let i = 0; i < allTargets.length; i++) {
const r = allTargets[i].getBoundingClientRect();
const bp = document.createElement('div');
bp.className = 'black-explosion-particle';
bp.style.left = (r.left + 30) + 'px';
bp.style.top = (r.top + 30) + 'px';
const ang = Math.random() * Math.PI * 2;
bp.style.setProperty('--dx', (Math.cos(ang) * 180) + 'px');
bp.style.setProperty('--dy', (Math.sin(ang) * 180) + 'px');
document.body.appendChild(bp);
setTimeout(function() { bp.remove(); }, 700);
}
dimArena.innerHTML = '';
whiteDim.classList.add('hidden');
overlay.classList.add('hidden');
cursor.classList.remove('dark-red-pulse');
tooSlowWhiteMode = false;
isPausedForEvent = false;
currentRunCoins += 25;
runCoinsEl.textContent = currentRunCoins;
if (currentRunCoins >= 7) btnCashout.classList.remove('hidden');
statusMsg.textContent = "YOU'RE TOO SLOW. COMPLETO! (+25 ¢)";
spawnTarget();
startTimer();
}
};
dimArena.appendChild(t);
}
spawnWhiteDimTarget();
spawnWhiteDimTarget();
}

 // --- EFEITOS VISUAIS DE IMPACTO NA ARENA ---
    function spawnHitEffects(x, y, gainedAmount, isGold) {
        const ripple = document.createElement('div');
        ripple.className = isGold ? 'hit-ripple gold' : 'hit-ripple';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        arena.appendChild(ripple);
        setTimeout(function() { ripple.remove(); }, 400);

        const plus = document.createElement('div');
        plus.className = isGold ? 'floating-plus gold' : 'floating-plus';
        plus.textContent = '+' + gainedAmount;
        plus.style.left = x + 'px';
        plus.style.top = (y - 18) + 'px';
        arena.appendChild(plus);
        setTimeout(function() { plus.remove(); }, 600);

        if (gameData.equippedTarget === 'adios') {
            const ghost = document.createElement('div');
            ghost.className = 'adios-ghost';
            ghost.style.left = x + 'px';
            ghost.style.top = y + 'px';
            arena.appendChild(ghost);
            setTimeout(function() { ghost.remove(); }, 600);
            return;
        }

        if (gameData.equippedTarget === 'esquivo') return;

        if (gameData.equippedCursor === 'midas') {
            for (let i = 0; i < 14; i++) {
                const m = document.createElement('div');
                m.className = 'midas-shard';
                m.style.left = (x + (Math.random() * 40 - 20)) + 'px';
                m.style.top = (y + (Math.random() * 40 - 20)) + 'px';
                m.style.setProperty('--dx', (Math.random() * 100 - 50) + 'px');
                arena.appendChild(m);
                setTimeout(function() { m.remove(); }, 750);
            }
            return;
        }

        if (gameData.equippedCursor === 'canhao') {
            spawnShotgunShell(cursorX, cursorY);
            const explosionColors = [
                { bg: '#ffff33', glow: '#ffdd00' },
                { bg: '#ff7700', glow: '#ff4400' },
                { bg: '#ff1a1a', glow: '#ff0000' },
                { bg: '#ffffff', glow: '#ffffff' }
            ];
            for (let i = 0; i < 110; i++) {
                const p = document.createElement('div');
                p.className = 'explosion-particle';
                p.style.left = x + 'px';
                p.style.top = y + 'px';
                p.style.width = (8 + Math.random() * 8) + 'px';
                p.style.height = p.style.width;
                const colorObj = explosionColors[Math.floor(Math.random() * explosionColors.length)];
                p.style.backgroundColor = colorObj.bg;
                p.style.boxShadow = '0 0 14px 4px ' + colorObj.glow;
                const angle = Math.random() * Math.PI * 2;
                const distance = 45 + Math.random() * 240;
                p.style.setProperty('--dx', (Math.cos(angle) * distance) + 'px');
                p.style.setProperty('--dy', (Math.sin(angle) * distance) + 'px');
                arena.appendChild(p);
                setTimeout(function() { p.remove(); }, 650);
            }
            return;
        }

        if (gameData.equippedCursor === 'chosenone') {
            const cColors = chosenStage >= 5 ? ['#dc143c', '#ff0033', '#ffd700'] : ['#ff2233', '#ffd700', '#ffffff'];
            for (let i = 0; i < 16; i++) {
                const sp = document.createElement('div');
                sp.className = 'shard';
                sp.style.left = x + 'px';
                sp.style.top = y + 'px';
                sp.style.backgroundColor = cColors[Math.floor(Math.random() * cColors.length)];
                const ang = Math.random() * Math.PI * 2;
                const dist = 35 + Math.random() * 85;
                sp.style.setProperty('--dx', (Math.cos(ang) * dist) + 'px');
                sp.style.setProperty('--dy', (Math.sin(ang) * dist) + 'px');
                arena.appendChild(sp);
                setTimeout(function() { sp.remove(); }, 450);
            }
        }

        const shardColors = isGold ? ['#ffd700', '#fff3a1', '#ffaa00'] : ['#ff3b5c', '#ffffff', '#ff8fa3'];
        for (let i = 0; i < 10; i++) {
            const shard = document.createElement('div');
            shard.className = 'shard';
            shard.style.left = x + 'px';
            shard.style.top = y + 'px';
            shard.style.backgroundColor = shardColors[Math.floor(Math.random() * shardColors.length)];
            const angle = Math.random() * Math.PI * 2;
            const distance = 40 + Math.random() * 70;
            shard.style.setProperty('--dx', (Math.cos(angle) * distance) + 'px');
            shard.style.setProperty('--dy', (Math.sin(angle) * distance) + 'px');
            arena.appendChild(shard);
            setTimeout(function() { shard.remove(); }, 450);
        }
    }

    function spawnEsquivoTrail(oldX, oldY, newX, newY) {
        const steps = 5;
        for (let i = 0; i < steps; i++) {
            (function(stepIndex) {
                setTimeout(function() {
                    const t = stepIndex / steps;
                    const ghost = document.createElement('div');
                    ghost.className = 'esquivo-trail';
                    ghost.style.left = (oldX + (newX - oldX) * t) + 'px';
                    ghost.style.top = (oldY + (newY - oldY) * t) + 'px';
                    arena.appendChild(ghost);
                    setTimeout(function() { ghost.remove(); }, 350);
                }, stepIndex * 25);
            })(i);
        }
    }

    // --- NAVEGAÇÃO COM TRANSIÇÃO EM DEGRADÊ PRETO E UI ---
    let isTransitioningScreen = false;
    function showScreen(screenId) {
        if (document.activeElement) document.activeElement.blur();
        const curtain = document.getElementById('screen-transition-curtain');

        function switchNow() {
            for (let i = 0; i < screens.length; i++) {
                screens[i].classList.remove('active');
            }
            const targetScreen = document.getElementById(screenId);
            if (targetScreen) targetScreen.classList.add('active');

            if (screenId === 'lootbox-screen') {
                resetCrateStage();
                startLootboxAmbientSparkles();
            } else {
                stopLootboxAmbientSparkles();
            }
            updateAllUI();
        }

        if (!curtain || isTransitioningScreen) {
            switchNow();
            return;
        }

        isTransitioningScreen = true;
        curtain.classList.add('active');
        setTimeout(function() {
            switchNow();
            curtain.classList.remove('active');
            setTimeout(function() {
                isTransitioningScreen = false;
            }, 240);
        }, 220);
    }

    function updateAllUI() {
        setTxt('menu-coins', gameData.coins);
        setTxt('menu-best-combo', gameData.bestCombo);
        setTxt('shop-coins', gameData.coins);
        setTxt('lootbox-coins', gameData.coins);
        renderBadgesPage();

        setTxt('inv-big', gameData.perks.big);
        setTxt('inv-slow', gameData.perks.slow);
        setTxt('inv-gold', gameData.perks.gold);
        setTxt('inv-second', gameData.perks.second);

        setTxt('shop-inv-big', gameData.perks.big);
        setTxt('shop-inv-slow', gameData.perks.slow);
        setTxt('shop-inv-gold', gameData.perks.gold);
        setTxt('shop-inv-second', gameData.perks.second);

        const ultSlot = document.getElementById('ult-hud-slot');
        const eqCursor = gameData.equippedCursor;
        if (ultSlot) {
            if (eqCursor === 'fighter' || eqCursor === 'tooslow') {
                ultSlot.classList.remove('hidden');
                setTxt('ult-name', eqCursor === 'fighter' ? 'THE FIGHTER' : "YOU'RE TOO SLOW.");
                const chargeEl = document.getElementById('ult-charge-text');
                if (chargeEl) {
                    if (ultCharge >= ULT_MAX_CHARGE) {
                        chargeEl.textContent = 'PRONTA! [ESPAÇO]';
                        chargeEl.style.color = '#00ff88';
                    } else {
                        chargeEl.textContent = 'CARGA: ' + ultCharge + '/' + ULT_MAX_CHARGE;
                        chargeEl.style.color = '#b84dff';
                    }
                }
            } else if (eqCursor === 'chosenone') {
                ultSlot.classList.remove('hidden');
                setTxt('ult-name', 'THE CHOSEN ONE');
                const chargeEl = document.getElementById('ult-charge-text');
                if (chargeEl) {
                    chargeEl.textContent = 'ESTÁGIO ' + chosenStage + '/5 (' + chosenHits + ' ALVOS)';
                    chargeEl.style.color = chosenStage >= 5 ? '#ff3b5c' : '#ffd700';
                }
            } else {
                ultSlot.classList.add('hidden');
            }
        }

        const badgeBig = document.getElementById('active-big');
        const badgeSlow = document.getElementById('active-slow');
        const badgeGold = document.getElementById('active-gold');
        const statusSecond = document.getElementById('status-second');

        if (badgeBig) {
            if (activeTurns.big > 0) {
                badgeBig.style.display = 'block';
                badgeBig.textContent = 'ATIVO: ' + activeTurns.big + ' turnos';
                target.classList.add('big-target');
            } else {
                badgeBig.style.display = 'none';
                target.classList.remove('big-target');
            }
        }

        if (activeTurns.slow > 0) slowmoVignette.classList.remove('hidden');
        else slowmoVignette.classList.add('hidden');

        if (badgeSlow) {
            if (activeTurns.slow > 0 || activeTurns.secondSlow > 0) {
                badgeSlow.style.display = 'block';
                const turns = Math.max(activeTurns.slow, activeTurns.secondSlow);

badgeSlow.textContent = activeTurns.secondSlow > 0 ? '4.0s: ' + turns + ' turnos' : 'ATIVO: ' + turns + ' turnos';
} else {
badgeSlow.style.display = 'none';
}
}
if (badgeGold) {
if (activeTurns.gold > 0 || gameData.equippedCursor === 'midas' || (gameData.equippedCursor === 'chosenone' && chosenStage >= 5)) {
badgeGold.style.display = 'block';
badgeGold.textContent = activeTurns.gold > 0 ? '2X: ' + activeTurns.gold + ' turnos' : (gameData.equippedCursor === 'chosenone' ? '3X DESPERTO' : 'MIDAS ATIVO');
target.classList.add('gold-target');
} else {
badgeGold.style.display = 'none';
target.classList.remove('gold-target');
}
}
if (statusSecond) {
if (gameData.perks.second > 0 && !secondChanceUsedThisMatch) {
statusSecond.style.display = 'block';
statusSecond.textContent = 'PRONTA';
statusSecond.style.color = '#00ff88';
} else if (secondChanceUsedThisMatch) {
statusSecond.style.display = 'block';
statusSecond.textContent = 'JÁ USADA';
statusSecond.style.color = '#888';
} else {
statusSecond.style.display = 'none';
}
}
const skinBtns = document.querySelectorAll('.skin-btn');
for (let i = 0; i < skinBtns.length; i++) {
const btn = skinBtns[i];
const type = btn.dataset.type;
const id = btn.dataset.id;
const cost = parseInt(btn.dataset.cost);
const unlockedList = type === 'cursor' ? gameData.unlockedCursors : gameData.unlockedTargets;
const equippedId = type === 'cursor' ? gameData.equippedCursor : gameData.equippedTarget;
btn.classList.remove('equipped');
if (equippedId === id) {
btn.textContent = 'EQUIPADO';
btn.classList.add('equipped');
} else if (unlockedList.includes(id)) {
btn.textContent = 'EQUIPAR';
} else {
btn.textContent = 'COMPRAR (' + cost + ' ¢)';
}
}
const crateBtns = document.querySelectorAll('.crate-equip-btn');
for (let i = 0; i < crateBtns.length; i++) {
const btn = crateBtns[i];
const id = btn.dataset.id;
const isUnlocked = gameData.unlockedCursors.includes(id);
const isEquipped = gameData.equippedCursor === id;
btn.classList.remove('equipped', 'locked');
if (isEquipped) {
btn.textContent = 'EQUIPADO';
btn.classList.add('equipped');
} else if (isUnlocked) {
btn.textContent = 'EQUIPAR';
} else {
btn.textContent = 'BLOQUEADO (CAIXA)';
btn.classList.add('locked');
}
}
}
// --- PARTIDA ---
function spawnPoliceOrb() {
orbActive = true;
orbRespawnTurns = 0;
const side = Math.floor(Math.random() * 4);
if (side === 0) { orbX = 20; orbY = Math.random() * window.innerHeight; }
else if (side === 1) { orbX = window.innerWidth - 20; orbY = Math.random() * window.innerHeight; }
else if (side === 2) { orbX = Math.random() * window.innerWidth; orbY = 20; }
else { orbX = Math.random() * window.innerWidth; orbY = window.innerHeight - 20; }
policeOrb.style.left = orbX + 'px';
policeOrb.style.top = orbY + 'px';
policeOrb.classList.remove('hidden');
}
function clearExtraTargets() {
const extras = arena.querySelectorAll('.extra-arena-target');
for (let i = 0; i < extras.length; i++) extras[i].remove();
extraTargetsRemaining = 0;
target.classList.remove('hidden');
}
function triggerChosenStage5Cutscene(onComplete) {
chosenCutsceneActive = true;
isPausedForEvent = true;
clearInterval(timerInterval);
statusMsg.textContent = 'DESPERTAR...';
const startX = cursorX;
const startY = cursorY;
const endX = window.innerWidth / 2;
const endY = window.innerHeight / 2;
let moveProg = 0;
const glideInterval = setInterval(function() {
moveProg += 0.035;
const ease = 1 - Math.pow(1 - Math.min(1, moveProg), 3);
cursorX = startX + (endX - startX) * ease;
cursorY = startY + (endY - startY) * ease;
if (cursor) {
cursor.style.left = cursorX + 'px';
cursor.style.top = cursorY + 'px';
}
if (moveProg >= 1) {
clearInterval(glideInterval);
const spikes4 = cursor ? cursor.querySelector('.co-spikes-4') : null;
if (spikes4) spikes4.style.animation = 'chosenPinwheelSpin 0.18s linear infinite';
const flash = document.createElement('div');
flash.id = 'chosen-whiteout-flash';
document.body.appendChild(flash);
void flash.offsetWidth;
flash.style.opacity = '1';
setTimeout(function() {
chosenStage = 5;
if (spikes4) spikes4.style.animation = '';
applyCosmetics();
if (bloodCanvas) bloodCanvas.classList.remove('hidden');
flash.remove();
const cols = 6;
const rows = 4;
const cellW = window.innerWidth / cols;
const cellH = window.innerHeight / rows;
for (let r = 0; r < rows; r++) {
for (let c = 0; c < cols; c++) {
const shard = document.createElement('div');
shard.className = 'screen-glass-shard';
shard.style.left = (c * cellW) + 'px';
shard.style.top = (r * cellH) + 'px';
shard.style.width = (cellW + 4) + 'px';
shard.style.height = (cellH + 4) + 'px';
shard.style.clipPath = 'polygon(4% 0%, 96% 6%, 100% 94%, 0% 100%)';
document.body.appendChild(shard);
(function(el) {
let sy = 0;
let vy = 2 + Math.random() * 5;
let vx = (Math.random() - 0.5) * 4;
let sx = 0;
let rot = 0;
let vRot = (Math.random() - 0.5) * 8;
function fallShard() {
vy += 0.55;
sy += vy;
sx += vx;
rot += vRot;
el.style.transform = 'translate(' + sx + 'px, ' + sy + 'px) rotate(' + rot + 'deg)';
if (sy < window.innerHeight + 200) {
requestAnimationFrame(fallShard);
} else {
el.remove();
}
}
requestAnimationFrame(fallShard);
})(shard);
}
}
setTimeout(function() {
chosenCutsceneActive = false;
isPausedForEvent = false;
statusMsg.textContent = 'THE CHOSEN ONE DESPERTOU! (3x ¢)';
if (onComplete) onComplete();
}, 750);
}, 950);
}
}, 20);
}
function startMatch() {
if (document.activeElement) document.activeElement.blur();
isPlaying = false;
isWaitingFirstClick = true;
isPausedForEvent = false;
currentRunCoins = 0;
secondChanceUsedThisMatch = false;
clutchStreak = 0;
cannonFastStreak = 0;
shootingEEUsed = false;
raceEEUsed = false;
orbActive = false;
orbRespawnTurns = 0;
ultCharge = 0;
tooSlowPrimed = false;
tooSlowFrozen = false;
tooSlowWhiteMode = false;
chosenHits = 0;
chosenStage = 0;
chosenCutsceneActive = false;
teslaBolts = new Array();
bloodDrops = new Array();
if (bloodCanvas) bloodCanvas.classList.add('hidden');
clearExtraTargets();
applyCosmetics();
activeTurns = { big: 0, slow: 0, gold: 0, secondSlow: 0 };
runCoinsEl.textContent = '0';
btnCashout.classList.add('hidden');
slowmoVignette.classList.add('hidden');
policeOrb.classList.add('hidden');
timerBar.style.width = '100%';
timerBar.style.background = '#ff3b5c';
if (gameData.equippedCursor === 'roller') {
statusMsg.textContent = 'PASSE O CARRINHO NO ALVO PARA COMEÇAR';
} else {
statusMsg.textContent = 'CLIQUE NO ALVO PARA COMEÇAR';
}
target.classList.remove('esquivo-glide');
target.style.left = (window.innerWidth / 2) + 'px';
target.style.top = (window.innerHeight / 2) + 'px';
if (gameData.equippedTarget === 'esquivo') {
setTimeout(function() { target.classList.add('esquivo-glide'); }, 50);
}
showScreen('game-screen');
}
function spawnSingleExtraTarget() {
const marginX = 110;
const marginTop = 120;
const marginBottom = 120;
const rx = Math.floor(Math.random() * (window.innerWidth - marginX * 2)) + marginX;
const ry = Math.floor(Math.random() * (window.innerHeight - marginTop - marginBottom)) + marginTop;
const ex = document.createElement('img');
ex.src = targetAssets[gameData.equippedTarget] || 'assets/alvo.png';
ex.className = 'extra-arena-target';
ex.draggable = false;
if (activeTurns.big > 0) ex.classList.add('big-target');
if (activeTurns.gold > 0) ex.classList.add('gold-target');
ex.style.left = rx + 'px';
ex.style.top = ry + 'px';
ex.onmousedown = function(e) {
e.stopPropagation();
if (isPausedForEvent) return;
const r = this.getBoundingClientRect();
const hx = r.left + r.width / 2;
const hy = r.top + r.height / 2;
this.remove();
extraTargetsRemaining--;
registerChosenHitAndCoins(hx, hy);
if (extraTargetsRemaining <= 0 && target.classList.contains('hidden')) {
finishMultiTargetWave();
}
};
arena.appendChild(ex);
}
function finishMultiTargetWave() {
if (activeTurns.big > 0) activeTurns.big--;
if (activeTurns.slow > 0) activeTurns.slow--;
if (activeTurns.gold > 0) activeTurns.gold--;
if (activeTurns.secondSlow > 0) activeTurns.secondSlow--;
updateAllUI();
if (currentRunCoins >= 7) btnCashout.classList.remove('hidden');
if (gameData.equippedCursor === 'chosenone' && chosenHits >= 75 && chosenStage < 5) {
triggerChosenStage5Cutscene(function() {
spawnTarget();
startTimer();
});
return;
}
spawnTarget();
startTimer();
}
function spawnTarget() {
clearExtraTargets();
const oldX = parseFloat(target.style.left) || window.innerWidth / 2;
const oldY = parseFloat(target.style.top) || window.innerHeight / 2;
const marginX = 110;
const marginTop = 120;
const marginBottom = 120;
const randomX = Math.floor(Math.random() * (window.innerWidth - marginX * 2)) + marginX;
const randomY = Math.floor(Math.random() * (window.innerHeight - marginTop - marginBottom)) + marginTop;
if (gameData.equippedTarget === 'esquivo') {
spawnEsquivoTrail(oldX, oldY, randomX, randomY);
}
target.style.left = randomX + 'px';
target.style.top = randomY + 'px';
target.classList.remove('target-spawn-pop');
void target.offsetWidth;
target.classList.add('target-spawn-pop');
if (gameData.equippedCursor === 'chosenone' && isPlaying) {
if (chosenStage === 4) {
extraTargetsRemaining = 1;
spawnSingleExtraTarget();
} else if (chosenStage === 5) {
extraTargetsRemaining = 2;
spawnSingleExtraTarget();
spawnSingleExtraTarget();
}
}
}
function startTimer() {
clearInterval(timerInterval);
if (isPausedForEvent) return;
if (activeTurns.secondSlow > 0) {
maxTime = 4.0;
timerBar.style.background = '#00f0ff';
} else if (gameData.equippedCursor === 'chosenone' && chosenStage === 5) {
maxTime = 3.0;
timerBar.style.background = '#dc143c';
} else if (activeTurns.slow > 0 || (gameData.equippedCursor === 'chosenone' && chosenStage === 4)) {
maxTime = 2.5;
timerBar.style.background = '#ffd700';
} else {
maxTime = 1.5;
timerBar.style.background = '#ff3b5c';
}
timeLeft = maxTime;
timerInterval = setInterval(function() {
if (isPausedForEvent) return;
timeLeft -= 0.02;
const percent = Math.max(0, (timeLeft / maxTime) * 100);
timerBar.style.width = percent + '%';
if (timeLeft <= 0) {
handleMistake('O tempo acabou!');
}
}, 20);
}
function calculateGainedCoins() {
const eq = gameData.equippedCursor;
let base = 1;
if (eq === 'midas') {
base = (Math.random() < 0.30) ? 2 : 1;
} else if (eq === 'chased') {
base = 2;
} else if (eq === 'chosenone' && chosenStage >= 5) {
base = 3;
} else if (eq === 'mrpercent') {
const roll = Math.random() * 100;
if (roll < 0.05) base = 1000;
else if (roll < 1.55) base = 250;
else if (roll < 5.55) base = 100;
else if (roll < 15.55) base = 50;
else if (roll < 45.55) base = 2;
else base = 1;
}
if (activeTurns.gold > 0) {
base *= 2;
}
return base;
}
function registerChosenHitAndCoins(hitX, hitY) {
const isGold = activeTurns.gold > 0 || gameData.equippedCursor === 'midas' || (gameData.equippedCursor === 'chosenone' && chosenStage >= 5);
const gained = calculateGainedCoins();
spawnHitEffects(hitX, hitY, gained, isGold);
currentRunCoins += gained;
runCoinsEl.textContent = currentRunCoins;
if (gameData.equippedCursor === 'chosenone') {
chosenHits++;
const newStage = Math.min(5, Math.floor(chosenHits / 15));
if (newStage > chosenStage && newStage < 5) {
chosenStage = newStage;
applyCosmetics();
statusMsg.textContent = 'THE CHOSEN ONE — ESTÁGIO ' + chosenStage + '!';
}
}
}
function processTargetHit() {
if (isPausedForEvent) return;
if (tooSlowPrimed && isPlaying) {
triggerTooSlowSequence();
return;
}
const rect = target.getBoundingClientRect();
const hitX = rect.left + rect.width / 2;
const hitY = rect.top + rect.height / 2;
if (isWaitingFirstClick) {
isWaitingFirstClick = false;
isPlaying = true;
statusMsg.textContent = 'NÃO ERRE!';
if (gameData.equippedCursor === 'chased') {
spawnPoliceOrb();
}
} else if (isPlaying) {
if (timeLeft <= 0.5) {
clutchStreak++;
if (clutchStreak >= 3) unlockBadge('close_call');
} else {
clutchStreak = 0;
}
if (gameData.equippedCursor === 'canhao' && !shootingEEUsed) {
if (timeLeft > (maxTime / 2)) {
cannonFastStreak++;
if (cannonFastStreak >= 3) {
startShootingGalleryEasterEgg();
return;
}
} else {
cannonFastStreak = 0;
}
}
}
if (!isPlaying) return;
if ((gameData.equippedCursor === 'fighter' || gameData.equippedCursor === 'tooslow') && ultCharge < ULT_MAX_CHARGE) {
ultCharge++;
}
registerChosenHitAndCoins(hitX, hitY);
if (extraTargetsRemaining > 0) {
target.classList.add('hidden');
return;
}
if (gameData.equippedCursor === 'chased' && !orbActive && orbRespawnTurns > 0) {
orbRespawnTurns--;
if (orbRespawnTurns === 0) {
spawnPoliceOrb();
}
}
finishMultiTargetWave();
}
target.addEventListener('mousedown', function(e) {
e.stopPropagation();
if (gameData.equippedCursor === 'roller') return;
processTargetHit();
});
arena.addEventListener('mousedown', function() {
if (isPausedForEvent) return;
if (gameData.equippedCursor === 'roller') return;
if (isPlaying) {
handleMistake('Você clicou fora do alvo!');
}
});
// --- EASTER EGG 1: HORA DO TIRO (QUEDA COM FÍSICA + COOLDOWN 0.3s) ---
function startShootingGalleryEasterEgg() {
shootingEEUsed = true;
isPausedForEvent = true;
clearInterval(timerInterval);
const overlay = document.getElementById('shooting-gallery-overlay');
const fallingArena = document.getElementById('gallery-falling-arena');
const timerEl = document.getElementById('ee-shoot-timer');
const leftEl = document.getElementById('ee-shoot-left');
fallingArena.innerHTML = '';
overlay.classList.remove('hidden');
const totalTargets = 6;
let destroyedCount = 0;
let eeTime = 14.0;
let lastShotTime = 0;
leftEl.textContent = totalTargets;
const fallingObjs = new Array();
for (let i = 0; i < totalTargets; i++) {
const el = document.createElement('div');
el.className = 'falling-gallery-target';
const x = 120 + (i * ((window.innerWidth - 240) / (totalTargets - 1)));
const y = -60 - (i * 110);
el.style.left = x + 'px';
el.style.top = y + 'px';
fallingArena.appendChild(el);
const obj = {
el: el,
x: x,
y: y,
vx: (Math.random() - 0.5) * 2.2,
vy: 1.8 + Math.random() * 1.1,
hp: 4,
dead: false
};
el.onmousedown = function(e) {
e.stopPropagation();
if (obj.dead) return;
const now = Date.now();
if (now - lastShotTime < 300) return;
lastShotTime = now;
spawnShotgunShell(cursorX, cursorY);
obj.hp--;
obj.vy = -2.2;
obj.vx = (Math.random() - 0.5) * 5;
const rect = el.getBoundingClientRect();
const cx = rect.left + rect.width / 2;
const cy = rect.top + rect.height / 2;
spawnHitEffects(cx, cy, 1, false);
currentRunCoins++;
runCoinsEl.textContent = currentRunCoins;
if (obj.hp === 3) el.classList.add('dmg-1');
else if (obj.hp === 2) el.classList.add('dmg-2');
else if (obj.hp === 1) el.classList.add('dmg-3');
else if (obj.hp <= 0) {
obj.dead = true;
el.remove();
destroyedCount++;
leftEl.textContent = totalTargets - destroyedCount;
for (let s = 0; s < 16; s++) {
const sh = document.createElement('div');
sh.className = 'midas-shard';
sh.style.background = '#ff3b5c';
sh.style.boxShadow = '0 0 6px #ff3b5c';
sh.style.left = (cx + (Math.random() * 40 - 20)) + 'px';
sh.style.top = (cy + (Math.random() * 40 - 20)) + 'px';
sh.style.setProperty('--dx', (Math.random() * 140 - 70) + 'px');
fallingArena.appendChild(sh);
setTimeout(function() { sh.remove(); }, 750);
}
if (destroyedCount >= totalTargets) {
clearInterval(physLoop);
clearInterval(eeInterval);
unlockBadge('ee_shooting');
endShootingGalleryEasterEgg(overlay);
}
}
};
fallingObjs.push(obj);
}
const physLoop = setInterval(function() {
for (let i = 0; i < fallingObjs.length; i++) {
const o = fallingObjs[i];
if (o.dead) continue;
o.vy = Math.min(3.6, o.vy + 0.08);
o.x += o.vx;
o.y += o.vy;
if (o.x < 70 || o.x > window.innerWidth - 70) o.vx *= -1;
if (o.y > window.innerHeight + 50) o.y = -50;
o.el.style.left = o.x + 'px';
o.el.style.top = o.y + 'px';
}
}, 20);
const eeInterval = setInterval(function() {
eeTime -= 0.1;
timerEl.textContent = Math.max(0, eeTime).toFixed(1);
if (eeTime <= 0) {
clearInterval(physLoop);
clearInterval(eeInterval);
endShootingGalleryEasterEgg(overlay);
}
}, 100);
}
function endShootingGalleryEasterEgg(overlay) {
overlay.classList.add('hidden');
isPausedForEvent = false;
if (currentRunCoins >= 7) btnCashout.classList.remove('hidden');
spawnTarget();
startTimer();
}
// --- EASTER EGG 2: CORRIDA ---
function startRaceEasterEgg() {
raceEEUsed = true;
isPausedForEvent = true;
clearInterval(timerInterval);
const overlay = document.getElementById('race-overlay');
const track = document.getElementById('race-track');
const car = document.getElementById('race-car');
const coinsEl = document.getElementById('ee-race-coins');
const timerEl = document.getElementById('ee-race-timer');
const oldCoins = track.querySelectorAll('.race-coin');
for (let i = 0; i < oldCoins.length; i++) oldCoins[i].remove();
overlay.classList.remove('hidden');
let carX = 40;
let carY = 80;
let collected = 0;
let raceTime = 20.0;
const totalCoins = 15;
coinsEl.textContent = '0';
const coinElements = new Array();
for (let i = 0; i < totalCoins; i++) {
const c = document.createElement('div');
c.className = 'race-coin';
const cx = 100 + (i * ((track.clientWidth - 140) / totalCoins));
const cy = 35 + Math.random() * 90;
c.style.left = cx + 'px';
c.style.top = cy + 'px';
track.appendChild(c);
coinElements.push({ el: c, x: cx, y: cy, taken: false });
}
const keysPressed = {};
function onKeyDown(e) { keysPressed[e.key.toLowerCase()] = true; }
function onKeyUp(e) { keysPressed[e.key.toLowerCase()] = false; }
window.addEventListener('keydown', onKeyDown);
window.addEventListener('keyup', onKeyUp);
const raceLoop = setInterval(function() {
const speed = 6;
let angle = 0;
if (keysPressed['w'] || keysPressed['arrowup']) { carY -= speed; angle = -90; }
if (keysPressed['s'] || keysPressed['arrowdown']) { carY += speed; angle = 90; }
if (keysPressed['a'] || keysPressed['arrowleft']) { carX -= speed; angle = 180; }
if (keysPressed['d'] || keysPressed['arrowright']) { carX += speed; angle = 0; }
carX = Math.max(22, Math.min(track.clientWidth - 22, carX));
carY = Math.max(22, Math.min(track.clientHeight - 22, carY));
car.style.left = carX + 'px';
car.style.top = carY + 'px';
car.style.transform = 'translate(-50%, -50%) rotate(' + angle + 'deg)';
for (let i = 0; i < coinElements.length; i++) {
const item = coinElements[i];
if (!item.taken && Math.hypot(carX - item.x, carY - item.y) < 30) {
item.taken = true;
item.el.remove();
collected++;
coinsEl.textContent = collected;
if (collected >= totalCoins) {
finishRace(true);
return;
}
}
}
}, 20);
const raceTimer = setInterval(function() {
raceTime -= 0.1;
timerEl.textContent = Math.max(0, raceTime).toFixed(1);
if (raceTime <= 0) finishRace(false);
}, 100);
function finishRace(won) {
clearInterval(raceLoop);
clearInterval(raceTimer);
window.removeEventListener('keydown', onKeyDown);
window.removeEventListener('keyup', onKeyUp);
overlay.classList.add('hidden');
isPausedForEvent = false;
if (won) {
currentRunCoins += collected;
runCoinsEl.textContent = currentRunCoins;
unlockBadge('ee_race');
}
if (currentRunCoins >= 7) btnCashout.classList.remove('hidden');
spawnTarget();
startTimer();
}
}
// --- TRATAMENTO DE ERRO & GAME OVER ---
function handleMistake(reason) {
if (gameData.perks.second > 0 && !secondChanceUsedThisMatch) {
gameData.perks.second--;
secondChanceUsedThisMatch = true;
activeTurns.secondSlow = 3;
saveGame();
if (gameData.equippedCursor === 'chased' && orbActive) {
orbActive = false;
policeOrb.classList.add('hidden');
orbRespawnTurns = 3;
}
if (secondChanceOverlay) {
secondChanceOverlay.classList.remove('hidden');
secondChanceOverlay.style.animation = 'none';
secondChanceOverlay.offsetHeight;
secondChanceOverlay.style.animation = null;
setTimeout(function() { secondChanceOverlay.classList.add('hidden'); }, 2000);
}
statusMsg.textContent = 'SEGUNDA CHANCE USADA! (4.0s)';
spawnTarget();
startTimer();
return;
}
triggerGameOver(reason);
}
function triggerGameOver(reason) {
isPlaying = false;
clearInterval(timerInterval);
clearExtraTargets();
slowmoVignette.classList.add('hidden');
policeOrb.classList.add('hidden');
if (currentRunCoins >= 50) unlockBadge('so_close');
if (currentRunCoins > gameData.bestCombo) {
gameData.bestCombo = currentRunCoins;
saveGame();
}
document.getElementById('gameover-reason').textContent = reason;
document.getElementById('gameover-combo').textContent = currentRunCoins;
if (gameData.equippedCursor === 'chosenone' && chosenStage >= 5) {
chosenCutsceneActive = true;
const spikes8 = cursor ? cursor.querySelector('.co-spikes-8') : null;
if (spikes8) spikes8.style.animation = 'none';
setTimeout(function() {
if (bloodCanvas) bloodCanvas.classList.add('hidden');
if (cursor) cursor.style.opacity = '0';
for (let i = 0; i < 55; i++) {
const p = document.createElement('div');
p.className = 'explosion-particle';
p.style.left = cursorX + 'px';
p.style.top = cursorY + 'px';
p.style.backgroundColor = i % 2 === 0 ? '#dc143c' : '#ffd700';
p.style.boxShadow = '0 0 12px #ff0033';
const ang = Math.random() * Math.PI * 2;
const dist = 40 + Math.random() * 190;
p.style.setProperty('--dx', (Math.cos(ang) * dist) + 'px');
p.style.setProperty('--dy', (Math.sin(ang) * dist) + 'px');
document.body.appendChild(p);
setTimeout(function() { p.remove(); }, 600);
}
setTimeout(function() {
if (cursor) cursor.style.opacity = '1';
if (spikes8) spikes8.style.animation = '';
chosenStage = 0;
chosenHits = 0;
chosenCutsceneActive = false;
applyCosmetics();
showScreen('gameover-screen');
}, 650);
}, 350);
return;
}
if (bloodCanvas) bloodCanvas.classList.add('hidden');
showScreen('gameover-screen');
}
btnCashout.addEventListener('mousedown', function(e) {
e.stopPropagation();
if (!isPlaying) return;
isPlaying = false;
clearInterval(timerInterval);
clearExtraTargets();
slowmoVignette.classList.add('hidden');
policeOrb.classList.add('hidden');
if (bloodCanvas) bloodCanvas.classList.add('hidden');
gameData.coins += currentRunCoins;
if (currentRunCoins > gameData.bestCombo) {
gameData.bestCombo = currentRunCoins;
}
saveGame();
showScreen('shop-screen');
});
// --- TECLAS DE PERKS E ULTIMATE [ESPAÇO] ---
document.addEventListener('keydown', function(e) {
if (isPausedForEvent) return;
if (!isPlaying && !isWaitingFirstClick) return;
if ((e.code === 'Space' || e.key === ' ') && isPlaying) {
e.preventDefault();
if (document.activeElement) document.activeElement.blur();
if (ultCharge >= ULT_MAX_CHARGE) {
if (gameData.equippedCursor === 'fighter') {
activateFighterUltimate();
} else if (gameData.equippedCursor === 'tooslow') {
activateTooSlowUltimate();
}
} else if (gameData.equippedCursor === 'fighter' || gameData.equippedCursor === 'tooslow') {
statusMsg.textContent = 'CARGA INSUFICIENTE: ' + ultCharge + '/' + ULT_MAX_CHARGE;
}
return;
}
if (e.key === '1' && gameData.perks.big > 0 && activeTurns.big === 0) {
gameData.perks.big--;
activeTurns.big = 3;
saveGame();
}
if (e.key === '2' && gameData.perks.slow > 0 && activeTurns.slow === 0) {
gameData.perks.slow--;
activeTurns.slow = 4;
rainbowIndex = 0;
saveGame();
if (isPlaying) startTimer();
}
if (e.key === '3' && gameData.perks.gold > 0 && activeTurns.gold === 0) {
gameData.perks.gold--;
activeTurns.gold = 5;
saveGame();
}
});
const tabBtns = document.querySelectorAll('.tab-btn');
for (let i = 0; i < tabBtns.length; i++) {
tabBtns[i].addEventListener('click', function() {
for (let j = 0; j < tabBtns.length; j++) tabBtns[j].classList.remove('active');
const contents = document.querySelectorAll('.shop-tab-content');
for (let j = 0; j < contents.length; j++) contents[j].classList.remove('active');
this.classList.add('active');
document.getElementById(this.dataset.tab).classList.add('active');
});
}
const buyPerkBtns = document.querySelectorAll('.buy-perk-btn');
for (let i = 0; i < buyPerkBtns.length; i++) {
buyPerkBtns[i].addEventListener('click', function() {
const perk = this.dataset.perk;
const cost = parseInt(this.dataset.cost);
if (gameData.coins >= cost) {
gameData.coins -= cost;
gameData.perks[perk]++;
saveGame();
if (gameData.coins === 0) unlockBadge('afraid_to_lose');
} else {
alert('Moedas ¢ insuficientes!');
}
});
}
const skinBtns = document.querySelectorAll('.skin-btn');
for (let i = 0; i < skinBtns.length; i++) {
skinBtns[i].addEventListener('click', function() {
const type = this.dataset.type;
const id = this.dataset.id;
const cost = parseInt(this.dataset.cost);
const unlockedList = type === 'cursor' ? gameData.unlockedCursors : gameData.unlockedTargets;
if (unlockedList.includes(id)) {
if (type === 'cursor') gameData.equippedCursor = id;
else gameData.equippedTarget = id;
saveGame();
return;
}
if (gameData.coins >= cost) {
gameData.coins -= cost;
unlockedList.push(id);
if (type === 'cursor') gameData.equippedCursor = id;
else gameData.equippedTarget = id;
saveGame();
} else {
alert('Moedas ¢ insuficientes!');
}
});
}
const crateEquipBtns = document.querySelectorAll('.crate-equip-btn');
for (let i = 0; i < crateEquipBtns.length; i++) {
crateEquipBtns[i].addEventListener('click', function() {
const id = this.dataset.id;
if (gameData.unlockedCursors.includes(id)) {
gameData.equippedCursor = id;
saveGame();
} else {
alert('Item exclusivo da Caixa Surpresa! Abra caixas no menu principal para desbloquear.');
}
});
}
function bindClick(id, fn) {
const el = document.getElementById(id);
if (el) el.addEventListener('click', fn);
}
bindClick('btn-play', startMatch);
bindClick('btn-next-match', startMatch);
bindClick('btn-retry', startMatch);
bindClick('btn-lootbox-menu', function() { showScreen('lootbox-screen'); });
bindClick('btn-lootbox-back', function() { showScreen('menu-screen'); });
bindClick('btn-open-crate', openSurpriseCrate);
bindClick('btn-collect-reward', resetCrateStage);
bindClick('btn-shop-menu', function() { showScreen('shop-screen'); });
bindClick('btn-shop-back', function() { showScreen('menu-screen'); });
bindClick('btn-badges-menu', function() { showScreen('badges-screen'); });
bindClick('btn-badges-back', function() { showScreen('menu-screen'); });
bindClick('btn-to-menu', function() { showScreen('menu-screen'); });
bindClick('btn-settings', function() { showScreen('settings-screen'); });
bindClick('btn-settings-back', function() { showScreen('menu-screen'); });
bindClick('btn-about-menu', function() { showScreen('about-screen'); });
bindClick('btn-about-back', function() { showScreen('menu-screen'); });
bindClick('btn-open-journal', function() { showScreen('journal-screen'); });
bindClick('btn-journal-back', function() { showScreen('about-screen'); });
bindClick('btn-to-portfolio', function() {
window.location.href = '../index.html';
});
bindClick('btn-reset-save', function() {
if (confirm('Tem certeza que deseja apagar todo o seu progresso?')) {
localStorage.removeItem('clickTheTargetSave');
gameData = JSON.parse(JSON.stringify(defaultSave));
saveGame();
alert('Save apagado!');
}
});
loadGame();
});