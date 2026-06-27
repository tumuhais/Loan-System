import { dbGet, dbAll, dbRun } from '../config/database.js';
import { validateLoanAmount, validateInterestRate, validateLoanTerm, validateDate } from '../utils/validators.js';

export const getAllLoans = async (req, res) => {
  try {
    const loans = await dbAll(
      `SELECT l.*, b.full_name, b.email 
       FROM loans l 
       JOIN borrowers b ON l.borrower_id = b.id 
       ORDER BY l.created_at DESC`
    );

    res.json({ success: true, data: loans, total: loans.length });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching loans', error: error.message });
  }
};

export const getLoanById = async (req, res) => {
  try {
    const { id } = req.params;
    const loan = await dbGet(
      `SELECT l.*, b.full_name, b.email 
       FROM loans l 
       JOIN borrowers b ON l.borrower_id = b.id 
       WHERE l.id = ?`,
      [id]
    );

    if (!loan) {
      return res.status(404).json({ message: 'Loan not found' });
    }

    res.json({ success: true, data: loan });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching loan', error: error.message });
  }
};

export const getLoansByBorrower = async (req, res) => {
  try {
    const { borrowerId } = req.params;

    // Check if borrower exists
    const borrower = await dbGet('SELECT id FROM borrowers WHERE id = ?', [borrowerId]);
    if (!borrower) {
      return res.status(404).json({ message: 'Borrower not found' });
    }

    const loans = await dbAll(
      `SELECT * FROM loans 
       WHERE borrower_id = ? 
       ORDER BY created_at DESC`,
      [borrowerId]
    );

    res.json({ success: true, data: loans, total: loans.length });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching loans', error: error.message });
  }
};

export const createLoan = async (req, res) => {
  try {
    const {
      borrower_id,
      loan_amount,
      interest_rate,
      loan_term_months,
      start_date,
      purpose
    } = req.body;

    // Validate required fields
    if (!borrower_id || !loan_amount || !loan_term_months || !start_date) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Validate values
    if (!validateLoanAmount(loan_amount)) {
      return res.status(400).json({ message: 'Invalid loan amount' });
    }

    if (!validateInterestRate(interest_rate ?? 5.0)) {
      return res.status(400).json({ message: 'Invalid interest rate' });
    }

    if (!validateLoanTerm(loan_term_months)) {
      return res.status(400).json({ message: 'Invalid loan term' });
    }

    if (!validateDate(start_date)) {
      return res.status(400).json({ message: 'Invalid start date' });
    }

    // Check if borrower exists
    const borrower = await dbGet('SELECT id FROM borrowers WHERE id = ?', [borrower_id]);
    if (!borrower) {
      return res.status(404).json({ message: 'Borrower not found' });
    }

    // Calculate maturity date
    const start = new Date(start_date);
    const maturity = new Date(start);
    maturity.setMonth(maturity.getMonth() + loan_term_months);
    const maturityDate = maturity.toISOString().split('T')[0];

    // Insert loan
    const result = await dbRun(
      `INSERT INTO loans (borrower_id, loan_amount, interest_rate, loan_term_months, start_date, maturity_date, purpose)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [borrower_id, loan_amount, interest_rate || 5.0, loan_term_months, start_date, maturityDate, purpose || null]
    );

    const newLoan = await dbGet(
      `SELECT l.*, b.full_name FROM loans l 
       JOIN borrowers b ON l.borrower_id = b.id 
       WHERE l.id = ?`,
      [result.lastID]
    );

    res.status(201).json({
      success: true,
      message: 'Loan created successfully',
      data: newLoan
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating loan', error: error.message });
  }
};

export const updateLoan = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // Check if loan exists
    const loan = await dbGet('SELECT id FROM loans WHERE id = ?', [id]);
    if (!loan) {
      return res.status(404).json({ message: 'Loan not found' });
    }

    // Validate fields if provided
    if (updates.loan_amount && !validateLoanAmount(updates.loan_amount)) {
      return res.status(400).json({ message: 'Invalid loan amount' });
    }

    if (updates.interest_rate && !validateInterestRate(updates.interest_rate)) {
      return res.status(400).json({ message: 'Invalid interest rate' });
    }

    // Build update query
    const allowedFields = ['status', 'purpose', 'interest_rate'];
    const fieldsToUpdate = Object.keys(updates).filter(key => allowedFields.includes(key));

    if (fieldsToUpdate.length === 0) {
      return res.status(400).json({ message: 'No valid fields to update' });
    }

    const setClause = fieldsToUpdate.map(field => `${field} = ?`).join(', ');
    const values = fieldsToUpdate.map(field => updates[field]);
    values.push(id);

    await dbRun(`UPDATE loans SET ${setClause}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`, values);

    const updatedLoan = await dbGet(
      `SELECT l.*, b.full_name FROM loans l 
       JOIN borrowers b ON l.borrower_id = b.id 
       WHERE l.id = ?`,
      [id]
    );

    res.json({
      success: true,
      message: 'Loan updated successfully',
      data: updatedLoan
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating loan', error: error.message });
  }
};

export const deleteLoan = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if loan exists
    const loan = await dbGet('SELECT id FROM loans WHERE id = ?', [id]);
    if (!loan) {
      return res.status(404).json({ message: 'Loan not found' });
    }

    // Delete loan (repayments will cascade delete)
    await dbRun('DELETE FROM loans WHERE id = ?', [id]);

    res.json({ success: true, message: 'Loan deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting loan', error: error.message });
  }
};

export const getLoanStats = async (req, res) => {
  try {
    const stats = await dbGet(
      `SELECT 
        COUNT(*) as total_loans,
        SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) as active_loans,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed_loans,
        SUM(loan_amount) as total_amount,
        AVG(interest_rate) as avg_interest_rate
       FROM loans`
    );

    res.json({ success: true, data: stats });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stats', error: error.message });
  }
};
