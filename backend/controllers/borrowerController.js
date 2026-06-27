import { dbGet, dbAll, dbRun } from '../config/database.js';
import { validateEmail, validatePhone, validateNationalId, validateMonthlyIncome } from '../utils/validators.js';

export const getAllBorrowers = async (req, res) => {
  try {
    const borrowers = await dbAll('SELECT * FROM borrowers ORDER BY created_at DESC');
    res.json({ success: true, data: borrowers, total: borrowers.length });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching borrowers', error: error.message });
  }
};

export const getBorrowerById = async (req, res) => {
  try {
    const { id } = req.params;
    const borrower = await dbGet('SELECT * FROM borrowers WHERE id = ?', [id]);

    if (!borrower) {
      return res.status(404).json({ message: 'Borrower not found' });
    }

    res.json({ success: true, data: borrower });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching borrower', error: error.message });
  }
};

export const createBorrower = async (req, res) => {
  try {
    const {
      full_name,
      email,
      phone,
      address,
      national_id,
      date_of_birth,
      employment_status,
      monthly_income,
      credit_score
    } = req.body;

    // Validate required fields
    if (!full_name) {
      return res.status(400).json({ message: 'Full name is required' });
    }

    // Validate optional fields if provided
    if (email && !validateEmail(email)) {
      return res.status(400).json({ message: 'Invalid email' });
    }

    if (phone && !validatePhone(phone)) {
      return res.status(400).json({ message: 'Invalid phone number' });
    }

    if (national_id && !validateNationalId(national_id)) {
      return res.status(400).json({ message: 'Invalid national ID' });
    }

    if (monthly_income && !validateMonthlyIncome(monthly_income)) {
      return res.status(400).json({ message: 'Invalid monthly income' });
    }

    // Check for duplicate national ID
    if (national_id) {
      const existing = await dbGet('SELECT id FROM borrowers WHERE national_id = ?', [national_id]);
      if (existing) {
        return res.status(409).json({ message: 'Borrower with this national ID already exists' });
      }
    }

    // Insert borrower
    const result = await dbRun(
      `INSERT INTO borrowers (full_name, email, phone, address, national_id, date_of_birth, employment_status, monthly_income, credit_score)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [full_name, email || null, phone || null, address || null, national_id || null, date_of_birth || null, employment_status || null, monthly_income || null, credit_score || null]
    );

    const newBorrower = await dbGet('SELECT * FROM borrowers WHERE id = ?', [result.lastID]);

    res.status(201).json({
      success: true,
      message: 'Borrower created successfully',
      data: newBorrower
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating borrower', error: error.message });
  }
};

export const updateBorrower = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // Check if borrower exists
    const borrower = await dbGet('SELECT id FROM borrowers WHERE id = ?', [id]);
    if (!borrower) {
      return res.status(404).json({ message: 'Borrower not found' });
    }

    // Validate fields
    if (updates.email && !validateEmail(updates.email)) {
      return res.status(400).json({ message: 'Invalid email' });
    }

    if (updates.phone && !validatePhone(updates.phone)) {
      return res.status(400).json({ message: 'Invalid phone number' });
    }

    // Build update query dynamically
    const allowedFields = ['full_name', 'email', 'phone', 'address', 'national_id', 'date_of_birth', 'employment_status', 'monthly_income', 'credit_score'];
    const fieldsToUpdate = Object.keys(updates).filter(key => allowedFields.includes(key));

    if (fieldsToUpdate.length === 0) {
      return res.status(400).json({ message: 'No valid fields to update' });
    }

    const setClause = fieldsToUpdate.map(field => `${field} = ?`).join(', ');
    const values = fieldsToUpdate.map(field => updates[field]);
    values.push(id);

    await dbRun(`UPDATE borrowers SET ${setClause}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`, values);

    const updatedBorrower = await dbGet('SELECT * FROM borrowers WHERE id = ?', [id]);

    res.json({
      success: true,
      message: 'Borrower updated successfully',
      data: updatedBorrower
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating borrower', error: error.message });
  }
};

export const deleteBorrower = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if borrower exists
    const borrower = await dbGet('SELECT id FROM borrowers WHERE id = ?', [id]);
    if (!borrower) {
      return res.status(404).json({ message: 'Borrower not found' });
    }

    // Delete borrower (loans and repayments will cascade delete)
    await dbRun('DELETE FROM borrowers WHERE id = ?', [id]);

    res.json({ success: true, message: 'Borrower deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting borrower', error: error.message });
  }
};

export const searchBorrowers = async (req, res) => {
  try {
    const { search } = req.query;

    if (!search) {
      return res.status(400).json({ message: 'Search query required' });
    }

    const borrowers = await dbAll(
      `SELECT * FROM borrowers 
       WHERE full_name LIKE ? OR email LIKE ? OR phone LIKE ? OR national_id LIKE ?
       ORDER BY created_at DESC`,
      [`%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`]
    );

    res.json({ success: true, data: borrowers, total: borrowers.length });
  } catch (error) {
    res.status(500).json({ message: 'Error searching borrowers', error: error.message });
  }
};
