const mongoose = require('mongoose');

const loginAlertSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  deviceInfo: { type: String, required: true },
  ipAddress: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('LoginAlert', loginAlertSchema);
