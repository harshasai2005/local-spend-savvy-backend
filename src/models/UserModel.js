import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import database from '../database/database.js';

class UserModel {
  async create(userData) {
    const { name, email, password } = userData;
    
    // Hash password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    
    try {
      const result = await database.run(
        'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
        [name, email, hashedPassword]
      );
      
      return {
        id: result.lastID,
        name,
        email,
        createdAt: new Date().toISOString()
      };
    } catch (error) {
      if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
        throw new Error('User with this email already exists');
      }
      throw error;
    }
  }

  async findByEmail(email) {
    const user = await database.get(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    return user;
  }

  async findById(id) {
    const user = await database.get(
      'SELECT id, name, email, created_at FROM users WHERE id = ?',
      [id]
    );
    return user;
  }

  async validatePassword(password, hashedPassword) {
    return await bcrypt.compare(password, hashedPassword);
  }

  generateToken(user) {
    const payload = {
      id: user.id,
      email: user.email,
      name: user.name
    };
    
    return jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '7d'
    });
  }

  verifyToken(token) {
    try {
      return jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      throw new Error('Invalid or expired token');
    }
  }
}

export default new UserModel();
