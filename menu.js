// Menu Management Functions

let menus = [];
let editingMenuId = null;

// Default menu items
const defaultMenus = [
    { id: 1, name: 'Idly', price: 30, imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400', category: 'breakfast' },
    { id: 2, name: 'Dhosa', price: 50, imageUrl: 'https://images.unsplash.com/photo-1612929633736-8fe44a7ec841?w=400', category: 'breakfast' },
    { id: 3, name: 'Poori', price: 40, imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400', category: 'breakfast' },
    { id: 4, name: 'Pongal', price: 45, imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400', category: 'breakfast' },
    { id: 5, name: 'Vada', price: 25, imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400', category: 'snacks' },
    { id: 6, name: 'Tea', price: 15, imageUrl: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400', category: 'beverages' },
    { id: 7, name: 'Coffee', price: 20, imageUrl: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400', category: 'beverages' },
    { id: 8, name: 'Snacks', price: 35, imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400', category: 'snacks' }
];

// Load menus from LocalStorage
function loadMenus() {
    const storedMenus = localStorage.getItem('restaurant_menus');
    if (storedMenus) {
        menus = JSON.parse(storedMenus);
    } else {
        menus = [...defaultMenus];
        saveMenus();
    }
    return menus;
}

// Save menus to LocalStorage
function saveMenus() {
    localStorage.setItem('restaurant_menus', JSON.stringify(menus));
}

// Display menus in grid
function displayMenus() {
    const menuGrid = document.getElementById('menu-grid');
    if (!menuGrid) return;

    menuGrid.innerHTML = '';

    // Get current cart to show item counts
    const storedCart = localStorage.getItem('restaurant_cart');
    const currentCart = storedCart ? JSON.parse(storedCart) : [];

    menus.forEach(menu => {
        // Find item in cart to get quantity
        const cartItem = currentCart.find(item => item.id === menu.id);
        const itemCount = cartItem ? cartItem.quantity : 0;

        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.innerHTML = `
            <div class="menu-item-category">${menu.category}</div>
            <img src="${menu.imageBase64 || menu.imageUrl || 'https://via.placeholder.com/400x200?text=' + menu.name}" 
                 alt="${menu.name}" 
                 class="menu-item-image"
                 onerror="this.src='https://via.placeholder.com/400x200?text=${menu.name}'">
            <div class="menu-item-info">
                <div class="menu-item-name">${menu.name}</div>
                <div class="menu-item-price">${formatCurrency(menu.price)}</div>
                <div class="menu-item-controls">
                    ${itemCount > 0 ? `
                        <button class="menu-control-btn menu-control-remove" onclick="event.stopPropagation(); removeMenuItemFromCart(${menu.id})" title="Remove">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="menu-item-quantity">${itemCount}</span>
                        <button class="menu-control-btn menu-control-add" onclick="event.stopPropagation(); addMenuItemToCart(${menu.id})" title="Add">
                            <i class="fas fa-plus"></i>
                        </button>
                    ` : `
                        <button class="menu-control-btn menu-control-add-full" onclick="event.stopPropagation(); addMenuItemToCart(${menu.id})" title="Add to Cart">
                            <i class="fas fa-plus"></i> Add
                        </button>
                    `}
                </div>
            </div>
        `;
        // Only add click listener if no controls are present (for backward compatibility)
        if (itemCount === 0) {
            menuItem.addEventListener('click', (e) => {
                // Don't trigger if clicking on controls
                if (!e.target.closest('.menu-item-controls')) {
                    addToCart(menu);
                }
            });
        }
        menuGrid.appendChild(menuItem);
    });
}

// Add menu item to cart (called from menu page)
function addMenuItemToCart(menuId) {
    const menu = menus.find(m => m.id === menuId);
    if (menu) {
        addToCart(menu);
    }
}

// Remove menu item from cart (called from menu page)
function removeMenuItemFromCart(menuId) {
    const storedCart = localStorage.getItem('restaurant_cart');
    const currentCart = storedCart ? JSON.parse(storedCart) : [];
    const cartItem = currentCart.find(item => item.id === menuId);
    
    if (cartItem) {
        if (cartItem.quantity > 1) {
            // Decrease quantity
            decreaseQuantity(menuId);
        } else {
            // Remove completely
            removeFromCart(menuId);
        }
    }
}

// Display menus in management section
function displayManageMenus() {
    const menuList = document.getElementById('menu-list');
    if (!menuList) return;

    menuList.innerHTML = '';

    menus.forEach(menu => {
        const menuItem = document.createElement('div');
        menuItem.className = 'manage-menu-item';
        menuItem.innerHTML = `
            <div class="manage-menu-item-info">
                <div class="manage-menu-item-name">${menu.name}</div>
                <div class="manage-menu-item-details">
                    ${formatCurrency(menu.price)} • ${menu.category}
                </div>
            </div>
            <div class="manage-menu-item-actions">
                <button class="btn-edit" onclick="editMenu(${menu.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn-delete" onclick="deleteMenu(${menu.id})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        `;
        menuList.appendChild(menuItem);
    });
}

// Add new menu item
function addMenu(menuData) {
    const newId = menus.length > 0 ? Math.max(...menus.map(m => m.id)) + 1 : 1;
    const newMenu = {
        id: newId,
        name: menuData.name,
        price: parseFloat(menuData.price),
        imageUrl: menuData.imageUrl || '',
        imageBase64: menuData.imageBase64 || '',
        category: menuData.category || 'breakfast'
    };
    menus.push(newMenu);
    saveMenus();
    displayMenus();
    displayManageMenus();
}

// Edit menu item
function editMenu(id) {
    const menu = menus.find(m => m.id === id);
    if (!menu) return;

    editingMenuId = id;
    document.getElementById('menu-id').value = id;
    document.getElementById('menu-name').value = menu.name;
    document.getElementById('menu-price').value = menu.price;
    document.getElementById('menu-image').value = menu.imageUrl || '';
    document.getElementById('menu-image').dataset.base64 = menu.imageBase64 || '';
    document.getElementById('menu-category').value = menu.category;
    
    // Show image preview if exists
    const imagePreview = document.getElementById('image-preview');
    if (imagePreview) {
        const imageSrc = menu.imageBase64 || menu.imageUrl || '';
        if (imageSrc) {
            imagePreview.innerHTML = `
                <img src="${imageSrc}" alt="Preview" style="max-width: 200px; max-height: 200px; border-radius: 8px; margin-top: 0.5rem;">
            `;
        } else {
            imagePreview.innerHTML = '';
        }
    }
    
    document.getElementById('form-title').textContent = 'Edit Menu Item';
    document.getElementById('submit-btn').textContent = 'Update Item';
    document.getElementById('cancel-btn').style.display = 'block';
    
    // Scroll to form
    document.getElementById('menu-form').scrollIntoView({ behavior: 'smooth' });
}

// Update menu item
function updateMenu(id, menuData) {
    const index = menus.findIndex(m => m.id === id);
    if (index === -1) return;

    // Preserve existing imageBase64 if not provided
    const existingMenu = menus[index];
    menus[index] = {
        id: id,
        name: menuData.name,
        price: parseFloat(menuData.price),
        imageUrl: menuData.imageUrl || '',
        imageBase64: menuData.imageBase64 !== undefined ? menuData.imageBase64 : existingMenu.imageBase64 || '',
        category: menuData.category || 'breakfast'
    };
    saveMenus();
    displayMenus();
    displayManageMenus();
    resetForm();
}

// Delete menu item
function deleteMenu(id) {
    if (confirm('Are you sure you want to delete this menu item?')) {
        menus = menus.filter(m => m.id !== id);
        saveMenus();
        displayMenus();
        displayManageMenus();
    }
}

// Reset form
function resetForm() {
    editingMenuId = null;
    document.getElementById('menu-form').reset();
    document.getElementById('menu-id').value = '';
    document.getElementById('form-title').textContent = 'Add New Menu Item';
    document.getElementById('submit-btn').textContent = 'Add Item';
    document.getElementById('cancel-btn').style.display = 'none';
}

// Get menu by ID
function getMenuById(id) {
    return menus.find(m => m.id === id);
}

// Initialize menus
loadMenus();
