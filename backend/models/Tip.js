import mongoose from 'mongoose';

const tipSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'الرجاء إدخال عنوان النصيحة'],
    trim: true
  },
  content: {
    type: String,
    required: [true, 'الرجاء إدخال محتوى النصيحة']
  },
  category: {
    type: String,
    enum: ['إدارة الوقت', 'مكافحة التسويف', 'تحسين التركيز', 'الثقافة المالية'],
    required: true
  },
  source: {
    type: String,
    trim: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  order: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

const Tip = mongoose.model('Tip', tipSchema);

export default Tip;
