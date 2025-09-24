import request from 'supertest';
import app from '../src/server.js';

describe('API Endpoints', () => {
  let authToken;
  let userId;
  let expenseId;

  // Test user data
  const testUser = {
    name: 'Test User',
    email: 'test@example.com',
    password: 'TestPass123'
  };

  describe('Authentication', () => {
    test('POST /api/auth/register - should register a new user', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send(testUser)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.user.email).toBe(testUser.email);
      expect(response.body.data.token).toBeDefined();
      
      authToken = response.body.data.token;
      userId = response.body.data.user.id;
    });

    test('POST /api/auth/login - should login with valid credentials', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: testUser.email,
          password: testUser.password
        })
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.user.email).toBe(testUser.email);
      expect(response.body.data.token).toBeDefined();
    });

    test('POST /api/auth/login - should reject invalid credentials', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: testUser.email,
          password: 'wrongpassword'
        })
        .expect(401);

      expect(response.body.success).toBe(false);
    });

    test('GET /api/auth/profile - should get user profile with valid token', async () => {
      const response = await request(app)
        .get('/api/auth/profile')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.user.email).toBe(testUser.email);
    });
  });

  describe('Expenses', () => {
    test('POST /api/expenses - should create a new expense', async () => {
      const expenseData = {
        amount: 25.50,
        description: 'Coffee and pastry',
        category: 'Food & Dining',
        date: '2024-01-15'
      };

      const response = await request(app)
        .post('/api/expenses')
        .set('Authorization', `Bearer ${authToken}`)
        .send(expenseData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.expense.amount).toBe(expenseData.amount);
      expect(response.body.data.expense.description).toBe(expenseData.description);
      
      expenseId = response.body.data.expense.id;
    });

    test('GET /api/expenses - should get all expenses for user', async () => {
      const response = await request(app)
        .get('/api/expenses')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.expenses).toBeInstanceOf(Array);
      expect(response.body.data.expenses.length).toBeGreaterThan(0);
    });

    test('GET /api/expenses/:id - should get specific expense', async () => {
      const response = await request(app)
        .get(`/api/expenses/${expenseId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.expense.id).toBe(expenseId);
    });

    test('PUT /api/expenses/:id - should update expense', async () => {
      const updateData = {
        amount: 30.00,
        description: 'Updated coffee and pastry'
      };

      const response = await request(app)
        .put(`/api/expenses/${expenseId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(updateData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.expense.amount).toBe(updateData.amount);
      expect(response.body.data.expense.description).toBe(updateData.description);
    });

    test('GET /api/expenses/stats/overview - should get expense statistics', async () => {
      const response = await request(app)
        .get('/api/expenses/stats/overview')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.stats).toBeDefined();
      expect(response.body.data.stats.totalAmount).toBeGreaterThan(0);
    });

    test('DELETE /api/expenses/:id - should delete expense', async () => {
      const response = await request(app)
        .delete(`/api/expenses/${expenseId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
    });
  });

  describe('Error Handling', () => {
    test('should return 401 for requests without token', async () => {
      const response = await request(app)
        .get('/api/expenses')
        .expect(401);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('Access token required');
    });

    test('should return 404 for non-existent routes', async () => {
      const response = await request(app)
        .get('/api/nonexistent')
        .expect(404);

      expect(response.body.success).toBe(false);
    });
  });
});
