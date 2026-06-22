const router = require('express').Router();
const auth = require('../middleware/auth');
const { validateTrip } = require('../middleware/validate');
const {
  createTrip, getMyTrips, getTripById,
  updateItinerary, regenerateDayHandler, deleteTrip,
} = require('../controllers/tripController');

router.use(auth);

router.get('/',  getMyTrips);
router.post('/', validateTrip, createTrip);

router.get('/:id',    getTripById);
router.delete('/:id', deleteTrip);

router.patch('/:id/itinerary',      updateItinerary);
router.patch('/:id/regenerate-day', regenerateDayHandler);

module.exports = router;