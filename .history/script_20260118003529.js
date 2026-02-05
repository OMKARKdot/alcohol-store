let cart = [];
let subtotal = 0;
let deliveryCharge = 50; // Default standard delivery
let gstRate = 0.05; // 5% GST
let donationAmount = 0;

// All products database
const allProducts = [
    // Beer
    { name: "Kingfisher", price: 180, category: "beer", img: "kingfisher1.jpg" },
    { name: "Budweiser", price: 220, category: "beer", img: "budweiser1.jpg" },
    { name: "Heineken", price: 260, category: "beer", img: "heineken.avif" },
    { name: "Bira 91", price: 250, category: "beer", img: "bira.jpeg" },
    { name: "Tuborg", price: 180, category: "beer", img: "tuborg.jpeg" },
    { name: "Carlsberg", price: 230, category: "beer", img: "carlsberg.jpeg" },
    
    // Whisky
    { name: "Royal Stag", price: 750, category: "whisky", img: "royalstag.jpeg" },
    { name: "Blenders Pride", price: 1200, category: "whisky", img: "blenders pride.jpeg" },
    { name: "Imperial Blue Whisky", price: 800, category: "whisky", img: "imperial.jpeg" },
    { name: "Black Dog Reserve", price: 4000, category: "whisky", img: "black dog.jpeg" },
    { name: "Antiquity Blue Whisky", price: 2000, category: "whisky", img: "antiquity.jpg" },
    { name: "Paul John Brilliance Whisky", price: 6230, category: "whisky", img: "Paul John Brilliance.jpeg" },
    
    // Scotch
    { name: "Johnnie Walker Black", price: 3200, category: "scotch", img: "johnnie walkar black.jpeg" },
    { name: "Chivas Regal", price: 3800, category: "scotch", img: "chivas regal.jpeg" },
    { name: "The Glenwalk Scotch", price: 1600, category: "scotch", img: "the glenwalk scotch.jpeg" },
    { name: "Johnnie Walker Red Label", price: 2830, category: "scotch", img: "johnnie walker red label.jpeg" },
    { name: "Ballantine's", price: 5650, category: "scotch", img: "Ballantine's.jpeg" },
    { name: "Teacher's Highland Cream", price: 2030, category: "scotch", img: "Teacher's Highland Cream.jpeg" },
    
    // Rum
    { name: "Bacardi", price: 1500, category: "rum", img: "bacardi.webp" },
    { name: "Captain Morgan", price: 1800, category: "rum", img: "captain.webp" },
    { name: "Old Monk", price: 900, category: "rum", img: "old monk.webp" },
    { name: "Malibu", price: 1600, category: "rum", img: "malibu.webp" },
    { name: "Ronrico", price: 1400, category: "rum", img: "ronrico.webp" },
    { name: "Havana Club", price: 2000, category: "rum", img: "Havana Club.webp" }
];

// Live search functionality
function liveSearch(searchTerm) {
    const searchInput = searchTerm.trim().toLowerCase();
    const resultsContainer = document.getElementById("searchResults");
    
    if (searchInput.length === 0) {
        resultsContainer.style.display = "none";
        return;
    }
    
    const filtered = allProducts.filter(product => 
        product.name.toLowerCase().includes(searchInput) ||
        product.category.toLowerCase().includes(searchInput)
    );
    
    if (filtered.length === 0) {
        resultsContainer.innerHTML = '<div class="search-result-item">No products found</div>';
        resultsContainer.style.display = "block";
        return;
    }
    
    resultsContainer.innerHTML = filtered.map(product => `
        <div class="search-result-item" onclick="addToCart('${product.name}', ${product.price}); clearSearch();">
            <div>
                <div class="result-name">${product.name}</div>
                <div class="result-category">${product.category.toUpperCase()}</div>
            </div>
            <div class="result-price">₹${product.price}</div>
        </div>
    `).join('');
    
    resultsContainer.style.display = "block";
}

// Clear search
function clearSearch() {
    document.getElementById("searchInput").value = "";
    document.getElementById("searchResults").style.display = "none";
    document.getElementById("categoryFilter").value = "";
    document.getElementById("priceFilter").value = "";
}

// Main search function
function searchProducts() {
    const searchTerm = document.getElementById("searchInput").value.toLowerCase();
    const categoryFilter = document.getElementById("categoryFilter").value;
    const priceFilter = document.getElementById("priceFilter").value;
    
    let results = allProducts;
    
    // Filter by search term
    if (searchTerm) {
        results = results.filter(product =>
            product.name.toLowerCase().includes(searchTerm)
        );
    }
    
    // Filter by category
    if (categoryFilter) {
        results = results.filter(product => product.category === categoryFilter);
    }
    
    // Filter by price
    if (priceFilter) {
        results = results.filter(product => {
            if (priceFilter === "0-500") return product.price >= 0 && product.price <= 500;
            if (priceFilter === "500-1000") return product.price > 500 && product.price <= 1000;
            if (priceFilter === "1000-3000") return product.price > 1000 && product.price <= 3000;
            if (priceFilter === "3000+") return product.price > 3000;
            return true;
        });
    }
    
    // Show results
    if (results.length === 0) {
        alert("No products found matching your criteria!");
        return;
    }
    
    // Scroll to first matching section
    if (categoryFilter) {
        const section = document.getElementById(categoryFilter);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    } else {
        alert(`Found ${results.length} products!\n\n${results.map(p => p.name + " - ₹" + p.price).join("\n")}`);
    }
}

