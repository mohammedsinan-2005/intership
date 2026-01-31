let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize checkout
document.addEventListener('DOMContentLoaded', function() {
    updateOrderSummary();
    setupPaymentMethodListeners();
    setupShippingListeners();
});

// Update Order Summary
function updateOrderSummary() {
    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.price * (item.quantity || 1);
    });

    let shippingCost = 0;
    const shippingMethod = document.querySelector('input[name="shipping"]:checked');
    
    if (shippingMethod) {
        if (shippingMethod.value === 'express') shippingCost = 99;
        if (shippingMethod.value === 'overnight') shippingCost = 299;
    }

    const tax = Math.round(subtotal * 0.18);
    const total = subtotal + shippingCost + tax;

    document.getElementById('subtotal').textContent = '₹' + subtotal;
    document.getElementById('shippingCost').textContent = shippingCost === 0 ? 'FREE' : '₹' + shippingCost;
    document.getElementById('tax').textContent = '₹' + tax;
    document.getElementById('total').textContent = '₹' + total;

    // Store for later use
    window.orderData = {
        subtotal: subtotal,
        shipping: shippingCost,
        tax: tax,
        total: total
    };
}

// Shipping Listeners
function setupShippingListeners() {
    const shippingOptions = document.querySelectorAll('input[name="shipping"]');
    shippingOptions.forEach(option => {
        option.addEventListener('change', updateOrderSummary);
    });
}

// Payment Method Listeners
function setupPaymentMethodListeners() {
    const paymentOptions = document.querySelectorAll('input[name="payment"]');
    paymentOptions.forEach(option => {
        option.addEventListener('change', showPaymentDetails);
    });
}

function showPaymentDetails() {
    const selectedPayment = document.querySelector('input[name="payment"]:checked').value;
    const detailsDiv = document.getElementById('paymentDetails');
    detailsDiv.innerHTML = '';

    switch(selectedPayment) {
        case 'upi':
            detailsDiv.innerHTML = `
                <h4>UPI Payment</h4>
                <p style="margin-bottom: 15px; font-size: 14px; color: #666;">Enter your UPI ID (e.g., yourname@googleplay)</p>
                <div class="form-group">
                    <label>UPI ID *</label>
                    <input type="text" id="upiId" placeholder="example@upi" required>
                </div>
                <p style="font-size: 12px; color: #999; margin-top: 10px;">
                    <i class="fas fa-info-circle"></i> You will receive a payment request on your UPI app
                </p>
            `;
            detailsDiv.classList.add('active');
            break;

        case 'card':
            detailsDiv.innerHTML = `
                <h4>Credit/Debit Card</h4>
                <div class="form-group">
                    <label>Card Number *</label>
                    <input type="text" id="cardNumber" placeholder="1234 5678 9012 3456" maxlength="19" required>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Expiry Date *</label>
                        <input type="text" id="expiryDate" placeholder="MM/YY" maxlength="5" required>
                    </div>
                    <div class="form-group">
                        <label>CVV *</label>
                        <input type="text" id="cvv" placeholder="123" maxlength="3" required>
                    </div>
                </div>
                <div class="form-group">
                    <label>Cardholder Name *</label>
                    <input type="text" id="cardholderName" required>
                </div>
            `;
            detailsDiv.classList.add('active');
            break;

        case 'netbanking':
            detailsDiv.innerHTML = `
                <h4>Net Banking</h4>
                <div class="form-group">
                    <label>Select Your Bank *</label>
                    <select id="bank" required>
                        <option value="">-- Select Bank --</option>
                        <option value="sbi">State Bank of India (SBI)</option>
                        <option value="hdfc">HDFC Bank</option>
                        <option value="icici">ICICI Bank</option>
                        <option value="axis">Axis Bank</option>
                        <option value="boi">Bank of India</option>
                    </select>
                </div>
                <p style="font-size: 12px; color: #999; margin-top: 10px;">
                    <i class="fas fa-lock"></i> Secure SSL connection
                </p>
            `;
            detailsDiv.classList.add('active');
            break;

        case 'wallet':
            detailsDiv.innerHTML = `
                <h4>Digital Wallet</h4>
                <div class="form-group">
                    <label>Select Wallet *</label>
                    <select id="wallet" required>
                        <option value="">-- Select Wallet --</option>
                        <option value="googlepay">Google Pay</option>
                        <option value="phonepe">PhonePe</option>
                        <option value="paytm">Paytm</option>
                        <option value="amazonpay">Amazon Pay</option>
                    </select>
                </div>
            `;
            detailsDiv.classList.add('active');
            break;

        case 'cod':
            detailsDiv.innerHTML = `
                <h4>Cash on Delivery</h4>
                <div style="background-color: #e8f5e9; padding: 15px; border-radius: 5px; border-left: 4px solid #088178;">
                    <p style="margin: 0; color: #2e7d32; font-weight: 500;">
                        <i class="fas fa-check-circle"></i> Pay when your order arrives at your doorstep
                    </p>
                    <p style="margin: 10px 0 0 0; font-size: 12px; color: #555;">
                        A small delivery fee may apply based on your location.
                    </p>
                </div>
            `;
            detailsDiv.classList.add('active');
            break;

        default:
            detailsDiv.classList.remove('active');
    }

    // Add formatting for card number
    if (selectedPayment === 'card') {
        setTimeout(() => {
            const cardInput = document.getElementById('cardNumber');
            if (cardInput) {
                cardInput.addEventListener('input', formatCardNumber);
            }
        }, 100);
    }
}

