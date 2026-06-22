const Trip = require('../models/Trip');
const { generateFullTrip, regenerateDay } = require('../services/claudeService');

const ownedTrip = (userId, tripId) => ({ _id: tripId, user: userId });

exports.createTrip = async (req, res, next) => {
  try {
    const { destination, days, budgetType, interests = [] } = req.body;
    const trip = await Trip.create({ user: req.user._id, destination, days, budgetType, interests, status: 'generating' });
    try {
      const aiData = await generateFullTrip({ destination, days, budgetType, interests });
      trip.itinerary = aiData.itinerary;
      trip.budget    = aiData.budget;
      trip.hotels    = aiData.hotels;
      trip.moodScore = aiData.moodScore;
      trip.status    = 'ready';
    } catch (aiErr) {
      console.error('Gemini generation failed:', aiErr);
      trip.status       = 'error';
      trip.errorMessage = 'AI generation failed. Please try again.';
    }
    await trip.save();
    res.status(201).json({ success: true, trip });
  } catch (err) { next(err); }
};

exports.getMyTrips = async (req, res, next) => {
  try {
    const trips = await Trip.find({ user: req.user._id })
      .select('destination days budgetType interests status moodScore budget.total createdAt')
      .sort('-createdAt').lean();
    res.json({ success: true, count: trips.length, trips });
  } catch (err) { next(err); }
};

exports.getTripById = async (req, res, next) => {
  try {
    const trip = await Trip.findOne(ownedTrip(req.user._id, req.params.id));
    if (!trip) return res.status(404).json({ success: false, error: 'Trip not found' });
    res.json({ success: true, trip });
  } catch (err) { next(err); }
};

exports.updateItinerary = async (req, res, next) => {
  try {
    const { dayIndex, action, activity, activityIndex } = req.body;
    const trip = await Trip.findOne(ownedTrip(req.user._id, req.params.id));
    if (!trip) return res.status(404).json({ success: false, error: 'Trip not found' });

    const day = trip.itinerary[dayIndex];
    if (!day) return res.status(400).json({ success: false, error: 'Day not found' });

    if (action === 'add') {
      day.activities.push(activity);
    } else if (action === 'remove') {
      day.activities.splice(activityIndex, 1);
    } else {
      return res.status(400).json({ success: false, error: 'Action must be add or remove' });
    }

    trip.markModified('itinerary');
    await trip.save();
    res.json({ success: true, trip });
  } catch (err) { next(err); }
};

exports.regenerateDayHandler = async (req, res, next) => {
  try {
    const { dayIndex, focus = 'balanced mix of activities' } = req.body;
    const trip = await Trip.findOne(ownedTrip(req.user._id, req.params.id));
    if (!trip) return res.status(404).json({ success: false, error: 'Trip not found' });

    const newDay = await regenerateDay({
      destination: trip.destination, dayNumber: dayIndex + 1,
      totalDays: trip.days, budgetType: trip.budgetType,
      interests: trip.interests, focus,
    });
    trip.itinerary[dayIndex] = newDay;
    trip.markModified('itinerary');
    await trip.save();
    res.json({ success: true, trip });
  } catch (err) { next(err); }
};

exports.deleteTrip = async (req, res, next) => {
  try {
    const trip = await Trip.findOneAndDelete(ownedTrip(req.user._id, req.params.id));
    if (!trip) return res.status(404).json({ success: false, error: 'Trip not found' });
    res.json({ success: true, message: 'Trip deleted' });
  } catch (err) { next(err); }
};