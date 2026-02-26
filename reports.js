// Sales Reports Functions

// Load orders from LocalStorage
function loadOrders() {
    const orders = localStorage.getItem('restaurant_orders');
    return orders ? JSON.parse(orders) : [];
}

// Generate daily report
function generateDailyReport() {
    const orders = loadOrders();
    const today = formatDateForComparison(new Date());
    const todayOrders = orders.filter(order => order.date === today);

    displayReport(todayOrders, 'Daily Report - Today');
}

// Generate weekly report
function generateWeeklyReport() {
    const orders = loadOrders();
    const today = new Date();
    const weekAgo = new Date(today);
    weekAgo.setDate(today.getDate() - 7);
    
    const weeklyOrders = orders.filter(order => {
        const orderDate = new Date(order.timestamp);
        return orderDate >= weekAgo && orderDate <= today;
    });

    displayReport(weeklyOrders, 'Weekly Report - Last 7 Days');
}

// Generate monthly report
function generateMonthlyReport() {
    const orders = loadOrders();
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    
    const monthlyOrders = orders.filter(order => {
        const orderDate = new Date(order.timestamp);
        return orderDate.getMonth() === currentMonth && orderDate.getFullYear() === currentYear;
    });

    displayReport(monthlyOrders, 'Monthly Report - Current Month');
}

// Display report
function displayReport(orders, title) {
    const reportContent = document.getElementById('report-content');
    if (!reportContent) return;

    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = orders.length;
    const totalItems = orders.reduce((sum, order) => {
        return sum + order.items.reduce((itemSum, item) => itemSum + item.quantity, 0);
    }, 0);

    // Calculate item-wise sales
    const itemSales = {};
    orders.forEach(order => {
        order.items.forEach(item => {
            if (itemSales[item.name]) {
                itemSales[item.name].quantity += item.quantity;
                itemSales[item.name].revenue += item.price * item.quantity;
            } else {
                itemSales[item.name] = {
                    quantity: item.quantity,
                    revenue: item.price * item.quantity
                };
            }
        });
    });

    // Sort items by revenue
    const sortedItems = Object.entries(itemSales)
        .map(([name, data]) => ({ name, ...data }))
        .sort((a, b) => b.revenue - a.revenue);

    reportContent.innerHTML = `
        <h2 style="margin-bottom: 1.5rem; color: var(--dark-color);">${title}</h2>
        <div class="report-summary">
            <div class="report-card">
                <h3>Total Revenue</h3>
                <div class="value">${formatCurrency(totalRevenue)}</div>
            </div>
            <div class="report-card">
                <h3>Total Orders</h3>
                <div class="value">${totalOrders}</div>
            </div>
            <div class="report-card">
                <h3>Items Sold</h3>
                <div class="value">${totalItems}</div>
            </div>
            <div class="report-card">
                <h3>Average Order</h3>
                <div class="value">${formatCurrency(totalOrders > 0 ? totalRevenue / totalOrders : 0)}</div>
            </div>
        </div>
        <div style="margin-top: 2rem;">
            <h3 style="margin-bottom: 1rem; color: var(--dark-color);">Item-wise Sales</h3>
            <table class="report-table">
                <thead>
                    <tr>
                        <th>Item Name</th>
                        <th>Quantity Sold</th>
                        <th>Revenue</th>
                    </tr>
                </thead>
                <tbody>
                    ${sortedItems.length > 0 ? sortedItems.map(item => `
                        <tr>
                            <td>${item.name}</td>
                            <td>${item.quantity}</td>
                            <td>${formatCurrency(item.revenue)}</td>
                        </tr>
                    `).join('') : '<tr><td colspan="3" style="text-align: center; color: #999;">No sales data</td></tr>'}
                </tbody>
            </table>
        </div>
        ${orders.length > 0 ? `
        <div style="margin-top: 2rem;">
            <h3 style="margin-bottom: 1rem; color: var(--dark-color);">Recent Orders</h3>
            <table class="report-table">
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Date & Time</th>
                        <th>Items</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    ${orders.slice(-10).reverse().map(order => `
                        <tr>
                            <td>#${order.id}</td>
                            <td>${formatDate(order.timestamp)}</td>
                            <td>${order.items.map(i => `${i.name} (${i.quantity})`).join(', ')}</td>
                            <td>${formatCurrency(order.total)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
        ` : ''}
    `;
}

// Initialize reports
function initReports() {
    // Set default to daily report
    generateDailyReport();
}
