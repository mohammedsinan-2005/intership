let allProducts = [];
let filteredProducts = [];
let currentPage = 1;
const productsPerPage = 12;
let selectedCategories = [];
let maxPrice = 2000;
let selectedRating = 'all';
let sortBy = 'newest';
let viewMode = 'grid';

// Sample products data
const productsData = [
    {
        id: 1,
        name: ' Mens Track Pant',
        category: '  Track Pant',
        price: 599,
        originalPrice: 799,
        image: './img26.png',
        rating: 4.5,
        reviews: 128,
        badge: 'sale',
        description: 'Modern  Mens Track Pant for all occasions'
    },
     {
        id: 2,
        name: ' Mens Track Pant',
        category: '  Track Pant',
        price: 799,
        originalPrice: 999,
        image: './img27.png',
        rating: 4.7,
        reviews: 128,
        badge: 'new',
        description: 'Modern  Mens Track Pant for all occasions'
    },
     {
        id: 3,
        name: ' Mens Track Pant',
        category: '  Track Pant',
        price: 599,
        originalPrice: 799,
        image: './img28.png',
        rating: 4.5,
        reviews: 128,
        badge: 'sale',
        description: 'Modern  Mens Track Pant for all occasions'
    },
     {
        id: 4,
        name: ' Mens Track Pant',
        category: '  Track Pant',
        price: 599,
        originalPrice: 799,
        image: './img29.png',
        rating: 4.5,
        reviews: 100,
        badge: 'sale',
        description: 'Modern  Mens Track Pant for all occasions'
    },
     {
        id: 5,
        name: ' Mens Track Pant',
        category: '  Track Pant',
        price: 599,
        originalPrice: 799,
        image: './img26.png',
        rating: 4.5,
        reviews: 128,
        badge: 'sale',
        description: 'Modern  Mens Track Pant for all occasions'
    },
     {
        id: 6,
        name: ' Mens Track Pant',
        category: '  Track Pant',
        price: 799,
        originalPrice: 999,
        image: './img27.png',
        rating: 4.7,
        reviews: 128,
        badge: 'new',
        description: 'Modern  Mens Track Pant for all occasions'
    },
     {
        id: 7,
        name: ' Mens Track Pant',
        category: '  Track Pant',
        price: 599,
        originalPrice: 799,
        image: './img28.png',
        rating: 4.5,
        reviews: 128,
        badge: 'sale',
        description: 'Modern  Mens Track Pant for all occasions'
    },
     {
        id: 8,
        name: ' Mens Track Pant',
        category: '  Track Pant',
        price: 599,
        originalPrice: 799,
        image: './img29.png',
        rating: 4.5,
        reviews: 100,
        badge: 'sale',
        description: 'Modern  Mens Track Pant for all occasions'
    },
    
];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    allProducts = productsData;
    setupEventListeners();
    loadProducts();
    loadFeaturedProducts();
    updateCartCount();
});

// Setup event listeners
function setupEventListeners() {
    // Filter listeners
    document.querySelectorAll('.category-filter').forEach(checkbox => {
        checkbox.addEventListener('change', applyFilters);
    });

    document.getElementById('priceRange').addEventListener('input', function() {
        maxPrice = this.value;
        document.getElementById('priceValue').textContent = maxPrice;
        applyFilters();
    });

    document.querySelectorAll('input[name="rating"]').forEach(radio => {
        radio.addEventListener('change', applyFilters);
    });

    document.getElementById('sortBy').addEventListener('change', function() {
        sortBy = this.value;
        applyFilters();
    });

    document.getElementById('clearFilters').addEventListener('click', clearFilters);

    // View options
    document.querySelector('.grid-view').addEventListener('click', function() {
        viewMode = 'grid';
        switchView();
    });

    document.querySelector('.list-view').addEventListener('click', function() {
        viewMode = 'list';
        switchView();
    });

    // Modal
    document.querySelector('.close').addEventListener('click', closeModal);
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('productModal');
        if (e.target == modal) closeModal();
    });
}

// Apply filters
function applyFilters() {
    // Get selected categories
    selectedCategories = Array.from(document.querySelectorAll('.category-filter:checked'))
        .map(cb => cb.value);

    // Get selected rating
    selectedRating = document.querySelector('input[name="rating"]:checked').value;

    // Filter products
    filteredProducts = allProducts.filter(product => {
        const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(product.category);
        const priceMatch = product.price <= maxPrice;
        const ratingMatch = selectedRating === 'all' || product.rating >= parseFloat(selectedRating);
        return categoryMatch && priceMatch && ratingMatch;
    });

    // Sort products
    sortProducts();

    // Reset to first page
    currentPage = 1;

    // Display products
    displayProducts();
}

