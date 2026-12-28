const registers = [
  { name: 'A4 Spiral Register', kind: '70 GSM', image: 'spiral registyer.jpeg' },
  { name: 'Long Register', kind: '64 GSM', image: 'LOng register.jpeg' },
  { name: 'Padhaaku Semi Rough', kind: '54 GSM', image: 'WhatsApp Image 2026-12-28 at 4.39.18 PM.jpeg' },
  { name: 'Lab Manual', kind: '80 or 132 pages', image: 'lab manual.jpeg' },
  { name: 'Graph Copy · Convent Size', kind: 'Graph Notebook', image: 'convent notebook size graph copy.jpeg' },
  { name: 'Graph Copy · A4', kind: 'Graph Notebook', image: 'graph copy .jpeg' },
  { name: 'The Last Samurai', kind: 'A4 Premium Notebook', image: 'last-samurai.jpeg' },
  { name: 'Iron Man · Blue', kind: 'A4 Premium Notebook', image: 'iron-blue.jpeg' },
  { name: 'Captain America · Blue', kind: 'Exercise Notebook', image: 'captain-blue.jpeg' },
  { name: 'Iron Man · Gold', kind: 'A4 Premium Notebook', image: 'iron-gold.jpeg' },
  { name: 'Captain America · Red', kind: 'A4 Premium Notebook', image: 'captain-red.jpeg' },
  { name: 'Cruzz & Train', kind: 'Exercise Notebook', image: 'cruzz-train.jpeg' }
];

const intro = document.querySelector('#brand-intro');
function dismissIntro() {
  intro.classList.add('dismissed');
}
document.querySelector('.intro-skip').addEventListener('click', () => {
  dismissIntro();
  document.querySelector('.brand').focus({ preventScroll: true });
});
intro.addEventListener('animationend', event => {
  if (event.target === intro && event.animationName === 'intro-out') dismissIntro();
});

const stage = document.querySelector('#stage');
const progress = document.querySelector('#progress');
const pauseButton = document.querySelector('#pause');
const caption = document.querySelector('.slide-caption');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
let playing = !reducedMotion.matches;
let timer;

function bookMarkup(product) {
  return `<div class="book" aria-hidden="true">
    <div class="book-pages"></div>
    <div class="book-cover">
      <img src="assets/${encodeURIComponent(product.image)}" alt="" draggable="false">
    </div>
  </div>`;
}

function renderSlide(index, manual = false) {
  current = (index + registers.length) % registers.length;
  const product = registers[current];
  stage.innerHTML = bookMarkup(product);
  document.querySelector('#slide-count').textContent = `${String(current + 1).padStart(2, '0')} / ${String(registers.length).padStart(2, '0')}`;
  caption.setAttribute('aria-live', manual ? 'polite' : 'off');
  document.querySelector('#slide-name').textContent = product.name;
  document.querySelector('#slide-kind').textContent = product.kind.toUpperCase();
  [...progress.children].forEach((button, i) => {
    button.classList.toggle('active', i === current);
    button.setAttribute('aria-pressed', String(i === current));
  });
}

function restartTimer() {
  clearInterval(timer);
  if (playing && !document.hidden) timer = setInterval(() => renderSlide(current + 1), 7000);
}

function selectSlide(index) {
  renderSlide(index, true);
  restartTimer();
}

function updatePauseButton() {
  pauseButton.textContent = playing ? 'Ⅱ' : '▶';
  pauseButton.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
  pauseButton.title = playing ? 'Pause slideshow' : 'Play slideshow';
}

registers.forEach((product, index) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.setAttribute('aria-label', `Show ${product.name}`);
  dot.addEventListener('click', () => selectSlide(index));
  progress.append(dot);
});

document.querySelector('#prev').addEventListener('click', () => selectSlide(current - 1));
document.querySelector('#next').addEventListener('click', () => selectSlide(current + 1));
pauseButton.addEventListener('click', () => {
  playing = !playing;
  updatePauseButton();
  restartTimer();
});
document.addEventListener('visibilitychange', restartTimer);
reducedMotion.addEventListener('change', event => {
  playing = !event.matches;
  updatePauseButton();
  restartTimer();
});

let touchStart = null;
const showcase = document.querySelector('.showcase');
showcase.addEventListener('touchstart', event => {
  touchStart = event.changedTouches[0].screenX;
}, { passive: true });
showcase.addEventListener('touchend', event => {
  if (touchStart === null) return;
  const distance = event.changedTouches[0].screenX - touchStart;
  if (Math.abs(distance) > 50) selectSlide(current + (distance < 0 ? 1 : -1));
  touchStart = null;
}, { passive: true });
showcase.addEventListener('touchcancel', () => { touchStart = null; });

const cards = document.querySelector('#cards');
registers.forEach((product, index) => {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'product-card';
  card.innerHTML = `<div class="card-art">${bookMarkup(product)}</div>
    <div class="card-copy"><div><strong>${product.name}</strong><small>${product.kind}</small></div><span aria-hidden="true">↗</span></div>`;
  card.setAttribute('aria-label', `View ${product.name} in slideshow`);
  card.addEventListener('click', () => {
    selectSlide(index);
    document.querySelector('#home').scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    document.querySelector('#next').focus({ preventScroll: true });
  });
  cards.append(card);
});

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
function closeMenu() {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });

const dateInput = document.querySelector('input[name="date"]');
const today = new Date();
dateInput.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
document.querySelector('#order-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = String(data.get('name')).trim();
  const address = String(data.get('address')).trim();
  const typed = String(data.get('items') || '').trim();
  const selected = window.getSelectedOrder ? window.getSelectedOrder() : '';
  const items = [selected, typed].filter(Boolean).join('\n');
  if (!name || !address || !items) {
    document.querySelector('#form-note').textContent = 'Please enter a name, address and select or type an order.';
    return;
  }
  const message = `Hello Sagar Paper Products, I would like to enquire about an order.\n\nName: ${name}\nDelivery address: ${address}\nRequirements: ${items}\nPreferred delivery date: ${data.get('date')}`;
  const url = `https://wa.me/${data.get('contact')}?text=${encodeURIComponent(message)}`;
  document.querySelector('#form-note').textContent = 'Opening WhatsApp. Please review and send your message there.';
  window.location.href = url;
});

document.querySelector('#year').textContent = new Date().getFullYear();
renderSlide(0);
updatePauseButton();
restartTimer();
