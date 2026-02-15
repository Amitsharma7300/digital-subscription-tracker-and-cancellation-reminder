// Subscription model
const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  renewalDate: { type: Date, required: true },
  reminderDays: { type: Number, default: 3 }, // days before renewal to remind
});

module.exports = mongoose.model('Subscription', subscriptionSchema);
