// Currency formatting
function formatINR(value) {
    return '₹' + value.toLocaleString('en-IN');
}

// Product Data
const products = [
    {
        id: 1,
        name: "iPhone 15 Pro (128GB)",
        price: 119900,
        image: "https://images.unsplash.com/photo-1691049339452-5d3f348b1b2e?w=300&h=300&fit=crop",
        category: "electronics",
        rating: 4.8
    },
    {
        id: 2,
        name: "Samsung Galaxy S24 (256GB)",
        price: 79900,
        image: "https://images.unsplash.com/photo-1684328884169-800590c44ce9?w=300&h=300&fit=crop",
        category: "electronics",
        rating: 4.7
    },
    {
        id: 3,
        name: "MacBook Air M3 (8GB/256GB)",
        price: 114900,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=300&fit=crop",
        category: "electronics",
        rating: 4.9
    },
    {
        id: 13,
        name: "Sony WH-1000XM5 Headphones",
        price: 29900,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop",
        category: "electronics",
        rating: 4.9
    },
    {
        id: 14,
        name: "iPad Pro 12.9 M2 (256GB)",
        price: 106900,
        image: "https://images.unsplash.com/photo-1567581935881-1e46e69a3f07?w=300&h=300&fit=crop",
        category: "electronics",
        rating: 4.8
    },
    {
        id: 4,
        name: "Nike Air Max 90",
        price: 8990,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop",
        category: "fashion",
        rating: 4.5
    },
    {
        id: 5,
        name: "Adidas Ultraboost Light",
        price: 12990,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&h=300&fit=crop",
        category: "fashion",
        rating: 4.6
    },
    {
        id: 6,
        name: "Levi's 501 Original Fit Jeans",
        price: 3990,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=300&fit=crop",
        category: "fashion",
        rating: 4.4
    },
    {
        id: 15,
        name: "Summer Dress",
        price: 69,
        image: "https://images.unsplash.com/photo-1574676307627-b783ec881c2b?w=300&h=300&fit=crop",
        category: "fashion",
        rating: 4.7
    },
    {
        id: 16,
        name: "Rolex Submariner Watch",
        price: 9500,
        image: "https://images.unsplash.com/photo-1541781774459-bb2af79d824b?w=300&h=300&fit=crop",
        category: "fashion",
        rating: 4.9
    },
    {
        id: 7,
        name: "Sofa Set",
        price: 599,
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop",
        category: "home",
        rating: 4.7
    },
    {
        id: 8,
        name: "Coffee Table",
        price: 199,
        image: "https://images.unsplash.com/photo-1573228089932-f9d30f0eaeaf?w=300&h=300&fit=crop",
        category: "home",
        rating: 4.6
    },
    {
        id: 9,
        name: "Bed Sheets",
        price: 49,
        image: "https://images.unsplash.com/photo-1558618047-3c8c76bd8d41?w=300&h=300&fit=crop",
        category: "home",
        rating: 4.8
    },
    {
        id: 17,
        name: "Floor Lamp",
        price: 89,
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop",
        category: "home",
        rating: 4.6
    },
    {
        id: 18,
        name: "Persian Rug",
        price: 299,
        image: "https://images.unsplash.com/photo-1588880329464-204ac12d6f96?w=300&h=300&fit=crop",
        category: "home",
        rating: 4.8
    },
    {
        id: 10,
        name: "Python Crash Course",
        price: 29,
        image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=300&h=300&fit=crop",
        category: "books",
        rating: 4.9
    },
    {
        id: 11,
        name: "JavaScript: The Definitive Guide",
        price: 39,
        image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=300&fit=crop",
        category: "books",
        rating: 4.7
    },
    {
        id: 12,
        name: "React Cookbook",
        price: 45,
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=300&fit=crop",
        category: "books",
        rating: 4.8
    },
    {
        id: 19,
        name: "The Great Gatsby",
        price: 15,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=300&fit=crop",
        category: "books",
        rating: 4.4
    },
    {
        id: 20,
        name: "Clean Code",
        price: 35,
        image: "https://images.unsplash.com/photo-1670889872787-7959a2015365?w=300&h=300&fit=crop",
        category: "books",
        rating: 4.9
    },
    {
        id: 21,
        name: "Yonex Badminton Racket",
        price: 89,
        image: "https://images.unsplash.com/photo-1579952363873-27d3bfad9c2d?w=300&h=300&fit=crop",
        category: "sports",
        rating: 4.7
    },
    {
        id: 22,
        name: "Gym Dumbbell Set",
        price: 149,
        image: "https://images.unsplash.com/photo-1574066294052-a651ac89267e?w=300&h=300&fit=crop",
        category: "sports",
        rating: 4.8
    },
    {
        id: 23,
        name: "L'Oréal Lipstick Set",
        price: 25,
        image: "https://images.unsplash.com/photo-1625772313939-2bbe24b2fc96?w=300&h=300&fit=crop",
        category: "beauty",
        rating: 4.6
    },
    {
        id: 24,
        name: "Skincare Cream",
        price: 45,
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop",
        category: "beauty",
        rating: 4.8
    },
    {
        id: 25,
        name: "Google Pixel 8",
        price: 699,
        image: "https://images.unsplash.com/photo-1708555748192-8173ea3db0cd?w=300&h=300&fit=crop",
        category: "electronics",
        rating: 4.6
    },
    {
        id: 26,
        name: "Dell XPS 13",
        price: 1099,
        image: "https://images.unsplash.com/photo-1587825140708-0b5e4e51f0a4?w=300&h=300&fit=crop",
        category: "electronics",
        rating: 4.7
    },
    {
        id: 27,
        name: "Sony 55\" 4K OLED TV",
        price: 1399,
        image: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=300&h=300&fit=crop",
        category: "electronics",
        rating: 4.8
    },
    {
        id: 28,
        name: "Gardening Tool Set",
        price: 59,
        image: "https://images.unsplash.com/photo-1582721990660-4af8d5566ec8?w=300&h=300&fit=crop",
        category: "home",
        rating: 4.7
    },
    {
        id: 29,
        name: "Smart LED Desk Lamp",
        price: 39,
        image: "https://images.unsplash.com/photo-1518665755804-d4f625af1b71?w=300&h=300&fit=crop",
        category: "home",
        rating: 4.5
    },
    {
        id: 30,
        name: "Camping Hammock",
        price: 49,
        image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=300&h=300&fit=crop",
        category: "sports",
        rating: 4.6
    },
    {
        id: 31,
        name: "Yoga Mat",
        price: 35,
        image: "https://images.unsplash.com/photo-1584452961476-1a6a7e48e0a4?w=300&h=300&fit=crop",
        category: "sports",
        rating: 4.6
    },
    {
        id: 32,
        name: "Amazon Kindle",
        price: 89,
        image: "https://images.unsplash.com/photo-1555529669-08fb934829b9?w=300&h=300&fit=crop",
        category: "books",
        rating: 4.8
    },
    {
        id: 33,
        name: "Bluetooth Speaker",
        price: 59,
        image: "https://images.unsplash.com/photo-1581363318794-b7f4b327f1a7?w=300&h=300&fit=crop",
        category: "electronics",
        rating: 4.6
    },
    {
        id: 34,
        name: "Men's Carpet Coat",
        price: 149,
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=300&h=300&fit=crop",
        category: "fashion",
        rating: 4.5
    },
    {
        id: 35,
        name: "Organic Face Serum",
        price: 59,
        image: "https://images.unsplash.com/photo-1598373232573-7def57d3e83c?w=300&h=300&fit=crop",
        category: "beauty",
        rating: 4.9
    },
    {
        id: 36,
        name: "Melody Chocolate",
        price: 100,  // ₹1 in cents
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=300&fit=crop",
        category: "grocery",
        rating: 4.5
    }
];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const cartCount = document.getElementById('cartCount');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartIcon = document.querySelector('.cart-icon');
const sortSelect = document.getElementById('sortSelect');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const closeMobileMenu = document.getElementById('closeMobileMenu');
const loginIcon = document.getElementById('loginIcon');
const loginModal = document.getElementById('loginModal');
const closeLogin = document.getElementById('closeLogin');
const loginForm = document.getElementById('loginFormElement');
const loginMessage = document.getElementById('loginMessage');
const sellerModal = document.getElementById('sellerModal');
const closeSeller = document.getElementById('closeSeller');
const sellerForm = document.getElementById('sellerForm');
const sellerMessage = document.getElementById('sellerMessage');
const sellerIcon = document.getElementById('sellerIcon');
const loginSellerIcon = document.getElementById('loginSellerIcon');
const categoryCards = document.querySelectorAll('.category-card');
const mobileCategoryItems = document.querySelectorAll('.mobile-menu li');
const heroSlider = document.getElementById('heroSlider');
const dots = document.querySelectorAll('.dot');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const clearCartBtn = document.getElementById('clearCart');

