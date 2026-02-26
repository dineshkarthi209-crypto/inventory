// Utility Functions

// Format currency
function formatCurrency(amount) {
    return `₹${parseFloat(amount).toFixed(2)}`;
}

// Format date
function formatDate(date) {
    const d = new Date(date);
    return d.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Format date for comparison (YYYY-MM-DD)
function formatDateForComparison(date) {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// Generate QR Code
function generateQRCode(text, containerId) {
    const container = document.getElementById(containerId);
    if (container) {
        container.innerHTML = '';
        new QRCode(container, {
            text: text,
            width: 256,
            height: 256,
            colorDark: '#000000',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.H
        });
    }
}

// Print Bill
function printBill() {
    const printBillElement = document.getElementById('print-bill');
    if (!printBillElement) return;
    
    // Show the print bill element
    printBillElement.style.display = 'block';
    
    // Create a new window for printing
    const printWindow = window.open('', '_blank');
    const printContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Restaurant Bill</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    max-width: 600px;
                    margin: 0 auto;
                    padding: 20px;
                }
                .bill-header {
                    text-align: center;
                    margin-bottom: 20px;
                    border-bottom: 2px solid #333;
                    padding-bottom: 10px;
                }
                .bill-header h2 {
                    color: #ff6b6b;
                    margin: 0;
                }
                .print-bill-item {
                    display: flex;
                    justify-content: space-between;
                    padding: 8px 0;
                    border-bottom: 1px solid #eee;
                }
                .bill-footer {
                    border-top: 2px solid #ff6b6b;
                    padding-top: 10px;
                    margin-top: 20px;
                }
                .bill-total p {
                    display: flex;
                    justify-content: space-between;
                    margin: 5px 0;
                }
                .total-amount {
                    font-size: 1.5rem;
                    font-weight: bold;
                    color: #ff6b6b;
                    margin-top: 10px;
                    padding-top: 10px;
                    border-top: 2px solid #eee;
                }
                .thank-you {
                    text-align: center;
                    margin-top: 20px;
                    color: #666;
                    font-style: italic;
                }
            </style>
        </head>
        <body>
            ${printBillElement.innerHTML}
        </body>
        </html>
    `;
    
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.focus();
    
    // Wait for content to load, then print
    setTimeout(() => {
        printWindow.print();
        printWindow.close();
    }, 250);
    
    // Hide the print bill element
    printBillElement.style.display = 'none';
}

// Get restaurant settings
function getRestaurantSettings() {
    const settings = localStorage.getItem('restaurant_settings');
    if (settings) {
        return JSON.parse(settings);
    }
    // Default settings
    return {
        name: 'Restaurant',
        upiId: 'restaurant@paytm',
        phone: '+91 1234567890',
        address: '123 Restaurant Street, City'
    };
}

// Save restaurant settings
function saveRestaurantSettings(settings) {
    localStorage.setItem('restaurant_settings', JSON.stringify(settings));
}

// Generate payment QR text
function generatePaymentQRText() {
    const settings = getRestaurantSettings();
    return `UPI: ${settings.upiId}\nPhone: ${settings.phone}\nRestaurant: ${settings.name}`;
}
