const Expense = require('../models/Expense');
const Note = require('../models/Note');
const ah = require('../middleware/asyncHandler');
const F = ['date', 'type', 'category', 'purpose', 'mode', 'amount', 'description', 'notes'];
const pick = b => Object.fromEntries(F.filter(k => b[k] !== undefined).map(k => [k, b[k]]));
exports.getExpensesByNote = ah(async (req, res) =>
  res.json({ success: true, data: await Expense.find({ noteId: req.params.id }).sort({ date: -1, createdAt: -1 }) }));
exports.getExpense = ah(async (req, res) => {
  const e = await Expense.findById(req.params.id); if (!e) return res.status(404).json({ success: false, error: 'Expense not found' });
  res.json({ success: true, data: e });
});
exports.createExpense = ah(async (req, res) => {
  if (!(await Note.exists({ _id: req.params.id }))) return res.status(404).json({ success: false, error: 'Note not found' });
  res.status(201).json({ success: true, data: await Expense.create({ ...pick(req.body), noteId: req.params.id }) });
});
exports.updateExpense = ah(async (req, res) => {
  const e = await Expense.findByIdAndUpdate(req.params.id, pick(req.body), { new: true, runValidators: true });
  if (!e) return res.status(404).json({ success: false, error: 'Expense not found' });
  res.json({ success: true, data: e });
});
exports.deleteExpense = ah(async (req, res) => {
  const e = await Expense.findByIdAndDelete(req.params.id);
  if (!e) return res.status(404).json({ success: false, error: 'Expense not found' });
  res.json({ success: true });
});
