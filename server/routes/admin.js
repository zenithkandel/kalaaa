const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const Admin = require('../models/admin');
const Art = require('../models/art');
const Artist = require('../models/artist');
const Application = require('../models/application');
const Order = require('../models/order');
const Contact = require('../models/contact');
const PageView = require('../models/pageview');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Check if user is authenticated as admin
const isAuthenticated = (req, res, next) => {
  if (req.session && req.session.adminLoggedIn) {
    return next();
  }
  return res.redirect('/admin/login');
};

// Configure file upload for art images
const artStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadPath = path.join(__dirname, '../../uploads/arts');
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    cb(null, 'art-' + Date.now() + path.extname(file.originalname));
  }
});

// Configure file upload for artist profile pictures
const artistStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadPath = path.join(__dirname, '../../uploads/artists');
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    cb(null, 'artist-' + Date.now() + path.extname(file.originalname));
  }
});

const uploadArt = multer({ 
  storage: artStorage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only images are allowed'));
    }
  }
});

const uploadArtist = multer({ 
  storage: artistStorage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only images are allowed'));
    }
  }
});

// Login route - GET
router.get('/login', async (req, res) => {
  // Check if already logged in
  if (req.session.adminLoggedIn) {
    return res.redirect('/admin/dashboard');
  }
  
  // Check if any admin exists in database
  const adminExists = await Admin.checkAdminExists();
  
  res.render('admin/login', { 
    title: 'Admin Login',
    adminExists
  });
});

// Login route - POST
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // Get admin by username
    const admin = await Admin.findByUsername(username);
    
    // Check if admin exists and password matches
    if (admin && await bcrypt.compare(password, admin.password)) {
      // Set session
      req.session.adminLoggedIn = true;
      req.session.adminId = admin.admin_id;
      req.session.adminUsername = admin.username;
      
      // Redirect to dashboard
      return res.redirect('/admin/dashboard');
    }
    
    // Invalid credentials
    res.render('admin/login', {
      title: 'Admin Login',
      error: 'Invalid username or password',
      adminExists: true
    });
    
  } catch (error) {
    console.error('Login error:', error);
    res.render('admin/login', {
      title: 'Admin Login',
      error: 'An error occurred. Please try again.',
      adminExists: true
    });
  }
});

// Logout route
router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/admin/login');
});

// Dashboard route
router.get('/dashboard', isAuthenticated, async (req, res) => {
  try {
    // Get stats for dashboard
    const artCounts = await Art.getCounts();
    const artistCount = await Artist.countActive();
    const pendingApplications = await Application.countPending();
    const ongoingOrders = await Order.countOngoing();
    const unreadMessages = await Contact.countUnread();
    const totalViews = await PageView.getTotalViews();
    const viewsChart = await PageView.getLast7Days();
    
    res.render('admin/dashboard', {
      title: 'Admin Dashboard',
      username: req.session.adminUsername,
      artCounts,
      artistCount,
      pendingApplications,
      ongoingOrders,
      unreadMessages,
      totalViews,
      viewsChart
    });
    
  } catch (error) {
    console.error('Dashboard error:', error);
    res.render('admin/dashboard', {
      title: 'Admin Dashboard',
      username: req.session.adminUsername,
      error: 'Error loading dashboard data'
    });
  }
});

// Uploaded Arts route
router.get('/arts', isAuthenticated, async (req, res) => {
  try {
    const arts = await Art.getAll();
    res.render('admin/arts', {
      title: 'Manage Arts',
      username: req.session.adminUsername,
      arts
    });
  } catch (error) {
    console.error('Arts error:', error);
    res.render('admin/arts', {
      title: 'Manage Arts',
      username: req.session.adminUsername,
      error: 'Error loading arts data',
      arts: []
    });
  }
});

// Art Detail route
router.get('/arts/:id', isAuthenticated, async (req, res) => {
  try {
    const art = await Art.getById(req.params.id);
    if (!art) {
      return res.redirect('/admin/arts');
    }
    
    res.render('admin/art-detail', {
      title: art.title,
      username: req.session.adminUsername,
      art
    });
  } catch (error) {
    console.error('Art detail error:', error);
    res.redirect('/admin/arts');
  }
});

// Update Art route - POST
router.post('/arts/:id/update', isAuthenticated, async (req, res) => {
  try {
    const { title, description, price, type, status } = req.body;
    
    const updated = await Art.update(req.params.id, {
      title,
      description,
      price,
      type,
      status
    });
    
    if (updated) {
      res.json({ success: true, message: 'Art updated successfully' });
    } else {
      res.json({ success: false, message: 'Failed to update art' });
    }
  } catch (error) {
    console.error('Update art error:', error);
    res.json({ success: false, message: 'An error occurred' });
  }
});

// Delete Art route - POST
router.post('/arts/:id/delete', isAuthenticated, async (req, res) => {
  try {
    const deleted = await Art.delete(req.params.id);
    
    if (deleted) {
      res.json({ success: true, message: 'Art deleted successfully' });
    } else {
      res.json({ success: false, message: 'Failed to delete art' });
    }
  } catch (error) {
    console.error('Delete art error:', error);
    res.json({ success: false, message: 'An error occurred' });
  }
});

