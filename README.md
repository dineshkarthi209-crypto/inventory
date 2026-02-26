# Restaurant Management System

A modern, trendy restaurant POS (Point of Sale) system built with vanilla HTML, CSS, and JavaScript. Features include menu management, shopping cart, billing, QR code payments, and sales reports.

## Features

- **Menu Management**: CRUD operations for menu items
- **Shopping Cart**: Add items by clicking, adjust quantities
- **Billing System**: Automatic bill calculation with tax
- **QR Code Payment**: Generate QR code for payment information
- **Bill Printing**: Print-friendly bill format
- **Sales Reports**: Daily, weekly, and monthly sales analytics
- **Responsive Design**: Works on desktop, tablet, and mobile

## Default Menu Items

The system comes pre-loaded with:
- Idly - ₹30
- Dhosa - ₹50
- Poori - ₹40
- Pongal - ₹45
- Vada - ₹25
- Tea - ₹15
- Coffee - ₹20
- Snacks - ₹35

## Setup

1. Simply open `index.html` in a web browser
2. No server or installation required - works offline
3. All data is stored in browser LocalStorage

## Usage

### Viewing Menu
- Click on "Menu" in the navigation bar
- Browse menu items in the grid layout
- Click any item to add it to the cart

### Managing Cart
- Click "Cart" to view your cart
- Use +/- buttons to adjust quantities
- Click trash icon to remove items
- Click "Clear Cart" to empty the cart

### Checkout
- Click "Checkout" button in the cart
- QR code modal will appear with payment information
- Click "Print Bill" to print the bill

### Sales Reports
- Click "Reports" in the navigation
- Switch between Daily, Weekly, and Monthly reports
- View total revenue, order count, and item-wise sales

### Managing Menus
- Click "Manage Menus" in the navigation
- Fill the form to add new menu items
- Click "Edit" to modify existing items
- Click "Delete" to remove items

## Technologies Used

- HTML5
- CSS3 (with modern features like Grid, Flexbox, Animations)
- Vanilla JavaScript (ES6+)
- LocalStorage API for data persistence
- QRCode.js library for QR code generation
- Font Awesome for icons

## Browser Compatibility

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## Data Storage

All data is stored in browser LocalStorage:
- `restaurant_menus`: Menu items
- `restaurant_orders`: Order history
- `restaurant_cart`: Current cart
- `restaurant_settings`: Restaurant settings

## Customization

### Changing Restaurant Settings
Edit the `getRestaurantSettings()` function in `js/utils.js` to update:
- Restaurant name
- UPI ID
- Phone number
- Address

### Changing Tax Rate
Edit the tax calculation in `js/cart.js` (currently set to 5%)

## License

Free to use and modify for your restaurant.
