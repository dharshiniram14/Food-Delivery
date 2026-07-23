// Mock Data
const categories = [
    { id: 1, name: 'Biryani', icon: '🍲' },
    { id: 2, name: 'South Indian', icon: '🍛' },
    { id: 3, name: 'North Indian', icon: '🥘' },
    { id: 4, name: 'Pizza', icon: '🍕' },
    { id: 5, name: 'Burger', icon: '🍔' },
    { id: 6, name: 'Street Food', icon: '🥟' },
    { id: 7, name: 'Dessert', icon: '🍰' },
];

const restaurants = [
    {
        id: 1,
        name: 'Paradise Biryani',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
        tags: ['Biryani', 'North Indian'],
        rating: 4.9,
        deliveryTime: '30-40 min',
        deliveryFee: 40,
        featuredItem: { name: 'Hyderabadi Chicken Dum Biryani', price: 349 }
    },
    {
        id: 2,
        name: 'A2B Sweets & Restaurant',
        image: 'https://images.unsplash.com/photo-1610192773928-765eb774a381?auto=format&fit=crop&w=600&q=80',
        tags: ['South Indian', 'Healthy'],
        rating: 4.7,
        deliveryTime: '20-30 min',
        deliveryFee: 30,
        featuredItem: { name: 'Masala Dosa Combo', price: 199 }
    },
    {
        id: 3,
        name: 'Punjabi Dhaba',
        image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80',
        tags: ['North Indian', 'Curry'],
        rating: 4.6,
        deliveryTime: '35-45 min',
        deliveryFee: 50,
        featuredItem: { name: 'Butter Chicken & Naan', price: 449 }
    },
    {
        id: 4,
        name: 'Chaat Corner',
        image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=600&q=80',
        tags: ['Street Food', 'Snacks'],
        rating: 4.8,
        deliveryTime: '15-25 min',
        deliveryFee: 20,
        featuredItem: { name: 'Pani Puri Family Pack', price: 149 }
    },
    {
        id: 5,
        name: 'Burger Palace',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
        tags: ['Burger', 'Fast Food'],
        rating: 4.5,
        deliveryTime: '20-30 min',
        deliveryFee: 40,
        featuredItem: { name: 'Maharaja Mac Burger', price: 299 }
    },
    {
        id: 6,
        name: 'Napoli Pizza',
        image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=600&q=80',
        tags: ['Pizza', 'Italian'],
        rating: 4.6,
        deliveryTime: '30-40 min',
        deliveryFee: 50,
        featuredItem: { name: 'Paneer Tikka Pizza', price: 399 }
    },
    {
        id: 7,
        name: 'Sweet Tooth',
        image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=600&q=80',
        tags: ['Dessert', 'Bakery'],
        rating: 4.9,
        deliveryTime: '10-20 min',
        deliveryFee: 30,
        featuredItem: { name: 'Gulab Jamun (4 pcs)', price: 120 }
    },
    {
        id: 8,
        name: 'Green Bowl',
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
        tags: ['Healthy', 'Salads'],
        rating: 4.7,
        deliveryTime: '15-25 min',
        deliveryFee: 0,
        featuredItem: { name: 'Protein Power Bowl', price: 249 }
    }
];

// State
let cart = [];
let currentCategory = 'All';
let currentFilter = 'All';
let searchQuery = '';

// DOM Elements
const categoriesGrid = document.getElementById('categoriesGrid');
const restaurantsGrid = document.getElementById('restaurantsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartOverlay = document.getElementById('cartOverlay');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsContainer = document.getElementById('cartItems');
const cartBadge = document.getElementById('cartBadge');
const cartSubtotalEl = document.getElementById('cartSubtotal');
const cartDeliveryEl = document.getElementById('cartDelivery');
const cartTotalEl = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');

const searchInput = document.getElementById('searchInput');
const filterChips = document.querySelectorAll('.chip');
const profileBtn = document.getElementById('profileBtn');
const bellBtn = document.getElementById('bellBtn');

function refreshIcons() {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    } else {
        console.warn("Lucide icons failed to load. Ensure you have internet connection.");
    }
}

