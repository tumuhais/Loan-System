import express from 'express';
import * as borrowerController from '../controllers/borrowerController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// All borrower routes require authentication
router.use(authMiddleware);

// Get all borrowers and search
router.get('/', borrowerController.getAllBorrowers);
router.get('/search', borrowerController.searchBorrowers);

// Get, create, update, delete specific borrower
router.get('/:id', borrowerController.getBorrowerById);
router.post('/', borrowerController.createBorrower);
router.put('/:id', borrowerController.updateBorrower);
router.delete('/:id', borrowerController.deleteBorrower);

export default router;
