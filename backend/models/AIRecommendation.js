import mongoose from 'mongoose';

const aiRecommendationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['study-schedule', 'time-management', 'finance-advice', 'budget-allocation'],
    required: true
  },
  title: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  data: {
    type: Map,
    of: mongoose.Schema.Types.Mixed
  },
  isRead: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

aiRecommendationSchema.index({ user: 1, createdAt: -1 });

const AIRecommendation = mongoose.model('AIRecommendation', aiRecommendationSchema);

export default AIRecommendation;
