const db = require('../config/db');

// Art Model
const Art = {
  // Get all listed arts
  getAllListed: async () => {
    const [rows] = await db.query(`
      SELECT a.*, ar.full_name as artist_name
      FROM arts a
      JOIN artists ar ON a.artist_id = ar.artist_id
      WHERE a.status = "listed" AND a.deleted_at IS NULL
      ORDER BY a.created_at DESC
    `);
    return rows;
  },
  
  // Get all arts (admin access)
  getAll: async () => {
    const [rows] = await db.query(`
      SELECT a.*, ar.full_name as artist_name
      FROM arts a
      JOIN artists ar ON a.artist_id = ar.artist_id
      WHERE a.deleted_at IS NULL
      ORDER BY a.created_at DESC
    `);
    return rows;
  },
  
  // Get art by ID
  getById: async (id) => {
    const [rows] = await db.query(`
      SELECT a.*, ar.full_name as artist_name, ar.profile_picture as artist_image, ar.instagram as artist_instagram
      FROM arts a
      JOIN artists ar ON a.artist_id = ar.artist_id
      WHERE a.art_id = ? AND a.deleted_at IS NULL
    `, [id]);
    return rows[0];
  },
  
  // Create new art
  create: async (artData) => {
    const [result] = await db.query(
      'INSERT INTO arts (artist_id, title, description, image_url, price, type) VALUES (?, ?, ?, ?, ?, ?)',
      [
        artData.artist_id,
        artData.title,
        artData.description || null,
        artData.image_url,
        artData.price,
        artData.type || null
      ]
    );
    return result.insertId;
  },
  
  // Update art
  update: async (id, artData) => {
    const [result] = await db.query(
      'UPDATE arts SET title = ?, description = ?, price = ?, type = ?, status = ? WHERE art_id = ?',
      [
        artData.title,
        artData.description,
        artData.price,
        artData.type || null,
        artData.status,
        id
      ]
    );
    return result.affectedRows > 0;
  },
  
  // Soft delete art
  delete: async (id) => {
    const [result] = await db.query(
      'UPDATE arts SET deleted_at = NOW() WHERE art_id = ?',
      [id]
    );
    return result.affectedRows > 0;
  },
  
  // Mark art as sold
  markAsSold: async (id) => {
    const [result] = await db.query(
      'UPDATE arts SET status = "sold" WHERE art_id = ?',
      [id]
    );
    return result.affectedRows > 0;
  },
  
  // Get arts by artist
  getByArtist: async (artistId) => {
    const [rows] = await db.query(
      'SELECT * FROM arts WHERE artist_id = ? AND deleted_at IS NULL ORDER BY created_at DESC',
      [artistId]
    );
    return rows;
  },
  
  // Search arts by title or description
  search: async (query) => {
    const searchTerm = `%${query}%`;
    const [rows] = await db.query(`
      SELECT a.*, ar.full_name as artist_name
      FROM arts a
      JOIN artists ar ON a.artist_id = ar.artist_id
      WHERE a.status = "listed" 
        AND a.deleted_at IS NULL
        AND (a.title LIKE ? OR a.description LIKE ?)
      ORDER BY a.created_at DESC
    `, [searchTerm, searchTerm]);
    return rows;
  },
  
  // Count totals
  getCounts: async () => {
    const [total] = await db.query(
      'SELECT COUNT(*) as count FROM arts WHERE deleted_at IS NULL'
    );
    
    const [sold] = await db.query(
      'SELECT COUNT(*) as count FROM arts WHERE status = "sold" AND deleted_at IS NULL'
    );
    
    const [available] = await db.query(
      'SELECT COUNT(*) as count FROM arts WHERE status = "listed" AND deleted_at IS NULL'
    );
    
    return {
      total: total[0].count,
      sold: sold[0].count,
      available: available[0].count
    };
  }
};

module.exports = Art;
