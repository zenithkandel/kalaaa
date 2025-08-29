const express = require('express');
const router = express.Router();
const Art = require('../models/art');
const Artist = require('../models/artist');
const Order = require('../models/order');
const Application = require('../models/application');
const Contact = require('../models/contact');
const PageView = require('../models/pageview');

// Record page view for each route
router.use(async (req, res, next) => {
  try {
    await PageView.recordView();
    next();
  } catch (error) {
    console.error('Error recording page view:', error);
    next();
  }
});

// Home page route
router.get('/', async (req, res) => {
  try {
    // Get latest arts for showcase
    const arts = await Art.getAllListed();
    
    // Get stats for counter section
    const totalViews = await PageView.getTotalViews();
    const artCounts = await Art.getCounts();
    const artistCount = await Artist.countActive();
    
    res.render('index', {
      title: 'कला - Art Selling Platform',
      arts,
      totalViews,
      artCounts,
      artistCount,
      cart: req.session.cart || []
    });
  } catch (error) {
    console.error('Home page error:', error);
    res.render('index', {
      title: 'कला - Art Selling Platform',
      error: 'Error loading data',
      arts: [],
      totalViews: 0,
      artCounts: { total: 0, sold: 0, available: 0 },
      artistCount: 0,
      cart: req.session.cart || []
    });
  }
});

// Art detail route
router.get('/art/:id', async (req, res) => {
  try {
    const art = await Art.getById(req.params.id);
    
    if (!art || art.status !== 'listed') {
      return res.redirect('/');
    }
    
    // Get more arts by same artist
    const artistArts = await Art.getByArtist(art.artist_id);
    const moreArts = artistArts
      .filter(a => a.art_id !== parseInt(req.params.id) && a.status === 'listed')
      .slice(0, 4);
    
    res.render('art-detail', {
      title: art.title,
      art,
      moreArts,
      cart: req.session.cart || []
    });
  } catch (error) {
    console.error('Art detail error:', error);
    res.redirect('/');
  }
});

// Artists listing route
router.get('/artists', async (req, res) => {
  try {
    const artists = await Artist.getAllActive();
    
    // Get stats for each artist
    for (let artist of artists) {
      const stats = await Artist.getArtistStats(artist.artist_id);
      artist.totalArts = stats.totalArts;
      artist.soldArts = stats.soldArts;
    }
    
    // Sort by most arts sold
    artists.sort((a, b) => b.soldArts - a.soldArts);
    
    res.render('artists', {
      title: 'Our Artists',
      artists,
      cart: req.session.cart || []
    });
  } catch (error) {
    console.error('Artists list error:', error);
    res.render('artists', {
      title: 'Our Artists',
      error: 'Error loading artists data',
      artists: [],
      cart: req.session.cart || []
    });
  }
});

// Artist detail route
router.get('/artist/:id', async (req, res) => {
  try {
    const artist = await Artist.getById(req.params.id);
    
    if (!artist || artist.status !== 'active') {
      return res.redirect('/artists');
    }
    
    // Get artist's arts
    const arts = await Art.getByArtist(req.params.id);
    const listedArts = arts.filter(art => art.status === 'listed');
    
    // Get artist stats
    const stats = await Artist.getArtistStats(req.params.id);
    
    res.render('artist-detail', {
      title: artist.full_name,
      artist,
      arts: listedArts,
      stats,
      cart: req.session.cart || []
    });
  } catch (error) {
    console.error('Artist detail error:', error);
    res.redirect('/artists');
  }
});

// About page route
router.get('/about', (req, res) => {
  res.render('about', {
    title: 'About कला',
    cart: req.session.cart || []
  });
});

// Register artist form route
router.get('/register', (req, res) => {
  res.render('register', {
    title: 'Register as an Artist',
    cart: req.session.cart || []
  });
});

// Submit artist application route
router.post('/register', async (req, res) => {
  try {
    const { full_name, age, started_art_since, school, location, extra_message, contact_email, contact_phone, instagram } = req.body;
    
    // Validate required fields
    if (!full_name || !age || !contact_email || !contact_phone) {
      return res.json({ 
        success: false, 
        message: 'Please fill in all required fields' 
      });
    }
    
    // Create application
    const applicationId = await Application.create({
      full_name,
      age,
      started_art_since,
      school,
      location,
      extra_message,
      contact_email,
      contact_phone,
      instagram
    });
    
    if (applicationId) {
      res.json({ 
        success: true, 
        message: 'Your application has been submitted successfully. We will contact you soon.' 
      });
    } else {
      res.json({ 
        success: false, 
        message: 'Failed to submit application. Please try again.' 
      });
    }
  } catch (error) {
    console.error('Register application error:', error);
    res.json({ 
      success: false, 
      message: 'An error occurred. Please try again later.' 
    });
  }
});

// Contact form route
router.get('/contact', (req, res) => {
  res.render('contact', {
    title: 'Contact Us',
    cart: req.session.cart || []
  });
});

