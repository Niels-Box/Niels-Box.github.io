const REPO = 'Niels-Box/Niels-Box.github.io';
const $ = id => document.getElementById(id);
let token = '', branch = 'main', posts = [], site = {}, editing = null;
let pending = []; // pictures placed in the text, not yet published

const say = m => { $('status').textContent = m; };
async function api(path, method = 'GET', body) {
  const r = await fetch('https://api.github.com/repos/' + REPO + path, {
    method, cache: 'no-store',
    headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' },
    body: body && JSON.stringify(body)
  });
  if (!r.ok) throw new Error('GitHub ' + r.status + ': ' + ((await r.json().catch(() => ({}))).message || r.statusText));
  return r.json();
}
async function read(path, ref = branch) {
  const f = await api('/contents/' + path + '?ref=' + ref);
  return new TextDecoder().decode(Uint8Array.from(atob(f.content.replace(/\n/g, '')), c => c.charCodeAt(0)));
}
const base64 = file => new Promise((ok, no) => {
  const r = new FileReader(); r.onload = () => ok(r.result.split(',')[1]); r.onerror = no; r.readAsDataURL(file);
});
const slugify = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'article';
const newName = (folder, file) => folder + '/' + Date.now() + '-' + slugify(file.name.replace(/\.[^.]+$/, '')) + file.name.match(/\.[^.]+$|$/)[0].toLowerCase();

// One commit for all changes. build(head) reads the latest files and returns the changes.
async function commit(message, build) {
  const head = (await api('/git/ref/heads/' + branch)).object.sha;
  const base = (await api('/git/commits/' + head)).tree.sha;
  const tree = [];
  for (const c of await build(head)) {
    const entry = { path: c.path, mode: '100644', type: 'blob' };
    if (c.remove) entry.sha = null;
    else if (c.file) entry.sha = (await api('/git/blobs', 'POST', { content: await base64(c.file), encoding: 'base64' })).sha;
    else entry.content = c.text;
    tree.push(entry);
  }
  const t = await api('/git/trees', 'POST', { base_tree: base, tree });
  const made = await api('/git/commits', 'POST', { message, tree: t.sha, parents: [head] });
  await api('/git/refs/heads/' + branch, 'PATCH', { sha: made.sha });
}
const json = o => JSON.stringify(o, null, 2) + '\n';

function fillPicker() {
  $('pick').replaceChildren(new Option('New article', ''), ...posts.map(p => new Option(p.date + '  ' + p.title, p.slug)));
  $('pick').value = editing ? editing.slug : '';
}
async function load(slug) {
  editing = posts.find(p => p.slug === slug) || null;
  pending = [];
  $('title').value = editing?.title || '';
  $('date').value = editing?.date || new Date().toLocaleDateString('sv');
  $('summary').value = editing?.summary || '';
  $('body').value = editing ? await read('content/articles/' + editing.slug + '.md') : '';
  $('cover').value = ''; $('preview').replaceChildren();
}
async function connect() {
  token = $('token').value.trim();
  branch = (await api('')).default_branch;
  ($('remember').checked ? localStorage : sessionStorage).setItem('gh-token', token);
  posts = JSON.parse(await read('content/articles.json'));
  site = JSON.parse(await read('content/site.json'));
  $('name').value = site.name; $('tagline').value = site.tagline;
  $('cv').value = await read('content/cv.md');
  editing = null; fillPicker(); await load('');
  $('editor').hidden = false;
  say('Connected.');
}
const live = 'Published. The site updates in a minute or two.';

async function save() {
  const title = $('title').value.trim(), text = $('body').value;
  if (!title || !text.trim() || !$('date').value) throw new Error('Title, date and text are required.');
  const coverFile = $('cover').files[0];
  const slug = editing ? editing.slug : slugify(title);
  let post;
  await commit('Publish article: ' + title, async head => {
    const list = JSON.parse(await read('content/articles.json', head));
    const old = list.find(p => p.slug === slug);
    if (old && !editing) throw new Error('An article with this title already exists. Choose it in the list to edit it.');
    post = { slug, title, date: $('date').value, summary: $('summary').value.trim(), cover: old?.cover || '' };
    const changes = pending.filter(p => text.includes(p.path)).map(p => ({ path: p.path, file: p.file }));
    if (coverFile) { post.cover = newName('content/images', coverFile); changes.push({ path: post.cover, file: coverFile }); }
    posts = [...list.filter(p => p.slug !== slug), post];
    return [...changes, { path: 'content/articles/' + slug + '.md', text }, { path: 'content/articles.json', text: json(posts) }];
  });
  editing = post; pending = []; $('cover').value = ''; fillPicker(); say(live);
}
async function remove() {
  if (!editing) throw new Error('Choose an article to delete first.');
  if (!confirm('Delete "' + editing.title + '"?')) return;
  const slug = editing.slug;
  await commit('Delete article: ' + editing.title, async head => {
    posts = JSON.parse(await read('content/articles.json', head)).filter(p => p.slug !== slug);
    return [{ path: 'content/articles/' + slug + '.md', remove: true }, { path: 'content/articles.json', text: json(posts) }];
  });
  editing = null; fillPicker(); await load(''); say('Deleted.');
}
async function saveCv() {
  const photo = $('photo').files[0], pdf = $('pdf').files[0];
  await commit('Update CV and profile', async head => {
    const next = JSON.parse(await read('content/site.json', head));
    next.name = $('name').value.trim(); next.tagline = $('tagline').value.trim();
    const changes = [];
    if (photo) { next.photo = newName('content/images', photo); changes.push({ path: next.photo, file: photo }); }
    if (pdf) { next.cvPdf = newName('content/files', pdf); changes.push({ path: next.cvPdf, file: pdf }); }
    site = next;
    return [...changes, { path: 'content/cv.md', text: $('cv').value }, { path: 'content/site.json', text: json(next) }];
  });
  $('photo').value = ''; $('pdf').value = ''; say(live);
}
function preview() {
  let html = marked.parse($('body').value);
  for (const p of pending) html = html.replaceAll(p.path, p.url);
  $('preview').innerHTML = html;
}
const run = fn => async e => {
  const button = e?.target; if (button) button.disabled = true;
  say('Working…');
  try { await fn(); if ($('status').textContent === 'Working…') say(''); }
  catch (err) { say(err.message); }
  finally { if (button) button.disabled = false; }
};
$('connect').onclick = run(connect);
$('forget').onclick = () => { localStorage.removeItem('gh-token'); sessionStorage.removeItem('gh-token'); location.reload(); };
$('pick').onchange = run(() => load($('pick').value));
$('save').onclick = run(save);
$('remove').onclick = run(remove);
$('savecv').onclick = run(saveCv);
$('show').onclick = run(preview);
$('inline').onchange = () => {
  const file = $('inline').files[0]; if (!file) return;
  const path = newName('content/images', file);
  pending.push({ path, file, url: URL.createObjectURL(file) });
  const b = $('body');
  b.setRangeText('\n\n![Picture](' + path + ')\n\n', b.selectionStart, b.selectionEnd, 'end');
  $('inline').value = '';
};
const stored = localStorage.getItem('gh-token') || sessionStorage.getItem('gh-token');
if (stored) { $('token').value = stored; $('remember').checked = !!localStorage.getItem('gh-token'); run(connect)(); }