// Cart Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Top status notification (global, used by multiple flows)
const topStatus = document.createElement('div');
topStatus.id = 'topStatus';
topStatus.style.cssText = 'position:fixed;top:90px;left:50%;transform:translateX(-50%);padding:8px 14px;background:#292929;color:#fff;border-radius:6px;opacity:0;pointer-events:none;transition:0.25s ease;z-index:9999;';
document.body.appendChild(topStatus);

function showTopStatus(message) {
    topStatus.textContent = message;
    topStatus.style.opacity = '1';
    clearTimeout(window.__topStatusTimeout);
    window.__topStatusTimeout = setTimeout(() => {
        topStatus.style.opacity = '0';
    }, 1700);
}

// Success handling from payment
function handlePaymentSuccess() {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('success') === '1') {
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartUI();
        showTopStatus('Payment successful! Cart cleared.');
        window.history.replaceState({}, document.title, window.location.pathname);
    }
}

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    handlePaymentSuccess();
    renderProducts(products);
    updateCartUI();
    setupEventListeners();
    startHeroSlider();
});

// Render Products
function renderProducts(productList) {
    productsGrid.innerHTML = '';
    
    productList.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';

        const ribbon = (product.id % 5 === 0 || product.category === 'electronics' || product.category === 'fashion') ? '<div class="deal-ribbon">Deal of the Day</div>' : '';
        const productImage = product.image || 'https://images.unsplash.com/photo-1513785077084-84f62dd3f462?w=300&h=300&fit=crop';

        productCard.innerHTML = `${ribbon}
            <div class="product-image">
                <img src="${productImage}" alt="${product.name}" loading="lazy" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1513785077084-84f62dd3f462?w=300&h=300&fit=crop';">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">${formatINR(product.price)}</div>
                <div class="product-rating">
                    ${'&star;'.repeat(Math.floor(product.rating))} 
                    <span>(${product.rating})</span>
                </div>
                <button class="add-to-cart" data-id="${product.id}">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
    
    // Add event listeners to new buttons
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', addToCart);
    });
}

// Add to Cart
function addToCart(e) {
    const productId = parseInt(e.target.closest('.add-to-cart').dataset.id);
    const product = products.find(p => p.id === productId);
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    
    // Visual feedback
    e.target.innerHTML = '<i class="fas fa-check"></i> Added!';
    setTimeout(() => {
        e.target.innerHTML = '<i class="fas fa-cart-plus"></i> Add to Cart';
    }, 1500);
}

// Update Cart UI
function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    if (totalItems > 0) {
        cartIcon.style.color = 'var(--primary-color)';
    } else {
        cartIcon.style.color = '';
    }
}

// Render Cart Modal
function renderCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
                <button class="cta-btn" onclick="document.getElementById('cartModal').classList.remove('active')">
                    Start Shopping
                </button>
            </div>
        `;
        cartTotal.textContent = '0';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${formatINR(item.price)}</p>
            </div>
            <div class="quantity-controls">
                <button onclick="changeQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">
                Remove
            </button>
        </div>
    `).join('');
    
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = formatINR(total);
}

// Change Quantity
function changeQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartUI();
            renderCart();
        }
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    renderCart();
}

// Clear Cart
clearCartBtn.addEventListener('click', () => {
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    renderCart();
});

// Search and Filter
function filterProducts() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = (document.querySelector('.category-card.active')?.dataset.category || 
                            document.querySelector('.mobile-menu li.active')?.dataset.category || 'all');
    
    let filtered = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) &&
        (selectedCategory === 'all' || product.category === selectedCategory)
    );
    
    // Sort
    const sortValue = sortSelect.value;
    filtered.sort((a, b) => {
        if (sortValue === 'price-low') return a.price - b.price;
        if (sortValue === 'price-high') return b.price - a.price;
        if (sortValue === 'name') return a.name.localeCompare(b.name);
        return 0;
    });
    
    renderProducts(filtered);
}

// Login Functions
let isLoginMode = true;

const DEMO_EMAIL = 'user@example.com';
const DEMO_PASSWORD = 'password123';

function getStoredUsers() {
    const stored = JSON.parse(localStorage.getItem('users')) || {};
    if (!stored[DEMO_EMAIL]) {
        stored[DEMO_EMAIL] = DEMO_PASSWORD;
    }
    return stored;
}

function setStoredUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

function saveUserSession(email) {
    localStorage.setItem('user', JSON.stringify({ email, loggedIn: true }));
    updateLoginUI(email);
}

function showLoginForm() {
    const emailInput = document.getElementById('loginEmail');
    const passwordInput = document.getElementById('loginPassword');
    const toggleBtn = document.getElementById('toggleSignup');
    const submitBtn = loginForm.querySelector('button[type="submit"]');
    
    emailInput.value = '';
    passwordInput.value = '';
    loginMessage.textContent = '';
    loginMessage.className = '';
    
    if (isLoginMode) {
        toggleBtn.textContent = 'Create Account';
        submitBtn.textContent = 'Login';
        loginForm.querySelector('.form-group:nth-child(2)').style.display = 'block'; // password
    } else {
        toggleBtn.textContent = 'Back to Login';
        submitBtn.textContent = 'Sign Up';
        loginForm.querySelector('.form-group:nth-child(2)').style.display = 'block'; // password
    }
}

function toggleLoginSignup() {
    isLoginMode = !isLoginMode;
    showLoginForm();
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;
    
    if (!email || !password) {
        showMessage('Please fill all fields', 'error');
        return;
    }

    const users = getStoredUsers();

    if (isLoginMode) {
        // Login
        if (users[email] && users[email] === password) {
            saveUserSession(email);
            showMessage(`Welcome back, ${email}!`, 'success');
            setTimeout(() => {
                loginModal.classList.remove('active');
            }, 1000);
        } else {
            showMessage('Invalid credentials. Create account or login with user@example.com / password123', 'error');
        }
    } else {
        // Signup
        if (users[email]) {
            showMessage('Email already exists. Use a different email or login.', 'error');
            return;
        }

        users[email] = password;
        setStoredUsers(users);
        saveUserSession(email);
        showMessage(`Account created for ${email}!`, 'success');
        setTimeout(() => {
            loginModal.classList.remove('active');
        }, 1000);
    }
}

function showMessage(msg, type) {
    loginMessage.textContent = msg;
    loginMessage.className = type;
}

function updateLoginUI(userEmail) {
    if (userEmail) {
        loginIcon.innerHTML = '<i class="fas fa-user-check"></i>';
        loginIcon.parentElement.querySelector('span').textContent = `Logged in as ${userEmail}`;
        loginIcon.style.color = 'var(--primary-color)';
        loginSellerIcon.style.display = 'flex';
        checkSellerStatus(userEmail);
    } else {
        loginIcon.innerHTML = '<i class="fas fa-user"></i>';
        loginIcon.parentElement.querySelector('span').textContent = 'Login';
        loginIcon.style.color = '';
        sellerIcon.style.display = 'none';
    }
}

function handleSellerOnboarding(e) {
    e.preventDefault();

    const sellerName = document.getElementById('sellerName').value.trim();
    const sellerEmailValue = document.getElementById('sellerEmail').value.trim();
    const storeName = document.getElementById('storeName').value.trim();
    const productCategory = document.getElementById('productCategory').value;

    if (!sellerName || !sellerEmailValue || !storeName || !productCategory) {
        sellerMessage.textContent = 'Please complete all fields to get started.';
        sellerMessage.style.color = '#c0392b';
        return;
    }

    sellerMessage.style.color = '#217335';
    sellerMessage.textContent = `Thanks ${sellerName}! Your seller request is submitted. We will contact ${sellerEmailValue} within 24 hours.`;

    // Simulate a step-by-step status update.
    setTimeout(() => {
        sellerMessage.textContent = 'Reviewing your submission...';
    }, 1200);

    setTimeout(() => {
        sellerMessage.textContent = 'Account verification complete. Please upload your first product.';
        sellerForm.querySelector('button[type="submit"]').textContent = 'Proceed to Dashboard';
    }, 2800);

    setTimeout(() => {
        sellerModal.classList.remove('active');
        showTopStatus('Seller onboarding started successfully! Check your email for next steps.');
        sellerForm.reset();
        sellerMessage.textContent = '';
        sellerForm.querySelector('button[type="submit"]').textContent = 'Submit Request';
    }, 4200);
}

function logout() {
    localStorage.removeItem('user');
    updateLoginUI();
} 


// Check login status on load
if (localStorage.getItem('user')) {
    const user = JSON.parse(localStorage.getItem('user'));
    updateLoginUI(user.email);
}

// Seller status check (local mock)
function checkSellerStatus(email) {
    const userId = localStorage.getItem('sellerUserId') || 'none';
    const sellerData = JSON.parse(localStorage.getItem(`seller_${userId}`)) || {status: 'none'};
    
    const status = sellerData.status;
    
    if (status === 'approved') {
        sellerIcon.innerHTML = '<i class="fas fa-store"></i><span>Seller Dashboard</span>';
        sellerIcon.style.display = 'flex';
        sellerIcon.onclick = () => window.location.href = 'seller-dashboard.html';
        localStorage.setItem('sellerStatus', 'approved');
        
        // Load seller products into main products array
        const sellerProducts = JSON.parse(localStorage.getItem('sellerProducts')) || [];
        const approvedProducts = sellerProducts.filter(p => p.status === 'live');
        products.push(...approvedProducts);
        renderProducts(products);
        
    } else if (status === 'pending') {
        sellerIcon.innerHTML = '<i class="fas fa-clock"></i><span>Pending Review</span>';
        sellerIcon.style.display = 'flex';
        localStorage.setItem('sellerStatus', 'pending');
    } else if (status === 'rejected') {
        sellerIcon.innerHTML = '<i class="fas fa-times-circle"></i><span>Request Denied</span>';
        sellerIcon.style.display = 'flex';
        localStorage.setItem('sellerStatus', 'rejected');
    } else {
        sellerIcon.style.display = 'none';
        localStorage.setItem('sellerStatus', 'none');
    }
}

// Seller request submit (local mock)
function handleSellerOnboarding(e) {
    e.preventDefault();

    const formData = {
        userEmail: document.getElementById('sellerEmail').value.trim(),
        sellerName: document.getElementById('sellerName').value.trim(),
        storeName: document.getElementById('storeName').value.trim(),
        productCategory: document.getElementById('productCategory').value
    };

    if (!formData.userEmail || !formData.sellerName || !formData.storeName || !formData.productCategory) {
        sellerMessage.textContent = 'Please complete all fields.';
        sellerMessage.style.color = '#c0392b';
        return;
    }

    const userId = `seller_${Date.now()}`;
    localStorage.setItem('sellerUserId', userId);
    
    // Simulate review: 50% approved, 30% pending, 20% rejected
    const rand = Math.random();
    let status;
    if (rand < 0.5) status = 'approved';
    else if (rand < 0.8) status = 'pending';
    else status = 'rejected';
    
    const sellerData = {
        status,
        userId,
        userEmail: formData.userEmail,
        requestDate: new Date().toISOString(),
        requestId: `REQ-${Date.now()}`
    };
    
    localStorage.setItem(`seller_${userId}`, JSON.stringify(sellerData));
    localStorage.setItem('sellerStatus', status);
    
    sellerMessage.textContent = `Seller request submitted successfully. Status: ${status.charAt(0).toUpperCase() + status.slice(1)}`;
    sellerMessage.style.color = '#217335';
    showTopStatus(`Seller request: ${status}`);
    
    setTimeout(() => {
        sellerModal.classList.remove('active');
        checkSellerStatus();  // Update UI + Load products if approved
    }, 2000);
}

// Event Listeners
function setupEventListeners() {
    // Login handlers
loginSellerIcon.addEventListener('click', () => {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user && user.loggedIn) {
            logout();
        } else {
            loginModal.classList.add('active');
            isLoginMode = true;
            showLoginForm();
        }
    });

    closeLogin.addEventListener('click', () => {
        loginModal.classList.remove('active');
    });

    closeSeller.addEventListener('click', () => {
        sellerModal.classList.remove('active');
        sellerForm.reset();
        sellerMessage.textContent = '';
    });

    sellerForm.addEventListener('submit', handleSellerOnboarding);

    loginForm.addEventListener('submit', handleLogin);
    document.getElementById('toggleSignup').addEventListener('click', toggleLoginSignup);

    // Search
    searchInput.addEventListener('input', filterProducts);
    searchBtn.addEventListener('click', filterProducts);
    
    // Cart
    cartIcon.addEventListener('click', () => {
        cartModal.classList.add('active');
        renderCart();
    });
    
    closeCart.addEventListener('click', () => {
        cartModal.classList.remove('active');
    });
    
    // Close modal on outside click
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.classList.remove('active');
        }
    });

    // Checkout button
    document.querySelector('.btn-checkout')?.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty. Add items before checkout.');
            return;
        }
        const totalINR = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalCents = Math.round(totalINR * 100);
        // Real checkout redirect with total
        cartModal.classList.remove('active');
        window.location.href = `checkout.html?total=${totalCents}`;
    });
    
    // Sort
    sortSelect.addEventListener('change', filterProducts);
    
    // Mobile Menu
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.add('active');
    });
    
    closeMobileMenu.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });
    
    // Category filters
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            categoryCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            filterProducts();
            mobileMenu.classList.remove('active');
        });
    });
    
    mobileCategoryItems.forEach(item => {
        item.addEventListener('click', () => {
            mobileCategoryItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            filterProducts();
            mobileMenu.classList.remove('active');
        });
    });

    // Header search suggestions
    const searchSuggestions = document.getElementById('searchSuggestions');
    const suggestionItems = ['iPhone', 'MacBook', 'Nike Shoes', 'Samsung TV', 'Gaming Laptop', 'Kitchen Appliances'];
    searchInput.addEventListener('input', () => {
        const query = searchInput.value.trim().toLowerCase();
        if (!query) {
            searchSuggestions.style.display = 'none';
            return;
        }

        const suggestions = suggestionItems.filter(item => item.toLowerCase().includes(query));
        if (!suggestions.length) {
            searchSuggestions.style.display = 'none';
            return;
        }

        searchSuggestions.innerHTML = suggestions.map(item => `<div class="suggestion-item">${item}</div>`).join('');
        searchSuggestions.style.display = 'block';

        document.querySelectorAll('.suggestion-item').forEach(element => {
            element.addEventListener('click', () => {
                searchInput.value = element.textContent;
                searchSuggestions.style.display = 'none';
                filterProducts();
            });
        });
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-search')) {
            searchSuggestions.style.display = 'none';
        }
    });

    // Mega dropdown menu toggle
    const categoryTrigger = document.getElementById('categoryTrigger');
    const megaMenu = document.getElementById('megaMenu');

    categoryTrigger.addEventListener('mouseenter', () => {
        megaMenu.style.display = 'flex';
    });
    categoryTrigger.addEventListener('mouseleave', () => {
        setTimeout(() => { if (!megaMenu.matches(':hover')) megaMenu.style.display = 'none'; }, 150);
    });
    megaMenu.addEventListener('mouseleave', () => {
        megaMenu.style.display = 'none';
    });
    megaMenu.addEventListener('mouseenter', () => {
        megaMenu.style.display = 'flex';
    });

    // Mega menu category click behavior
    document.querySelectorAll('#megaMenu a').forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const text = link.textContent.trim().toLowerCase();
            let category = 'all';

            const electronics = ['mobiles', 'laptops', 'tvs', 'audio'];
            const fashion = ['men', 'women', 'kids', 'footwear'];
            const home = ['furniture', 'decor', 'kitchen', 'bedding'];

            if (electronics.includes(text)) category = 'electronics';
            if (fashion.includes(text)) category = 'fashion';
            if (home.includes(text)) category = 'home';
            if (text === 'top picks' || text === 'top offers' || text === 'clearance' || text === 'bank offers' || text === 'new arrivals') category = 'all';

            document.querySelectorAll('.category-card').forEach(card => card.classList.remove('active'));
            const cardToActivate = document.querySelector(`.category-card[data-category="${category}"]`);
            if (cardToActivate) cardToActivate.classList.add('active');

            document.querySelectorAll('.mobile-menu li').forEach(item => item.classList.remove('active'));
            const mobileItem = document.querySelector(`.mobile-menu li[data-category="${category}"]`);
            if (mobileItem) mobileItem.classList.add('active');

            filterProducts();
        });
    });

    // Top strip quick links action handlers
    const topLinks = document.querySelectorAll('.top-strip .top-link');

    topLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const label = link.textContent.trim().toLowerCase();
            if (label === 'explore plus') {
                categoryCards.forEach(c => c.classList.remove('active'));
                document.querySelectorAll('.mobile-menu li').forEach(i => i.classList.remove('active'));
                renderProducts(products);
                showTopStatus('Explore Plus activated – showing all products.');
            } else if (label === 'sell') {
                sellerModal.classList.add('active');
                showTopStatus('Seller onboarding started. Complete the form to continue.');
            } else if (label === 'customer care') {
                showTopStatus('Contact us at support@flipmart.com');
            } else if (label === 'download app') {
                showTopStatus('App download link will open here.');
            }
        });
    });

    // Mobile filter drawer
    const filterDrawer = document.getElementById('filterDrawer');
    const closeFilterDrawer = document.getElementById('closeFilterDrawer');
    const applyFilters = document.getElementById('applyFilters');

    const filterButton = document.createElement('button');
    filterButton.className = 'cta-btn';
    filterButton.id = 'openFilterDrawer';
    filterButton.textContent = 'Filters';
    filterButton.style.marginLeft = '0.75rem';
    filterButton.style.padding = '0.45rem 0.85rem';
    filterButton.style.fontSize = '0.85rem';
    mobileMenu.querySelector('.menu-header').appendChild(filterButton);

    filterButton.addEventListener('click', () => {
        filterDrawer.classList.add('active');
    });
    closeFilterDrawer.addEventListener('click', () => {
        filterDrawer.classList.remove('active');
    });

    applyFilters.addEventListener('click', () => {
        const selected = Array.from(document.querySelectorAll('.category-filter:checked')).map(i => i.value);
        const price = document.querySelector('input[name="price"]:checked')?.value;
        if (selected.length) {
            const filtered = products.filter(p => selected.includes(p.category));
            renderProducts(filtered);
        }
        if (price === 'low') {
            renderProducts((selected.length ? products.filter(p => selected.includes(p.category)) : products).sort((a,b)=>a.price-b.price));
        } else if (price === 'high') {
            renderProducts((selected.length ? products.filter(p => selected.includes(p.category)) : products).sort((a,b)=>b.price-a.price));
        }
        filterDrawer.classList.remove('active');
    });
}


// Hero Slider
let currentSlide = 0;
const totalSlides = 3;

function startHeroSlider() {
    setInterval(() => {
        nextSlide();
    }, 5000);
}

function showSlide(index) {
    document.querySelectorAll('.slide').forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
    
    document.querySelectorAll('.dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentSlide = index;
        showSlide(index);
    });
});

// Testimonials Data
const testimonials = [
    {
        id: 1,
        name: "Sarah Johnson",
        text: "Amazing quality and fast delivery! FlipMart has become my go-to store.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
    },
    {
        id: 2,
        name: "Mike Chen",
        text: "Great selection of electronics. Prices beat all my local stores!",
        rating: 5,
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    },
    {
        id: 3,
        name: "Emily Davis",
        text: "Love the fashion items! Perfect fit and super stylish.",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
    },
    {
        id: 4,
        name: "David Wilson",
        text: "Best online shopping experience. Cart functionality is smooth!",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
    }
];

// Flash Deals feature removed per request.
const flashDeals = [];

// Testimonials Carousel
let currentTestimonial = 0;
const totalTestimonials = testimonials.length;

function startTestimonialSlider() {
    setInterval(() => {
        nextTestimonial();
    }, 5000);
}

function showTestimonial(index) {
    const testimonialContainer = document.querySelector('.testimonials-container');
    if (testimonialContainer) {
        testimonialContainer.style.transform = `translateX(-${index * 100}%)`;
    }
}

// Flash Deals Countdown
function updateCountdown() {
    const now = new Date().getTime();
    const endTime = now + (2 * 60 * 60 * 1000); // 2 hours from now
    const distance = endTime - now;
    
    const hours = Math.floor(distance / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    const countdownEl = document.getElementById('countdown');
    if (countdownEl) {
        countdownEl.textContent = `${hours}h ${minutes}m ${seconds}s`;
    }
    
    if (distance < 0) {
        document.getElementById('countdown').textContent = 'Deal Expired!';
    }
}

// Global Functions for inline onclick
window.changeQuantity = changeQuantity;
window.removeFromCart = removeFromCart;

// Responsive handling
window.addEventListener('resize', filterProducts);

// Render Testimonials
function renderTestimonials() {
    const container = document.getElementById('testimonialsContainer');
    if (container) {
        container.innerHTML = testimonials.map(t => `
            <div class="testimonial-item">
                <img src="${t.image}" alt="${t.name}" class="testimonial-avatar">
                <p class="testimonial-text">"${t.text}"</p>
                <h4 class="testimonial-author">${t.name}</h4>
                <div class="testimonial-rating">
                    ${'⭐'.repeat(Math.floor(t.rating))} 
                    <span>(${t.rating})</span>
                </div>
            </div>
        `).join('');
        showTestimonial(currentTestimonial);
    }
}

// Render Flash Deals
function renderFlashDeals() {
    const grid = document.getElementById('flashGrid');
    if (grid && flashDeals.length) {
        grid.innerHTML = flashDeals.map(deal => `
            <div class="flash-card">
                <div class="flash-discount">Featured</div>
                <div class="product-image">
                    <img src="${deal.image}" alt="${deal.name}">
                </div>
                <div class="product-info">
                    <h3>${deal.name}</h3>
                    <div class="flash-price">
                        $${(deal.price * (1 - deal.discount/100)).toFixed(0)} 
                        <span class="flash-original-price">$${deal.originalPrice}</span>
                    </div>
                    <button class="add-to-cart" data-id="${deal.id}">
                        <i class="fas fa-lightning-bolt"></i> Grab Deal
                    </button>
                </div>
            </div>
        `).join('');

        // Add event listeners
        document.querySelectorAll('.flash-card .add-to-cart').forEach(btn => {
            btn.addEventListener('click', addToCart);
        });
    }
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
    showTestimonial(currentTestimonial);
    updateTestimonialDots();
}

function updateTestimonialDots() {
    document.querySelectorAll('.t-dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === currentTestimonial);
    });
}

// Event listeners for testimonial dots
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.t-dot').forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentTestimonial = index;
            showTestimonial(index);
            updateTestimonialDots();
        });
    });
});

// Initialize new sliders on DOM load
document.addEventListener('DOMContentLoaded', function() {
    renderTestimonials();
    renderFlashDeals();
    setInterval(updateCountdown, 1000);
    startTestimonialSlider();
});