// Sort products
function sortProducts() {
    switch(sortBy) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'popular':
            filteredProducts.sort((a, b) => b.reviews - a.reviews);
            break;
        case 'newest':
        default:
            filteredProducts.sort((a, b) => b.id - a.id);
    }
}

// Load products
function loadProducts() {
    filteredProducts = [...allProducts];
    sortProducts();
    displayProducts();
}

// Display products
function displayProducts() {
    const grid = document.getElementById('productsGrid');
    const empty = document.getElementById('emptyState');
    const countEl = document.getElementById('productsCount');

    if (filteredProducts.length === 0) {
        grid.style.display = 'none';
        empty.style.display = 'block';
        document.getElementById('pagination').innerHTML = '';
        return;
    }

    grid.style.display = 'grid';
    empty.style.display = 'none';

    // Pagination
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

    // Update count
    countEl.textContent = `Showing ${Math.min(endIndex, filteredProducts.length)} of ${filteredProducts.length} products`;

    // Clear grid
    grid.innerHTML = '';

    // Add products
    paginatedProducts.forEach(product => {
        const productEl = createProductCard(product);
        grid.appendChild(productEl);
    });

    // Update pagination
    updatePagination();

    // Apply view mode
    applyViewMode();
}

// Create product card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';

    const discount = Math.round((1 - product.price / product.originalPrice) * 100);

    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
            ${product.badge ? `<span class="product-badge ${product.badge}">${product.badge.toUpperCase()}</span>` : ''}
        </div>
        <div class="product-info">
            <div class="product-category">${product.category}</div>
            <h4 class="product-name">${product.name}</h4>
            <div class="product-rating">
                <span class="stars">${'★'.repeat(Math.floor(product.rating))}${product.rating % 1 ? '☆' : ''}</span>
                <span class="count">(${product.reviews})</span>
            </div>
            <div class="product-price">
                <span class="current">₹${product.price}</span>
                <span class="original">₹${product.originalPrice}</span>
                <span style="margin-left: auto; color: #e74c3c; font-weight: bold;">${discount}% OFF</span>
            </div>
            <div class="product-actions">
                <button class="btn-quick-view" onclick="openQuickView(${product.id})">Quick View</button>
                <button class="btn-add-to-cart" onclick="directAddToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i> Add
                </button>
            </div>
        </div>
    `;

    return card;
}

// Open quick view modal
function openQuickView(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;

    document.getElementById('modalProductImage').src = product.image;
    document.getElementById('modalProductName').textContent = product.name;
    document.getElementById('modalProductCategory').textContent = product.category.toUpperCase();
    document.getElementById('modalProductRating').innerHTML = `${'★'.repeat(Math.floor(product.rating))}${product.rating % 1 ? '☆' : ''} (${product.rating})`;
    document.getElementById('modalProductReviews').textContent = `${product.reviews} reviews`;
    document.getElementById('modalProductPrice').textContent = `₹${product.price}`;
    document.getElementById('modalProductDesc').textContent = product.description;
    document.getElementById('modalQuantity').value = 1;

    // Store current product for add to cart
    window.currentModalProduct = product;

    // Show modal
    document.getElementById('productModal').classList.add('show');
}

// Close modal
function closeModal() {
    document.getElementById('productModal').classList.remove('show');
}

// Modal add to cart
// document.addEventListener('DOMContentLoaded', function() {
//     const modal = document.getElementById('productModal');
//     const increaseBtn = document.getElementById('increaseQty');
//     const decreaseBtn = document.getElementById('decreaseQty');
//     const quantityInput = document.getElementById('modalQuantity');
//     const addToCartBtn = document.getElementById('modalAddToCart');

//     if (increaseBtn) increaseBtn.addEventListener('click', function() {
//         quantityInput.value = parseInt(quantityInput.value) + 1;
//     });

//     if (decreaseBtn) decreaseBtn.addEventListener('click', function() {
//         if (parseInt(quantityInput.value) > 1) {
//             quantityInput.value = parseInt(quantityInput.value) - 1;
//         }
//     });

//     if (addToCartBtn) addToCartBtn.addEventListener('click', function() {
//         const product = window.currentModalProduct;
//         const quantity = parseInt(document.getElementById('modalQuantity').value);

//         if (product) {
//             addMultipleToCart(product, quantity);
//             closeModal();
//         }
//     });
// });

document.getElementById('modalAddToCart').addEventListener('click', function() {
    const productId = document.getElementById('modalProductImage').getAttribute('data-product-id'); // Ensure image has data-product-id
    const productName = document.getElementById('modalProductName').textContent;
    const productPrice = parseFloat(document.getElementById('modalProductPrice').textContent.replace('₹', ''));
    const quantity = parseInt(document.getElementById('modalQuantity').value);
    
    if (productId && productName && productPrice && quantity > 0) {
        cartManager.addToCart({
            id: productId,
            name: productName,
            price: productPrice,
            quantity: quantity,
            image: document.getElementById('modalProductImage').src
        });
        
        // Update cart badge
        document.getElementById('cartBadge').textContent = cartManager.getCartCount();
        
        // Close modal and show toast
        document.getElementById('productModal').style.display = 'none';
        showToast('Product added to cart!');
    } else {
        showToast('Error: Invalid product details.');
    }
});

// Helper function for toast (add if not present)
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// Direct add to cart
function directAddToCart(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (product) {
        addToCart(product.name, product.price, product.image);
    }
}

// Add multiple to cart
function addMultipleToCart(product, quantity) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const existingItem = cart.find(item => item.name === product.name);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            name: product.name,
            price: product.price,
            img: product.image,
            quantity: quantity
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    showToast(`Added ${quantity} item(s) to cart!`, 'success');
    updateCartCount();
}

// Pagination
function updatePagination() {
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    const paginationEl = document.getElementById('pagination');
    paginationEl.innerHTML = '';

    if (totalPages <= 1) return;

    // Previous button
    const prevBtn = document.createElement('button');
    prevBtn.textContent = 'Previous';
    prevBtn.disabled = currentPage === 1;
    prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            displayProducts();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
    paginationEl.appendChild(prevBtn);

    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement('button');
        btn.textContent = i;
        btn.className = i === currentPage ? 'active' : '';
        btn.addEventListener('click', () => {
            currentPage = i;
            displayProducts();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        paginationEl.appendChild(btn);
    }

    // Next button
    const nextBtn = document.createElement('button');
    nextBtn.textContent = 'Next';
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.addEventListener('click', () => {
        if (currentPage < totalPages) {
            currentPage++;
            displayProducts();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
    paginationEl.appendChild(nextBtn);
}

// Switch view
function switchView() {
    document.querySelectorAll('.view-btn').forEach(btn => btn.classList.remove('active'));
    if (viewMode === 'grid') {
        document.querySelector('.grid-view').classList.add('active');
    } else {
        document.querySelector('.list-view').classList.add('active');
    }
    applyViewMode();
}

// Apply view mode
function applyViewMode() {
    const grid = document.getElementById('productsGrid');
    if (viewMode === 'list') {
        grid.style.gridTemplateColumns = '1fr';
        document.querySelectorAll('.product-card').forEach(card => {
            card.classList.add('list-style');
        });
    } else {
        grid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(240px, 1fr))';
        document.querySelectorAll('.product-card').forEach(card => {
            card.classList.remove('list-style');
        });
    }
}

// Load featured products
function loadFeaturedProducts() {
    const featured = allProducts.slice(0, 3);
    const container = document.getElementById('featuredProducts');
    container.innerHTML = '';

    featured.forEach(product => {
        const div = document.createElement('div');
        div.className = 'featured-item';
        div.onclick = () => openQuickView(product.id);
        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="featured-item-info">
                <h5>${product.name}</h5>
                <div class="price">₹${product.price}</div>
            </div>
        `;
        container.appendChild(div);
    });
}

