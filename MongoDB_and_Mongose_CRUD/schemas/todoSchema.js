const mongoose = require('mongoose');

const todoSchema = mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  status: {
    type: String,
    enum: ['active', 'inactive'],
    index: true, // Index for faster search
  },
  date: {
    type: Date,
    default: Date.now,
    index: true, // Index for faster search
  },
});

todoSchema.index({ title: 'text' }); 
// Mongoose instance method
todoSchema.methods = {
  findActive: function () {
    return mongoose.model('Todo').find({ status: 'active' })
  },
  findInactive: function () {
    return mongoose
      .model('Todo')
      .find({ status: 'inactive' })
      .sort({ status: 1, date: -1 });;
  },
};

// Static method
todoSchema.statics = {
  findByJs: function () {
    return this.find({ title: /rest/i });
  },
};

// Query Helper
todoSchema.query = {
  byLanguage: function (lang) {
    return this.find({
      title: { $regex: new RegExp(lang, 'i') },
    }).explain('executionStats');; // new RegExp()
  },
};
module.exports = todoSchema;
