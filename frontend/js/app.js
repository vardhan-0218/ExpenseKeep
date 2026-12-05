const PROD_API = 'https://expensekeep.onrender.com';
const API = location.protocol === 'file:' || (['localhost', '127.0.0.1'].includes(location.hostname) && location.port && location.port !== '3000')
  ? 'http://localhost:3000'
  : location.hostname.endsWith('.vercel.app')
    ? PROD_API
    : '';
const ICONS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  note: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  archive: '<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8M10 12h4"/>',
  unarchive: '<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8M12 16v-5m-2.5 2.5L12 11l2.5 2.5"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14M10 11v6M14 11v6"/>',
  pin: '<path d="M12 17v5M9 10.8a2 2 0 0 1-1.1 1.8l-1.8.9A2 2 0 0 0 5 15.2V16h14v-.8a2 2 0 0 0-1.1-1.8l-1.8-.9A2 2 0 0 1 15 10.8V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',
  palette: '<path d="M12 2a10 10 0 0 0 0 20 2 2 0 0 0 2-2v-.5a2 2 0 0 1 2-2h1.5a4.5 4.5 0 0 0 4.5-4.5C22 7 17.5 2 12 2z"/><circle cx="7.5" cy="10.5" r="1" fill="currentColor"/><circle cx="10.5" cy="7.5" r="1" fill="currentColor"/><circle cx="14.5" cy="7.5" r="1" fill="currentColor"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
  restore: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  warn: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  offline: '<path d="M2 2l20 20M8.5 16.5a5 5 0 0 1 7 0M5 12.5a10 10 0 0 1 5-2.6M15.5 10.1a10 10 0 0 1 3.5 2.4M12 20h.01"/>',
  cloud: '<path d="M18 10h-1.3A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',
  pie: '<path d="M21.2 15.9A10 10 0 1 1 8.1 2.8"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',
  trend: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
  save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',
  sheet: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
  print: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 18h.01"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 7L2 7"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  receipt: '<path d="M4 2v20l3-2 2.5 2 2.5-2 2.5 2 2.5-2 3 2V2l-3 2-2.5-2-2.5 2-2.5-2-2.5 2z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1" fill="currentColor"/>',
  food: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>',
  travel: '<path d="M12 2 4.5 20.3l.7.7L12 18l6.8 3 .7-.7z"/>',
  stay: '<path d="M3 10.5 12 3l9 7.5V20a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  shop: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0"/>',
  fuel: '<path d="M3 22V4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v18M3 22h10M13 10h2a2 2 0 0 1 2 2v6a2 2 0 0 0 4 0V9l-3-3M6 6h4v4H6z"/>',
  health: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  fun: '<polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/>',
  other: '<path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.7z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/>'
};
const ico = (k, cls = '') => `<svg class="ico${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[k] || ''}</svg>`;
const CATS = { Food: ico('food'), Travel: ico('travel'), Stay: ico('stay'), Shopping: ico('shop'), Fuel: ico('fuel'), Bills: ico('receipt'), Health: ico('health'), Fun: ico('fun'), Other: ico('other') };
const CC = ['#5ad1c0', '#7b8cff', '#f0c97a', '#e58fb0', '#8fd18a', '#f0a070', '#9ab6e8', '#c39be6'];
const MODES = ['Cash', 'UPI', 'Card', 'Net Banking', 'Wallet', 'Other'];
const TINTS = { '': 'Graphite', ocean: 'Ocean', indigo: 'Indigo', plum: 'Plum', forest: 'Forest', clay: 'Clay', sand: 'Sand' };
const SW = { '': '#1b2442', ocean: '#1a5563', indigo: '#38428a', plum: '#5a3a78', forest: '#2a5c4c', clay: '#6d4440', sand: '#6b5d36' };
const S = { notes: [], view: 'notes', q: '', edit: false, id: null, draft: null, activeNote: null, items: [], f: '', cat: '', sort: 'new', eid: null, menu: '', list: localStorage.getItem('ek_list') === '1', anim: true, offline: false };
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const inr = n => '₹' + Number(n || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const note = () => (S.draft && S.id === 'draft') ? S.draft : (S.notes.find(n => n._id === S.id) || (S.activeNote?._id === S.id ? S.activeNote : null));
const tint = n => 'c-' + (TINTS[n?.color] !== undefined && n.color ? n.color : 'none');

/* ---------- Offline Cache & Sync Queue ---------- */
const LS = {
  get: (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const K_NOTES = 'ek_notes', K_EXP = 'ek_exp', K_Q = 'ek_q', K_MAP = 'ek_idmap';
const tempId = p => `local_${p}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
const isTemp = id => String(id || '').startsWith('local_');

async function http(u, m = 'GET', b) {
  if (navigator.onLine === false) throw Object.assign(new Error('Offline'), { offline: true });
  let r;
  try {
    r = await fetch(API + u, { method: m, headers: { 'Content-Type': 'application/json' }, body: b ? JSON.stringify(b) : undefined });
  } catch {
    throw Object.assign(new Error('Offline'), { offline: true });
  }
  if (r.status === 503) throw Object.assign(new Error('Database offline'), { offline: true });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const msg = (j.details && j.details.join(', ')) || j.error || 'Request failed'; toast('! ' + msg); throw new Error(msg); }
  return j.data ?? j;
}

function cacheViewNotes(view, list) {
  const all = LS.get(K_NOTES, []);
  const byId = Object.fromEntries(all.map(n => [n._id, n]));
  const inView = n => view === 'bin' ? !!n.deletedAt : !n.deletedAt && (view === 'archive' ? !!n.archived : !n.archived);
  const kept = all.filter(n => !inView(n));
  const merged = list.map(n => ({ ...(byId[n._id] || {}), ...n }));
  LS.set(K_NOTES, [...kept, ...merged]);
}

function buildOfflineNotes(view, q) {
  const all = LS.get(K_NOTES, []), expMap = LS.get(K_EXP, {}), bin = view === 'bin', ql = (q || '').toLowerCase().trim();
  const filtered = all.filter(n => bin ? !!n.deletedAt : !n.deletedAt && (view === 'archive' ? !!n.archived : !n.archived));
  let out = filtered.map(n => {
    const hasExp = Object.prototype.hasOwnProperty.call(expMap, n._id);
    const l = (expMap[n._id] || []).slice().sort((a, b) => (b.date || '').localeCompare(a.date || '') || String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    if (!hasExp && n.spend !== undefined) {
      const hit = ql && (n.preview || []).some(e => [e.date, e.category, e.purpose, e.mode, e.description, e.notes, e.amount].join(' ').toLowerCase().includes(ql));
      return { ...n, hit };
    }
    const cats = {}; let spend = 0, income = 0;
    l.forEach(e => { if (e.type === 'income') income += +e.amount || 0; else { spend += +e.amount || 0; const c = e.category || 'Other'; cats[c] = (cats[c] || 0) + (+e.amount || 0); } });
    const hit = ql && l.some(e => [e.date, e.category, e.purpose, e.mode, e.description, e.notes, e.amount].join(' ').toLowerCase().includes(ql));
    return { ...n, spend, income, total: spend, count: l.length, from: l.length ? l[l.length - 1].date : null, to: l.length ? l[0].date : null,
      cats: Object.entries(cats).sort((a, b) => b[1] - a[1]).slice(0, 4), preview: l.slice(0, 3), hit };
  });
  if (ql) out = out.filter(n => (n.name || '').toLowerCase().includes(ql) || n.hit);
  out.sort((a, b) => bin ? new Date(b.deletedAt) - new Date(a.deletedAt) : ((a.order || 0) - (b.order || 0)) || (new Date(b.createdAt || 0) - new Date(a.createdAt || 0)));
  return out;
}

function enqueue(op) {
  const q = LS.get(K_Q, []);
  q.push(op);
  LS.set(K_Q, q);
}

let syncing = false;
async function flushQueue(showMsg) {
  if (syncing) return false;
  let q = LS.get(K_Q, []);
  if (!q.length) { S.offline = false; return true; }
  syncing = true;
  const idMap = LS.get(K_MAP, {});
  const resId = id => idMap[id] || id;
  let syncedAny = false;
  try {
    while (q.length) {
      const item = q[0];
      try {
        if (item.op === 'createNote') {
          const n = await http('/api/notes', 'POST', item.data);
          idMap[item.tempId] = n._id;
          const notes = LS.get(K_NOTES, []);
          const idx = notes.findIndex(x => x._id === item.tempId);
          if (idx !== -1) notes[idx] = { ...notes[idx], ...n };
          LS.set(K_NOTES, notes);
          const expMap = LS.get(K_EXP, {});
          if (expMap[item.tempId]) { expMap[n._id] = expMap[item.tempId]; delete expMap[item.tempId]; LS.set(K_EXP, expMap); }
          if (S.id === item.tempId) S.id = n._id;
          if (S.activeNote?._id === item.tempId) S.activeNote = { ...S.activeNote, ...n };
        } else if (item.op === 'updateNote') {
          await http('/api/notes/' + resId(item.id), 'PUT', item.data);
        } else if (item.op === 'reorder') {
          await http('/api/notes/reorder', 'PUT', { ids: item.ids.map(resId) });
        } else if (item.op === 'deleteNote') {
          await http('/api/notes/' + resId(item.id), 'DELETE');
        } else if (item.op === 'restoreNote') {
          await http(`/api/notes/${resId(item.id)}/restore`, 'POST');
        } else if (item.op === 'purgeNote') {
          await http(`/api/notes/${resId(item.id)}/permanent`, 'DELETE');
        } else if (item.op === 'emptyBin') {
          await http('/api/notes/bin/empty', 'DELETE');
        } else if (item.op === 'createExp') {
          const e = await http(`/api/notes/${resId(item.noteId)}/expenses`, 'POST', item.data);
          idMap[item.tempId] = e._id;
          const expMap = LS.get(K_EXP, {});
          const nid = resId(item.noteId);
          expMap[nid] = (expMap[nid] || []).map(x => x._id === item.tempId ? e : x);
          LS.set(K_EXP, expMap);
        } else if (item.op === 'updateExp') {
          await http('/api/expenses/' + resId(item.id), 'PUT', item.data);
        } else if (item.op === 'deleteExp') {
          await http('/api/expenses/' + resId(item.id), 'DELETE');
        }
      } catch (err) {
        if (err.offline) throw err;
        // Skip stale 404/400 item so remaining offline changes can still sync
      }
      q.shift();
      LS.set(K_Q, q);
      LS.set(K_MAP, idMap);
      syncedAny = true;
    }
    LS.set(K_MAP, {});
    S.offline = false;
    if (showMsg && syncedAny) toast('↻ Back online — offline changes synced');
    return true;
  } catch (err) {
    S.offline = true;
    LS.set(K_Q, q);
    LS.set(K_MAP, idMap);
    return false;
  } finally {
    syncing = false;
  }
}

async function warmCache(notes) {
  if (S.offline || navigator.onLine === false) return;
  const expMap = LS.get(K_EXP, {});
  const need = notes.filter(n => !isTemp(n._id) && (!expMap[n._id] || expMap[n._id].length !== n.count)).slice(0, 15);
  for (const n of need) {
    if (S.offline || navigator.onLine === false) break;
    try { expMap[n._id] = await http(`/api/notes/${n._id}/expenses`); LS.set(K_EXP, expMap); } catch { break; }
  }
}

function offlineCreateNote(b) {
  const notes = LS.get(K_NOTES, []);
  const minOrd = notes.reduce((m, n) => Math.min(m, n.order || 0), 1) - 1;
  const now = new Date().toISOString();
  const n = { _id: tempId('n'), name: (b.name || '').trim(), color: b.color || '', pinned: !!b.pinned, archived: !!b.archived, budget: Math.max(0, Number(b.budget) || 0), order: minOrd, deletedAt: null, createdAt: now, updatedAt: now };
  notes.unshift(n);
  LS.set(K_NOTES, notes);
  const expMap = LS.get(K_EXP, {}); expMap[n._id] = []; LS.set(K_EXP, expMap);
  enqueue({ op: 'createNote', tempId: n._id, data: b });
  return n;
}

function offlineUpdateNote(id, b) {
  const notes = LS.get(K_NOTES, []);
  const n = notes.find(x => x._id === id);
  if (!n) return null;
  if (b.name !== undefined) n.name = b.name.trim();
  if (b.color !== undefined) n.color = b.color;
  if (b.archived !== undefined) n.archived = !!b.archived;
  if (b.budget !== undefined) n.budget = Math.max(0, Number(b.budget) || 0);
  if (b.pinned !== undefined) { n.pinned = !!b.pinned; if (n.pinned) n.order = notes.reduce((m, x) => Math.min(m, x.order || 0), 1) - 1; }
  n.updatedAt = new Date().toISOString();
  LS.set(K_NOTES, notes);
  enqueue({ op: 'updateNote', id, data: b });
  return n;
}

function offlineReorder(ids) {
  const notes = LS.get(K_NOTES, []);
  const pos = Object.fromEntries(ids.map((id, i) => [id, i]));
  notes.forEach(n => { if (pos[n._id] !== undefined) n.order = pos[n._id]; });
  LS.set(K_NOTES, notes);
  enqueue({ op: 'reorder', ids });
  return { success: true };
}

function offlineDeleteNote(id) {
  const notes = LS.get(K_NOTES, []);
  const n = notes.find(x => x._id === id);
  if (n) { n.deletedAt = new Date().toISOString(); LS.set(K_NOTES, notes); }
  enqueue({ op: 'deleteNote', id });
  return { success: true };
}

function offlineRestoreNote(id) {
  const notes = LS.get(K_NOTES, []);
  const n = notes.find(x => x._id === id);
  if (n) { n.deletedAt = null; n.order = notes.reduce((m, x) => Math.min(m, x.order || 0), 1) - 1; LS.set(K_NOTES, notes); }
  enqueue({ op: 'restoreNote', id });
  return n;
}

function offlinePurgeNote(id) {
  const notes = LS.get(K_NOTES, []).filter(x => x._id !== id);
  LS.set(K_NOTES, notes);
  const expMap = LS.get(K_EXP, {}); delete expMap[id]; LS.set(K_EXP, expMap);
  if (isTemp(id)) {
    LS.set(K_Q, LS.get(K_Q, []).filter(op => op.tempId !== id && op.id !== id && op.noteId !== id));
  } else {
    enqueue({ op: 'purgeNote', id });
  }
  return { success: true };
}

function offlineEmptyBin() {
  const notes = LS.get(K_NOTES, []), expMap = LS.get(K_EXP, {});
  const keep = [];
  notes.forEach(n => { if (n.deletedAt) delete expMap[n._id]; else keep.push(n); });
  LS.set(K_NOTES, keep); LS.set(K_EXP, expMap);
  enqueue({ op: 'emptyBin' });
  return { success: true };
}

function offlineCreateExp(noteId, b) {
  const expMap = LS.get(K_EXP, {});
  const now = new Date().toISOString();
  const e = { _id: tempId('e'), noteId, date: b.date, type: b.type || 'expense', category: b.category || 'Other', purpose: b.purpose, mode: b.mode || 'Cash', amount: Number(b.amount) || 0, description: b.description || '', notes: b.notes || '', createdAt: now, updatedAt: now };
  expMap[noteId] = [e, ...(expMap[noteId] || [])];
  LS.set(K_EXP, expMap);
  enqueue({ op: 'createExp', tempId: e._id, noteId, data: b });
  return e;
}

function offlineUpdateExp(id, b) {
  const expMap = LS.get(K_EXP, {});
  let found = null, nid = S.id;
  for (const [k, arr] of Object.entries(expMap)) {
    const idx = arr.findIndex(x => x._id === id);
    if (idx !== -1) { found = arr[idx] = { ...arr[idx], ...b, updatedAt: new Date().toISOString() }; nid = k; break; }
  }
  LS.set(K_EXP, expMap);
  enqueue({ op: 'updateExp', id, noteId: nid, data: b });
  return found;
}

function offlineDeleteExp(id) {
  const expMap = LS.get(K_EXP, {});
  let nid = S.id;
  for (const [k, arr] of Object.entries(expMap)) {
    if (arr.some(x => x._id === id)) { expMap[k] = arr.filter(x => x._id !== id); nid = k; break; }
  }
  LS.set(K_EXP, expMap);
  if (isTemp(id)) {
    LS.set(K_Q, LS.get(K_Q, []).filter(op => op.tempId !== id && op.id !== id));
  } else {
    enqueue({ op: 'deleteExp', id, noteId: nid });
  }
  return { success: true };
}

async function api(u, m = 'GET', b) {
  if (!S.offline && LS.get(K_Q, []).length) await flushQueue();
  try {
    const res = await http(u, m, b);
    S.offline = false;
    if (m === 'GET') {
      if (u.startsWith('/api/notes?')) {
        const sp = new URLSearchParams(u.split('?')[1] || '');
        if (!sp.get('q')) cacheViewNotes(sp.get('view') || 'notes', res);
      } else {
        const em = u.match(/^\/api\/notes\/([^/]+)\/expenses$/);
        if (em) { const expMap = LS.get(K_EXP, {}); expMap[em[1]] = res; LS.set(K_EXP, expMap); }
      }
    }
    return res;
  } catch (err) {
    if (!err.offline) throw err;
    S.offline = true;
    if (m === 'GET') {
      if (u.startsWith('/api/notes?')) {
        const sp = new URLSearchParams(u.split('?')[1] || '');
        return buildOfflineNotes(sp.get('view') || 'notes', sp.get('q') || '');
      }
      const em = u.match(/^\/api\/notes\/([^/]+)\/expenses$/);
      if (em) return (LS.get(K_EXP, {})[em[1]] || []).slice();
    }
    if (m === 'POST' && u === '/api/notes') return offlineCreateNote(b);
    if (m === 'PUT' && u === '/api/notes/reorder') return offlineReorder(b.ids || []);
    let match;
    if (m === 'PUT' && (match = u.match(/^\/api\/notes\/([^/]+)$/))) return offlineUpdateNote(match[1], b);
    if (m === 'DELETE' && (match = u.match(/^\/api\/notes\/([^/]+)$/))) return offlineDeleteNote(match[1]);
    if (m === 'POST' && (match = u.match(/^\/api\/notes\/([^/]+)\/restore$/))) return offlineRestoreNote(match[1]);
    if (m === 'DELETE' && (match = u.match(/^\/api\/notes\/([^/]+)\/permanent$/))) return offlinePurgeNote(match[1]);
    if (m === 'DELETE' && u === '/api/notes/bin/empty') return offlineEmptyBin();
    if (m === 'POST' && (match = u.match(/^\/api\/notes\/([^/]+)\/expenses$/))) return offlineCreateExp(match[1], b);
    if (m === 'PUT' && (match = u.match(/^\/api\/expenses\/([^/]+)$/))) return offlineUpdateExp(match[1], b);
    if (m === 'DELETE' && (match = u.match(/^\/api\/expenses\/([^/]+)$/))) return offlineDeleteExp(match[1]);
    throw err;
  }
}

async function downloadCSV(id) {   // now downloads a real Excel (.xlsx) file
  const meta = (S.id === id ? note() : null) || S.notes.find(x => x._id === id) || LS.get(K_NOTES, []).find(x => x._id === id) || { name: 'note' };
  let ex;
  try { ex = (S.id === id && S.items.length) ? S.items : await api(`/api/notes/${id}/expenses`); }
  catch { ex = LS.get(K_EXP, {})[id] || []; }
  const blob = new Blob([buildXlsx(meta.name || 'note', ex)], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  const url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url; a.download = `${(meta.name || 'note').replace(/[^\w\- ]+/g, '').trim() || 'note'}.xlsx`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  toast('✔ Excel file downloaded');
}

function askConfirm(title, msg, okLabel = 'Delete', opts = {}) {
  const { danger = true, icon = 'warn', cancelLabel = 'Cancel' } = opts;
  return new Promise(resolve => {
    const p = $('#pop');
    p.hidden = false;
    p.innerHTML = `<div class="popbox"><h3>${ico(icon)} ${esc(title)}</h3><p>${esc(msg)}</p><div class="popacts"><button type="button" data-p="no">${esc(cancelLabel)}</button><button type="button" class="${danger ? 'danger' : 'pri'}" data-p="yes">${esc(okLabel)}</button></div></div>`;
    const done = val => {
      p.hidden = true;
      p.innerHTML = '';
      p.onclick = null;
      document.removeEventListener('keydown', onKey, true);
      resolve(val);
    };
    const onKey = ev => {
      if (ev.key === 'Escape') { ev.stopImmediatePropagation(); ev.preventDefault(); done(false); }
    };
    document.addEventListener('keydown', onKey, true);
    p.onclick = ev => {
      if (ev.target === p || ev.target.closest('[data-p="no"]')) done(false);
      else if (ev.target.closest('[data-p="yes"]')) done(true);
    };
    p.querySelector('[data-p="no"]')?.focus();
  });
}
let tt;
function toast(msg, undo) {
  const t = $('#toast'); t.hidden = false; t.innerHTML = `<span>${esc(msg)}</span>${undo ? '<button id="undo">UNDO</button>' : ''}`;
  if (undo) $('#undo').onclick = () => { t.hidden = true; undo(); };
  clearTimeout(tt); tt = setTimeout(() => t.hidden = true, 6000);
}
function countUps() {
  document.querySelectorAll('[data-n]').forEach(el => {
    const to = +el.dataset.n, money = el.dataset.m, t0 = performance.now();
    (function f(t) { const p = Math.min(1, (t - t0) / 900), v = to * (1 - Math.pow(1 - p, 3)); el.textContent = money ? inr(v) : Math.round(v); if (p < 1) requestAnimationFrame(f); })(t0);
  });
}

/* ---------- Notes grid ---------- */
const notesSig = list => (list || []).map(n => `${n._id}|${n.name}|${n.color}|${!!n.pinned}|${!!n.archived}|${!!n.deletedAt}|${n.budget}|${n.spend}|${n.income}|${n.count}|${n.order}`).join(';');
function lsPatchNote(id, patch) {
  const notes = LS.get(K_NOTES, []);
  const n = notes.find(x => x._id === id);
  if (n) { Object.assign(n, patch); LS.set(K_NOTES, notes); }
}
function lsUpsertNote(n) {
  if (!n || !n._id) return;
  const notes = LS.get(K_NOTES, []);
  const idx = notes.findIndex(x => x._id === n._id);
  if (idx !== -1) notes[idx] = { ...notes[idx], ...n };
  else notes.unshift(n);
  LS.set(K_NOTES, notes);
}
function renderNetBadge() {
  const pending = LS.get(K_Q, []).length, nb = $('#net');
  if (!nb) return;
  nb.hidden = !(S.offline || pending);
  nb.innerHTML = S.offline
    ? `<span>${ico('offline')} Offline${pending ? ` · ${pending} queued` : ''}</span><button data-act="sync">↻ Sync</button>`
    : `<span>${ico('cloud')} ${pending} pending sync</span><button data-act="sync">Sync</button>`;
}

let loadSeq = 0, pendingOps = 0;
async function load() {
  if (pendingOps > 0) return;
  const seq = ++loadSeq;
  const view = S.view === 'note' ? S.prev || 'notes' : S.view;
  if (!S.notes.length && !S.q && S.view !== 'note') {
    S.notes = buildOfflineNotes(view, '');
    render();
    if (!S.notes.length) S.anim = true;
  }
  const prevSig = notesSig(S.notes);
  const wasErr = !!S.err;
  try {
    const freshNotes = await api('/api/notes?' + new URLSearchParams({ q: S.q, view }));
    if (seq !== loadSeq) return;
    S.notes = freshNotes;
    if (S.id && S.id !== 'draft' && S.view === 'note') {
      const found = S.notes.find(n => n._id === S.id);
      if (found) S.activeNote = found;
      else if (!S.activeNote || S.activeNote._id !== S.id) {
        try { S.activeNote = await api(`/api/notes/${S.id}`); } catch {}
      }
      const freshItems = await api(`/api/notes/${S.id}/expenses`);
      if (seq !== loadSeq) return;
      S.items = freshItems;
    }
    S.err = null;
    if (!S.offline && !S.q) warmCache(S.notes);
    if (S.view !== 'note' && !wasErr && prevSig === notesSig(freshNotes)) {
      renderNetBadge();
      return;
    }
  } catch (e) {
    if (seq !== loadSeq) return;
    if (S.view === 'note' && note()) { toast('! ' + e.message); return; }
    S.err = e.message; S.notes = [];
  }
  render();
}
function card(n, i) {
  const bin = S.view === 'bin', left = bin ? Math.max(0, 30 - Math.floor((Date.now() - new Date(n.deletedAt)) / 864e5)) : 0, pct = n.budget ? n.spend / n.budget * 100 : 0;
  const act = bin
    ? `<button data-act="restore">${ico('restore')} Restore</button><button data-act="purge" class="dn">✕ Delete forever</button>`
    : `${S.edit ? '<button data-act="mv" data-d="-1" title="Move earlier">◀</button><button data-act="mv" data-d="1" title="Move later">▶</button>' : ''}
       <button data-act="pin" title="${n.pinned ? 'Unpin' : 'Pin to front'}">${ico('pin', n.pinned ? 'fill' : '')}</button><button data-act="color" title="Change colour">${ico('palette')}</button>
       <button data-act="arch" title="${n.archived ? 'Unarchive' : 'Archive'}">${ico(n.archived ? 'unarchive' : 'archive')}</button>
       <button data-act="dlcsv" title="Download Excel">${ico('download')}</button><button data-act="del" title="Move to Bin">${ico('trash')}</button>`;
  return `<div class="card ${tint(n)} ${S.anim ? 'in' : ''} ${S.edit ? 'edit' : ''}" style="--i:${Math.min(i, 14)}" data-id="${n._id}" ${S.edit ? 'draggable="true"' : ''}>
    <div class="ct">${n.pinned ? ico('pin', 'fill') + ' ' : ''}${esc(n.name)}</div><div class="amt" ${S.anim ? `data-n="${n.spend}" data-m="1"` : ''}>${inr(n.spend)}</div>
    <small>${n.count} entr${n.count == 1 ? 'y' : 'ies'}${n.from ? ` · ${n.from}${n.to !== n.from ? ' → ' + n.to : ''}` : ''}${n.income ? ` · income ${inr(n.income)}` : ''}</small>
    ${n.budget ? `<div class="meter ${pct > 90 ? 'hot' : ''}"><i style="width:${Math.min(100, pct)}%"></i></div><small>${ico('target')} ${Math.round(pct)}% of ${inr(n.budget)} budget</small>` : ''}
    <div class="chips">${(n.cats || []).map(([c, v]) => `<span>${CATS[c] || ico('tag')} ${esc(c)} ${inr(v)}</span>`).join('')}</div>
    <ul>${(n.preview || []).map(e => `<li><span>${esc(e.purpose)}</span><b>${e.type === 'income' ? '+' : ''}${inr(e.amount)}</b></li>`).join('')}</ul>
    ${bin ? `<small>${ico('clock')} ${left} day${left == 1 ? '' : 's'} left before permanent deletion</small>` : ''}<div class="acts" data-stop>${act}</div></div>`;
}
const EMPTY = {
  notes: [ico('note'), 'Your notes will live here', 'Create a note for every trip or task, then add expenses inside it.', '<button class="pri" data-act="newfocus">＋ Create your first note</button>'],
  archive: [ico('archive'), 'Nothing archived', 'Archive finished trips to keep your home screen tidy. They stay safe here.', '<button data-act="tab" data-v="notes">← Back to Notes</button>'],
  bin: [ico('trash'), 'Bin is empty', 'Deleted notes stay here for 30 days so you can restore them.', '<button data-act="tab" data-v="notes">← Back to Notes</button>'],
  search: [ico('search'), 'No results', 'Try another word — we search names, purpose, category, mode, description and notes.', '<button data-act="clearq">Clear search</button>']
};
function render() {
  const v = S.view === 'note' ? S.prev || 'notes' : S.view, bin = v === 'bin';
  ['n', 'a', 'b'].forEach((k, i) => $('#t' + k).classList.toggle('on', ['notes', 'archive', 'bin'][i] === v));
  $('#te').classList.toggle('on', S.edit); $('#te').innerHTML = S.edit ? '✔<span class="lbl"> Done</span>' : '✎<span class="lbl"> Edit</span>'; $('#te').title = $('#te').ariaLabel = S.edit ? 'Done editing' : 'Edit order'; $('#tl').textContent = S.list ? '☰' : '▦';
  $('#take').hidden = v !== 'notes' || !!S.err; $('#fab').hidden = bin || !!S.err; $('#qx').hidden = !S.q && !$('#searchBox').classList.contains('open'); $('#grid').classList.toggle('list', S.list);
  const tot = S.notes.reduce((s, n) => s + (n.spend || 0), 0); $('#sumAll').textContent = inr(tot); $('#sumCnt').textContent = `${S.notes.length} note${S.notes.length == 1 ? '' : 's'}`;
  renderNetBadge();
  const h = $('#hint'); h.hidden = !(bin || S.edit) || !!S.err;
  h.innerHTML = bin ? `${ico('trash')} Notes in the Bin are deleted forever after 30 days. ${S.notes.length ? '<button class="dn" data-act="empty">Empty Bin</button>' : ''}` : 'Edit mode — drag cards (or use ◀ ▶) to place notes wherever you like, then press Done.';
  if (S.err) $('#grid').innerHTML = `<div class="empty"><b>${ico('offline')}</b><h3>Can’t reach your data</h3>${esc(S.err)}<br><br><button class="pri" data-act="retry">↻ Try again</button></div>`;
  else if (!S.notes.length) { const e = EMPTY[S.q ? 'search' : v]; $('#grid').innerHTML = `<div class="empty"><b>${e[0]}</b><h3>${e[1]}</h3>${e[2]}<br><br>${e[3]}</div>`; }
  else $('#grid').innerHTML = S.notes.map(card).join('');
  if (S.view === 'note') renderNote(); else $('#dlg').hidden = true;
  if (S.anim) { countUps(); S.anim = false; }
}

/* ---------- Note sheet ---------- */
const stat = (t, v, i, c = '', n) => `<div class="stat ${c}" style="--i:${i}"><span>${t}</span><b ${n !== undefined ? `data-n="${n}" data-m="1"` : ''}>${v}</b></div>`;
function syncNoteCardSummary(noteId) {
  if (!noteId || noteId === 'draft') return;
  const target = S.notes.find(x => x._id === noteId) || (S.activeNote?._id === noteId ? S.activeNote : null);
  if (!target) return;
  const l = S.items.slice().sort((a, b) => (b.date || '').localeCompare(a.date || '') || String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
  const cats = {}; let spend = 0, income = 0;
  l.forEach(e => { if (e.type === 'income') income += +e.amount || 0; else { spend += +e.amount || 0; const c = e.category || 'Other'; cats[c] = (cats[c] || 0) + (+e.amount || 0); } });
  Object.assign(target, {
    spend, income, total: spend, count: l.length,
    from: l.length ? l[l.length - 1].date : null,
    to: l.length ? l[0].date : null,
    cats: Object.entries(cats).sort((a, b) => b[1] - a[1]).slice(0, 4),
    preview: l.slice(0, 3)
  });
  lsUpsertNote(target);
}
function noteRowsAndChipsHtml() {
  const it = S.items, ex = it.filter(e => e.type !== 'income'), spend = ex.reduce((s, e) => s + (+e.amount || 0), 0);
  const f = S.f.toLowerCase();
  const rows = it.filter(e => (!S.cat || (e.category || 'Other') === S.cat) && (!f || [e.date, e.category, e.purpose, e.mode, e.description, e.notes, e.amount].join(' ').toLowerCase().includes(f)));
  rows.sort((x, y) => S.sort === 'old' ? x.date.localeCompare(y.date) : S.sort === 'high' ? y.amount - x.amount : S.sort === 'low' ? x.amount - y.amount : y.date.localeCompare(x.date));
  const cats = [...new Set(it.map(x => x.category || 'Other'))];
  const chips = cats.length > 1 ? `<div class="chipf noprint"><button data-act="cf" data-c="" class="${S.cat ? '' : 'on'}">All</button>${cats.map(c => `<button data-act="cf" data-c="${esc(c)}" class="${S.cat === c ? 'on' : ''}">${CATS[c] || ico('tag')} ${esc(c)}</button>`).join('')}</div>` : '';
  const table = rows.length ? `<table><tr><th>Date</th><th>Type</th><th>Category</th><th>Purpose</th><th>Mode</th><th>Description / Notes</th><th class="a">Amount</th><th></th></tr>
   ${rows.map((r, i) => `<tr class="row" style="--i:${Math.min(i, 12)}"><td>${r.date}</td><td>${r.type === 'income' ? '<span class="tag inc">Income</span>' : 'Expense'}</td><td><span class="tag">${CATS[r.category] || ico('tag')} ${esc(r.category)}</span></td><td><b>${esc(r.purpose)}</b></td><td>${esc(r.mode)}</td>
   <td>${esc(r.description)}${r.notes ? `<br><small class="mu">${ico('note')} ${esc(r.notes)}</small>` : ''}</td><td class="a"><b>${r.type === 'income' ? '+' : ''}${inr(r.amount)}</b></td>
   <td class="a"><button data-act="ee" data-i="${r._id}" title="Edit">✎</button> <button data-act="dup" data-i="${r._id}" title="Duplicate">⧉</button> <button class="dn" data-act="dx" data-i="${r._id}" title="Delete">✕</button></td></tr>`).join('')}
   <tr class="totrow"><td colspan="6"><b>TOTAL SPEND</b></td><td class="a"><b style="font-size:17px;color:var(--gold)">${inr(spend)}</b></td><td></td></tr></table>`
    : `<div class="empty" style="padding:34px 10px"><b style="font-size:42px">${it.length ? ico('search') : ico('receipt')}</b><h3>${it.length ? 'No entries match' : 'No entries yet'}</h3>${it.length ? 'Try clearing the search or category filter.' : 'Add your first expense using the form above.'}${it.length ? '' : '<br><br><button class="pri" data-act="focusform">＋ Add first entry</button>'}</div>`;
  return { chips, table };
}
function renderNoteTable() {
  const ch = $('#noteChips'), tw = $('#noteTable');
  if (!ch || !tw) return renderNote();
  const { chips, table } = noteRowsAndChipsHtml();
  ch.innerHTML = chips;
  tw.innerHTML = table;
}
function renderNote() {
  const n = note(), d = $('#dlg'); if (!n) { S.view = S.prev || 'notes'; d.hidden = true; return; }
  const it = S.items, ex = it.filter(e => e.type !== 'income'), spend = ex.reduce((s, e) => s + (+e.amount || 0), 0), inc = it.filter(e => e.type === 'income').reduce((s, e) => s + (+e.amount || 0), 0);
  const cats = {}, byDay = {}; ex.forEach(e => { const c = e.category || 'Other'; cats[c] = (cats[c] || 0) + (+e.amount || 0); byDay[e.date] = (byDay[e.date] || 0) + (+e.amount || 0); });
  const top = Object.entries(cats).sort((a, b) => b[1] - a[1]), days = Object.keys(byDay).sort(), mx = Math.max(1, ...Object.values(byDay));
  let a = 0; const grad = spend > 0 ? top.map(([, v], i) => { const s = a; a += v / spend * 100; return `${CC[i % 8]} ${s}% ${a}%`; }).join(',') : '';
  const { chips, table } = noteRowsAndChipsHtml();
  const e = it.find(x => x._id === S.eid) || {}, pct = n.budget ? spend / n.budget * 100 : 0, R = 40, C = 2 * Math.PI * R;
  const first = !d.querySelector('.sheet'), keepFs = document.activeElement?.id === 'fs';
  const efSnap = (!first && !S.eid && $('#ef')) ? {
    fd: $('#fd').value, ft: $('#ft').value, fc: $('#fc').value, fm: $('#fm').value,
    fp: $('#fp').value, fa: $('#fa').value, fx: $('#fx').value, fn: $('#fn').value,
    nt: $('#nt')?.value,
    focusId: document.activeElement?.closest('#ef, #nt')?.id || '',
    selStart: document.activeElement?.selectionStart,
    selEnd: document.activeElement?.selectionEnd
  } : null;
  const prevScroll = first ? 0 : d.scrollTop;
  d.hidden = false; d.querySelector('.sheet')?.remove();
  d.insertAdjacentHTML('beforeend', `<div class="sheet ${tint(n)}${first ? '' : ' noanim'}">
  <div class="top noprint"><button class="ic" data-act="back" title="Back (Esc)" aria-label="Back">←</button><input class="tt" id="nt" value="${esc(n.name)}" aria-label="Note title">
   <button data-act="npin" title="${n.pinned ? 'Pinned' : 'Pin'}" aria-label="${n.pinned ? 'Pinned' : 'Pin'}">${ico('pin', n.pinned ? 'fill' : '')}<span class="lbl"> ${n.pinned ? 'Pinned' : 'Pin'}</span></button>
   <span class="pop"><button data-act="menu" data-m="col" title="Change colour" aria-label="Change colour">${ico('palette')}</button>${S.menu === 'col' ? `<div class="menu dots">${Object.keys(TINTS).map(c => `<b data-act="setcol" data-c="${c}" title="${TINTS[c]}" style="background:${SW[c]}"></b>`).join('')}</div>` : ''}</span>
   <button data-act="narch" title="${n.archived ? 'Unarchive' : 'Archive'}" aria-label="${n.archived ? 'Unarchive' : 'Archive'}">${ico(n.archived ? 'unarchive' : 'archive')}<span class="lbl"> ${n.archived ? 'Unarchive' : 'Archive'}</span></button>
   <span class="pop"><button data-act="menu" data-m="dl" title="Download" aria-label="Download">${ico('download')}<span class="lbl"> Download</span></button>${S.menu === 'dl' ? `<div class="menu"><button data-act="dlcsv">${ico('sheet')} Excel (.xlsx)</button><button data-act="print">${ico('print')} PDF / Print</button></div>` : ''}</span>
   <span class="pop"><button data-act="menu" data-m="sh" title="Share" aria-label="Share">${ico('share')}<span class="lbl"> Share</span></button>${S.menu === 'sh' ? `<div class="menu">${navigator.share ? `<button data-act="share" data-w="native">${ico('phone')} Share…</button>` : ''}<button data-act="share" data-w="wa">${ico('chat')} WhatsApp</button><button data-act="share" data-w="mail">${ico('mail')} Email</button><button data-act="share" data-w="copy">${ico('copy')} Copy summary</button></div>` : ''}</span>
   <button data-act="del" class="dn" title="Move to Bin" aria-label="Move to Bin">${ico('trash')}</button><button class="ic top-close" data-act="back" title="Close (Esc)" aria-label="Close">✕</button></div>
  <div class="stats">${stat('Total spend', inr(spend), 0, 'big', spend)}${stat('Income', inr(inc), 1, '', inc)}${stat('Balance', inr(inc - spend), 2, inc - spend >= 0 ? 'pos' : 'neg', inc - spend)}${stat('Entries', it.length, 3)}${stat('Avg / day', inr(days.length ? spend / days.length : 0), 4)}${stat('Top category', top[0] ? (CATS[top[0][0]] || ico('tag')) + ' ' + esc(top[0][0]) : '—', 5)}</div>
  <div class="panels noprint">
   <div class="panel"><h4>${ico('target')} Budget</h4><div class="ringw"><svg class="ring" viewBox="0 0 100 100"><defs><linearGradient id="g"><stop offset="0" stop-color="#5ad1c0"/><stop offset="1" stop-color="#7b8cff"/></linearGradient></defs><circle class="bgc" cx="50" cy="50" r="${R}"/><circle class="fg" cx="50" cy="50" r="${R}" stroke-dasharray="${C}" stroke-dashoffset="${n.budget ? C * (1 - Math.min(1, pct / 100)) : C}"/></svg>
    <div>${n.budget ? `<b style="font-size:22px">${Math.round(pct)}%</b> used<br><small class="mu">${inr(Math.max(0, n.budget - spend))} left of ${inr(n.budget)}</small>` : '<small class="mu">Set a budget to track how much is left.</small>'}</div></div>
    <div class="budrow"><input id="bud" type="number" min="0" placeholder="Budget ₹" value="${n.budget || ''}"><button data-act="setbud">Save</button></div></div>
   <div class="panel"><h4>${ico('pie')} By category</h4>${spend > 0 && top.length ? `<div class="ringw"><div class="donut" style="background:conic-gradient(${grad})"></div><div class="leg">${top.map(([c, v], i) => `<div><span><i style="background:${CC[i % 8]}"></i>${esc(c)}</span><b>${Math.round(v / spend * 100)}%</b></div>`).join('')}</div></div>` : '<small class="mu">Add expenses to see the split.</small>'}</div>
   <div class="panel"><h4>${ico('trend')} Spend by day</h4>${days.length ? `<div class="days">${days.map((k, i) => `<div style="--i:${i};height:${Math.max(5, byDay[k] / mx * 100)}%" title="${k}: ${inr(byDay[k])}"></div>`).join('')}</div>` : '<small class="mu">Daily bars appear here.</small>'}</div></div>
  <form class="form noprint" id="ef"><label>Date<input type="date" id="fd" value="${e.date || today()}" required></label>
   <label>Type<select id="ft"><option value="expense" ${e.type !== 'income' ? 'selected' : ''}>− Expense</option><option value="income" ${e.type === 'income' ? 'selected' : ''}>＋ Income / Refund</option></select></label>
   <label>Category<input id="fc" list="cl" value="${esc(e.category || '')}" placeholder="Food, Travel…"><datalist id="cl">${Object.keys(CATS).map(c => `<option>${c}`).join('')}</datalist></label>
   <label>Payment mode<select id="fm">${MODES.map(m => `<option ${((e.mode || 'UPI') === m) ? 'selected' : ''}>${m}</option>`).join('')}</select></label>
   <label class="w2">Purpose<input id="fp" value="${esc(e.purpose || '')}" placeholder="e.g. Lunch at beach café" required></label>
   <label class="w2">Amount (₹)<input id="fa" type="number" step="0.01" min="0" value="${e.amount ?? ''}" placeholder="0.00" required></label>
   <label class="w2">Description<textarea id="fx" rows="2" placeholder="Full details — what, where, with whom…">${esc(e.description || '')}</textarea></label>
   <label class="w2">Notes<textarea id="fn" rows="2" placeholder="Bill no., reminder, anything extra…">${esc(e.notes || '')}</textarea></label>
   <div class="w4"><button class="pri">${S.eid ? `${ico('save')} Save changes` : '＋ Add entry'}</button>${S.eid ? '<button type="button" data-act="cx">Cancel</button>' : ''}</div></form>
  <div class="tools noprint"><input id="fs" placeholder="Search inside this note…" value="${esc(S.f)}"><select id="so"><option value="new">Newest first</option><option value="old" ${S.sort === 'old' ? 'selected' : ''}>Oldest first</option><option value="high" ${S.sort === 'high' ? 'selected' : ''}>Highest amount</option><option value="low" ${S.sort === 'low' ? 'selected' : ''}>Lowest amount</option></select></div>
  <div id="noteChips">${chips}</div>
  <div class="tw" id="noteTable">${table}</div></div>`);
  if (!first) d.scrollTop = prevScroll;
  if (efSnap && (efSnap.focusId || efSnap.fp || efSnap.fa || efSnap.fx || efSnap.fn)) {
    ['fd', 'ft', 'fc', 'fm', 'fp', 'fa', 'fx', 'fn'].forEach(k => { if ($('#' + k) && efSnap[k] !== undefined) $('#' + k).value = efSnap[k]; });
    if (efSnap.nt !== undefined && $('#nt')) $('#nt').value = efSnap.nt;
    const fEl = efSnap.focusId ? $('#' + efSnap.focusId) : null;
    if (fEl) {
      fEl.focus();
      if (typeof efSnap.selStart === 'number' && typeof fEl.setSelectionRange === 'function') {
        try { fEl.setSelectionRange(efSnap.selStart, efSnap.selEnd); } catch {}
      }
    }
  } else if (keepFs) { const x = $('#fs'); x.focus(); x.setSelectionRange(x.value.length, x.value.length); }
  if (first) countUps();
  let savingEntry = false;
  $('#ef').onsubmit = async ev => {
    ev.preventDefault();
    if (savingEntry) return;
    savingEntry = true;
    const submitBtn = $('#ef button.pri');
    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = S.eid ? 'Saving…' : 'Adding…'; }
    const b = { date: $('#fd').value, type: $('#ft').value, category: $('#fc').value.trim() || 'Other', purpose: $('#fp').value.trim(), mode: $('#fm').value, amount: parseFloat($('#fa').value) || 0, description: $('#fx').value.trim(), notes: $('#fn').value.trim() };
    const wasEdit = !!S.eid, editId = S.eid;
    const titleVal = $('#nt')?.value?.trim();
    try {
      if (S.id === 'draft') await ensureSaved();
      else if (titleVal && titleVal !== note()?.name) {
        await api(`/api/notes/${S.id}`, 'PUT', { name: titleVal }).catch(() => {});
      }
      const activeId = S.id;
      const saved = wasEdit
        ? await api(`/api/expenses/${editId}`, 'PUT', b)
        : await api(`/api/notes/${activeId}/expenses`, 'POST', b);
      if (saved && saved._id) {
        if (wasEdit) S.items = S.items.map(x => x._id === editId ? saved : x);
        else S.items = [saved, ...S.items];
        const expMap = LS.get(K_EXP, {}); expMap[activeId] = S.items; LS.set(K_EXP, expMap);
        syncNoteCardSummary(activeId);
      }
      toast(wasEdit ? '✔ Entry updated' : '✔ Entry added');
      S.eid = null;
      if (wasEdit) {
        renderNote();
        load();
      } else {
        S.view = S.prev || 'notes';
        S.id = null;
        S.activeNote = null;
        $('#dlg').hidden = true;
        $('#dlg').innerHTML = '';
        render();
        load();
      }
    } catch {} finally {
      savingEntry = false;
      const btnNow = $('#ef button.pri');
      if (btnNow) { btnNow.disabled = false; btnNow.innerHTML = S.eid ? `${ico('save')} Save changes` : '＋ Add entry'; }
    }
  };
  $('#fs').oninput = ev => { S.f = ev.target.value; renderNoteTable(); };
  $('#so').onchange = ev => { S.sort = ev.target.value; renderNoteTable(); };
  $('#nt').onchange = async ev => {
    const val = ev.target.value.trim();
    if (!val) return;
    if (S.id === 'draft') {
      if (val !== 'Unknown') { try { await ensureSaved(val); load(); } catch {} }
      return;
    }
    const cur = note(); if (cur) cur.name = val;
    try { await api(`/api/notes/${S.id}`, 'PUT', { name: val }); load(); } catch {}
  };
}
let savingDraft = null;
async function ensureSaved(overrideName) {
  if (savingDraft) return savingDraft;
  if (S.id !== 'draft' || !S.draft) return S.id;
  savingDraft = (async () => {
    const name = (overrideName ?? $('#nt')?.value ?? S.draft.name).trim() || 'Unknown';
    const payload = { name, color: S.draft.color || '', pinned: !!S.draft.pinned, archived: !!S.draft.archived, budget: Math.max(0, Number(S.draft.budget) || 0) };
    const n = await api('/api/notes', 'POST', payload);
    S.draft = null;
    S.id = n._id;
    S.activeNote = { ...n, spend: 0, income: 0, total: 0, count: 0, from: null, to: null, cats: [], preview: [] };
    lsUpsertNote(S.activeNote);
    if (!S.notes.find(x => x._id === n._id)) S.notes.unshift(S.activeNote);
    return n._id;
  })();
  try { return await savingDraft; } finally { savingDraft = null; }
}
function openDraft() {
  S.prev = 'notes';
  S.draft = { _id: 'draft', name: 'Unknown', color: '', pinned: false, archived: false, budget: 0 };
  S.activeNote = null;
  S.id = 'draft'; S.items = []; S.f = ''; S.cat = ''; S.eid = null; S.menu = '';
  S.view = 'note'; render(); $('#dlg').scrollTo(0, 0);
}
let openSeq = 0;
async function openNote(id) {
  const seq = ++openSeq;
  S.draft = null;
  S.prev = S.view === 'note' ? S.prev : S.view; S.id = id; S.f = ''; S.cat = ''; S.eid = null; S.menu = '';
  S.activeNote = S.notes.find(x => x._id === id) || LS.get(K_NOTES, []).find(x => x._id === id) || null;
  S.items = (LS.get(K_EXP, {})[id] || []).slice();
  if (S.activeNote) {
    S.view = 'note'; render(); $('#dlg').scrollTo(0, 0);
  }
  try {
    if (!S.activeNote) {
      if (!S.notes.find(x => x._id === id)) S.notes = await api('/api/notes?view=notes');
      S.activeNote = S.notes.find(x => x._id === id) || await api(`/api/notes/${id}`).catch(() => null);
    }
    const items = await api(`/api/notes/${id}/expenses`);
    if (seq !== openSeq || S.id !== id) return;
    S.items = items;
    S.view = 'note';
    render();
    if (!document.querySelector('#dlg .sheet')) $('#dlg').scrollTo(0, 0);
  } catch {}
}
async function closeNote() {
  if (savingDraft) { try { await savingDraft; } catch {} }
  if (S.id === 'draft' && S.draft) {
    const title = ($('#nt')?.value || '').trim();
    if (title && title !== 'Unknown') {
      try { await ensureSaved(title); } catch {}
    } else {
      S.draft = null;
    }
  }
  S.view = S.prev || 'notes'; S.id = null; S.activeNote = null; $('#dlg').hidden = true; $('#dlg').innerHTML = ''; render(); load();
}
function summary() {
  const n = note(), t = S.items.filter(e => e.type !== 'income').reduce((s, e) => s + (+e.amount || 0), 0);
  return `${n.name}\nTotal spend: ${inr(t)} (${S.items.length} entries)\n\n` + [...S.items].reverse().map(e => `${e.date} • ${e.purpose} [${e.category}, ${e.mode}] ${e.type === 'income' ? '+' : ''}${inr(e.amount)}${e.description ? ' – ' + e.description : ''}`).join('\n') + `\n\nTOTAL SPEND: ${inr(t)}`;
}

/* ---------- Actions ---------- */
async function toBin(id) {
  if (id === 'draft') {
    S.draft = null; S.id = null; S.view = S.prev || 'notes'; $('#dlg').hidden = true; $('#dlg').innerHTML = '';
    render();
    return;
  }
  S.notes = S.notes.filter(x => x._id !== id);
  lsPatchNote(id, { deletedAt: new Date().toISOString() });
  if (S.view === 'note') { S.view = S.prev || 'notes'; S.id = null; S.activeNote = null; $('#dlg').hidden = true; $('#dlg').innerHTML = ''; }
  render();
  toast('Moved to Bin — kept for 30 days', async () => {
    lsPatchNote(id, { deletedAt: null });
    pendingOps++;
    try { await api(`/api/notes/${id}/restore`, 'POST'); } catch {} finally { if (--pendingOps === 0) load(); }
  });
  pendingOps++;
  try { await api('/api/notes/' + id, 'DELETE'); } catch {} finally { if (--pendingOps === 0) load(); }
}
let creating = false;
async function createNote() {
  if (creating) return;
  const i = $('#nn'), name = i.value.trim();
  if (!name) { i.focus(); toast('Type a note name first, e.g. “Goa trip”'); return; }
  creating = true;
  i.value = '';
  S.prev = 'notes';
  S.draft = { _id: 'draft', name, color: '', pinned: false, archived: false, budget: 0 };
  S.activeNote = null;
  S.id = 'draft'; S.items = []; S.f = ''; S.cat = ''; S.eid = null; S.menu = '';
  S.view = 'note'; render(); $('#dlg').scrollTo(0, 0);
  try { await ensureSaved(name); } catch {} finally { creating = false; }
}
const upd = async (id, b, msg) => {
  if (id === 'draft' && S.draft) {
    Object.assign(S.draft, b);
    if (msg) toast(msg);
    renderNote();
    return;
  }
  const target = S.notes.find(x => x._id === id) || (S.activeNote?._id === id ? S.activeNote : null);
  lsPatchNote(id, b);
  if (target) {
    Object.assign(target, b);
    if (b.archived !== undefined && S.view !== 'note') S.notes = S.notes.filter(x => x._id !== id);
    if (b.pinned) {
      const idx = S.notes.findIndex(x => x._id === id);
      if (idx > 0) { const [m] = S.notes.splice(idx, 1); S.notes.unshift(m); }
    }
    if (S.view === 'note') renderNote(); else render();
  }
  if (msg) toast(msg);
  pendingOps++;
  try { await api('/api/notes/' + id, 'PUT', b); } catch {} finally { if (--pendingOps === 0) load(); }
};
document.addEventListener('click', async ev => {
  const t = ev.target.closest('[data-act]'), c = ev.target.closest('.card');
  if ($('#side').classList.contains('open') && !ev.target.closest('#side') && !(t && t.dataset.act === 'hamb')) $('#side').classList.remove('open');
  if (S.menu && !ev.target.closest('.menu') && !(t && t.dataset.act === 'menu')) { S.menu = ''; renderNote(); }
  if ($('#searchBox').classList.contains('open') && !ev.target.closest('#searchBox') && !$('#q').value.trim() && !S.q) closeSearch();
  if (!t) { if (c && !S.edit && S.view !== 'note' && S.view !== 'bin' && !ev.target.closest('[data-stop]')) { openNote(c.dataset.id); } return; }
  const id = c?.dataset.id || S.id, a = t.dataset.act, n = id === 'draft' ? S.draft : (S.notes.find(x => x._id === id) || (S.activeNote?._id === id ? S.activeNote : null));
  if (a === 'tab') {
    S.view = t.dataset.v; S.prev = null; S.edit = false; S.err = null; S.anim = true;
    $('#side').classList.remove('open'); $('#dlg').hidden = true;
    S.notes = buildOfflineNotes(S.view, S.q);
    render();
    load();
  }
  else if (a === 'hamb') $('#side').classList.toggle('open');
  else if (a === 'layout') { S.list = !S.list; localStorage.setItem('ek_list', S.list ? '1' : '0'); render(); }
  else if (a === 'edit') { S.edit = !S.edit; render(); }
  else if (a === 'retry' || a === 'sync') { await flushQueue(true); load(); }
  else if (a === 'clearq') { $('#q').value = ''; S.q = ''; closeSearch(); load(); }
  else if (a === 'newfocus') { scrollTo({ top: 0, behavior: 'smooth' }); $('#nn').focus(); }
  else if (a === 'del') toBin(id);
  else if (a === 'restore') {
    S.notes = S.notes.filter(x => x._id !== id);
    lsPatchNote(id, { deletedAt: null });
    render(); toast('↻ Note restored');
    pendingOps++;
    try { await api(`/api/notes/${id}/restore`, 'POST'); } catch {} finally { if (--pendingOps === 0) load(); }
  }
  else if (a === 'purge') {
    if (await askConfirm('Delete note forever?', 'This note and all its expenses will be permanently deleted. This cannot be undone.', 'Delete forever')) {
      S.notes = S.notes.filter(x => x._id !== id);
      LS.set(K_NOTES, LS.get(K_NOTES, []).filter(x => x._id !== id));
      const em = LS.get(K_EXP, {}); delete em[id]; LS.set(K_EXP, em);
      render(); toast('Note deleted permanently');
      pendingOps++;
      try { await api(`/api/notes/${id}/permanent`, 'DELETE'); } catch {} finally { if (--pendingOps === 0) load(); }
    }
  }
  else if (a === 'empty') {
    if (await askConfirm('Empty Bin?', 'All notes in the Bin will be permanently deleted. This cannot be undone.', 'Empty Bin')) {
      const notes = LS.get(K_NOTES, []), em = LS.get(K_EXP, {}), keep = [];
      notes.forEach(x => { if (x.deletedAt) delete em[x._id]; else keep.push(x); });
      LS.set(K_NOTES, keep); LS.set(K_EXP, em);
      S.notes = []; render(); toast('Bin emptied');
      pendingOps++;
      try { await api('/api/notes/bin/empty', 'DELETE'); } catch {} finally { if (--pendingOps === 0) load(); }
    }
  }
  else if (a === 'pin' || a === 'npin') upd(id, { pinned: !n.pinned }, n.pinned ? 'Unpinned' : '★ Pinned to front');
  else if (a === 'arch' || a === 'narch') { if (a === 'narch' && id !== 'draft') { S.view = S.prev || 'notes'; S.id = null; $('#dlg').hidden = true; $('#dlg').innerHTML = ''; } upd(id, { archived: !n.archived }, n.archived ? 'Moved to Notes' : 'Archived'); }
  else if (a === 'color') upd(id, { color: Object.keys(TINTS)[(Object.keys(TINTS).indexOf(n.color || '') + 1) % 7] });
  else if (a === 'setcol') { S.menu = ''; upd(S.id, { color: t.dataset.c }); }
  else if (a === 'setbud') upd(S.id, { budget: $('#bud').value || 0 }, '✔ Budget saved');
  else if (a === 'mv') { const i = S.notes.findIndex(x => x._id === id), j = i + +t.dataset.d; if (j >= 0 && j < S.notes.length) { [S.notes[i], S.notes[j]] = [S.notes[j], S.notes[i]]; await saveOrder(); } }
  else if (a === 'back') closeNote();
  else if (a === 'menu') { S.menu = S.menu === t.dataset.m ? '' : t.dataset.m; renderNote(); }
  else if (a === 'dlcsv') { S.menu = ''; if (S.view === 'note') renderNote(); if (id === 'draft' && !S.items.length) return toast('Add a title or entry first'); downloadCSV(id); }
  else if (a === 'print') { S.menu = ''; renderNote(); setTimeout(() => window.print(), 100); }
  else if (a === 'share') {
    if (id === 'draft' && !S.items.length) { S.menu = ''; renderNote(); return toast('Add a title or entry first'); }
    const txt = summary(), nm = note(), w = t.dataset.w; S.menu = ''; renderNote();
    if (w === 'native') navigator.share({ title: nm.name, text: txt }).catch(() => {});
    else if (w === 'wa') window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
    else if (w === 'mail') location.href = `mailto:?subject=${encodeURIComponent('Expenses: ' + nm.name)}&body=${encodeURIComponent(txt)}`;
    else { await navigator.clipboard?.writeText(txt).catch(() => {}); toast('✔ Summary copied — paste it anywhere'); }
  }
  else if (a === 'ee') { S.eid = t.dataset.i; renderNote(); $('#dlg').scrollTo({ top: 300, behavior: 'smooth' }); }
  else if (a === 'cx') { S.eid = null; renderNote(); }
  else if (a === 'cf') { S.cat = t.dataset.c; renderNoteTable(); }
  else if (a === 'focusform') { $('#fp').focus(); $('#fp').scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  else if (a === 'dx') {
    if (await askConfirm('Delete this entry?', 'This expense entry will be removed from the note.', 'Delete')) {
      const eid = t.dataset.i;
      S.items = S.items.filter(x => x._id !== eid);
      const expMap = LS.get(K_EXP, {}); expMap[S.id] = S.items; LS.set(K_EXP, expMap);
      syncNoteCardSummary(S.id); renderNote(); toast('Entry deleted');
      try { await api('/api/expenses/' + eid, 'DELETE'); load(); } catch { load(); }
    }
  }
  else if (a === 'dup') {
    const e = S.items.find(x => x._id === t.dataset.i), { _id, createdAt, updatedAt, __v, noteId, ...b } = e;
    const tmpId = tempId('e'), dupBody = { ...b, date: today() };
    S.items = [{ ...dupBody, _id: tmpId, noteId: S.id }, ...S.items];
    syncNoteCardSummary(S.id); renderNote(); toast('⧉ Duplicated with today’s date');
    try {
      const saved = await api(`/api/notes/${S.id}/expenses`, 'POST', dupBody);
      if (saved && saved._id) { S.items = S.items.map(x => x._id === tmpId ? saved : x); const expMap = LS.get(K_EXP, {}); expMap[S.id] = S.items; LS.set(K_EXP, expMap); }
      load();
    } catch { load(); }
  }
});
async function saveOrder() { render(); try { await api('/api/notes/reorder', 'PUT', { ids: S.notes.map(n => n._id) }); } catch {} }
let drag = null; const gr = $('#grid');
gr.addEventListener('dragstart', e => { drag = e.target.closest?.('.card')?.dataset.id; });
gr.addEventListener('dragover', e => { if (drag) { e.preventDefault(); document.querySelectorAll('.over').forEach(x => x.classList.remove('over')); e.target.closest('.card')?.classList.add('over'); } });
gr.addEventListener('drop', async e => {
  e.preventDefault(); const to = e.target.closest('.card')?.dataset.id; if (!drag || !to || drag === to) { drag = null; return render(); }
  const from = S.notes.findIndex(n => n._id === drag), [m] = S.notes.splice(from, 1); S.notes.splice(S.notes.findIndex(n => n._id === to), 0, m); drag = null; await saveOrder();
});
gr.addEventListener('dragend', () => { if (drag) { drag = null; render(); } });
/* 3D tilt + moving light on cards (mouse only, rAF-throttled) */
let tiltRaf = 0, tiltEv = null;
gr.addEventListener('pointermove', e => {
  const c = e.target.closest('.card'); if (!c || S.edit || e.pointerType !== 'mouse') return;
  tiltEv = { c, x: e.clientX, y: e.clientY };
  if (tiltRaf) return;
  tiltRaf = requestAnimationFrame(() => {
    tiltRaf = 0;
    if (!tiltEv) return;
    const { c: cardEl, x: cx, y: cy } = tiltEv, r = cardEl.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const x = (cx - r.left) / r.width, y = (cy - r.top) / r.height;
    cardEl.style.setProperty('--mx', x * 100 + '%'); cardEl.style.setProperty('--my', y * 100 + '%');
    cardEl.style.transform = `perspective(900px) rotateX(${(.5 - y) * 9}deg) rotateY(${(x - .5) * 11}deg) translateZ(14px)`;
  });
});
gr.addEventListener('pointerout', e => { const c = e.target.closest('.card'); if (c && !c.contains(e.relatedTarget)) { if (tiltEv?.c === c) tiltEv = null; c.style.transform = ''; } });
const openSearch = () => {
  $('#searchBox').classList.add('open');
  $('#qs').setAttribute('aria-expanded', 'true');
  $('#qx').hidden = false;
  $('#q').focus();
};
const closeSearch = () => {
  $('#searchBox').classList.remove('open');
  $('#qs').setAttribute('aria-expanded', 'false');
  $('#qx').hidden = true;
};
$('#qs').onclick = () => {
  if (!$('#searchBox').classList.contains('open')) openSearch();
  else if (!$('#q').value.trim() && !S.q) closeSearch();
  else $('#q').focus();
};
let st; $('#q').oninput = e => { clearTimeout(st); st = setTimeout(() => { S.q = e.target.value.trim(); load(); }, 250); };
$('#qx').onclick = () => {
  if ($('#q').value || S.q) { $('#q').value = ''; S.q = ''; load(); $('#q').focus(); }
  else closeSearch();
};
$('#nb').onclick = () => createNote(); $('#nn').onkeydown = e => { if (e.key === 'Enter') createNote(); };
$('#fab').onclick = () => openDraft();
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if ($('#side').classList.contains('open')) $('#side').classList.remove('open');
    else if (S.view === 'note') closeNote();
    else if ($('#searchBox').classList.contains('open')) {
      if ($('#q').value || S.q) { $('#q').value = ''; S.q = ''; load(); }
      closeSearch();
    }
  }
  if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
});
window.addEventListener('online', async () => { if (await flushQueue(true)) load(); });
(() => {
  const btn = $('#instFab');
  if (!btn) return;
  const isStandalone = () =>
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    window.matchMedia('(display-mode: minimal-ui)').matches ||
    navigator.standalone === true;
  if (isStandalone()) { btn.hidden = true; return; }

  let installPrompt = null;
  const clampPos = (x, y) => {
    const w = btn.offsetWidth || 56, h = btn.offsetHeight || 56;
    return {
      x: Math.min(Math.max(8, x), Math.max(8, window.innerWidth - w - 8)),
      y: Math.min(Math.max(8, y), Math.max(8, window.innerHeight - h - 8))
    };
  };
  const applyPos = pos => {
    if (!pos || typeof pos.x !== 'number' || typeof pos.y !== 'number') return;
    const p = clampPos(pos.x, pos.y);
    btn.style.left = p.x + 'px';
    btn.style.top = p.y + 'px';
    btn.style.right = 'auto';
    btn.style.bottom = 'auto';
  };
  try { localStorage.removeItem('ek_inst_pos'); } catch {}
  window.addEventListener('resize', () => {
    if (btn.style.left && btn.style.top) applyPos({ x: parseFloat(btn.style.left), y: parseFloat(btn.style.top) });
  });

  const refreshVisibility = async () => {
    if (isStandalone() || localStorage.getItem('ek_installed') === '1') { btn.hidden = true; return; }
    try {
      if (navigator.getInstalledRelatedApps) {
        const apps = await navigator.getInstalledRelatedApps();
        if (apps && apps.length > 0) {
          localStorage.setItem('ek_installed', '1');
          btn.hidden = true;
          return;
        }
      }
    } catch {}
    btn.hidden = false;
  };
  refreshVisibility();

  let checkingInstall = false;
  const waitForInstalled = async () => {
    if (checkingInstall) return;
    checkingInstall = true;
    toast('Installing ExpenseKeep…');
    if (!navigator.getInstalledRelatedApps) return;
    for (let i = 0; i < 15; i++) {
      await new Promise(r => setTimeout(r, 2000));
      try {
        const apps = await navigator.getInstalledRelatedApps();
        if (apps && apps.length > 0) {
          toast('✓ ExpenseKeep installed');
          return;
        }
      } catch { return; }
    }
  };

  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    installPrompt = e;
    localStorage.removeItem('ek_installed');
    if (!isStandalone()) btn.hidden = false;
  });
  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    localStorage.setItem('ek_installed', '1');
    btn.hidden = true;
    waitForInstalled();
  });

  let dragging = false, moved = false, justDragged = false, sx = 0, sy = 0, ox = 0, oy = 0;
  btn.addEventListener('pointerdown', e => {
    if (e.button && e.button !== 0) return;
    const r = btn.getBoundingClientRect();
    dragging = true; moved = false;
    sx = e.clientX; sy = e.clientY;
    ox = e.clientX - r.left; oy = e.clientY - r.top;
    try { btn.setPointerCapture(e.pointerId); } catch {}
  });
  btn.addEventListener('pointermove', e => {
    if (!dragging) return;
    if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) > 6) {
      moved = true;
      btn.classList.add('dragging');
    }
    if (moved) applyPos({ x: e.clientX - ox, y: e.clientY - oy });
  });
  const endDrag = e => {
    if (!dragging) return;
    dragging = false;
    btn.classList.remove('dragging');
    try { btn.releasePointerCapture(e.pointerId); } catch {}
    if (moved) {
      justDragged = true;
      setTimeout(() => { justDragged = false; }, 60);
    }
  };
  btn.addEventListener('pointerup', endDrag);
  btn.addEventListener('pointercancel', endDrag);

  btn.addEventListener('click', async () => {
    if (justDragged) return;
    if (installPrompt) {
      installPrompt.prompt();
      const { outcome } = await installPrompt.userChoice.catch(() => ({ outcome: 'dismissed' }));
      if (outcome === 'accepted') {
        installPrompt = null;
        localStorage.setItem('ek_installed', '1');
        btn.hidden = true;
        waitForInstalled();
      }
      return;
    }
    const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
    const tip = isIOS
      ? 'In Safari, tap the Share button at the bottom, then choose "Add to Home Screen".'
      : 'Tap Chrome’s ⋮ menu → "Install app" (or "Add to Home screen" → "Install").';
    const hide = await askConfirm('Install ExpenseKeep', tip, 'Already installed', { danger: false, icon: 'download', cancelLabel: 'Close' });
    if (hide) { localStorage.setItem('ek_installed', '1'); btn.hidden = true; }
  });
})();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
load();
