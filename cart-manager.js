/* ========================
   CART STATE
======================== */
let cart = JSON.parse(localStorage.getItem('cart')) || [];

const PROMO_CODES = {
    SAVE10: 0.10,
    SAVE20: 0.20,
    WELCOME15: 0.15,
    FASHION25: 0.25
};

let appliedDiscount = 0;

/* ========================
   INIT
======================== */
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    if (document.getElementById('cartItems')) {
        renderCart();
        setupEventListeners();
        loadRecommendedProducts();
    }
});

/* ========================
   EVENT LISTENERS
======================== */
function setupEventListeners() {
    document.getElementById('checkoutBtn')?.addEventListener('click', proceedToCheckout);
    document.getElementById('applyPromo')?.addEventListener('click', applyPromoCode);
}

/* ========================
   ADD TO CART (PRODUCT LISTING)
======================== */
function addToCart(name, price, img) {
    const item = cart.find(p => p.name === name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({ name, price, img, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showToast('Product added to cart!', 'success');
}

/* ========================
   CART COUNT BADGE
======================== */
function updateCartCount() {
    const count = cart.reduce((sum, i) => sum + i.quantity, 0);
    const badge = document.getElementById('cartBadge');
    if (badge) badge.textContent = count;
}

/* ========================
   CART PAGE RENDER
======================== */
function renderCart() {
    const body = document.getElementById('cartItems');
    const empty = document.getElementById('emptyCart');
    const table = document.querySelector('.cart-table');

    if (!cart.length) {
        table.style.display = 'none';
        empty.style.display = 'block';
        document.getElementById('itemCount').textContent = '0 items';
        updateCartTotals();
        return;
    }

    table.style.display = 'table';
    empty.style.display = 'none';
    body.innerHTML = '';

    cart.forEach((item, i) => {
        const total = item.price * item.quantity;
        body.innerHTML += `
        <tr>
            <td>
                <img src="${item.img}" width="60">
                <strong>${item.name}</strong>
            </td>
            <td>₹${item.price}</td>
            <td>
                <button onclick="changeQty(${i}, -1)">−</button>
                ${item.quantity}
                <button onclick="changeQty(${i}, 1)">+</button>
            </td>
            <td>₹${total}</td>
            <td><button onclick="removeFromCart(${i})">Remove</button></td>
        </tr>`;
    });

    document.getElementById('itemCount').textContent =
        `${cart.reduce((s, i) => s + i.quantity, 0)} items`;

    updateCartTotals();
}

/* ========================
   QUANTITY
======================== */
function changeQty(index, delta) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
}

/* ========================
   REMOVE
======================== */
function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
}

/* ========================
   TOTALS
======================== */
function updateCartTotals() {
    const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    const tax = Math.round(subtotal * 0.18);
    const discount = Math.round(subtotal * appliedDiscount);
    const total = subtotal + tax - discount;

    document.getElementById('subtotal').textContent = `₹${subtotal}`;
    document.getElementById('tax').textContent = `₹${tax}`;
    document.getElementById('discount').textContent = `-₹${discount}`;
    document.getElementById('totalAmount').textContent = `₹${Math.max(total, 0)}`;
}

/* ========================
   PROMO
======================== */
function applyPromoCode() {
    const code = document.getElementById('promoCode').value.toUpperCase();

    if (!PROMO_CODES[code]) {
        showToast('Invalid promo code', 'error');
        return;
    }

    appliedDiscount = PROMO_CODES[code];
    showToast('Promo applied!', 'success');
    updateCartTotals();
}

/* ========================
   CHECKOUT
======================== */
function proceedToCheckout() {
    console.log('Checkout clicked');

    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    if (!cart.length) {
        showToast('Your cart is empty', 'error');
        return;
    }

    const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    const tax = Math.round(subtotal * 0.18);
    const total = subtotal + tax;

    localStorage.setItem('cartForCheckout', JSON.stringify(cart));
    localStorage.setItem('cartTotals', JSON.stringify({
        subtotal,
        tax,
        total
    }));

    window.location.href = 'payment.html';
}


/* ========================
   TOAST
======================== */
function showToast(msg, type) {
    let t = document.getElementById('toast');
    if (!t) {
        t = document.createElement('div');
        t.id = 'toast';
        document.body.appendChild(t);
    }
    t.className = `toast ${type} show`;
    t.textContent = msg;
    setTimeout(() => t.classList.remove('show'), 2500);
}

/* ========================
   RECOMMENDED PRODUCTS
======================== */
// function loadRecommendedProducts() {
//     const box = document.getElementById('recommendedProducts');
//     if (!box) return;

//     const products = [
//         { name: 'T-Shirt', price: 599, img: './dress1.png' },
//         { name: 'Shirt', price: 799, img: './img12.png' },
//         { name: 'Jacket', price: 1499, img: './img30.png' }
//     ];

//     box.innerHTML = products.map(p => `
//         <div class="pro">
//             <img src="${p.img}">
//             <h5>${p.name}</h5>
//             <p>₹${p.price}</p>
//             <button onclick="addToCart('${p.name}', ${p.price}, '${p.img}')">
//                 Add to Cart
//             </button>
//         </div>
//     `).join('');
// }
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('checkoutBtn');
    if (btn) {
        btn.addEventListener('click', proceedToCheckout);
    }
});
