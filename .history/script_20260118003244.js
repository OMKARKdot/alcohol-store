let cart = [];
let subtotal = 0;
let deliveryCharge = 50; // Default standard delivery
let gstRate = 0.05; // 5% GST
let donationAmount = 0;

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