import database from '../database/database.js';

class ExpenseModel {
  async create(expenseData) {
    const { userId, amount, description, category, date } = expenseData;
    
    try {
      const result = await database.run(
        'INSERT INTO expenses (user_id, amount, description, category, date) VALUES (?, ?, ?, ?, ?)',
        [userId, amount, description, category, date]
      );
      
      return {
        id: result.lastID,
        userId,
        amount,
        description,
        category,
        date,
        createdAt: new Date().toISOString()
      };
    } catch (error) {
      throw error;
    }
  }

  async findByUserId(userId, options = {}) {
    const { limit = 100, offset = 0, category, startDate, endDate } = options;
    
    let query = 'SELECT * FROM expenses WHERE user_id = ?';
    const params = [userId];
    
    // Add filters
    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }
    
    if (startDate) {
      query += ' AND date >= ?';
      params.push(startDate);
    }
    
    if (endDate) {
      query += ' AND date <= ?';
      params.push(endDate);
    }
    
    query += ' ORDER BY date DESC, created_at DESC LIMIT ? OFFSET ?';
    params.push(limit, offset);
    
    const expenses = await database.all(query, params);
    return expenses;
  }

  async findById(id, userId) {
    const expense = await database.get(
      'SELECT * FROM expenses WHERE id = ? AND user_id = ?',
      [id, userId]
    );
    return expense;
  }

  async update(id, userId, updateData) {
    const { amount, description, category, date } = updateData;
    
    try {
      const result = await database.run(
        'UPDATE expenses SET amount = ?, description = ?, category = ?, date = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?',
        [amount, description, category, date, id, userId]
      );
      
      if (result.changes === 0) {
        return null;
      }
      
      return await this.findById(id, userId);
    } catch (error) {
      throw error;
    }
  }

  async delete(id, userId) {
    try {
      const result = await database.run(
        'DELETE FROM expenses WHERE id = ? AND user_id = ?',
        [id, userId]
      );
      
      return result.changes > 0;
    } catch (error) {
      throw error;
    }
  }

  async getTotalByCategory(userId, options = {}) {
    const { startDate, endDate } = options;
    
    let query = 'SELECT category, SUM(amount) as total FROM expenses WHERE user_id = ?';
    const params = [userId];
    
    if (startDate) {
      query += ' AND date >= ?';
      params.push(startDate);
    }
    
    if (endDate) {
      query += ' AND date <= ?';
      params.push(endDate);
    }
    
    query += ' GROUP BY category ORDER BY total DESC';
    
    const results = await database.all(query, params);
    
    return results.reduce((acc, row) => {
      acc[row.category] = row.total;
      return acc;
    }, {});
  }

  async getMonthlyStats(userId, year, month) {
    const startDate = `${year}-${month.toString().padStart(2, '0')}-01`;
    const endDate = `${year}-${month.toString().padStart(2, '0')}-31`;
    
    const expenses = await this.findByUserId(userId, { startDate, endDate });
    const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const categoryTotals = await this.getTotalByCategory(userId, { startDate, endDate });
    
    return {
      totalAmount,
      transactionCount: expenses.length,
      categoryTotals,
      expenses
    };
  }

  async getStats(userId) {
    const expenses = await this.findByUserId(userId);
    const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const categoryTotals = await this.getTotalByCategory(userId);
    
    // Calculate current month stats
    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear();
    const monthlyStats = await this.getMonthlyStats(userId, currentYear, currentMonth);
    
    return {
      totalAmount,
      transactionCount: expenses.length,
      categoryTotals,
      monthlyStats,
      averageTransaction: expenses.length > 0 ? totalAmount / expenses.length : 0,
      largestExpense: expenses.length > 0 ? Math.max(...expenses.map(e => e.amount)) : 0
    };
  }
}

export default new ExpenseModel();
