import mongoose from 'mongoose';

const studyTaskSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  subject: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Subject',
    required: true
  },
  title: {
    type: String,
    required: [true, 'الرجاء إدخال عنوان المهمة'],
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  dueDate: {
    type: Date,
    required: true
  },
  priority: {
    type: String,
    enum: ['منخفضة', 'متوسطة', 'عالية'],
    default: 'متوسطة'
  },
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'completed'],
    default: 'pending'
  },
  subtasks: [{
    title: String,
    completed: {
      type: Boolean,
      default: false
    }
  }],
  estimatedHours: {
    type: Number,
    default: 1
  },
  actualHours: {
    type: Number,
    default: 0
  },
  completedAt: {
    type: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

studyTaskSchema.index({ user: 1, dueDate: 1 });

const StudyTask = mongoose.model('StudyTask', studyTaskSchema);

export default StudyTask;
