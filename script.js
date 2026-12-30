// Нууц захиаг нээх
const openLetterButton = document.getElementById('openLetter');
const letterDialog = document.getElementById('letterDialog');
const closeLetterButton = document.getElementById('closeLetter');

openLetterButton.addEventListener('click', () => {
  openLetterButton.classList.add('opened');
  letterDialog.showModal();
});
closeLetterButton.addEventListener('click', () => {
  letterDialog.close();
});
letterDialog.addEventListener('click', (event) => {
  if (event.target === letterDialog) letterDialog.close();
});

// Гадаад аудио файл шаардахгүй, Web Audio API ашигласан намуухан аялгуу.
// Хөгжим зөвхөн хэрэглэгч товч дарсны дараа эхэлнэ.
let audioContext;
let musicTimer;
let musicPlaying = false;
let noteIndex = 0;
const musicToggle = document.getElementById('musicToggle');
const musicLabel = document.getElementById('musicLabel');
const musicIcon = document.getElementById('musicIcon');
const melody = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 698.46];

function playNote(frequency, startTime) {
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(0.045, startTime + 0.06);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.8);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start(startTime);
  oscillator.stop(startTime + 0.85);
}
function startMusic() {
  const now = audioContext.currentTime;
  playNote(melody[noteIndex % melody.length], now);
  noteIndex++;
  musicTimer = setTimeout(startMusic, 650);
}
musicToggle.addEventListener('click', async () => {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      musicLabel.textContent = 'Энэ browser аудио дэмжихгүй';
      return;
    }
    audioContext = new AudioContextClass();
  }
  if (!musicPlaying) {
    await audioContext.resume();
    musicPlaying = true;
    musicToggle.setAttribute('aria-pressed', 'true');
    musicIcon.textContent = 'Ⅱ';
    musicLabel.textContent = 'Ая түр зогсоох';
    startMusic();
  } else {
    musicPlaying = false;
    clearTimeout(musicTimer);
    musicToggle.setAttribute('aria-pressed', 'false');
    musicIcon.textContent = '♫';
    musicLabel.textContent = 'Ая эгшиглүүлэх';
  }
});
