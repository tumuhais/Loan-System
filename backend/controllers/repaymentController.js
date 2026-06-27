import { dbGet, dbAll, dbRun } from '../config/database.js';
import { validateDate } from '../utils/validators.js';

export const getAllRepayments = async (req, res) => {
  try {
    const repayments = await dbAll(
      `SELECT r.*, l.loan_amount, l.interest_rate, b.full_name 
       FROM repayments r 
       JOIN loans l ON r.loan_id = l.id 
       JOIN borrowers b ON l.borrower_id = b.id 
       ORDER BY r.created_at DESC`
    );

    res.json({ success: true, data: repayments, total: repayments.length });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching repayments', error: error.message });
  }
};

export const getRepaymentById = async (req, res) => {
  try {
    const { id } = req.params;
    const repayment = await dbGet(
      `SELECT r.*, l.loan_amount, l.interest_rate, b.full_name 
       FROM repayments r 
       JOIN loans l ON r.loan_id = l.id 
       JOIN borrowers b ON l.borrower_id = b.id 
       WHERE r.id = ?`,
      [id]
    );

    if (!repayment) {
      return res.status(404).json({ message: 'Repayment not found' });
    }

    res.json({ success: true, data: repayment });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching repayment', error: error.message });
  }
};

export const getRepaymentsByLoan = async (req, res) => {
  try {
    const { loanId } = req.params;

    // Check if loan exists
    const loan = await dbGet('SELECT id FROM loans WHERE id = ?', [loanId]);
    if (!loan) {
      return res.status(404).json({ message: 'Loan not found' });
    }

    const repayments = await dbAll(
      `SELECT * FROM repayments 
       WHERE loan_id = ? 
       ORDER BY payment_date DESC`,
      [loanId]
    );

    res.json({ success: true, data: repayments, total: repayments.length });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching repayments', error: error.message });
  }
};

export const createRepayment = async (req, res) => {
  try {
    const {
      loan_id,
      amount,
      payment_date,
      due_date,
      payment_method,
      notes,
      status
    } = req.body;

    // Validate required fields
    if (!loan_id || !amount || !payment_date) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    if (isNaN(amount) || amount <= 0) {
      return res.status(400).json({ message: 'Invalid amount' });
    }

    if (!validateDate(payment_date)) {
      return res.status(400).json({ message: 'Invalid payment date' });
    }

    // Check if loan exists
    const loan = await dbGet('SELECT * FROM loans WHERE id = ?', [loan_id]);
    if (!loan) {
      return res.status(404).json({ message: 'Loan not found' });
    }

    // Insert repayment
    const result = await dbRun(
      `INSERT INTO repayments (loan_id, amount, payment_date, due_date, payment_method, notes, status)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [loan_id, amount, payment_date, due_date || null, payment_method || null, notes || null, status || 'paid']
    );

    const newRepayment = await dbGet(
      `SELECT r.*, l.loan_amount FROM repayments r 
       JOIN loans l ON r.loan_id = l.id 
       WHERE r.id = ?`,
      [result.lastID]
    );

    res.status(201).json({
      success: true,
      message: 'Repayment created successfully',
      data: newRepayment
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating repayment', error: error.message });
  }
};

export const updateRepayment = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // Check if repayment exists
    const repayment = await dbGet('SELECT id FROM repayments WHERE id = ?', [id]);
    if (!repayment) {
      return res.status(404).json({ message: 'Repayment not found' });
    }

    // Validate fields if provided
    if (updates.amount && (isNaN(updates.amount) || updates.amount <= 0)) {
      return res.status(400).json({ message: 'Invalid amount' });
    }

    if (updates.payment_date && !validateDate(updates.payment_date)) {
      return res.status(400).json({ message: 'Invalid payment date' });
    }

    // Build update query
    const allowedFields = ['amount', 'payment_date', 'due_date', 'status', 'payment_method', 'notes'];
    const fieldsToUpdate = Object.keys(updates).filter(key => allowedFields.includes(key));

    if (fieldsToUpdate.length === 0) {
      return res.status(400).json({ message: 'No valid fields to update' });
    }

    const setClause = fieldsToUpdate.map(field => `${field} = ?`).join(', ');
    const values = fieldsToUpdate.map(field => updates[field]);
    values.push(id);

    await dbRun(`UPDATE repayments SET ${setClause}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`, values);

    const updatedRepayment = await dbGet(
      `SELECT r.*, l.loan_amount FROM repayments r 
       JOIN loans l ON r.loan_id = l.id 
       WHERE r.id = ?`,
      [id]
    );

    res.json({
      success: true,
      message: 'Repayment updated successfully',
      data: updatedRepayment
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating repayment', error: error.message });
  }
};

export const deleteRepayment = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if repayment exists
    const repayment = await dbGet('SELECT id FROM repayments WHERE id = ?', [id]);
    if (!repayment) {
      return res.status(404).json({ message: 'Repayment not found' });
    }

    // Delete repayment
    await dbRun('DELETE FROM repayments WHERE id = ?', [id]);

    res.json({ success: true, message: 'Repayment deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting repayment', error: error.message });
  }
};

export const getRepaymentStats = async (req, res) => {
  try {
    const stats = await dbGet(
      `SELECT 
        COUNT(*) as total_repayments,
        SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END) as paid_repayments,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending_repayments,
        SUM(amount) as total_amount_repaid,
        AVG(amount) as avg_repayment_amount
       FROM repayments`
    );

    res.json({ success: true, data: stats });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stats', error: error.message });
  }
};
