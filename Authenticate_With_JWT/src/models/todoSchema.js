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
  },
  date: {
    type: Date,
    default: Date.now,
  },
  user: {
    type: mongoose.Types.ObjectId,
    ref: 'User',
    required: true
  },
});

// Mongoose instance method
todoSchema.methods = {
  findActive: function () {
    return mongoose.model('Todo').find({ status: 'active' });
  },
  findInactive: function () {
    return mongoose.model('Todo').find({ status: 'inactive' });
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
    return this.find({ title: new RegExp(lang, 'i') }); // new RegExp()
  },
};
module.exports = todoSchema;