function formatCardNumber(e) {
    let value = e.target.value.replace(/\s/g, '');
    let formatted = value.match(/.{1,4}/g)?.join(' ') || value;
    e.target.value = formatted;
}

// Place Order
document.getElementById('placeOrder').addEventListener('click', function() {
    if (validateForm()) {
        processOrder();
    }
});

function validateForm() {
    // Validate billing details
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const city = document.getElementById('city').value.trim();
    const state = document.getElementById('state').value.trim();
    const postalCode = document.getElementById('postalCode').value.trim();

    if (!fullName || !email || !phone || !address || !city || !state || !postalCode) {
        alert('Please fill in all billing details');
        return false;
    }

    if (!/^\d{10}$/.test(phone)) {
        alert('Please enter a valid 10-digit phone number');
        return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert('Please enter a valid email address');
        return false;
    }

    return true;
}

function processOrder() {
    const selectedPayment = document.querySelector('input[name="payment"]:checked').value;
    
    const orderDetails = {
        billing: {
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            state: document.getElementById('state').value,
            postalCode: document.getElementById('postalCode').value
        },
        shipping: document.querySelector('input[name="shipping"]:checked').value,
        payment: selectedPayment,
        items: cart,
        orderData: window.orderData,
        timestamp: new Date().toISOString()
    };

    // Save order
    localStorage.setItem('lastOrder', JSON.stringify(orderDetails));

    // Simulate payment processing
    showProcessingMessage();

    setTimeout(() => {
        // Redirect to success page
        window.location.href = './order-success.html?orderId=' + generateOrderId();
    }, 2000);
}

function showProcessingMessage() {
    const btn = document.getElementById('placeOrder');
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing Payment...';
}

function generateOrderId() {
    return 'FS' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();
}



// Add this to checkout.js - updateOrderSummary function

function updateOrderSummary() {
    // Get cart totals from localStorage (set from cart page)
    const cartTotals = JSON.parse(localStorage.getItem('cartTotals'));
    
    if (cartTotals) {
        document.getElementById('subtotal').textContent = '₹' + cartTotals.subtotal;
        document.getElementById('tax').textContent = '₹' + cartTotals.tax;
        document.getElementById('total').textContent = '₹' + cartTotals.total;
        
        if (cartTotals.discount > 0) {
            document.querySelector('.discount-section').style.display = 'flex';
            document.getElementById('discount').textContent = '-₹' + cartTotals.discount;
        }
    }
}

// ...existing code...

// Place Order
document.getElementById('placeOrder').addEventListener('click', function() {
    if (validateForm()) {
        processOrder();
    }
});

