const m = require('mongoose');
module.exports = m.model('Note', new m.Schema({
  name: { type: String, required: [true, 'Note name is required'], trim: true, maxlength: 200 },
  color: { type: String, default: '' },
  pinned: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
  archived: { type: Boolean, default: false },
  budget: { type: Number, default: 0, min: 0 },
  deletedAt: { type: Date, default: null }          // set => note is in the Bin (auto-purged after 30 days)
}, { timestamps: true }));
