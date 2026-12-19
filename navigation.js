// Shared primary navigation. Each page selects its own section.
(() => {
  const header = document.querySelector('.hub-header');
  const links = [
    ['inicio', './index.html', 'Inicio'],
    ['python', './python-lab.html', 'Python'],
    ['n8n', './n8n-lab.html', 'n8n'],
    ['sql', './sql-lab.html', 'SQL'],
    ['biblioteca', './n8n-cheatsheet.html', 'Cheatsheet']
  ];
  const book = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 6Q7 2 2 5V20Q7 17 12 21Q17 17 22 20V5Q17 2 12 6V21"/></svg>';
  const items = links.map(([id,href,title]) => {
    const active = header.dataset.active === id ? ' aria-current="page"' : '';
    return '<a href="' + href + '"' + active + '>' + (id === 'biblioteca' ? book : '') + title + '</a>';
  });
  header.innerHTML = `
    <div class="hub-bar">
      <a class="brand" href="./index.html"><svg width="34" height="32" viewBox="0 0 36 32" fill="none" stroke="currentColor" stroke-width="3"><path d="M8 22 15 10m6 0 7 12M11 24h13"/><circle cx="6" cy="24" r="4.5"/><circle cx="18" cy="7" r="4.5"/><circle cx="30" cy="24" r="4.5"/></svg>AutomationHub</a>
      <nav class="hub-links" aria-label="Secciones">${items.join('')}</nav>
      <a class="hub-github" href="https://github.com/Nicopereyraant/AutomationHub" target="_blank" rel="noopener noreferrer">GitHub
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18 18 6M7 6h11v11"/></svg>
      </a>
    </div>`;
})();
