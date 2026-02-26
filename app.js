// Main Application Logic

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Initialize navigation
    setupNavigation();
    
    // Initialize menu form
    setupMenuForm();
    
    // Initialize cart buttons
    setupCartButtons();
    
    // Initialize report tabs
    setupReportTabs();
    
    // Initialize modals
    setupModals();
    
    // Setup image upload
    setupImageUpload();
    
    // Load initial data
    loadMenus();
    displayMenus();
    displayManageMenus();
    loadCart();
    initReports();
}

// Setup navigation
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.getAttribute('data-section');
            switchSection(section);
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

// Switch section
function switchSection(sectionName) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(`${sectionName}-section`);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Load section-specific data
    if (sectionName === 'reports') {
        generateDailyReport();
    } else if (sectionName === 'manage') {
        displayManageMenus();
    } else if (sectionName === 'orders') {
        displayRecentOrders();
    }
}

// Setup menu form
function setupMenuForm() {
    const menuForm = document.getElementById('menu-form');
    const cancelBtn = document.getElementById('cancel-btn');
    
    if (menuForm) {
        menuForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const menuData = {
                name: document.getElementById('menu-name').value.trim(),
                price: document.getElementById('menu-price').value,
                imageUrl: document.getElementById('menu-image').value.trim(),
                imageBase64: document.getElementById('menu-image').dataset.base64 || '',
                category: document.getElementById('menu-category').value
            };
            
            const menuId = document.getElementById('menu-id').value;
            
            if (menuId) {
                // Update existing menu
                updateMenu(parseInt(menuId), menuData);
            } else {
                // Add new menu
                addMenu(menuData);
            }
            
            menuForm.reset();
            document.getElementById('image-preview').innerHTML = '';
            document.getElementById('menu-image').dataset.base64 = '';
            resetForm();
        });
    }
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            resetForm();
            document.getElementById('image-preview').innerHTML = '';
            document.getElementById('menu-image').dataset.base64 = '';
        });
    }
}

// Setup image upload
function setupImageUpload() {
    const uploadBtn = document.getElementById('upload-image-btn');
    const fileInput = document.getElementById('menu-image-file');
    const imagePreview = document.getElementById('image-preview');
    
    if (uploadBtn && fileInput) {
        uploadBtn.addEventListener('click', () => {
            fileInput.click();
        });
    }
    
    if (fileInput) {
        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file && file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    const base64 = event.target.result;
                    document.getElementById('menu-image').dataset.base64 = base64;
                    
                    // Show preview
                    if (imagePreview) {
                        imagePreview.innerHTML = `
                            <img src="${base64}" alt="Preview" style="max-width: 200px; max-height: 200px; border-radius: 8px; margin-top: 0.5rem;">
                        `;
                    }
                };
                reader.readAsDataURL(file);
            } else {
                alert('Please select a valid image file!');
            }
        });
    }
}

// Setup cart buttons
function setupCartButtons() {
    const clearCartBtn = document.getElementById('clear-cart-btn');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', clearCart);
    }
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkout);
    }
}

// Setup report tabs
function setupReportTabs() {
    const reportTabs = document.querySelectorAll('.report-tab');
    reportTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update active tab
            reportTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Generate corresponding report
            const reportType = tab.getAttribute('data-report');
            switch(reportType) {
                case 'daily':
                    generateDailyReport();
                    break;
                case 'weekly':
                    generateWeeklyReport();
                    break;
                case 'monthly':
                    generateMonthlyReport();
                    break;
            }
        });
    });
}

// Setup modals
function setupModals() {
    const qrModal = document.getElementById('qr-modal');
    const closeModal = document.querySelector('.close-modal');
    const printBillBtn = document.getElementById('print-bill-btn');
    
    if (closeModal) {
        closeModal.addEventListener('click', closeQRModal);
    }
    
    if (qrModal) {
        qrModal.addEventListener('click', (e) => {
            if (e.target === qrModal) {
                closeQRModal();
            }
        });
    }
    
    if (printBillBtn) {
        printBillBtn.addEventListener('click', () => {
            printBill();
        });
    }
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
