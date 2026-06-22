const router = require('express').Router();
const { register, login, getMe } = require('../controllers/authController');
const auth = require('../middleware/auth');
const { validateAuth } = require('../middleware/validate');

router.post('/register', validateAuth, register);
router.post('/login',    validateAuth, login);
router.get('/me',        auth, getMe);

module.exports = router;