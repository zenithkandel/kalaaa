const db = require('../config/db');

// Artist Model
const Artist = {
  // Get all active artists
  getAllActive: async () => {
    const [rows] = await db.query(
      'SELECT * FROM artists WHERE status = "active" AND deleted_at IS NULL ORDER BY joined_at DESC'
    );
    return rows;
  },
  
  // Get artist by ID
  getById: async (id) => {
    const [rows] = await db.query(
      'SELECT * FROM artists WHERE artist_id = ? AND deleted_at IS NULL',
      [id]
    );
    return rows[0];
  },
  
  // Create new artist from approved application
  create: async (artistData) => {
    const [result] = await db.query(
      'INSERT INTO artists (full_name, profile_picture, specialty, age, contact_email, contact_phone, instagram) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [
        artistData.full_name,
        artistData.profile_picture || null,
        artistData.specialty || null,
        artistData.age || null,
        artistData.contact_email || null,
        artistData.contact_phone || null,
        artistData.instagram || null
      ]
    );
    return result.insertId;
  },
  
  // Update artist
  update: async (id, artistData) => {
    const [result] = await db.query(
      'UPDATE artists SET full_name = ?, profile_picture = ?, specialty = ?, age = ?, contact_email = ?, contact_phone = ?, instagram = ?, status = ? WHERE artist_id = ?',
      [
        artistData.full_name,
        artistData.profile_picture,
        artistData.specialty,
        artistData.age,
        artistData.contact_email,
        artistData.contact_phone,
        artistData.instagram,
        artistData.status,
        id
      ]
    );
    return result.affectedRows > 0;
  },
  
  // Soft delete artist
  delete: async (id) => {
    const [result] = await db.query(
      'UPDATE artists SET status = "inactive", deleted_at = NOW() WHERE artist_id = ?',
      [id]
    );
    return result.affectedRows > 0;
  },
  
  // Get artist stats
  getArtistStats: async (id) => {
    const [artCount] = await db.query(
      'SELECT COUNT(*) as total_arts FROM arts WHERE artist_id = ? AND deleted_at IS NULL',
      [id]
    );
    
    const [soldCount] = await db.query(
      'SELECT COUNT(*) as sold_arts FROM arts WHERE artist_id = ? AND status = "sold" AND deleted_at IS NULL',
      [id]
    );
    
    return {
      totalArts: artCount[0].total_arts,
      soldArts: soldCount[0].sold_arts
    };
  },
  
  // Count total active artists
  countActive: async () => {
    const [rows] = await db.query(
      'SELECT COUNT(*) as count FROM artists WHERE status = "active" AND deleted_at IS NULL'
    );
    return rows[0].count;
  }
};

module.exports = Artist;