// Submit contact form route
router.post('/contact', async (req, res) => {
  try {
    const { full_name, email, phone, message } = req.body;
    
    // Validate required fields
    if (!full_name || !email || !message) {
      return res.json({ 
        success: false, 
        message: 'Please fill in all required fields' 
      });
    }
    
    // Create contact message
    const messageId = await Contact.create({
      full_name,
      email,
      phone,
      message
    });
    
    if (messageId) {
      res.json({ 
        success: true, 
        message: 'Your message has been sent successfully. We will get back to you soon.' 
      });
    } else {
      res.json({ 
        success: false, 
        message: 'Failed to send message. Please try again.' 
      });
    }
  } catch (error) {
    console.error('Contact form error:', error);
    res.json({ 
      success: false, 
      message: 'An error occurred. Please try again later.' 
    });
  }
});

// Search arts route
router.get('/search', async (req, res) => {
  try {
    const query = req.query.q || '';
    
    if (!query) {
      return res.redirect('/');
    }
    
    const arts = await Art.search(query);
    
    res.render('search', {
      title: `Search Results for "${query}"`,
      query,
      arts,
      cart: req.session.cart || []
    });
  } catch (error) {
    console.error('Search error:', error);
    res.render('search', {
      title: 'Search Results',
      query: req.query.q || '',
      error: 'Error searching arts',
      arts: [],
      cart: req.session.cart || []
    });
  }
});

// Cart routes
router.get('/cart', (req, res) => {
  const cart = req.session.cart || [];
  
  res.render('cart', {
    title: 'Your Cart',
    cart
  });
});

// Add to cart
router.post('/cart/add', async (req, res) => {
  try {
    const { art_id } = req.body;
    
    // Get art details
    const art = await Art.getById(art_id);
    
    if (!art || art.status !== 'listed') {
      return res.json({ 
        success: false, 
        message: 'Art not available for purchase' 
      });
    }
    
    // Initialize cart if it doesn't exist
    if (!req.session.cart) {
      req.session.cart = [];
    }
    
    // Check if art is already in cart
    const existingItem = req.session.cart.find(item => item.art_id === parseInt(art_id));
    
    if (existingItem) {
      return res.json({ 
        success: false, 
        message: 'This item is already in your cart' 
      });
    }
    
    // Add to cart
    req.session.cart.push({
      art_id: art.art_id,
      title: art.title,
      price: art.price,
      image_url: art.image_url,
      artist_name: art.artist_name
    });
    
    res.json({ 
      success: true, 
      message: 'Added to cart successfully',
      cartCount: req.session.cart.length
    });
    
  } catch (error) {
    console.error('Add to cart error:', error);
    res.json({ 
      success: false, 
      message: 'An error occurred. Please try again later.' 
    });
  }
});

// Remove from cart
router.post('/cart/remove', (req, res) => {
  try {
    const { art_id } = req.body;
    
    if (!req.session.cart) {
      return res.json({ 
        success: false, 
        message: 'Cart is empty' 
      });
    }
    
    // Remove item from cart
    req.session.cart = req.session.cart.filter(item => item.art_id !== parseInt(art_id));
    
    res.json({ 
      success: true, 
      message: 'Removed from cart successfully',
      cartCount: req.session.cart.length
    });
    
  } catch (error) {
    console.error('Remove from cart error:', error);
    res.json({ 
      success: false, 
      message: 'An error occurred. Please try again later.' 
    });
  }
});

// Checkout page
router.get('/checkout', (req, res) => {
  const cart = req.session.cart || [];
  
  if (cart.length === 0) {
    return res.redirect('/cart');
  }
  
  // Calculate total
  const total = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);
  
  res.render('checkout', {
    title: 'Checkout',
    cart,
    total
  });
});

// Process checkout
router.post('/checkout', async (req, res) => {
  try {
    const { full_name, contact_phone, contact_email, extra_message } = req.body;
    const cart = req.session.cart || [];
    
    if (cart.length === 0) {
      return res.json({ 
        success: false, 
        message: 'Your cart is empty' 
      });
    }
    
    // Validate required fields
    if (!full_name || !contact_phone) {
      return res.json({ 
        success: false, 
        message: 'Please fill in all required fields' 
      });
    }
    
    // Create order for each item in cart
    const orderIds = [];
    
    for (const item of cart) {
      const orderId = await Order.create({
        art_id: item.art_id,
        full_name,
        contact_phone,
        contact_email,
        extra_message
      });
      
      if (orderId) {
        orderIds.push(orderId);
      }
    }
    
    if (orderIds.length > 0) {
      // Clear cart after successful checkout
      req.session.cart = [];
      
      res.json({ 
        success: true, 
        message: 'Order placed successfully! We will contact you within 48 hours.',
        orderIds
      });
    } else {
      res.json({ 
        success: false, 
        message: 'Failed to place order. Please try again.' 
      });
    }
  } catch (error) {
    console.error('Checkout error:', error);
    res.json({ 
      success: false, 
      message: 'An error occurred. Please try again later.' 
    });
  }
});

module.exports = router;
