import express from 'express';
import * as loanController from '../controllers/loanController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// All loan routes require authentication
router.use(authMiddleware);

// Get stats and all loans
router.get('/stats', loanController.getLoanStats);
router.get('/', loanController.getAllLoans);

// Get loans by borrower
router.get('/borrower/:borrowerId', loanController.getLoansByBorrower);

// Get, create, update, delete specific loan
router.get('/:id', loanController.getLoanById);
router.post('/', loanController.createLoan);
router.put('/:id', loanController.updateLoan);
router.delete('/:id', loanController.deleteLoan);

export default router;
