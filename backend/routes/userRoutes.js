const express = require('express');
const { updateProfile, changePassword, updateSettings } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

const router = express.Router();
router.use(protect);

router.put('/profile', updateProfile);
router.put('/password', changePassword);
router.put('/settings', updateSettings);

module.exports = router;