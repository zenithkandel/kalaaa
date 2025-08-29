Project Overview:

- This project is about making a website for an art selling platform named कला. कला(kalaa) is an online web based platform which gives the young artists to express their talents to the world. This idea strikes up in Zenith Kandel’s mind who is a web developer while he notices his friends who just study in grade 9 or grade 10 or grade 11 have some extra ordinary and very special art skills. They sketch too good, they have good knowledge of art and colors. They make brilliant potraits and sketches and everything. Impressed by their talent but looking at the fact that despite of their exclusive skills and talent, they go unnoticed and don’t have a platform to express themselves. To solve that issue Zenith Kandel brings up the idea of कला which in Nepali means art to give the young brilliant artists some recognition and give them a platform to sell their art. The arts in this page will be extremely cheap and affordable price but with high attention to detail and high efforts. As these artists have a great skills but haven’t got a platform, they will be more than happy to get a very little sum of money in exchange for their arts. The arts can be a great decoration piece or a gift material. This will motivate the young artists to keep going on their path and also give their skills some recognition. Along side motivating the youths, it will give the general audience the opportunity to buy and own various art masterpieces for a small price and also motivate themselves by looking at other’s progress at this young age.

Design Requirements:

- Theme: dark and light
- Animations: smooth and seamless
- Style: modern new sleek aesthetic
- Smooth scrolling
- Use icons from font awesome
- Background particles
- Custom cursor
- Custom scroll bar
- Rounded edges
- Animated modals
- In app notifications for action completion
- Responsive design for all screen sizes
- Minimal and clean design

Technical Details

- Tech Stack:
  - Backend:
    - Node JS runtime
    - Express for loading UI
    - MYSQL for Database management.
    - You can use node modules to achieve various features as mentioned in the app structure.
  - Frontend:
    - HTML, CSS, JS
    - Use tailwind, bootstrap or any other CSS accessories to make the site look good and have a good UI and an amazing UX. Each and every component of the site must be responsive to all screen sizes and should look awesome.
    - You can you JS libraries like particle JS or type JS or any other libraries to make the UX better. Each and every functioning must be lag free and seamless
- App Structure:
  - Admin Side:
    - Admin Login:
      - Admin login feature with the admin credentials stored in a MySQL table and which is not vulnerable to SQL injections.
      - Simple and clean UI.
    - Dashboard:
      - Number of Total Site views from first day till date
      - Number of Total Sellable Arts
      - Number of Total Sold Arts
      - Number of active artists
      - Number of contact form messages
      - Number of active buying requests yet to deliver
      - Number of registering application from new artists
    - Uploaded arts:
      - This should contain every art piece that is in sale in the website
      - All the details should be visible in this page
      - All the arts should be dynamically loaded as cards
      - Upon clicking on the art, a modal should appear which will have the art details and an edit button which will allow the admin to edit the details and a delete button which will delete the entire art from the system.
    - Sold products
      - This should contain the record of all the arts that have been sold to the customers till date.
      - The name and phone number and other contact details of the buyer along with every detail of the product. This will be just like a log of all the sales.
      - Every sale will be listed in a table and upon clicking the row, it will open a modal popup with each and every detail. When was the art uploaded, when was the art bought and other details of the art itself (title, type, image, artist,etc).
      - The entries can be deleted by the admin by selecting the exact entry and clicking the delete button on the modal that appears.
    - Ongoing buying requests
      - This will show all the buying requests that are yet to be approved and to be contacted to the client.
      - The status of the request can be modified by the admin and changed between (“Received”, “Viewed”, “Contacted”, “Delivering”)
      - And when the art is successfully delivered, the admin can selected the delivered option which will set the status to “Delivered” which will remove the entry from the ongoing buying requests and move It to the Sold Products section.
    - Active artists
      - List of all the artists available in the site
      - Every data like (artist_id, full name, profile picture, arts uploaded, arts sold, joined date, specialty, age, contact information, etc)
      - the artist’s information can be edited or removed from the website by the admin.
    - Register Artist Request
      - The new artists who are trying to register to the site, their requests are held here for approval.
      - Upon contacting and confirming, the artists can be approved and be a member of the कला team.
    - Upload New Art:
      - When the admin receives the art’s from the registered artists in email or other social media platforms, the admin can upload the art here.
      - Various fields like (Name of art, High quality Image with watermark, Type of art, Artist’s User ID, Extra Description about the art, Price, etc) will be filled by the admin and then uploaded to the site.
    - Contact form messages
      - Messages received from the contact form can be viewed here.
      - Messages can be deleted after reading if the admin wants to do so.
  - Client Side:
    - Page to browse the arts (home page)
      - Dynamic content loading
      - Search functionality
      - Hero section should be aesthetically pleasing and should contain some illustrations to impress the user to continue browsing the site and a very short description about the project along with the name of the project and a responsive navigation bar.
      - Navigation bar:
        - On the left side of the nav bar, add the name and logo
        - On the right side of the nav bar, list out the pages like:

