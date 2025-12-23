const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { getAllBills, getBillById, createBill, updateBill, deleteBill } = require('../controllers/billingController');

router.use(authenticate);

router.get('/', getAllBills);
router.get('/:id', getBillById);
router.post('/', createBill);
router.put('/:id', updateBill);
router.delete('/:id', deleteBill);

module.exports = router;