// Clear filters
function clearFilters() {
    document.querySelectorAll('.category-filter').forEach(cb => cb.checked = false);
    document.getElementById('priceRange').value = 2000;
    document.getElementById('priceValue').textContent = '2000';
    document.querySelector('input[name="rating"][value="all"]').checked = true;
    document.getElementById('sortBy').value = 'newest';
    selectedCategories = [];
    maxPrice = 2000;
    selectedRating = 'all';
    sortBy = 'newest';
    loadProducts();
}

// Show toast
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    setTimeout(() => toast.classList.remove('show'), 3000);
}
// ...existing code...

// Assuming CartManager is already instantiated as 'cartManager' in this file or globally
// If not, add: const cartManager = new CartManager();

document.getElementById('modalAddToCart').addEventListener('click', function() {
    const productId = document.getElementById('modalProductImage').getAttribute('data-product-id'); // Ensure image has data-product-id
    const productName = document.getElementById('modalProductName').textContent;
    const productPrice = parseFloat(document.getElementById('modalProductPrice').textContent.replace('₹', ''));
    const quantity = parseInt(document.getElementById('modalQuantity').value);
    
    if (productId && productName && productPrice && quantity > 0) {
        cartManager.addToCart({
            id: productId,
            name: productName,
            price: productPrice,
            quantity: quantity,
            image: document.getElementById('modalProductImage').src
        });
        
        // Update cart badge
        document.getElementById('cartBadge').textContent = cartManager.getCartCount();
        
        // Close modal and show toast
        document.getElementById('productModal').style.display = 'none';
        showToast('Product added to cart!');
    } else {
        showToast('Error: Invalid product details.');
    }
});

// Helper function for toast (add if not present)
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// ...existing code...