About

Artists

Register

Cart

- - - - After the hero section, add a data section which will show the following data:
                - Total number of site visitors
                - Total number of uploaded arts
                - Total number of arts sold
                - Total number of artists
            - Cards should load with animations on scrolling
            - Product cards should have an image of the art, the price, the author’s name and a buy button. And upon pressing the buy button, they will be redirected to the product’s full detail page.
        - Page for new users to register to the site as an artist.
          - After the user fills the following details, the form will be received in the backend and will be contacted by the admin within a week of the application submission.
          - Following fields are to be filled:
            - Full Name
            - Age
            - Started art since
            - School
            - Location
            - Extra message
            - Contact information

Email

Phone

Instagram

- - - Page for cart (where all the items added to card will be shown and be ready for checkout after calculations)
      - Page for the detail of each art. (this page will open when a art is selected from the long list of art in the site) this page should contain the following things:
        - Navigation bar which can lead back to the main site and other important urls
        - A clear image of the art with watermark
        - A detailed description of the artwork along with the description of the artist
        - A brief information about the product and the technical details like the colors, paper, style and many more.
        - Price of the product
        - Buttons to add to cart or to directly checkout
        - Option to reach out to the artist’s in app profile page
        - Small one lined footer
      - Page about the project and about section along with a contact section with a form
      - Artists profile list page sorted with the most arts and most sales
      - Individual artist profile page
        - Artist’s profile picture
        - Artist’s name
        - Artist’s socials
        - Artist’s Description
        - Artist’s all arts listed out.
        - Nav bar to navigate back to the home page
        - Status if they are open to draw custom arts or not
        - Status If they are open to get hired or not
    - Checkout Logic:
      - When a user selects their arts and goes for checkout, the user will be asked to fill a form where they have to put their (Full Name, Phone Number, Email, Extra message) and when they continue for checkout, the form will be submitted to the backend along with the product id and other information about the client such as the timestamp and other details. Then the customer will be said that the order has been placed and they will be given an order ID which they have to save somewhere themselves. Then they will be said that they will be contacted within 48 hours of order placement and then the product will be shipped within a week. If any inquiries, they can contact the administration using the contact page and the contact information provided in the page.
- Additional Note: start designing the website from the mobile screen sizes and scale to the larger size. So that the app looks good in small screen sizes. But the full screen sizes also should not look empty. Make the site look the best and feel the best.

Database Schema:

\`\`\`

\-- =========================================================

\-- TABLE: admins

\-- =========================================================

CREATE TABLE admins (

admin_id INT AUTO_INCREMENT PRIMARY KEY,

username VARCHAR(100) NOT NULL UNIQUE,

password VARCHAR(255) NOT NULL, -- hashed password

created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

\-- =========================================================

\-- TABLE: artists

\-- =========================================================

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

\-- =========================================================

\-- TABLE: artist_applications

\-- =========================================================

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

\-- =========================================================

\-- TABLE: arts

\-- =========================================================

CREATE TABLE arts (

art_id INT AUTO_INCREMENT PRIMARY KEY,

artist_id INT NOT NULL,

title VARCHAR(255) NOT NULL,

description TEXT,

image_url VARCHAR(255) NOT NULL, -- stored with watermark

price DECIMAL(10,2) NOT NULL,

status ENUM('listed','unlisted','sold') DEFAULT 'listed',

created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

deleted_at TIMESTAMP NULL,

FOREIGN KEY (artist_id) REFERENCES artists(artist_id)

);

\-- =========================================================

\-- TABLE: orders

\-- =========================================================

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

\-- =========================================================

\-- TABLE: contact_messages

\-- =========================================================

CREATE TABLE contact_messages (

message_id INT AUTO_INCREMENT PRIMARY KEY,

full_name VARCHAR(200) NOT NULL,

email VARCHAR(150) NOT NULL,

phone VARCHAR(50),

message TEXT NOT NULL,

status ENUM('unread','read','deleted') DEFAULT 'unread',

created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

\-- =========================================================

\-- TABLE: page_views_daily

\-- =========================================================

CREATE TABLE page_views_daily (

view_date DATE PRIMARY KEY,

views INT DEFAULT 0

);

\`\`\`