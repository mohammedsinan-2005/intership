// Slider Functionality
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.slider-nav.prev');
const nextBtn = document.querySelector('.slider-nav.next');
let currentSlide = 0;

function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);

dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
        showSlide(parseInt(e.target.getAttribute('data-slide')));
    });
});

// Auto-slide every 5 seconds
setInterval(nextSlide, 5000);

// Best Sellers & New Arrivals Products
const productsData = [
    {
        id: 1,
        name: 'Premium Cotton T-Shirt',
        category: 'T-Shirt',
        price: 599,
        originalPrice: 799,
        image: './dress1-removebg-preview.png',
        rating: 4.5,
        reviews: 128,
        badge: 'sale'
    },
    {
        id: 2,
        name: 'Formal Dress Shirt',
        category: 'Shirt',
        price: 799,
        originalPrice: 999,
        image: './img12.png',
        rating: 4.8,
        reviews: 95,
        badge: 'sale'
    },
    {
        id: 3,
        name: 'Casual Jacket',
        category: 'Jacket',
        price: 1499,
        originalPrice: 1999,
        image: './img30.png',
        rating: 4.6,
        reviews: 87,
        badge: 'new'
    },
    {
        id: 4,
        name: 'Slim Fit Jeans',
        category: 'Jeans',
        price: 999,
        originalPrice: 1299,
        image: './img16.png',
        rating: 4.7,
        reviews: 156,
        badge: 'new'
    },
    {
        id: 5,
        name: 'Black Cotton T-Shirt',
        category: 'T-Shirt',
        price: 649,
        originalPrice: 899,
        image: './dress4-removebg-preview.png',
        rating: 4.4,
        reviews: 112,
        badge: null
    },
    {
        id: 6,
        name: 'Blue Formal Pants',
        category: 'Pants',
        price: 899,
        originalPrice: 1299,
        image: './img20.png',
        rating: 4.6,
        reviews: 78,
        badge: null
    },
    {
        id: 7,
        name: 'White Cotton Shirt',
        category: 'Shirt',
        price: 749,
        originalPrice: 999,
        image: './img13.png',
        rating: 4.5,
        reviews: 134,
        badge: null
    },
    {
        id: 8,
        name: 'Denim Jacket',
        category: 'Jacket',
        price: 1299,
        originalPrice: 1799,
        image: './img31.png',
        rating: 4.7,
        reviews: 98,
        badge: 'new'
    }
];

function createProductCard(product) {
    const discount = Math.round((1 - product.price / product.originalPrice) * 100);
    
    return `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                ${product.badge ? `<span class="product-badge ${product.badge}">${product.badge.toUpperCase()}</span>` : ''}
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <span class="rating-stars">${'★'.repeat(Math.floor(product.rating))}${product.rating % 1 ? '☆' : ''}</span>
                    <span>(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">₹${product.price}</span>
                    <span class="original-price">₹${product.originalPrice}</span>
                    <span style="margin-left: auto; color: #e74c3c; font-weight: bold;">${discount}%</span>
                </div>
                <div class="product-actions">
                    <button class="btn-quick-view" onclick="alert('Quick view feature coming soon')">Quick View</button>
                    <button class="btn-add-cart" onclick="addProductToCart('${product.name}', ${product.price}, '${product.image}')">
                        <i class="fas fa-shopping-cart"></i> Add
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Populate Best Sellers
const bestSellersGrid = document.getElementById('bestSellersGrid');
const bestSellers = productsData.slice(0, 4);
bestSellersGrid.innerHTML = bestSellers.map(createProductCard).join('');

// Populate New Arrivals
const newArrivalsGrid = document.getElementById('newArrivalsGrid');
const newArrivals = productsData.slice(4, 8);
newArrivalsGrid.innerHTML = newArrivals.map(createProductCard).join('');

// Add to Cart
function addProductToCart(name, price, image) {
    addToCart(name, price, image);
    showToast(`${name} added to cart!`, 'success');
}

// Newsletter Form
const newsletterForm = document.getElementById('newsletterForm');
newsletterForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    showToast(`Successfully subscribed with ${email}`, 'success');
    this.reset();
});

// Search Functionality
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const allProducts = [...productsData];

searchInput.addEventListener('input', function() {
    const query = this.value.toLowerCase();
    
    if (query.length === 0) {
        searchResults.classList.remove('show');
        return;
    }

    const results = allProducts.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );

    if (results.length === 0) {
        searchResults.innerHTML = '<div class="search-result-item">No products found</div>';
    } else {
        searchResults.innerHTML = results.map(product => `
            onclick="openProduct('${product.id}')"

                <strong>${product.name}</strong> - ₹${product.price}
            </div>
        `).join('');
    }
    
    searchResults.classList.add('show');
});

// Close search results when clicking outside
document.addEventListener('click', function(e) {
    if (e.target !== searchInput) {
        searchResults.classList.remove('show');
    }
});

// Show Toast
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Update cart count on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    
    // Highlight active nav link
    const currentPage = window.location.pathname.split('/').pop() || 'home.html';
    document.querySelectorAll('.nav-list a').forEach(link => {
        if (link.getAttribute('href') === './' + currentPage) {
            link.classList.add('active');
        }
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        if (this.getAttribute('href') !== '#') {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});


// new adding
function openProduct(productId) {
    localStorage.setItem('selectedProduct', productId);
    window.location.href = 'product.html';
}
const productId = localStorage.getItem('selectedProduct');
const product = productsData.find(p => p.id == productId);

if (product) {
    document.getElementById('productName').textContent = product.name;
    document.getElementById('productPrice').textContent = `₹${product.price}`;
    document.getElementById('productImg').src = product.image;
}
