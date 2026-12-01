(() => {
  const root = document.documentElement;
  requestAnimationFrame(() => document.body.classList.add('is-ready'));
  const language = () => { root.lang = location.hash === '#en' || location.hash.endsWith('-en') ? 'en' : 'az'; };
  language(); addEventListener('hashchange', language);
  const sectionLinks = document.querySelectorAll('.home-nav .page-nav a[href^="#"]');
  const updateCurrentSection = () => {
    sectionLinks.forEach(link => {
      if (link.hash === location.hash) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  if (sectionLinks.length) {
    updateCurrentSection();
    addEventListener('hashchange', updateCurrentSection);
  }
  document.querySelectorAll('[data-year]').forEach(node => node.textContent = new Date().getFullYear());
  document.querySelectorAll('[data-faq-search]').forEach(form => { const scope = form.closest('[data-locale]'); const input = form.querySelector('input'); const status = form.nextElementSibling; const items = [...scope.querySelectorAll('[data-search-item]')]; const empty = scope.querySelector('.no-results'); const run = () => { const q = input.value.trim().toLocaleLowerCase(root.lang); let count = 0; items.forEach(item => { const match = !q || `${item.textContent} ${item.dataset.keywords || ''}`.toLocaleLowerCase(root.lang).includes(q); item.hidden = !match; if (match) count++; }); if (empty) empty.hidden = count > 0; status.textContent = q ? (root.lang === 'en' ? `${count} result${count === 1 ? '' : 's'}` : `${count} nəticə`) : ''; }; input.addEventListener('input', run); form.addEventListener('submit', e => e.preventDefault()); });
  addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { const input = [...document.querySelectorAll('[data-faq-search] input')].find(node => node.offsetParent !== null); if (input) { e.preventDefault(); input.focus(); } } });
})();
