import express from 'express';
import * as repaymentController from '../controllers/repaymentController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// All repayment routes require authentication
router.use(authMiddleware);

// Get stats and all repayments
router.get('/stats', repaymentController.getRepaymentStats);
router.get('/', repaymentController.getAllRepayments);

// Get repayments by loan
router.get('/loan/:loanId', repaymentController.getRepaymentsByLoan);

// Get, create, update, delete specific repayment
router.get('/:id', repaymentController.getRepaymentById);
router.post('/', repaymentController.createRepayment);
router.put('/:id', repaymentController.updateRepayment);
router.delete('/:id', repaymentController.deleteRepayment);

export default router;