// Toast Notification System
window.showToast = function(message, iconName = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <div class="toast-icon"><i data-lucide="${iconName}"></i></div>
        <div>${message}</div>
    `;
    
    container.appendChild(toast);
    refreshIcons();
    
    // Animate in
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Animate out and remove
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};

// Render Categories
function renderCategories() {
    categoriesGrid.innerHTML = categories.map(cat => `
        <div class="category-card ${currentCategory === cat.name ? 'active' : ''}" onclick="setCategory('${cat.name}')">
            <div class="category-icon">${cat.icon}</div>
            <div class="category-name">${cat.name}</div>
        </div>
    `).join('');
}

window.setCategory = function(name) {
    if (currentCategory === name) {
        currentCategory = 'All'; // Toggle off
    } else {
        currentCategory = name;
    }
    renderCategories();
    renderRestaurants();
};

// Render Restaurants
function renderRestaurants() {
    let filtered = restaurants.filter(r => {
        // Search filter
        const matchSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            r.tags.join(' ').toLowerCase().includes(searchQuery.toLowerCase());
        
        // Category filter
        const matchCategory = currentCategory === 'All' ? true : r.tags.includes(currentCategory);
        
        return matchSearch && matchCategory;
    });

    // Chip filter
    if (currentFilter === 'Top Rated') {
        filtered = filtered.filter(r => r.rating >= 4.7);
    } else if (currentFilter === 'Fast Delivery') {
        filtered = filtered.filter(r => parseInt(r.deliveryTime) <= 30);
    }

    if (filtered.length === 0) {
        restaurantsGrid.innerHTML = '<div style="grid-column: 1/-1; text-align:center; padding: 40px; color: var(--text-muted);">No restaurants found matching your criteria. Try adjusting your filters or search!</div>';
        return;
    }

    restaurantsGrid.innerHTML = filtered.map(rest => `
        <div class="restaurant-card" onclick="showToast('Loading full menu for ${rest.name}...', 'utensils')">
            <div class="restaurant-img-wrap">
                <img src="${rest.image}" alt="${rest.name}" class="restaurant-img">
                <div class="delivery-time-badge">
                    <i data-lucide="clock" style="width:14px;height:14px;"></i>
                    ${rest.deliveryTime}
                </div>
            </div>
            <div class="restaurant-info">
                <div class="restaurant-header">
                    <h3 class="restaurant-title">${rest.name}</h3>
                    <div class="restaurant-rating">
                        <i data-lucide="star"></i>
                        ${rest.rating}
                    </div>
                </div>
                <div class="restaurant-tags">
                    ${rest.tags.join(' • ')}
                </div>
                <div class="restaurant-footer">
                    <div class="restaurant-fee">
                        <i data-lucide="bike" style="width:16px;height:16px;"></i>
                        ${rest.deliveryFee === 0 ? 'Free Delivery' : '₹' + rest.deliveryFee}
                    </div>
                    <button class="add-btn" onclick="event.stopPropagation(); addToCart(${rest.id});">
                        <i data-lucide="plus" style="width:20px;height:20px;"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    refreshIcons();
}

// Cart Logic
window.addToCart = function(restaurantId) {
    const restaurant = restaurants.find(r => r.id === restaurantId);
    if (!restaurant) return;

    const existingItem = cart.find(item => item.restaurantId === restaurantId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: Date.now(),
            restaurantId: restaurant.id,
            name: restaurant.featuredItem.name,
            price: restaurant.featuredItem.price,
            image: restaurant.image,
            quantity: 1
        });
    }
    
    updateCartUI();
    
    // Tiny animation on badge
    cartBadge.style.transform = 'scale(1.3)';
    setTimeout(() => cartBadge.style.transform = 'scale(1)', 200);
};

window.updateQuantity = function(cartItemId, delta) {
    const item = cart.find(i => i.id === cartItemId);
    if (!item) return;
    
    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== cartItemId);
    }
    
    updateCartUI();
};

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Your cart is empty. Add some delicious food!</div>';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">₹${item.price}</div>
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">
                            <i data-lucide="minus" style="width:14px;height:14px;"></i>
                        </button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">
                            <i data-lucide="plus" style="width:14px;height:14px;"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
        refreshIcons();
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const delivery = cart.length > 0 ? 40 : 0; // Flat ₹40 delivery fee mock
    const total = subtotal + delivery;
    
    cartSubtotalEl.textContent = '₹' + subtotal;
    cartDeliveryEl.textContent = '₹' + delivery;
    cartTotalEl.textContent = '₹' + total;
}

// Interactivity Listeners
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderRestaurants();
    });
}

filterChips.forEach(chip => {
    chip.addEventListener('click', (e) => {
        filterChips.forEach(c => c.classList.remove('active'));
        e.target.classList.add('active');
        currentFilter = e.target.textContent;
        renderRestaurants();
    });
});

if (bellBtn) {
    bellBtn.addEventListener('click', () => {
        showToast('You have no new notifications.', 'bell');
    });
}

if (profileBtn) {
    profileBtn.addEventListener('click', () => {
        showToast('User profile settings coming soon!', 'user');
    });
}

cartBtn.addEventListener('click', () => {
    cartOverlay.classList.add('active');
});

closeCartBtn.addEventListener('click', () => {
    cartOverlay.classList.remove('active');
});

cartOverlay.addEventListener('click', (e) => {
    if (e.target === cartOverlay) {
        cartOverlay.classList.remove('active');
    }
});

window.openTrackingModal = function() {
    document.getElementById('trackingModal').classList.add('active');
    refreshIcons();
};

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        showToast('Your cart is empty! Add some delicious food first.', 'shopping-bag');
        return;
    }
    cart = [];
    updateCartUI();
    cartOverlay.classList.remove('active');
    openTrackingModal();
});

// Init
refreshIcons();
renderCategories();
renderRestaurants();