// Copy coupon to clipboard
function copyCoupon(couponCode) {
    navigator.clipboard.writeText(couponCode).then(() => {
        alert("Coupon code '" + couponCode + "' copied to clipboard! ✅\n\nUse it during checkout for your discount.");
    }).catch(err => {
        // Fallback for older browsers
        const textArea = document.createElement("textarea");
        textArea.value = couponCode;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
        alert("Coupon code '" + couponCode + "' copied to clipboard! ✅\n\nUse it during checkout for your discount.");
    });
}

// Apply filters
function applyFilters() {
    searchProducts();
}

function addToCart(item, price) {
    cart.push({ item, price });
    subtotal += price;
    updateCart();
}

function updateCart() {
    let cartList = document.getElementById("cartItems");
    cartList.innerHTML = "";

    cart.forEach((product) => {
        let li = document.createElement("li");
        li.textContent = product.item + " - ₹" + product.price;
        cartList.appendChild(li);
    });

    document.getElementById("subtotal").innerText = subtotal;
}

function proceedToCheckout() {
    if (cart.length === 0) {
        alert("Cart is empty! Add items before proceeding.");
        return;
    }
    
    // Hide cart and payment, show billing
    document.getElementById("cart").style.display = "none";
    const paymentSection = document.getElementById("payment");
    if (paymentSection) {
        paymentSection.style.display = "none";
    }
    document.getElementById("billing").style.display = "block";
    
    // Populate billing
    populateBilling();
    
    // Scroll to billing section
    document.getElementById("billing").scrollIntoView({ behavior: 'smooth' });
}

function populateBilling() {
    // Copy items to billing
    let billingItems = document.getElementById("billingItems");
    billingItems.innerHTML = "";
    
    cart.forEach((product) => {
        let li = document.createElement("li");
        li.textContent = product.item + " - ₹" + product.price;
        billingItems.appendChild(li);
    });
    
    // Set subtotal
    document.getElementById("billingSubtotal").innerText = subtotal;
    
    // Reset delivery charges to default
    document.getElementById("deliveryOption").value = "standard";
    deliveryCharge = 50;
    
    // Update all calculations
    calculateBilling();
}

function updateDeliveryCharges() {
    const option = document.getElementById("deliveryOption").value;
    
    if (option === "standard") {
        deliveryCharge = 50;
    } else if (option === "express") {
        deliveryCharge = 150;
    } else if (option === "premium") {
        deliveryCharge = 250;
    }
    
    calculateBilling();
}

function updateDonation() {
    const selectedRadio = document.querySelector('input[name="donation"]:checked');
    const value = selectedRadio.value;
    
    if (value === "custom") {
        donationAmount = parseFloat(document.getElementById("customDonation").value) || 0;
    } else {
        donationAmount = parseFloat(value);
    }
    
    calculateBilling();
}

function calculateBilling() {
    // Calculate GST on subtotal + delivery
    const gstBase = subtotal + deliveryCharge;
    const gst = Math.round(gstBase * gstRate);
    
    // Total before donation
    const totalBeforeDonation = subtotal + deliveryCharge + gst;
    
    // Final total with donation
    const finalTotal = totalBeforeDonation + donationAmount;
    
    // Update display
    document.getElementById("deliveryCharges").innerText = deliveryCharge;
    document.getElementById("gstAmount").innerText = gst;
    document.getElementById("totalAmount").innerText = totalBeforeDonation;
    document.getElementById("donationDisplay").innerText = "Donation: ₹" + donationAmount;
    document.getElementById("finalTotalAmount").innerText = finalTotal;
}

function backToCart() {
    // Show cart, hide billing and payment
    document.getElementById("billing").style.display = "none";
    document.getElementById("cart").style.display = "block";
    const paymentSection = document.getElementById("payment");
    if (paymentSection) {
        paymentSection.style.display = "block";
    }
    
    // Scroll to cart section
    document.getElementById("cart").scrollIntoView({ behavior: 'smooth' });
}

function proceedToPayment() {
    const finalAmount = parseInt(document.getElementById("finalTotalAmount").innerText);
    const paymentMethod = prompt("Select Payment Method:\n1. UPI\n2. Credit/Debit Card\n3. Net Banking\n4. Cash on Delivery\n\nEnter 1-4:");
    
    if (paymentMethod) {
        const methods = ["UPI", "Credit/Debit Card", "Net Banking", "Cash on Delivery"];
        const selectedMethod = methods[paymentMethod - 1];
        
        if (selectedMethod) {
            alert("Order Summary:\n" +
                  "Subtotal: ₹" + subtotal + "\n" +
                  "Delivery: ₹" + deliveryCharge + "\n" +
                  "GST (5%): ₹" + document.getElementById("gstAmount").innerText + "\n" +
                  "Donation: ₹" + donationAmount + "\n" +
                  "---\n" +
                  "Final Amount: ₹" + finalAmount + "\n\n" +
                  "Payment Method: " + selectedMethod + "\n\n" +
                  "Thank you for your order!");
            
            // Reset for new order
            cart = [];
            subtotal = 0;
            donationAmount = 0;
            updateCart();
            backToCart();
        }
    }
}