const Note = require('../models/Note');
const Expense = require('../models/Expense');
const ah = require('../middleware/asyncHandler');
const DAY = 864e5, BIN_DAYS = 30;
const nf = (res, m = 'Note not found') => res.status(404).json({ success: false, error: m });
const minOrder = async () => ((await Note.findOne().sort({ order: 1 }).lean())?.order ?? 1) - 1;

exports.getAllNotes = ah(async (req, res) => {
  const view = req.query.view || (req.query.bin === 'true' ? 'bin' : 'notes'), bin = view === 'bin', q = (req.query.q || '').toLowerCase().trim();
  const notes = await Note.find(bin ? { deletedAt: { $ne: null } } : { deletedAt: null, archived: view === 'archive' ? true : { $ne: true } }).lean();
  const ex = await Expense.find({ noteId: { $in: notes.map(n => n._id) } }).sort({ date: -1, createdAt: -1 }).lean();
  const by = {}; ex.forEach(e => (by[e.noteId] = by[e.noteId] || []).push(e));
  let out = notes.map(n => {
    const l = by[n._id] || [], cats = {}; let spend = 0, income = 0;
    l.forEach(e => { if (e.type === 'income') income += e.amount; else { spend += e.amount; const c = e.category || 'Other'; cats[c] = (cats[c] || 0) + e.amount; } });
    const hit = q && l.some(e => [e.date, e.category, e.purpose, e.mode, e.description, e.notes, e.amount].join(' ').toLowerCase().includes(q));
    return { ...n, spend, income, total: spend, count: l.length, from: l.length ? l[l.length - 1].date : null, to: l.length ? l[0].date : null,
      cats: Object.entries(cats).sort((a, b) => b[1] - a[1]).slice(0, 4), preview: l.slice(0, 3), hit };
  });
  if (q) out = out.filter(n => n.name.toLowerCase().includes(q) || n.hit);
  out.sort((a, b) => bin ? new Date(b.deletedAt) - new Date(a.deletedAt) : (a.order - b.order) || (new Date(b.createdAt) - new Date(a.createdAt)));
  res.json({ success: true, data: out });
});

exports.getNote = ah(async (req, res) => {
  const n = await Note.findById(req.params.id); if (!n) return nf(res);
  res.json({ success: true, data: n });
});

exports.createNote = ah(async (req, res) => {
  const name = (req.body.name || '').trim(); if (!name) return res.status(400).json({ success: false, error: 'Note name is required' });
  res.status(201).json({ success: true, data: await Note.create({
    name,
    color: req.body.color || '',
    pinned: !!req.body.pinned,
    archived: !!req.body.archived,
    budget: Math.max(0, Number(req.body.budget) || 0),
    order: await minOrder()
  }) });
});

exports.updateNote = ah(async (req, res) => {
  const u = {}, { name, color, pinned, archived, budget } = req.body;
  if (archived !== undefined) u.archived = !!archived;
  if (budget !== undefined) u.budget = Math.max(0, Number(budget) || 0);
  if (name !== undefined) { if (!name.trim()) return res.status(400).json({ success: false, error: 'Note name is required' }); u.name = name.trim(); }
  if (color !== undefined) u.color = color;
  if (pinned !== undefined) { u.pinned = !!pinned; if (pinned) u.order = await minOrder(); }   // pinning moves note to the front
  const n = await Note.findByIdAndUpdate(req.params.id, u, { new: true, runValidators: true }); if (!n) return nf(res);
  res.json({ success: true, data: n });
});

exports.reorderNotes = ah(async (req, res) => {
  const ids = Array.isArray(req.body.ids) ? req.body.ids : [];
  if (!ids.length) return res.json({ success: true });
  await Note.bulkWrite(ids.map((id, i) => ({ updateOne: { filter: { _id: id }, update: { order: i } } })));
  res.json({ success: true });
});

// Soft delete -> Bin (kept 30 days)
exports.deleteNote = ah(async (req, res) => {
  const n = await Note.findByIdAndUpdate(req.params.id, { deletedAt: new Date() }, { new: true }); if (!n) return nf(res);
  res.json({ success: true, message: 'Moved to Bin' });
});
exports.restoreNote = ah(async (req, res) => {
  const n = await Note.findByIdAndUpdate(req.params.id, { deletedAt: null, order: await minOrder() }, { new: true }); if (!n) return nf(res);
  res.json({ success: true, data: n });
});
const purge = async filter => {
  const ids = (await Note.find(filter).select('_id').lean()).map(n => n._id);
  if (!ids.length) return 0;
  await Expense.deleteMany({ noteId: { $in: ids } }); await Note.deleteMany({ _id: { $in: ids } }); return ids.length;
};
exports.purgeNote = ah(async (req, res) => {
  const count = await purge({ _id: req.params.id, deletedAt: { $ne: null } });
  if (!count) return nf(res);
  res.json({ success: true });
});
exports.emptyBin = ah(async (req, res) => res.json({ success: true, removed: await purge({ deletedAt: { $ne: null } }) }));
exports.purgeExpired = () => purge({ deletedAt: { $lt: new Date(Date.now() - BIN_DAYS * DAY) } })
  .then(c => c && console.log(`Bin: permanently removed ${c} note(s) older than ${BIN_DAYS} days`)).catch(e => console.error('Bin purge failed:', e.message));

exports.downloadNoteCSV = ah(async (req, res) => {
  const note = await Note.findById(req.params.id); if (!note) return nf(res);
  const ex = await Expense.find({ noteId: note._id }).sort({ date: 1, createdAt: 1 });
  const q = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';
  const spend = ex.filter(e => e.type !== 'income').reduce((s, e) => s + e.amount, 0), inc = ex.filter(e => e.type === 'income').reduce((s, e) => s + e.amount, 0);
  const rows = [['Date', 'Type', 'Category', 'Purpose', 'Mode', 'Description', 'Notes', 'Amount (INR)'],
    ...ex.map(e => [e.date, e.type || 'expense', e.category, e.purpose, e.mode, e.description, e.notes, e.amount.toFixed(2)]),
    [], ['', '', '', '', '', '', 'TOTAL SPEND', spend.toFixed(2)], ['', '', '', '', '', '', 'TOTAL INCOME', inc.toFixed(2)]];
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="${(note.name.replace(/[^\w\- ]+/g, '').trim() || 'note')}.csv"`);
  res.send('\ufeff' + rows.map(r => r.map(q).join(',')).join('\r\n'));
});
