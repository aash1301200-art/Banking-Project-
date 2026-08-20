const express = require('express');
const { transferMoney, getTransactions, depositFunds } = require('../controllers/transactionController');
const { protect } = require('../middleware/auth');

const router = express.Router();
router.use(protect);

router.get('/', getTransactions);
router.post('/transfer', transferMoney);
router.post('/deposit', depositFunds);

module.exports = router;