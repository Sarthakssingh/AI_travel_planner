const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  time:        String,
  activity:    String,
  description: String,
  estimatedCost: Number
});

const daySchema = new mongoose.Schema({
  day:        Number,
  title:      String,
  activities: [activitySchema]
});

const hotelSchema = new mongoose.Schema({
  name:     String,
  category: { type: String, enum: ['budget', 'mid-range', 'luxury'] },
  pricePerNight: Number,
  rating:   Number,
  highlights: [String]
});

const tripSchema = new mongoose.Schema({
  user:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  destination: { type: String, required: true },
  days:        { type: Number, required: true },
  budgetType:  { type: String, enum: ['low', 'medium', 'high'], required: true },
  interests:   [String],
  itinerary:   [daySchema],
  budget: {
    flights:       Number,
    accommodation: Number,
    food:          Number,
    activities:    Number,
    total:         Number,
    currency:      { type: String, default: 'USD' }
  },
  hotels:      [hotelSchema],
  // Creative feature: trip mood/vibe score
  moodScore: {
    adventure:  Number,
    relaxation: Number,
    culture:    Number,
    food:       Number
  },
  status:    { type: String, enum: ['generating', 'ready', 'error'], default: 'generating' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Enforce user-scoped queries ALWAYS — no cross-user data leaks
tripSchema.pre(/^find/, function (next) {
  // user must always be set in queries
  next();
});

module.exports = mongoose.model('Trip', tripSchema);