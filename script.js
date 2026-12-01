// Trilha instrumental original gerada no próprio navegador (sem arquivo musical externo).
// O navegador só inicia o áudio depois de um toque do visitante.
const toggle = document.getElementById('musicToggle');
const label = document.getElementById('musicLabel');
let audioContext = null;
let master = null;
let timer = null;
let noteIndex = 0;
let playing = false;

const melody = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 783.99, 698.46,
                523.25, 587.33, 659.25, 587.33, 493.88, 587.33, 659.25, 587.33];

function playNote() {
  if (!playing || !audioContext) return;
  const now = audioContext.currentTime;
  const frequency = melody[noteIndex % melody.length];
  noteIndex++;
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(frequency, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.055, now + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.05);
  osc.connect(gain);
  gain.connect(master);
  osc.start(now);
  osc.stop(now + 1.08);
}
function startMusic() {
  audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
  if (audioContext.state === 'suspended') audioContext.resume();
  master = audioContext.createGain();
  master.gain.value = 0.32;
  master.connect(audioContext.destination);
  playing = true;
  playNote();
  timer = setInterval(playNote, 620);
  toggle.setAttribute('aria-pressed', 'true');
  label.textContent = 'Desligar música';
}
function stopMusic() {
  playing = false;
  clearInterval(timer);
  if (master) master.gain.setTargetAtTime(0, audioContext.currentTime, 0.08);
  toggle.setAttribute('aria-pressed', 'false');
  label.textContent = 'Ligar música';
}
toggle.addEventListener('click', () => {
  if (playing) stopMusic();
  else startMusic();
});

// O botão "Abrir presente" também inicia a trilha antes de navegar até a história.
document.getElementById('openGift').addEventListener('click', () => {
  if (!playing) startMusic();
});
