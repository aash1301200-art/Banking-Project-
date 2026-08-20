const express = require('express');
const { getAccounts, getAccount, createAccount, updateAccount } = require('../controllers/accountController');
const { protect } = require('../middleware/auth');

const router = express.Router();
router.use(protect);

router.get('/', getAccounts);
router.post('/', createAccount);
router.get('/:id', getAccount);
router.put('/:id', updateAccount);

module.exports = router;