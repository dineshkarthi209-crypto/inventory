// Recent Orders Management

// Load orders from LocalStorage
function loadOrders() {
    const orders = localStorage.getItem('restaurant_orders');
    return orders ? JSON.parse(orders) : [];
}

// Save orders to LocalStorage
function saveOrders(orders) {
    localStorage.setItem('restaurant_orders', JSON.stringify(orders));
}

// Display recent orders
function displayRecentOrders() {
    const ordersList = document.getElementById('orders-list');
    if (!ordersList) return;

    const orders = loadOrders();
    
    if (orders.length === 0) {
        ordersList.innerHTML = '<p class="empty-orders">No orders yet. Orders will appear here after checkout.</p>';
        return;
    }

    // Sort orders by timestamp (newest first)
    const sortedOrders = [...orders].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    ordersList.innerHTML = '';

    sortedOrders.forEach(order => {
        const orderCard = document.createElement('div');
        orderCard.className = 'order-card';
        orderCard.innerHTML = `
            <div class="order-header">
                <div class="order-info">
                    <h3>Order #${order.id}</h3>
                    <p class="order-date">${formatDate(order.timestamp)}</p>
                </div>
                <div class="order-total">
                    <span class="order-amount">${formatCurrency(order.total)}</span>
                </div>
            </div>
            <div class="order-items">
                ${order.items.map(item => `
                    <div class="order-item-row" data-item-id="${item.id}">
                        <div class="order-item-info">
                            <span class="order-item-name">${item.name}</span>
                            <span class="order-item-details">${formatCurrency(item.price)} × ${item.quantity}</span>
                        </div>
                        <div class="order-item-actions">
                            <button class="btn-icon" onclick="editOrderItem(${order.id}, ${item.id})" title="Edit">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn-icon btn-danger" onclick="removeOrderItem(${order.id}, ${item.id})" title="Remove">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div class="order-footer">
                <button class="btn btn-secondary btn-sm" onclick="addItemToOrder(${order.id})">
                    <i class="fas fa-plus"></i> Add Item
                </button>
                <button class="btn btn-danger btn-sm" onclick="deleteOrder(${order.id})">
                    <i class="fas fa-trash"></i> Delete Order
                </button>
            </div>
        `;
        ordersList.appendChild(orderCard);
    });
}

// Add item to existing order
function addItemToOrder(orderId) {
    const orders = loadOrders();
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    // Show menu selection
    const allMenus = loadMenus();
    const menuOptions = allMenus.map(m => `<option value="${m.id}">${m.name} - ${formatCurrency(m.price)}</option>`).join('');
    
    const itemName = prompt('Select menu item to add:\n\n' + allMenus.map((m, i) => `${i + 1}. ${m.name} - ${formatCurrency(m.price)}`).join('\n') + '\n\nEnter item number:');
    
    if (!itemName) return;
    
    const itemIndex = parseInt(itemName) - 1;
    if (itemIndex < 0 || itemIndex >= allMenus.length) {
        alert('Invalid selection!');
        return;
    }

    const selectedMenu = allMenus[itemIndex];
    const quantity = parseInt(prompt(`Enter quantity for ${selectedMenu.name}:`, '1')) || 1;

    // Check if item already exists in order
    const existingItem = order.items.find(item => item.id === selectedMenu.id);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        order.items.push({
            id: selectedMenu.id,
            name: selectedMenu.name,
            price: selectedMenu.price,
            quantity: quantity
        });
    }

    // Recalculate total
    order.total = order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Update orders
    const orderIndex = orders.findIndex(o => o.id === orderId);
    if (orderIndex !== -1) {
        orders[orderIndex] = order;
        saveOrders(orders);
        displayRecentOrders();
    }
}

// Edit order item quantity
function editOrderItem(orderId, itemId) {
    const orders = loadOrders();
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    const item = order.items.find(i => i.id === itemId);
    if (!item) return;

    const newQuantity = parseInt(prompt(`Enter new quantity for ${item.name}:`, item.quantity));
    if (isNaN(newQuantity) || newQuantity < 1) {
        alert('Invalid quantity!');
        return;
    }

    if (newQuantity === 0) {
        removeOrderItem(orderId, itemId);
        return;
    }

    item.quantity = newQuantity;
    order.total = order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const orderIndex = orders.findIndex(o => o.id === orderId);
    if (orderIndex !== -1) {
        orders[orderIndex] = order;
        saveOrders(orders);
        displayRecentOrders();
    }
}

// Remove item from order
function removeOrderItem(orderId, itemId) {
    if (!confirm('Are you sure you want to remove this item from the order?')) return;

    const orders = loadOrders();
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    order.items = order.items.filter(item => item.id !== itemId);

    // If no items left, delete the order
    if (order.items.length === 0) {
        deleteOrder(orderId);
        return;
    }

    // Recalculate total
    order.total = order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const orderIndex = orders.findIndex(o => o.id === orderId);
    if (orderIndex !== -1) {
        orders[orderIndex] = order;
        saveOrders(orders);
        displayRecentOrders();
    }
}

// Delete entire order
function deleteOrder(orderId) {
    if (!confirm('Are you sure you want to delete this order?')) return;

    const orders = loadOrders();
    const filteredOrders = orders.filter(o => o.id !== orderId);
    saveOrders(filteredOrders);
    displayRecentOrders();
}
