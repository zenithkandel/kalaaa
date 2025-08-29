const db = require('../config/db');

// Application Model
const Application = {
  // Get all applications
  getAll: async () => {
    const [rows] = await db.query('SELECT * FROM artist_applications ORDER BY submitted_at DESC');
    return rows;
  },
  
  // Get pending applications
  getPending: async () => {
    const [rows] = await db.query(
      'SELECT * FROM artist_applications WHERE status = "pending" ORDER BY submitted_at ASC'
    );
    return rows;
  },
  
  // Get application by ID
  getById: async (id) => {
    const [rows] = await db.query('SELECT * FROM artist_applications WHERE application_id = ?', [id]);
    return rows[0];
  },
  
  // Create new application
  create: async (applicationData) => {
    const [result] = await db.query(
      'INSERT INTO artist_applications (full_name, age, started_art_since, school, location, extra_message, contact_email, contact_phone, instagram) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [
        applicationData.full_name,
        applicationData.age,
        applicationData.started_art_since,
        applicationData.school,
        applicationData.location,
        applicationData.extra_message || null,
        applicationData.contact_email || null,
        applicationData.contact_phone || null,
        applicationData.instagram || null
      ]
    );
    return result.insertId;
  },
  
  // Update application status
  updateStatus: async (id, status) => {
    const [result] = await db.query(
      'UPDATE artist_applications SET status = ?, reviewed_at = NOW() WHERE application_id = ?',
      [status, id]
    );
    return result.affectedRows > 0;
  },
  
  // Count pending applications
  countPending: async () => {
    const [rows] = await db.query(
      'SELECT COUNT(*) as count FROM artist_applications WHERE status = "pending"'
    );
    return rows[0].count;
  }
};

module.exports = Application;
