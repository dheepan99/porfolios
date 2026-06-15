/* ============================
   Dheepan R — Portfolio Scripts
   ============================ */
// --- Year in footer ---
document.getElementById('year').textContent = new Date().getFullYear();
// --- Typing animation ---
(function typingEffect() {
  const el = document.getElementById('typed');
  if (!el) return;
  const words = [
    'Full Stack Developer',
    'Data Analyst',
    'Python Developer',
    'Power BI Enthusiast',
    'Problem Solver'
  ];
  let wi = 0, ci = 0, deleting = false;
  function tick() {
    const word = words[wi];
    el.textContent = deleting ? word.slice(0, --ci) : word.slice(0, ++ci);
    let delay = deleting ? 50 : 110;
    if (!deleting && ci === word.length) { delay = 1400; deleting = true; }
    else if (deleting && ci === 0) { deleting = false; wi = (wi + 1) % words.length; delay = 200; }
    setTimeout(tick, delay);
  }
  tick();
})();
// --- Navbar scroll state + scroll progress + active link + back-to-top ---
const navbar = document.getElementById('navbar');
const scrollProgress = document.getElementById('scrollProgress');
const backToTop = document.getElementById('backToTop');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  // Navbar bg
  navbar.classList.toggle('scrolled', y > 40);
  // Scroll progress
  const h = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.width = (y / h) * 100 + '%';
  // Back-to-top
  backToTop.classList.toggle('visible', y > 500);
  // Active nav link
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (y >= top) current = sec.id;
  });
  navLinks.forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === '#' + current);
  });
});
// --- Back to top click ---
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
// --- Mobile menu toggle ---
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinksEl.classList.toggle('active');
});
navLinks.forEach(l => l.addEventListener('click', () => {
  hamburger.classList.remove('active');
  navLinksEl.classList.remove('active');
}));
// --- Scroll reveal using IntersectionObserver ---
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));
// --- Animate skill bars when in view ---
const fills = document.querySelectorAll('.fill');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const target = e.target.dataset.fill || 0;
      e.target.style.width = target + '%';
      skillObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });
fills.forEach(f => skillObserver.observe(f));
// --- Contact form validation ---
const form = document.getElementById('contactForm');
const success = document.getElementById('formSuccess');
function setError(id, msg) { document.getElementById(id).textContent = msg; }
form.addEventListener('submit', (e) => {
  e.preventDefault();
  success.textContent = '';
  let valid = true;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const subject = form.subject.value.trim();
  const message = form.message.value.trim();
  setError('nameError', ''); setError('emailError', '');
  setError('subjectError', ''); setError('messageError', '');
  if (name.length < 2) { setError('nameError', 'Please enter your name.'); valid = false; }
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRe.test(email)) { setError('emailError', 'Please enter a valid email.'); valid = false; }
  if (subject.length < 3) { setError('subjectError', 'Subject is too short.'); valid = false; }
  if (message.length < 10) { setError('messageError', 'Message should be at least 10 characters.'); valid = false; }
  if (!valid) return;
  // Frontend-only: simulate send
  success.textContent = '✓ Thanks ' + name + '! Your message has been sent.';
  form.reset();
  setTimeout(() => { success.textContent = ''; }, 6000);
});