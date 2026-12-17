(() => {
  const holder = document.querySelector('#frailty-media');
  const filters = document.querySelectorAll('[data-frailty-filter]');
  const count = document.querySelector('#frailty-count');
  if (!holder) return;
  const allowed = new Set(['animation', 'field', 'setup', 'report']);
  let items = [];
  let selected = 'all';
  const render = () => {
    holder.replaceChildren();
    const shown = items.filter(item => selected === 'all' || item.category === selected);
    if (!shown.length) {
      const note = document.createElement('p');
      note.className = 'quiet-note';
      note.textContent = items.length ? 'No media in this category.' : 'Demos and report images will appear here.';
      holder.append(note);
    }
    shown.forEach(item => {
      const card = document.createElement('article');
      card.className = 'media-card';
      let media;
      if (item.type === 'video') {
        media = document.createElement('video');
        media.controls = true;
        media.preload = 'metadata';
        media.playsInline = true;
        if (item.poster?.startsWith('assets/media/frailty/')) media.poster = item.poster;
      } else {
        media = document.createElement('img');
        media.loading = 'lazy';
        media.alt = item.alt || item.title || 'Frailty assessment project image';
      }
      media.src = item.src;
      const caption = document.createElement('div');
      caption.className = 'media-caption';
      const heading = document.createElement('h3');
      heading.textContent = item.title || 'Project demo';
      caption.append(heading);
      if (item.caption) {
        const p = document.createElement('p');
        p.textContent = item.caption;
        caption.append(p);
      }
      card.append(media, caption);
      holder.append(card);
    });
    if (count) count.textContent = `${shown.length} item${shown.length === 1 ? '' : 's'}`;
  };
  filters.forEach(button => button.addEventListener('click', () => {
    selected = button.dataset.frailtyFilter;
    filters.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    render();
  }));
  fetch('assets/data/frailty-gallery.json', { cache: 'no-cache' })
    .then(response => { if (!response.ok) throw Error('Media not available'); return response.json(); })
    .then(data => {
      items = (Array.isArray(data.items) ? data.items : []).filter(item =>
        item.public_release_approved === true && allowed.has(item.category) &&
        ['video', 'image'].includes(item.type) &&
        typeof item.src === 'string' && item.src.startsWith('assets/media/frailty/')
      );
      render();
    })
    .catch(() => render());
})();
