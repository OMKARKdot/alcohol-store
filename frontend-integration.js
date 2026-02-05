// Configuration - Use relative URL for production (Vercel), fallback to localhost for development
const API_BASE_URL = window.location.hostname === 'localhost' ? 'http://localhost:5000/api' : '/api';
let authToken = localStorage.getItem('authToken') || null;
let currentUser = null;

let cart = [];
let total = 0;

// ============ AUTHENTICATION ============

async function register() {
    const name = prompt('Enter your name:');
    const email = prompt('Enter your email:');
    const password = prompt('Enter your password:');
    const phone = prompt('Enter your phone number:');

    if (!name || !email || !password || !phone) {
        alert('All fields are required');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password, phone })
        });

        const data = await response.json();

        if (response.ok) {
            authToken = data.token;
            currentUser = data.user;
            localStorage.setItem('authToken', authToken);
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            alert('Registration successful! Welcome ' + name);
            location.reload();
        } else {
            alert('Error: ' + data.message);
        }
    } catch (error) {
        console.error('Registration error:', error);
        alert('Registration failed');
    }
}

async function login() {
    const email = prompt('Enter your email:');
    const password = prompt('Enter your password:');

    if (!email || !password) {
        alert('Email and password are required');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
            authToken = data.token;
            currentUser = data.user;
            localStorage.setItem('authToken', authToken);
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            alert('Login successful! Welcome ' + currentUser.name);
            location.reload();
        } else {
            alert('Error: ' + data.message);
        }
    } catch (error) {
        console.error('Login error:', error);
        alert('Login failed');
    }
}

function logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
    authToken = null;
    currentUser = null;
    alert('Logged out successfully');
    location.reload();
}

// ============ PRODUCTS ============

async function loadProducts(category = null) {
    try {
        let url = `${API_BASE_URL}/products`;
        if (category) {
            url += `?category=${category}`;
        }

        const response = await fetch(url);
        const products = await response.json();

        displayProducts(products);
    } catch (error) {
        console.error('Error loading products:', error);
    }
}

function displayProducts(products) {
    const productsContainer = document.querySelector('.products');
    if (!productsContainer) return;

    productsContainer.innerHTML = '';

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3 style="color: rgb(255, 252, 252);">${product.name}</h3>
            <p style="color: rgb(55, 184, 0);">₹${product.price}</p>
            <button onclick="addToCartAPI('${product._id}', '${product.name}', ${product.price})">Add to Cart</button>
        `;
        productsContainer.appendChild(card);
    });
}

// ============ CART MANAGEMENT ============

async function addToCartAPI(productId, productName, price) {
    if (!authToken) {
        alert('Please login first');
        login();
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/cart/add`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify({
                productId: productId,
                quantity: 1,
                price: price
            })
        });

        const data = await response.json();

        if (response.ok) {
            addToCart(productName, price);
            alert(`${productName} added to cart!`);
        } else {
            alert('Error: ' + data.message);
        }
    } catch (error) {
        console.error('Cart error:', error);
        // Fallback to local cart if API fails
        addToCart(productName, price);
    }
}

function addToCart(item, price) {
    cart.push({ item, price });
    total += price;
    updateCart();
}

function updateCart() {
    let cartList = document.getElementById("cartItems");
    if (!cartList) return;

    cartList.innerHTML = "";

    cart.forEach((product, index) => {
        let li = document.createElement("li");
        li.innerHTML = `${product.item} - ₹${product.price} 
            <button onclick="removeFromCart(${index})" style="margin-left: 10px;">Remove</button>`;
        cartList.appendChild(li);
    });

    document.getElementById("total").innerText = total;
}

function removeFromCart(index) {
    total -= cart[index].price;
    cart.splice(index, 1);
    updateCart();
}

// ============ SEARCH ============

async function searchProducts() {
    const query = document.getElementById('searchInput').value;

    if (!query) {
        alert('Please enter a search term');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/search?q=${encodeURIComponent(query)}`);
        const results = await response.json();

        displayProducts(results);
    } catch (error) {
        console.error('Search error:', error);
        alert('Search failed');
    }
}

// ============ CHECKOUT & PAYMENT ============

async function checkout() {
    if (!authToken) {
        alert('Please login to proceed');
        login();
        return;
    }

    if (cart.length === 0) {
        alert('Your cart is empty');
        return;
    }

    const deliveryAddress = prompt('Enter your delivery address:');
    const paymentMethod = prompt('Choose payment method: UPI, Card, NetBanking, COD');

    if (!deliveryAddress || !paymentMethod) {
        alert('All fields are required');
        return;
    }

    try {
        // Create order
        const response = await fetch(`${API_BASE_URL}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify({
                items: cart.map(item => ({
                    productName: item.item,
                    quantity: 1,
                    price: item.price
                })),
                totalAmount: total,
                paymentMethod: paymentMethod,
                deliveryAddress: deliveryAddress
            })
        });

        const orderData = await response.json();

        if (response.ok) {
            const orderId = orderData.order._id;

            // Process payment
            const paymentResponse = await fetch(`${API_BASE_URL}/payment/process`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${authToken}`
                },
                body: JSON.stringify({
                    orderId: orderId,
                    paymentMethod: paymentMethod
                })
            });

            const paymentData = await paymentResponse.json();

            if (paymentResponse.ok) {
                alert(`Payment successful! Order ID: ${orderId}\nYour order has been confirmed.`);
                cart = [];
                total = 0;
                updateCart();
                loadProducts();
            } else {
                alert('Payment failed: ' + paymentData.message);
            }
        } else {
            alert('Order creation failed: ' + orderData.message);
        }
    } catch (error) {
        console.error('Checkout error:', error);
        alert('Checkout failed');
    }
}

async function viewOrders() {
    if (!authToken) {
        alert('Please login first');
        login();
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/orders`, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });

        const orders = await response.json();

        if (orders.length === 0) {
            alert('No orders found');
            return;
        }

        let ordersInfo = 'Your Orders:\n\n';
        orders.forEach(order => {
            ordersInfo += `Order ID: ${order._id}\n`;
            ordersInfo += `Total: ₹${order.totalAmount}\n`;
            ordersInfo += `Status: ${order.orderStatus}\n`;
            ordersInfo += `Date: ${new Date(order.createdAt).toLocaleDateString()}\n\n`;
        });

        alert(ordersInfo);
    } catch (error) {
        console.error('Error fetching orders:', error);
        alert('Failed to fetch orders');
    }
}

// ============ INITIALIZATION ============

document.addEventListener('DOMContentLoaded', function() {
    // Load user from localStorage
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
        currentUser = JSON.parse(storedUser);
        authToken = localStorage.getItem('authToken');
    }

    // Load initial products
    loadProducts();

    // Update navbar if user is logged in
    if (currentUser) {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            const userGreeting = document.createElement('div');
            userGreeting.style.color = '#ffffff';
            userGreeting.textContent = `Welcome, ${currentUser.name} | `;
            
            const logoutBtn = document.createElement('button');
            logoutBtn.textContent = 'Logout';
            logoutBtn.onclick = logout;
            logoutBtn.style.marginLeft = '10px';
            logoutBtn.style.padding = '5px 10px';
            
            navbar.appendChild(userGreeting);
            navbar.appendChild(logoutBtn);
        }
    }
});
