const db = require('../config/db');

// PageView Model
const PageView = {
  // Record a page view
  recordView: async () => {
    const today = new Date().toISOString().split('T')[0]; // Get today's date in YYYY-MM-DD format
    
    // Try to update existing record for today
    const [updateResult] = await db.query(
      'UPDATE page_views_daily SET views = views + 1 WHERE view_date = ?',
      [today]
    );
    
    // If no record exists for today, create one
    if (updateResult.affectedRows === 0) {
      await db.query(
        'INSERT INTO page_views_daily (view_date, views) VALUES (?, 1)',
        [today]
      );
    }
  },
  
  // Get total page views
  getTotalViews: async () => {
    const [rows] = await db.query(
      'SELECT SUM(views) as total FROM page_views_daily'
    );
    return rows[0].total || 0;
  },
  
  // Get page views for last 7 days
  getLast7Days: async () => {
    const [rows] = await db.query(
      'SELECT view_date, views FROM page_views_daily WHERE view_date >= DATE_SUB(CURDATE(), INTERVAL 6 DAY) ORDER BY view_date ASC'
    );
    return rows;
  },
  
  // Get page views for current month
  getCurrentMonthViews: async () => {
    const [rows] = await db.query(
      'SELECT SUM(views) as total FROM page_views_daily WHERE MONTH(view_date) = MONTH(CURDATE()) AND YEAR(view_date) = YEAR(CURDATE())'
    );
    return rows[0].total || 0;
  }
};

module.exports = PageView;
