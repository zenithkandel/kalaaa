const db = require('../config/db');

// Contact Message Model
const ContactMessage = {
  // Get all messages
  getAll: async () => {
    const [rows] = await db.query('SELECT * FROM contact_messages WHERE status != "deleted" ORDER BY created_at DESC');
    return rows;
  },
  
  // Get unread messages
  getUnread: async () => {
    const [rows] = await db.query('SELECT * FROM contact_messages WHERE status = "unread" ORDER BY created_at ASC');
    return rows;
  },
  
  // Get message by ID
  getById: async (id) => {
    const [rows] = await db.query('SELECT * FROM contact_messages WHERE message_id = ?', [id]);
    return rows[0];
  },
  
  // Create new message
  create: async (messageData) => {
    const [result] = await db.query(
      'INSERT INTO contact_messages (full_name, email, phone, message) VALUES (?, ?, ?, ?)',
      [
        messageData.full_name,
        messageData.email,
        messageData.phone || null,
        messageData.message
      ]
    );
    return result.insertId;
  },
  
  // Mark message as read
  markAsRead: async (id) => {
    const [result] = await db.query(
      'UPDATE contact_messages SET status = "read" WHERE message_id = ?',
      [id]
    );
    return result.affectedRows > 0;
  },
  
  // Delete message
  delete: async (id) => {
    const [result] = await db.query(
      'UPDATE contact_messages SET status = "deleted" WHERE message_id = ?',
      [id]
    );
    return result.affectedRows > 0;
  },
  
  // Count unread messages
  countUnread: async () => {
    const [rows] = await db.query(
      'SELECT COUNT(*) as count FROM contact_messages WHERE status = "unread"'
    );
    return rows[0].count;
  }
};

module.exports = ContactMessage;