// Upload New Art route - GET
router.get('/upload-art', isAuthenticated, async (req, res) => {
  try {
    const artists = await Artist.getAllActive();
    res.render('admin/upload-art', {
      title: 'Upload New Art',
      username: req.session.adminUsername,
      artists
    });
  } catch (error) {
    console.error('Upload art page error:', error);
    res.render('admin/upload-art', {
      title: 'Upload New Art',
      username: req.session.adminUsername,
      error: 'Error loading artists',
      artists: []
    });
  }
});

// Upload New Art route - POST
router.post('/upload-art', isAuthenticated, uploadArt.single('image'), async (req, res) => {
  try {
    const { artist_id, title, description, price, type } = req.body;
    
    if (!req.file) {
      return res.json({ success: false, message: 'Image is required' });
    }
    
    // Save relative path to database
    const image_url = '/uploads/arts/' + req.file.filename;
    
    const artId = await Art.create({
      artist_id,
      title,
      description,
      image_url,
      price,
      type
    });
    
    if (artId) {
      res.json({ success: true, message: 'Art uploaded successfully', artId });
    } else {
      res.json({ success: false, message: 'Failed to upload art' });
    }
  } catch (error) {
    console.error('Upload art error:', error);
    res.json({ success: false, message: 'An error occurred' });
  }
});

// Sold Products route
router.get('/sold', isAuthenticated, async (req, res) => {
  try {
    const orders = await Order.getDelivered();
    res.render('admin/sold-products', {
      title: 'Sold Products',
      username: req.session.adminUsername,
      orders
    });
  } catch (error) {
    console.error('Sold products error:', error);
    res.render('admin/sold-products', {
      title: 'Sold Products',
      username: req.session.adminUsername,
      error: 'Error loading sold products data',
      orders: []
    });
  }
});

// Ongoing Orders route
router.get('/orders', isAuthenticated, async (req, res) => {
  try {
    const orders = await Order.getOngoing();
    res.render('admin/ongoing-orders', {
      title: 'Ongoing Orders',
      username: req.session.adminUsername,
      orders
    });
  } catch (error) {
    console.error('Ongoing orders error:', error);
    res.render('admin/ongoing-orders', {
      title: 'Ongoing Orders',
      username: req.session.adminUsername,
      error: 'Error loading orders data',
      orders: []
    });
  }
});

// Order Detail route
router.get('/orders/:id', isAuthenticated, async (req, res) => {
  try {
    const order = await Order.getById(req.params.id);
    if (!order) {
      return res.redirect('/admin/orders');
    }
    
    res.render('admin/order-detail', {
      title: `Order #${order.order_id}`,
      username: req.session.adminUsername,
      order
    });
  } catch (error) {
    console.error('Order detail error:', error);
    res.redirect('/admin/orders');
  }
});

// Update Order Status route - POST
router.post('/orders/:id/update-status', isAuthenticated, async (req, res) => {
  try {
    const { status } = req.body;
    
    const updated = await Order.updateStatus(req.params.id, status);
    
    if (updated) {
      res.json({ success: true, message: 'Order status updated successfully' });
    } else {
      res.json({ success: false, message: 'Failed to update order status' });
    }
  } catch (error) {
    console.error('Update order status error:', error);
    res.json({ success: false, message: 'An error occurred' });
  }
});

// Delete Order route - POST
router.post('/orders/:id/delete', isAuthenticated, async (req, res) => {
  try {
    const deleted = await Order.delete(req.params.id);
    
    if (deleted) {
      res.json({ success: true, message: 'Order deleted successfully' });
    } else {
      res.json({ success: false, message: 'Failed to delete order' });
    }
  } catch (error) {
    console.error('Delete order error:', error);
    res.json({ success: false, message: 'An error occurred' });
  }
});

// Artists route
router.get('/artists', isAuthenticated, async (req, res) => {
  try {
    const artists = await Artist.getAllActive();
    
    // Get stats for each artist
    for (let artist of artists) {
      const stats = await Artist.getArtistStats(artist.artist_id);
      artist.totalArts = stats.totalArts;
      artist.soldArts = stats.soldArts;
    }
    
    res.render('admin/artists', {
      title: 'Manage Artists',
      username: req.session.adminUsername,
      artists
    });
  } catch (error) {
    console.error('Artists error:', error);
    res.render('admin/artists', {
      title: 'Manage Artists',
      username: req.session.adminUsername,
      error: 'Error loading artists data',
      artists: []
    });
  }
});

// Artist Detail route
router.get('/artists/:id', isAuthenticated, async (req, res) => {
  try {
    const artist = await Artist.getById(req.params.id);
    if (!artist) {
      return res.redirect('/admin/artists');
    }
    
    // Get artist's arts
    const arts = await Art.getByArtist(req.params.id);
    
    // Get artist stats
    const stats = await Artist.getArtistStats(req.params.id);
    
    res.render('admin/artist-detail', {
      title: artist.full_name,
      username: req.session.adminUsername,
      artist,
      arts,
      stats
    });
  } catch (error) {
    console.error('Artist detail error:', error);
    res.redirect('/admin/artists');
  }
});

