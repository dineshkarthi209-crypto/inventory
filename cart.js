// Cart and Billing Functions

let cart = [];

// Load cart from LocalStorage
function loadCart() {
    const storedCart = localStorage.getItem('restaurant_cart');
    if (storedCart) {
        cart = JSON.parse(storedCart);
    }
    updateCart();
}

// Save cart to LocalStorage
function saveCart() {
    localStorage.setItem('restaurant_cart', JSON.stringify(cart));
}

// Add item to cart
function addToCart(menuItem) {
    const existingItem = cart.find(item => item.id === menuItem.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: menuItem.id,
            name: menuItem.name,
            price: menuItem.price,
            quantity: 1
        });
    }
    
    saveCart();
    updateCart();
    updateCartBadge();
    
    // Update menu display to show new count
    displayMenus();
    
    // Show feedback
    showCartFeedback(menuItem.name);
}

// Show feedback when item is added
function showCartFeedback(itemName) {
    // Create temporary notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--success-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.innerHTML = `<i class="fas fa-check-circle"></i> ${itemName} added to cart!`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Update cart display
function updateCart() {
    const cartItems = document.getElementById('cart-items');
    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    } else {
        cartItems.innerHTML = '';
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${formatCurrency(item.price)} each</div>
                </div>
                <div class="cart-item-controls">
                    <div class="quantity-control">
                        <button class="quantity-btn" onclick="decreaseQuantity(${item.id})">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="increaseQuantity(${item.id})">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            cartItems.appendChild(cartItem);
        });
    }
    
    calculateTotal();
}

// Increase quantity
function increaseQuantity(id) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += 1;
        saveCart();
        updateCart();
        updateCartBadge();
        displayMenus(); // Update menu to reflect count changes
    }
}

// Decrease quantity
function decreaseQuantity(id) {
    const item = cart.find(i => i.id === id);
    if (item) {
        if (item.quantity > 1) {
            item.quantity -= 1;
        } else {
            removeFromCart(id);
            return;
        }
        saveCart();
        updateCart();
        updateCartBadge();
        displayMenus(); // Update menu to reflect count changes
    }
}

// Remove from cart
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCart();
    updateCartBadge();
    displayMenus(); // Update menu to reflect count changes
}

// Calculate total
function calculateTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const subtotalEl = document.getElementById('subtotal');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('total');

    if (subtotalEl) subtotalEl.textContent = formatCurrency(total);
    if (taxEl) taxEl.parentElement.style.display = 'none'; // Hide tax row
    if (totalEl) totalEl.textContent = formatCurrency(total);
}

// Clear cart
function clearCart() {
    if (cart.length === 0) return;
    
    if (confirm('Are you sure you want to clear the cart?')) {
        cart = [];
        saveCart();
        updateCart();
        updateCartBadge();
        displayMenus(); // Update menu to reflect count changes
    }
}

// Update cart badge
function updateCartBadge() {
    const badge = document.getElementById('cart-badge');
    if (badge) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalItems;
    }
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    // Save order to history
    const order = {
        id: Date.now(),
        items: [...cart],
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        timestamp: new Date().toISOString(),
        date: formatDateForComparison(new Date())
    };

    const orders = JSON.parse(localStorage.getItem('restaurant_orders') || '[]');
    orders.push(order);
    localStorage.setItem('restaurant_orders', JSON.stringify(orders));

    // Generate bill for printing
    generatePrintBill();

    // Show QR code modal
    showQRModal();

    // Clear cart after checkout
    cart = [];
    saveCart();
    updateCart();
    updateCartBadge();
    displayMenus(); // Update menu to reflect count changes
}

// Generate print bill
function generatePrintBill() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const printBillItems = document.getElementById('print-bill-items');
    const billDate = document.getElementById('bill-date');
    const printTotal = document.getElementById('print-total');

    if (printBillItems) {
        printBillItems.innerHTML = '';
        cart.forEach(item => {
            const billItem = document.createElement('div');
            billItem.className = 'print-bill-item';
            billItem.innerHTML = `
                <span>${item.name} x ${item.quantity}</span>
                <span>${formatCurrency(item.price * item.quantity)}</span>
            `;
            printBillItems.appendChild(billItem);
        });
    }

    if (billDate) billDate.textContent = formatDate(new Date());
    if (printTotal) printTotal.textContent = formatCurrency(total);
}

// Show QR Modal
function showQRModal() {
    const modal = document.getElementById('qr-modal');
    const paymentInfo = document.getElementById('payment-info');
    
    if (modal) {
        modal.classList.add('active');
        const qrText = generatePaymentQRText();
        generateQRCode(qrText, 'qrcode');
        
        if (paymentInfo) {
            const settings = getRestaurantSettings();
            paymentInfo.textContent = `UPI ID: ${settings.upiId} | Phone: ${settings.phone}`;
        }
    }
}

// Close QR Modal
function closeQRModal() {
    const modal = document.getElementById('qr-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// Initialize cart
loadCart();
