# Expense Tracker API Documentation

## Base URL
```
http://localhost:3001/api
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

## Response Format
All API responses follow this format:
```json
{
  "success": true|false,
  "message": "Description of the result",
  "data": {} // Optional data payload
}
```

## Error Format
```json
{
  "success": false,
  "message": "Error description",
  "errors": [] // Validation errors (if applicable)
}
```

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`

Register a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2024-01-15T10:30:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Login User
**POST** `/auth/login`

Authenticate user and get JWT token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2024-01-15T10:30:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Get User Profile
**GET** `/auth/profile`

Get current user's profile information.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  }
}
```

### Verify Token
**POST** `/auth/verify`

Verify if a JWT token is valid.

**Request Body:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Token is valid",
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  }
}
```

---

## Expense Endpoints

### Get All Expenses
**GET** `/expenses`

Get all expenses for the authenticated user.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Query Parameters:**
- `limit` (optional): Number of expenses to return (default: 100)
- `offset` (optional): Number of expenses to skip (default: 0)
- `category` (optional): Filter by category
- `startDate` (optional): Filter expenses from this date (ISO 8601)
- `endDate` (optional): Filter expenses until this date (ISO 8601)

**Example:**
```
GET /expenses?limit=10&offset=0&category=Food%20%26%20Dining
```

**Response:**
```json
{
  "success": true,
  "data": {
    "expenses": [
      {
        "id": 1,
        "user_id": 1,
        "amount": 25.50,
        "description": "Coffee and pastry",
        "category": "Food & Dining",
        "date": "2024-01-15",
        "created_at": "2024-01-15T10:30:00.000Z",
        "updated_at": "2024-01-15T10:30:00.000Z"
      }
    ],
    "pagination": {
      "limit": 10,
      "offset": 0,
      "count": 1
    }
  }
}
```

### Get Expense by ID
**GET** `/expenses/:id`

Get a specific expense by its ID.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "expense": {
      "id": 1,
      "user_id": 1,
      "amount": 25.50,
      "description": "Coffee and pastry",
      "category": "Food & Dining",
      "date": "2024-01-15",
      "created_at": "2024-01-15T10:30:00.000Z",
      "updated_at": "2024-01-15T10:30:00.000Z"
    }
  }
}
```

### Create Expense
**POST** `/expenses`

Create a new expense.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "amount": 25.50,
  "description": "Coffee and pastry",
  "category": "Food & Dining",
  "date": "2024-01-15"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Expense created successfully",
  "data": {
    "expense": {
      "id": 1,
      "userId": 1,
      "amount": 25.50,
      "description": "Coffee and pastry",
      "category": "Food & Dining",
      "date": "2024-01-15",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  }
}
```

### Update Expense
**PUT** `/expenses/:id`

Update an existing expense.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "amount": 30.00,
  "description": "Updated coffee and pastry"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Expense updated successfully",
  "data": {
    "expense": {
      "id": 1,
      "user_id": 1,
      "amount": 30.00,
      "description": "Updated coffee and pastry",
      "category": "Food & Dining",
      "date": "2024-01-15",
      "created_at": "2024-01-15T10:30:00.000Z",
      "updated_at": "2024-01-15T11:00:00.000Z"
    }
  }
}
```

### Delete Expense
**DELETE** `/expenses/:id`

Delete an expense.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "message": "Expense deleted successfully"
}
```

### Get Expense Statistics Overview
**GET** `/expenses/stats/overview`

Get comprehensive expense statistics for the user.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "stats": {
      "totalAmount": 1250.75,
      "transactionCount": 25,
      "categoryTotals": {
        "Food & Dining": 450.25,
        "Transportation": 200.50,
        "Shopping": 300.00
      },
      "monthlyStats": {
        "totalAmount": 350.75,
        "transactionCount": 8,
        "categoryTotals": {
          "Food & Dining": 150.25,
          "Transportation": 100.50
        },
        "expenses": []
      },
      "averageTransaction": 50.03,
      "largestExpense": 150.00
    }
  }
}
```

### Get Category Statistics
**GET** `/expenses/stats/categories`

Get expense totals grouped by category.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Query Parameters:**
- `startDate` (optional): Filter from this date (ISO 8601)
- `endDate` (optional): Filter until this date (ISO 8601)

**Response:**
```json
{
  "success": true,
  "data": {
    "categoryTotals": {
      "Food & Dining": 450.25,
      "Transportation": 200.50,
      "Shopping": 300.00,
      "Entertainment": 150.00,
      "Bills & Utilities": 100.00
    }
  }
}
```

### Get Monthly Statistics
**GET** `/expenses/stats/monthly/:year/:month`

Get statistics for a specific month.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**URL Parameters:**
- `year`: Year (e.g., 2024)
- `month`: Month (1-12)

**Example:**
```
GET /expenses/stats/monthly/2024/1
```

**Response:**
```json
{
  "success": true,
  "data": {
    "stats": {
      "totalAmount": 350.75,
      "transactionCount": 8,
      "categoryTotals": {
        "Food & Dining": 150.25,
        "Transportation": 100.50,
        "Shopping": 100.00
      },
      "expenses": [
        {
          "id": 1,
          "user_id": 1,
          "amount": 25.50,
          "description": "Coffee and pastry",
          "category": "Food & Dining",
          "date": "2024-01-15",
          "created_at": "2024-01-15T10:30:00.000Z",
          "updated_at": "2024-01-15T10:30:00.000Z"
        }
      ]
    }
  }
}
```

---

## Error Codes

| Code | Description |
|------|-------------|
| 400 | Bad Request - Invalid input data |
| 401 | Unauthorized - Invalid or missing token |
| 403 | Forbidden - Token expired or invalid |
| 404 | Not Found - Resource not found |
| 409 | Conflict - Resource already exists |
| 429 | Too Many Requests - Rate limit exceeded |
| 500 | Internal Server Error - Server error |

---

## Rate Limiting

- **Authentication endpoints**: 5 requests per 15 minutes
- **General API**: 100 requests per 15 minutes
- **Sensitive operations**: 10 requests per 15 minutes

---

## Categories

The following expense categories are supported:
- Food & Dining
- Transportation
- Shopping
- Entertainment
- Bills & Utilities
- Healthcare
- Travel
- Education
- Personal Care
- Others
