-- =========================================================
-- DATABASE: kala
-- =========================================================
CREATE DATABASE IF NOT EXISTS kala;
USE kala;

-- =========================================================
-- TABLE: admins
-- =========================================================
CREATE TABLE admins (
    admin_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL, -- hashed password
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================================================
-- TABLE: artists
-- =========================================================
CREATE TABLE artists (
    artist_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(200) NOT NULL,
    profile_picture VARCHAR(255),
    specialty VARCHAR(200),
    age INT,
    contact_email VARCHAR(150),
    contact_phone VARCHAR(50),
    instagram VARCHAR(150),
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('active','inactive') DEFAULT 'active',
    deleted_at TIMESTAMP NULL
);

-- =========================================================
-- TABLE: artist_applications
-- =========================================================
CREATE TABLE artist_applications (
    application_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(200) NOT NULL,
    age INT,
    started_art_since YEAR,
    school VARCHAR(200),
    location VARCHAR(200),
    extra_message TEXT,
    contact_email VARCHAR(150),
    contact_phone VARCHAR(50),
    instagram VARCHAR(150),
    status ENUM('pending','approved','rejected') DEFAULT 'pending',
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    reviewed_at TIMESTAMP NULL
);

-- =========================================================
-- TABLE: arts
-- =========================================================
CREATE TABLE arts (
    art_id INT AUTO_INCREMENT PRIMARY KEY,
    artist_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    image_url VARCHAR(255) NOT NULL, -- stored with watermark
    price DECIMAL(10,2) NOT NULL,
    type VARCHAR(100),
    status ENUM('listed','unlisted','sold') DEFAULT 'listed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (artist_id) REFERENCES artists(artist_id)
);

-- =========================================================
-- TABLE: orders
-- =========================================================
CREATE TABLE orders (
    order_id INT AUTO_INCREMENT PRIMARY KEY,
    art_id INT NOT NULL,
    full_name VARCHAR(200) NOT NULL,
    contact_phone VARCHAR(50) NOT NULL,
    contact_email VARCHAR(150),
    extra_message TEXT,
    status ENUM('received','viewed','contacted','delivering','delivered','cancelled') DEFAULT 'received',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (art_id) REFERENCES arts(art_id)
);

-- =========================================================
-- TABLE: contact_messages
-- =========================================================
CREATE TABLE contact_messages (
    message_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(200) NOT NULL,
    email VARCHAR(150) NOT NULL,
    phone VARCHAR(50),
    message TEXT NOT NULL,
    status ENUM('unread','read','deleted') DEFAULT 'unread',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================================================
-- TABLE: page_views_daily
-- =========================================================
CREATE TABLE page_views_daily (
    view_date DATE PRIMARY KEY,
    views INT DEFAULT 0
);

-- =========================================================
-- INSERT DEFAULT ADMIN USER
-- =========================================================
-- Default admin password is 'admin123' - remember to change this
INSERT INTO admins (username, password) VALUES ('admin', '$2b$10$zKnM6.OdC1QGp0zDXD9uZORY.OZkgZA/UkZP0sHVGpGnllNN1jA.S');

-- =========================================================
-- INSERT SOME SAMPLE DATA FOR TESTING
-- =========================================================

-- Sample artists
INSERT INTO artists (full_name, profile_picture, specialty, age, contact_email, contact_phone, instagram)
VALUES 
('Aarav Sharma', '/uploads/artists/artist1.jpg', 'Portraits', 19, 'aarav@example.com', '9801234567', '@aarav_art'),
('Priya Patel', '/uploads/artists/artist2.jpg', 'Landscapes', 17, 'priya@example.com', '9807654321', '@priya_creates'),
('Rohan Thapa', '/uploads/artists/artist3.jpg', 'Abstract', 18, 'rohan@example.com', '9812345678', '@rohan_abstract');

-- Sample arts
INSERT INTO arts (artist_id, title, description, image_url, price, type)
VALUES 
(1, 'Mountain Sunset', 'A beautiful depiction of sunset over the Himalayas', '/uploads/arts/art1.jpg', 1500.00, 'Landscape'),
(2, 'Urban Dream', 'Abstract interpretation of city life', '/uploads/arts/art2.jpg', 1200.00, 'Abstract'),
(3, 'Serenity', 'Peaceful riverside scene with traditional boats', '/uploads/arts/art3.jpg', 1800.00, 'Landscape'),
(1, 'Portrait of Innocence', 'A portrait of a child from rural Nepal', '/uploads/arts/art4.jpg', 2000.00, 'Portrait'),
(2, 'Monsoon Mood', 'Capturing the essence of rainy season', '/uploads/arts/art5.jpg', 1300.00, 'Abstract');

-- Sample page views
INSERT INTO page_views_daily (view_date, views) VALUES 
(CURDATE() - INTERVAL 7 DAY, 120),
(CURDATE() - INTERVAL 6 DAY, 145),
(CURDATE() - INTERVAL 5 DAY, 132),
(CURDATE() - INTERVAL 4 DAY, 167),
(CURDATE() - INTERVAL 3 DAY, 189),
(CURDATE() - INTERVAL 2 DAY, 210),
(CURDATE() - INTERVAL 1 DAY, 178),
(CURDATE(), 35);
