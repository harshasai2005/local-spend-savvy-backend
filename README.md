# Expense Tracker Backend

A robust Node.js/Express backend API for the Expense Tracker application.

## Features

- 🔐 **Authentication**: JWT-based authentication with secure password hashing
- 💰 **Expense Management**: Full CRUD operations for expenses
- 📊 **Analytics**: Comprehensive expense statistics and reporting
- 🛡️ **Security**: Rate limiting, CORS protection, input validation
- 🗄️ **Database**: SQLite database with proper indexing
- 📈 **Performance**: Compression, efficient queries, pagination

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get current user profile
- `POST /api/auth/verify` - Verify JWT token

### Expenses
- `GET /api/expenses` - Get all expenses (with pagination and filters)
- `GET /api/expenses/:id` - Get expense by ID
- `POST /api/expenses` - Create new expense
- `PUT /api/expenses/:id` - Update expense
- `DELETE /api/expenses/:id` - Delete expense
- `GET /api/expenses/stats/overview` - Get expense statistics
- `GET /api/expenses/stats/categories` - Get category-wise statistics
- `GET /api/expenses/stats/monthly/:year/:month` - Get monthly statistics

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` file with your configuration:
   ```
   NODE_ENV=development
   PORT=3001
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRES_IN=7d
   DB_PATH=./database/expense_tracker.db
   FRONTEND_URL=http://localhost:5173
   ```

3. **Initialize database:**
   ```bash
   npm run migrate
   ```

4. **Start the server:**
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

## Database Schema

### Users Table
- `id` (INTEGER PRIMARY KEY)
- `name` (TEXT NOT NULL)
- `email` (TEXT UNIQUE NOT NULL)
- `password` (TEXT NOT NULL) - bcrypt hashed
- `created_at` (DATETIME)
- `updated_at` (DATETIME)

### Expenses Table
- `id` (INTEGER PRIMARY KEY)
- `user_id` (INTEGER NOT NULL) - Foreign key to users
- `amount` (REAL NOT NULL)
- `description` (TEXT NOT NULL)
- `category` (TEXT NOT NULL)
- `date` (TEXT NOT NULL)
- `created_at` (DATETIME)
- `updated_at` (DATETIME)

## Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Rate Limiting**: Prevents abuse and brute force attacks
- **Input Validation**: Comprehensive validation using express-validator
- **CORS Protection**: Configurable cross-origin resource sharing
- **Helmet**: Security headers for protection

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [] // Validation errors (if applicable)
}
```

## Rate Limiting

- **Authentication endpoints**: 5 requests per 15 minutes
- **General API**: 100 requests per 15 minutes
- **Sensitive operations**: 10 requests per 15 minutes

## Development

### Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run migrate` - Run database migrations
- `npm test` - Run tests

### Project Structure
```
backend/
├── src/
│   ├── database/
│   │   ├── database.js
│   │   └── migrate.js
│   ├── models/
│   │   ├── UserModel.js
│   │   └── ExpenseModel.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── expenses.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── rateLimiter.js
│   └── server.js
├── package.json
└── env.example
```

## Frontend Integration

To integrate with the frontend, update the API base URL in your frontend configuration:

```javascript
const API_BASE_URL = 'http://localhost:3001/api';
```

The backend expects the frontend to send JWT tokens in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

## Production Deployment

1. Set `NODE_ENV=production`
2. Use a strong, unique `JWT_SECRET`
3. Configure proper CORS origins
4. Set up proper database backups
5. Use a reverse proxy (nginx) for SSL termination
6. Monitor logs and performance

## License

MIT License
