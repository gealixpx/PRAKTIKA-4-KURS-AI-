// Ефекти: Бджолокінь реагує на виконані завдання
const PHRASES = [
  'Бзззз! Молодець!', 'Ще одне — і мед твій 🍯', 'Іго-го-бзззз!',
  'Так тримати, трудяго!', 'Кінь схвалює 🐴', 'Бджоли у захваті 🐝'
];

const bubble = document.getElementById('bubble');
const mascot = document.getElementById('mascot');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function buzz() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.value = 180;
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.5);
  } catch { /* звук необов'язковий */ }
}

function say(text) {
  bubble.textContent = text;
  bubble.classList.add('show');
  clearTimeout(say.timer);
  say.timer = setTimeout(() => bubble.classList.remove('show'), 2200);
}

function flyHorse() {
  const flyer = document.createElement('img');
  flyer.src = mascot.src;
  flyer.alt = '';
  flyer.className = 'flyer';
  document.body.appendChild(flyer);
  flyer.addEventListener('animationend', () => flyer.remove());
}

function rainBees() {
  for (let i = 0; i < 24; i++) {
    const bee = document.createElement('span');
    bee.className = 'bee';
    bee.textContent = Math.random() > 0.3 ? '🐝' : '🍯';
    bee.style.left = Math.random() * 100 + 'vw';
    bee.style.animationDelay = Math.random() * 0.8 + 's';
    bee.style.fontSize = 18 + Math.random() * 20 + 'px';
    document.body.appendChild(bee);
    bee.addEventListener('animationend', () => bee.remove());
  }
}

// Викликається, коли завдання відмічено виконаним
function celebrate(allDone) {
  say(allDone ? 'Усе зроблено! Мед для всіх! 🍯' : PHRASES[Math.floor(Math.random() * PHRASES.length)]);
  buzz();
  if (reduceMotion) return;
  mascot.classList.remove('wiggle');
  void mascot.offsetWidth; // перезапуск анімації
  mascot.classList.add('wiggle');
  flyHorse();
  if (allDone) rainBees();
}