function validateForm() {
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const city = document.getElementById('city').value.trim();
    const state = document.getElementById('state').value.trim();
    const postalCode = document.getElementById('postalCode').value.trim();

    if (!fullName || !email || !phone || !address || !city || !state || !postalCode) {
        alert('Please fill in all required fields');
        return false;
    }

    if (!/^\d{10}$/.test(phone.replace(/\D/g, ''))) {
        alert('Please enter a valid phone number');
        return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert('Please enter a valid email address');
        return false;
    }

    return true;
}

function processOrder() {
    showProcessingMessage();

    const selectedPayment = document.querySelector('input[name="payment"]:checked').value;
    const selectedShipping = document.querySelector('input[name="shipping"]:checked').value;
    
    const orderDetails = {
        orderId: generateOrderId(),
        billing: {
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            state: document.getElementById('state').value,
            postalCode: document.getElementById('postalCode').value
        },
        shipping: selectedShipping,
        payment: selectedPayment,
        items: cart,
        totals: {
            subtotal: document.getElementById('subtotal').textContent,
            shipping: document.getElementById('shippingCost').textContent,
            tax: document.getElementById('tax').textContent,
            total: document.getElementById('total').textContent
        },
        timestamp: new Date().toISOString()
    };

    // Save order to localStorage
    localStorage.setItem('lastOrder', JSON.stringify(orderDetails));
    localStorage.setItem('orderPlaced', 'true');
    
    // Clear the cart after successful order
    localStorage.removeItem('cart');

    // Simulate payment processing (2 seconds)
    setTimeout(() => {
        // Redirect to success page with order ID
        window.location.href = './ordersuccess.html?orderId=' + orderDetails.orderId;
    }, 2000);
}

function showProcessingMessage() {
    const btn = document.getElementById('placeOrder');
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing Order...';
}

function generateOrderId() {
    return 'FS' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();
}

// ...existing code...

function showPaymentDetails() {
    const selectedPayment = document.querySelector('input[name="payment"]:checked').value;
    const detailsDiv = document.getElementById('paymentDetails');
    detailsDiv.innerHTML = '';

    switch(selectedPayment) {
        // ...existing code...
        case 'razorpay':
            detailsDiv.innerHTML = `
                <h4>Razorpay Payment</h4>
                <p style="margin-bottom: 15px; font-size: 14px; color: #666;">Secure payment powered by Razorpay</p>
                <button id="razorpayBtn" class="btn-checkout" style="width: auto; padding: 10px 20px;">Pay with Razorpay</button>
                <p style="font-size: 12px; color: #999; margin-top: 10px;">
                    <i class="fas fa-shield-alt"></i> Your payment information is secure
                </p>
            `;
            detailsDiv.classList.add('active');
            // Add event listener for the button
            setTimeout(() => {
                document.getElementById('razorpayBtn').addEventListener('click', initiateRazorpayPayment);
            }, 100);
            break;
        // ...existing code...
    }
}
// ...existing code...

function initiateRazorpayPayment() {
    if (!validateForm()) return;

    const totalAmount = document.getElementById('total').textContent.replace('₹', '').replace(',', '');
    const amountInPaise = parseFloat(totalAmount) * 100; // Convert to paise

    var options = {
        "key": "rzp_test_YOUR_TEST_KEY_ID", // Replace with your test key
        "amount": amountInPaise,
        "currency": "INR",
        "name": "Fashion Store",
        "description": "Purchase Payment",
        "image": "./logo2-removebg-preview.png",
        "order_id": "order_" + Date.now(), // Mock order ID for demo
        "handler": function (response) {
            // Payment successful
            alert("Payment successful! Payment ID: " + response.razorpay_payment_id);
            processOrder(); // Proceed with order processing
        },
        "prefill": {
            "name": document.getElementById('fullName').value,
            "email": document.getElementById('email').value,
            "contact": document.getElementById('phone').value
        },
        "notes": {
            "address": document.getElementById('address').value + ", " + document.getElementById('city').value
        },
        "theme": {
            "color": "#088178"
        },
        "modal": {
            "ondismiss": function() {
                alert("Payment cancelled by user");
            }
        }
    };

    var rzp = new Razorpay(options);
    rzp.on('payment.failed', function (response) {
        alert("Payment failed: " + response.error.description);
    });
    rzp.open();
}
// ...existing code...
// filepath: checkout.js
// ...existing code...

