const db = require('../config/db');

// Admin Model
const Admin = {
  // Find admin by username
  findByUsername: async (username) => {
    const [rows] = await db.query('SELECT * FROM admins WHERE username = ?', [username]);
    return rows[0];
  },
  
  // Check if admin exists
  checkAdminExists: async () => {
    const [rows] = await db.query('SELECT COUNT(*) as count FROM admins');
    return rows[0].count > 0;
  }
};

module.exports = Admin;
