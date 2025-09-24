import express from 'express';
import expenseModel from '../models/ExpenseModel.js';
import { 
  authenticateToken, 
  validateExpense, 
  validateExpenseUpdate
} from '../middleware/auth.js';
import { strictLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

// Get all expenses for authenticated user
router.get('/', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { 
      limit = 100, 
      offset = 0, 
      category, 
      startDate, 
      endDate 
    } = req.query;

    const options = {
      limit: parseInt(limit),
      offset: parseInt(offset),
      category,
      startDate,
      endDate
    };

    const expenses = await expenseModel.findByUserId(userId, options);

    res.json({
      success: true,
      data: {
        expenses,
        pagination: {
          limit: options.limit,
          offset: options.offset,
          count: expenses.length
        }
      }
    });
  } catch (error) {
    console.error('Get expenses error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch expenses'
    });
  }
});

// Create new expense
router.post('/', authenticateToken, strictLimiter, validateExpense, async (req, res) => {
  try {
    const userId = req.user.id;
    const { amount, description, category, date } = req.body;

    const expense = await expenseModel.create({
      userId,
      amount,
      description,
      category,
      date
    });

    res.status(201).json({
      success: true,
      message: 'Expense created successfully',
      data: { expense }
    });
  } catch (error) {
    console.error('Create expense error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create expense'
    });
  }
});

// Update expense
router.put('/:id', authenticateToken, strictLimiter, validateExpenseUpdate, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const updateData = req.body;

    const expense = await expenseModel.update(id, userId, updateData);

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found'
      });
    }

    res.json({
      success: true,
      message: 'Expense updated successfully',
      data: { expense }
    });
  } catch (error) {
    console.error('Update expense error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update expense'
    });
  }
});

// Delete expense
router.delete('/:id', authenticateToken, strictLimiter, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const deleted = await expenseModel.delete(id, userId);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found'
      });
    }

    res.json({
      success: true,
      message: 'Expense deleted successfully'
    });
  } catch (error) {
    console.error('Delete expense error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete expense'
    });
  }
});

// Get expense statistics
router.get('/stats/overview', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const stats = await expenseModel.getStats(userId);

    res.json({
      success: true,
      data: { stats }
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch statistics'
    });
  }
});

// Get expenses by category
router.get('/stats/categories', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { startDate, endDate } = req.query;

    const options = { startDate, endDate };
    const categoryTotals = await expenseModel.getTotalByCategory(userId, options);

    res.json({
      success: true,
      data: { categoryTotals }
    });
  } catch (error) {
    console.error('Get category stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch category statistics'
    });
  }
});

// Get monthly statistics
router.get('/stats/monthly/:year/:month', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { year, month } = req.params;

    const stats = await expenseModel.getMonthlyStats(userId, parseInt(year), parseInt(month));

    res.json({
      success: true,
      data: { stats }
    });
  } catch (error) {
    console.error('Get monthly stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch monthly statistics'
    });
  }
});

// Get expense by ID (place after stats routes to avoid conflicts)
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const expense = await expenseModel.findById(id, userId);

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found'
      });
    }

    res.json({
      success: true,
      data: { expense }
    });
  } catch (error) {
    console.error('Get expense error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch expense'
    });
  }
});

export default router;
