const menu = document.getElementById('menu');
const nav = document.getElementById('navLinks');

menu?.addEventListener('click', () => {
  nav.classList.toggle('open');
});

nav?.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => nav.classList.remove('open'))
);

document.getElementById('year').textContent =
  new Date().getFullYear();

window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  document.getElementById('progress').style.width =
    (max > 0 ? scrollY / max * 100 : 0) + '%';
});

const io = new IntersectionObserver(entries =>
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  }), { threshold: 0.12 });

document.querySelectorAll(
  '.intro-content,.project,.step,.service-list>div,.about-strip>div,.contact-main'
).forEach(el => {
  el.classList.add('reveal');
  io.observe(el);
});
