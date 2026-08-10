const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: { type: String, required: true, enum: ['bot', 'web'] },
  link: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  status: { type: String, default: 'Under Review', enum: ['Under Review', 'Approved', 'Denied', 'Revision Requested'] },
  submittedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  actionBy: { type: String, default: null }, // Username of the admin/mod who took action
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Project', projectSchema);
