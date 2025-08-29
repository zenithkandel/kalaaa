const db = require('../config/db');

// Order Model
const Order = {
  // Get all orders
  getAll: async () => {
    const [rows] = await db.query(`
      SELECT o.*, a.title as art_title, a.image_url, ar.full_name as artist_name 
      FROM orders o 
      JOIN arts a ON o.art_id = a.art_id 
      JOIN artists ar ON a.artist_id = ar.artist_id 
      WHERE o.deleted_at IS NULL 
      ORDER BY o.created_at DESC
    `);
    return rows;
  },
  
  // Get ongoing orders (not delivered or cancelled)
  getOngoing: async () => {
    const [rows] = await db.query(`
      SELECT o.*, a.title as art_title, a.image_url, ar.full_name as artist_name 
      FROM orders o 
      JOIN arts a ON o.art_id = a.art_id 
      JOIN artists ar ON a.artist_id = ar.artist_id 
      WHERE o.status NOT IN ('delivered', 'cancelled') AND o.deleted_at IS NULL 
      ORDER BY o.created_at ASC
    `);
    return rows;
  },
  
  // Get delivered orders
  getDelivered: async () => {
    const [rows] = await db.query(`
      SELECT o.*, a.title as art_title, a.image_url, ar.full_name as artist_name 
      FROM orders o 
      JOIN arts a ON o.art_id = a.art_id 
      JOIN artists ar ON a.artist_id = ar.artist_id 
      WHERE o.status = 'delivered' AND o.deleted_at IS NULL 
      ORDER BY o.updated_at DESC
    `);
    return rows;
  },
  
  // Get order by ID
  getById: async (id) => {
    const [rows] = await db.query(`
      SELECT o.*, a.title as art_title, a.image_url, a.price, ar.full_name as artist_name 
      FROM orders o 
      JOIN arts a ON o.art_id = a.art_id 
      JOIN artists ar ON a.artist_id = ar.artist_id 
      WHERE o.order_id = ? AND o.deleted_at IS NULL
    `, [id]);
    return rows[0];
  },
  
  // Create new order
  create: async (orderData) => {
    const [result] = await db.query(
      'INSERT INTO orders (art_id, full_name, contact_phone, contact_email, extra_message) VALUES (?, ?, ?, ?, ?)',
      [
        orderData.art_id,
        orderData.full_name,
        orderData.contact_phone,
        orderData.contact_email || null,
        orderData.extra_message || null
      ]
    );
    return result.insertId;
  },
  
  // Update order status
  updateStatus: async (id, status) => {
    const [result] = await db.query(
      'UPDATE orders SET status = ?, updated_at = NOW() WHERE order_id = ?',
      [status, id]
    );
    
    // If marking as delivered, also update the art status
    if (status === 'delivered') {
      const [order] = await db.query('SELECT art_id FROM orders WHERE order_id = ?', [id]);
      if (order[0]) {
        await db.query('UPDATE arts SET status = "sold" WHERE art_id = ?', [order[0].art_id]);
      }
    }
    
    return result.affectedRows > 0;
  },
  
  // Soft delete order
  delete: async (id) => {
    const [result] = await db.query(
      'UPDATE orders SET deleted_at = NOW() WHERE order_id = ?',
      [id]
    );
    return result.affectedRows > 0;
  },
  
  // Count ongoing orders
  countOngoing: async () => {
    const [rows] = await db.query(
      'SELECT COUNT(*) as count FROM orders WHERE status NOT IN ("delivered", "cancelled") AND deleted_at IS NULL'
    );
    return rows[0].count;
  }
};

module.exports = Order;
