import mongoose from 'mongoose';

const studySessionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  subject: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Subject'
  },
  task: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'StudyTask'
  },
  duration: {
    type: Number,
    required: true
  },
  type: {
    type: String,
    enum: ['pomodoro', 'custom'],
    default: 'pomodoro'
  },
  completed: {
    type: Boolean,
    default: false
  },
  date: {
    type: Date,
    default: Date.now
  },
  notes: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

studySessionSchema.index({ user: 1, date: -1 });

const StudySession = mongoose.model('StudySession', studySessionSchema);

export default StudySession;
