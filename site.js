const $ = s => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const get = async (path, type = 'json') => {
  const r = await fetch(path, { cache: 'no-cache' });
  if (!r.ok) throw new Error(path + ' not found');
  return r[type]();
};
const niceDate = d => new Date(d + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
function markdown(text) {
  const box = el('div', { innerHTML: marked.parse(text) });
  box.querySelectorAll('table').forEach(t => { const w = el('div', { className: 'scroll' }); t.replaceWith(w); w.append(t); });
  return box;
}
async function start() {
  const site = await get('content/site.json');
  $('.brand').textContent = site.name;
  $('footer span').textContent = '© ' + new Date().getFullYear() + ' ' + site.name;
  const page = document.body.dataset.page, main = $('#content');

  if (['home', 'library', 'article'].includes(page)) {
    const posts = (await get('content/articles.json')).sort((a, b) => b.date.localeCompare(a.date));
    const href = p => 'article.html?id=' + encodeURIComponent(p.slug);
    const card = (p, withSummary) => el('a', { className: 'card', href: href(p) },
      ...(p.cover ? [el('img', { src: p.cover, alt: '' })] : []),
      el('div', { className: 'body' },
        el('span', { className: 'date' }, niceDate(p.date)),
        el('h2', {}, p.title), ...(withSummary ? [el('p', {}, p.summary)] : [])));
    const full = async p => el('article', { className: 'prose' },
      el('span', { className: 'date' }, niceDate(p.date)), el('h1', {}, p.title),
      ...(p.cover ? [el('img', { src: p.cover, alt: '', className: 'cover' })] : []),
      markdown(await get('content/articles/' + p.slug + '.md', 'text')));

    if (page === 'home') {
      document.title = site.name;
      const parts = [el('p', { className: 'tagline' }, site.tagline),
        el('div', { className: 'list latest' }, ...posts.slice(0, 3).map(p => card(p, false)))];
      if (posts.length) {
        const read = await full(posts[0]);
        read.classList.add('longread');
        parts.push(read);
      }
      main.replaceChildren(...parts);
    }

    if (page === 'library') {
      document.title = 'Library | ' + site.name;
      main.replaceChildren(el('h1', {}, 'Library'),
        el('div', { className: 'library' }, ...posts.map(p => card(p, true))));
    }

    if (page === 'article') {
      const id = new URLSearchParams(location.search).get('id');
      const i = posts.findIndex(a => a.slug === id), p = posts[i];
      if (!p) throw new Error('Article not found');
      document.title = p.title + ' | ' + site.name;
      const read = await full(p);
      const link = (a, text) => el('a', { href: href(a) }, text);
      const pager = el('nav', { className: 'pager' });
      if (posts[i + 1]) pager.append(link(posts[i + 1], '← Older: ' + posts[i + 1].title));
      pager.append(el('a', { href: 'library.html' }, 'All articles'));
      if (posts[i - 1]) pager.append(link(posts[i - 1], 'Newer: ' + posts[i - 1].title + ' →'));
      read.append(pager);
      main.replaceChildren(read);
    }
  }

  if (page === 'cv') {
    document.title = 'CV | ' + site.name;
    const head = el('div', { className: 'cv-head' });
    if (site.photo) head.append(el('img', { src: site.photo, alt: site.name }));
    const who = el('div', {}, el('h1', {}, site.name));
    if (site.cvPdf) who.append(el('a', { className: 'btn', href: site.cvPdf, download: '' }, 'Download CV (PDF)'));
    head.append(who);
    main.replaceChildren(el('article', { className: 'prose' }, head, markdown(await get('content/cv.md', 'text'))));
  }
}
start().catch(e => { $('#content').textContent = 'Could not load this page: ' + e.message; });
