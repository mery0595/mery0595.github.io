document.documentElement.classList.add('js');
const toggle = document.getElementById('toggle');
const menu = document.getElementById('menu');
toggle.hidden = false;

function setMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); toggle.focus(); }
});

// Highlight the current section in the navigation
if ('IntersectionObserver' in window) {
  const links = [...menu.querySelectorAll('a')];
  const observer = new IntersectionObserver(entries => {
    entries.filter(x => x.isIntersecting).forEach(x => links.forEach(a => {
      if (a.hash === '#' + x.target.id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }));
  }, { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('section').forEach(s => observer.observe(s));
}
