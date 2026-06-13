import mongoose from 'mongoose';

const subjectSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: [true, 'الرجاء إدخال اسم المادة'],
    trim: true
  },
  code: {
    type: String,
    trim: true
  },
  difficulty: {
    type: String,
    enum: ['سهل', 'متوسط', 'صعب'],
    default: 'متوسط'
  },
  examDate: {
    type: Date
  },
  hoursPerWeek: {
    type: Number,
    default: 0
  },
  currentGrade: {
    type: Number,
    min: 0,
    max: 100
  },
  targetGrade: {
    type: Number,
    min: 0,
    max: 100
  },
  color: {
    type: String,
    default: '#3498db'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

const Subject = mongoose.model('Subject', subjectSchema);

export default Subject;
