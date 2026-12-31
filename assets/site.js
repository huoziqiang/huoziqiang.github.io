const language = document.querySelector('.language');
const nav = Array.from(document.querySelectorAll('nav a'));
const sections = nav.map(link => document.querySelector(link.hash));
const alternate = language.getAttribute('href');
const english = document.documentElement.lang === 'en';

function updateNav() {
  const offset = document.querySelector('.mast').offsetHeight + 44;
  let active = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= offset) active = section;
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) active = sections[sections.length - 1];
  for (const link of nav) {
    if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  const target = location.hash ? document.getElementById(location.hash.slice(1)) : null;
  const inView = target && target.getBoundingClientRect().top >= 0 && target.getBoundingClientRect().top < innerHeight;
  const anchor = inView && target.id !== 'top' ? target : active;
  language.href = alternate + (anchor === sections[0] ? '' : '#' + anchor.id);
}
let pending = false;
function refresh() {
  if (!pending) {
    pending = true;
    requestAnimationFrame(() => { updateNav(); pending = false; });
  }
}
window.addEventListener('scroll', refresh, {passive: true});
window.addEventListener('resize', refresh);
window.addEventListener('pageshow', refresh);
window.addEventListener('hashchange', refresh);
updateNav();

for (const button of document.querySelectorAll('.cite')) {
  const box = document.getElementById(button.getAttribute('aria-controls'));
  const copy = box.querySelector('.copy');
  const label = copy.querySelector('span');
  label.setAttribute('aria-live','polite');
  button.addEventListener('click', () => {
    box.hidden = !box.hidden;
    button.setAttribute('aria-expanded', String(!box.hidden));
    if (!box.hidden) box.scrollIntoView({block:'nearest'});
    refresh();
  });
  box.addEventListener('keydown', event => {
    if (event.key === 'Escape') { button.click(); button.focus(); }
  });
  let handle;
  copy.addEventListener('click', async () => {
    const text = box.querySelector('code');
    try {
      await navigator.clipboard.writeText(text.textContent);
      label.textContent = english ? 'Copied' : '已复制';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(text);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      label.textContent = english ? 'Selected · copy manually' : '已选中，请手动复制';
    }
    clearTimeout(handle);
    handle = setTimeout(() => {label.textContent = english ? 'Copy' : '复制';},2500);
  });
}

// The image remains a direct link without JavaScript or native dialog support.
for (const thumbnail of document.querySelectorAll('a[data-viewer]')) {
  const viewer = document.getElementById(thumbnail.dataset.viewer);
  if (!viewer || typeof viewer.showModal !== 'function') continue;
  thumbnail.setAttribute('aria-haspopup', 'dialog');
  thumbnail.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    viewer.showModal();
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}
