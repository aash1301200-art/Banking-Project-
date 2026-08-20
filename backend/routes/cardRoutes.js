const express = require('express');
const { getCards, createCard, updateCardStatus, updateCardLimit } = require('../controllers/cardController');
const { protect } = require('../middleware/auth');

const router = express.Router();
router.use(protect);

router.get('/', getCards);
router.post('/', createCard);
router.put('/:id/status', updateCardStatus);
router.put('/:id/limit', updateCardLimit);

module.exports = router;