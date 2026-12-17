(() => {
  const nav = document.querySelector('[data-site-nav]');
  if (!nav) return;
  const links = [
    ['research-portfolio.html', 'Home'],
    ['projects.html', 'Projects'],
    ['research-activities.html', 'Experience'],
    ['publications.html', 'Publications'],
    ['blog.html', 'ROS 2 Blog'],
    ['cv.html', 'CV'],
    ['contact.html', 'Contact']
  ];
  const container = document.createElement('div');
  container.className = 'wrap';
  const bar = document.createElement('nav');
  bar.setAttribute('aria-label', 'Main navigation');
  const brand = document.createElement('a');
  brand.className = 'brand';
  brand.href = 'research-portfolio.html';
  brand.textContent = 'Kashif Research';
  const menu = document.createElement('div');
  menu.className = 'links';
  const current = location.pathname.split('/').pop() || 'research-portfolio.html';
  for (const [href, name] of links) {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = name;
    if (href === current || (current.startsWith('project-') && href === 'projects.html')) a.setAttribute('aria-current','page');
    menu.append(a);
  }
  bar.append(brand, menu);
  container.append(bar);
  nav.append(container);
})();
