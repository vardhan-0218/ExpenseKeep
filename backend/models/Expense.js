const m = require('mongoose');
module.exports = m.model('Expense', new m.Schema({
  noteId: { type: m.Schema.Types.ObjectId, ref: 'Note', required: true, index: true },
  date: { type: String, required: [true, 'Date is required'], match: [/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD'] },
  type: { type: String, enum: ['expense', 'income'], default: 'expense' },
  category: { type: String, default: 'Other', trim: true, maxlength: 60 },
  purpose: { type: String, required: [true, 'Purpose is required'], trim: true, maxlength: 150 },
  mode: { type: String, default: 'Cash', trim: true, maxlength: 40 },
  amount: { type: Number, required: [true, 'Amount is required'], min: [0, 'Amount must be positive'] },
  description: { type: String, default: '', trim: true, maxlength: 1000 },
  notes: { type: String, default: '', trim: true, maxlength: 1000 }
}, { timestamps: true }));
