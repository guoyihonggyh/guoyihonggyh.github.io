const root = document.documentElement;
const toggle = document.querySelector('.theme-toggle');
const system = window.matchMedia('(prefers-color-scheme: dark)');
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;
function updateThemeLabel() {
  const label = isDark() ? 'Light theme' : 'Dark theme';
  toggle.querySelector('.theme-label').textContent = label;
  toggle.setAttribute('aria-label', `Switch to ${label.toLowerCase()}`);
}
toggle.hidden = false;
toggle.addEventListener('click', () => {
  root.dataset.theme = isDark() ? 'light' : 'dark';
  try { localStorage.setItem('yg-theme', root.dataset.theme); } catch {}
  updateThemeLabel();
});
system.addEventListener('change', updateThemeLabel);
updateThemeLabel();

const navLinks = [...document.querySelectorAll('.section-nav a')];
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href')));
let scheduled = false;
function updateNavigation() {
  let active = sections[0];
  for (const section of sections) if (section.getBoundingClientRect().top <= 140) active = section;
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5) active = sections.at(-1);
  // Near the page end, an anchor can be visible without reaching the viewport top.
  const target = sections.find(section => `#${section.id}` === window.location.hash);
  if (target) {
    const bounds = target.getBoundingClientRect();
    if (bounds.top < window.innerHeight && bounds.bottom > 0) active = target;
  }
  for (const link of navLinks) {
    if (link.getAttribute('href') === `#${active.id}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  scheduled = false;
}
window.addEventListener('scroll', () => {
  if (!scheduled) { scheduled = true; window.requestAnimationFrame(updateNavigation); }
}, { passive: true });
window.addEventListener('hashchange', updateNavigation);
updateNavigation();
