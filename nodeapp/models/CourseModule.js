const mongoose = require('mongoose');

const courseModuleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  enrolledStudents: [{
    type: String
  }],
  progress: {
    type: Map,
    of: Number,
    default: new Map()
  },
  quizQuestions: [{
    type: String
  }],
  scores: {
    type: Map,
    of: Number,
    default: new Map()
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('CourseModule', courseModuleSchema);