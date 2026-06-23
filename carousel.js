// ── Carrusel ──
const track  = document.getElementById('carouselTrack');
const dotsEl = document.getElementById('carouselDots');
const slides = track.querySelectorAll('.carousel-slide');
let current  = 0;
let timer;

// Crear dots
slides.forEach((_, i) => {
  const btn = document.createElement('button');
  btn.className = 'carousel-dot' + (i === 0 ? ' active' : '');
  btn.setAttribute('aria-label', 'Ir a foto ' + (i + 1));
  btn.onclick = () => goTo(i);
  dotsEl.appendChild(btn);
});

function goTo(index) {
  current = (index + slides.length) % slides.length;
  track.style.transform = `translateX(-${current * 100}%)`;
  dotsEl.querySelectorAll('.carousel-dot').forEach((d, i) =>
    d.classList.toggle('active', i === current)
  );
  resetTimer();
}

function moveCarousel(dir) { goTo(current + dir); }

function resetTimer() {
  clearInterval(timer);
  timer = setInterval(() => goTo(current + 1), 4500);
}

// Swipe táctil
let startX = 0;
track.addEventListener('touchstart', e => startX = e.touches[0].clientX, { passive: true });
track.addEventListener('touchend', e => {
  const diff = startX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 40) moveCarousel(diff > 0 ? 1 : -1);
});

resetTimer();
