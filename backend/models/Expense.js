import mongoose from 'mongoose';

const expenseSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'الرجاء إدخال عنوان المصروف'],
    trim: true
  },
  amount: {
    type: Number,
    required: [true, 'الرجاء إدخال المبلغ'],
    min: 0
  },
  category: {
    type: String,
    enum: ['الجامعة', 'المواصلات', 'الطعام', 'الترفيه', 'أخرى'],
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  notes: {
    type: String,
    trim: true
  },
  isRecurring: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

expenseSchema.index({ user: 1, date: -1 });

const Expense = mongoose.model('Expense', expenseSchema);

export default Expense;