// Update Artist route - POST
router.post('/artists/:id/update', isAuthenticated, uploadArtist.single('profile_picture'), async (req, res) => {
  try {
    const { full_name, specialty, age, contact_email, contact_phone, instagram, status } = req.body;
    
    const artistData = {
      full_name,
      specialty,
      age,
      contact_email,
      contact_phone,
      instagram,
      status
    };
    
    // If new profile picture was uploaded
    if (req.file) {
      artistData.profile_picture = '/uploads/artists/' + req.file.filename;
    }
    
    const updated = await Artist.update(req.params.id, artistData);
    
    if (updated) {
      res.json({ success: true, message: 'Artist updated successfully' });
    } else {
      res.json({ success: false, message: 'Failed to update artist' });
    }
  } catch (error) {
    console.error('Update artist error:', error);
    res.json({ success: false, message: 'An error occurred' });
  }
});

// Delete Artist route - POST
router.post('/artists/:id/delete', isAuthenticated, async (req, res) => {
  try {
    const deleted = await Artist.delete(req.params.id);
    
    if (deleted) {
      res.json({ success: true, message: 'Artist deleted successfully' });
    } else {
      res.json({ success: false, message: 'Failed to delete artist' });
    }
  } catch (error) {
    console.error('Delete artist error:', error);
    res.json({ success: false, message: 'An error occurred' });
  }
});

// Artist Applications route
router.get('/applications', isAuthenticated, async (req, res) => {
  try {
    const applications = await Application.getAll();
    res.render('admin/applications', {
      title: 'Artist Applications',
      username: req.session.adminUsername,
      applications
    });
  } catch (error) {
    console.error('Applications error:', error);
    res.render('admin/applications', {
      title: 'Artist Applications',
      username: req.session.adminUsername,
      error: 'Error loading applications data',
      applications: []
    });
  }
});

// Application Detail route
router.get('/applications/:id', isAuthenticated, async (req, res) => {
  try {
    const application = await Application.getById(req.params.id);
    if (!application) {
      return res.redirect('/admin/applications');
    }
    
    res.render('admin/application-detail', {
      title: `Application from ${application.full_name}`,
      username: req.session.adminUsername,
      application
    });
  } catch (error) {
    console.error('Application detail error:', error);
    res.redirect('/admin/applications');
  }
});

// Update Application Status route - POST
router.post('/applications/:id/update-status', isAuthenticated, async (req, res) => {
  try {
    const { status } = req.body;
    
    const updated = await Application.updateStatus(req.params.id, status);
    
    if (updated) {
      // If application is approved, create a new artist
      if (status === 'approved') {
        const application = await Application.getById(req.params.id);
        
        if (application) {
          await Artist.create({
            full_name: application.full_name,
            age: application.age,
            contact_email: application.contact_email,
            contact_phone: application.contact_phone,
            instagram: application.instagram
          });
        }
      }
      
      res.json({ success: true, message: 'Application status updated successfully' });
    } else {
      res.json({ success: false, message: 'Failed to update application status' });
    }
  } catch (error) {
    console.error('Update application status error:', error);
    res.json({ success: false, message: 'An error occurred' });
  }
});

// Contact Messages route
router.get('/messages', isAuthenticated, async (req, res) => {
  try {
    const messages = await Contact.getAll();
    res.render('admin/messages', {
      title: 'Contact Messages',
      username: req.session.adminUsername,
      messages
    });
  } catch (error) {
    console.error('Messages error:', error);
    res.render('admin/messages', {
      title: 'Contact Messages',
      username: req.session.adminUsername,
      error: 'Error loading messages data',
      messages: []
    });
  }
});

// Message Detail route
router.get('/messages/:id', isAuthenticated, async (req, res) => {
  try {
    const message = await Contact.getById(req.params.id);
    if (!message) {
      return res.redirect('/admin/messages');
    }
    
    // Mark message as read if it's unread
    if (message.status === 'unread') {
      await Contact.markAsRead(req.params.id);
      message.status = 'read';
    }
    
    res.render('admin/message-detail', {
      title: `Message from ${message.full_name}`,
      username: req.session.adminUsername,
      message
    });
  } catch (error) {
    console.error('Message detail error:', error);
    res.redirect('/admin/messages');
  }
});

// Delete Message route - POST
router.post('/messages/:id/delete', isAuthenticated, async (req, res) => {
  try {
    const deleted = await Contact.delete(req.params.id);
    
    if (deleted) {
      res.json({ success: true, message: 'Message deleted successfully' });
    } else {
      res.json({ success: false, message: 'Failed to delete message' });
    }
  } catch (error) {
    console.error('Delete message error:', error);
    res.json({ success: false, message: 'An error occurred' });
  }
});

module.exports = router;
