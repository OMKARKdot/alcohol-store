let cart = [];
let subtotal = 0;
let deliveryCharge = 50; // Default standard delivery
let gstRate = 0.05; // 5% GST
let donationAmount = 0;

// User database (stored in localStorage)
let users = JSON.parse(localStorage.getItem('users')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Update navbar with user status
function updateNavbar() {
    const authButtons = document.querySelectorAll('.auth-btn');
    if (currentUser) {
        authButtons.forEach(btn => btn.style.display = 'none');
        const userGreeting = document.createElement('span');
        userGreeting.className = 'user-greeting';
        userGreeting.innerHTML = `👤 Welcome, ${currentUser.name}! <a href="javascript:void(0)" onclick="logout()" style="color: white; margin-left: 10px; cursor: pointer; font-weight: bold;">Logout</a>`;
        document.querySelector('.navbar-links').appendChild(userGreeting);
    }
}

// LOGIN MODAL FUNCTIONS
function openLoginModal() {
    document.getElementById('loginModal').classList.add('active');
    document.getElementById('signupModal').classList.remove('active');
}

function closeLoginModal() {
    document.getElementById('loginModal').classList.remove('active');
}

function openSignupModal() {
    document.getElementById('signupModal').classList.add('active');
    document.getElementById('loginModal').classList.remove('active');
}

function closeSignupModal() {
    document.getElementById('signupModal').classList.remove('active');
}

function toggleModals() {
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    
    if (loginModal.classList.contains('active')) {
        closeLoginModal();
        openSignupModal();
    } else {
        closeSignupModal();
        openLoginModal();
    }
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    
    if (event.target === loginModal) {
        closeLoginModal();
    }
    if (event.target === signupModal) {
        closeSignupModal();
    }
}

// HANDLE LOGIN
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Find user in database
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        if (rememberMe) {
            localStorage.setItem('rememberMe', 'true');
        }
        
        alert(`✅ Welcome back, ${user.name}!`);
        closeLoginModal();
        document.getElementById('loginForm').reset();
        updateNavbar();
        location.reload(); // Refresh to update navbar
    } else {
        alert('❌ Invalid email or password. Please try again!');
    }
}

// HANDLE SIGNUP
function handleSignup(event) {
    event.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const phone = document.getElementById('signupPhone').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    const agreeTerms = document.getElementById('agreeTerms').checked;
    
    // Validation
    if (password.length < 6) {
        alert('❌ Password must be at least 6 characters long!');
        return;
    }
    
    if (password !== confirmPassword) {
        alert('❌ Passwords do not match!');
        return;
    }
    
    if (!agreeTerms) {
        alert('❌ Please agree to the Terms & Conditions!');
        return;
    }
    
    // Check if email already exists
    if (users.find(u => u.email === email)) {
        alert('❌ Email already registered! Please login instead.');
        return;
    }
    
    // Check phone number format
    if (!/^\d{10}$/.test(phone)) {
        alert('❌ Please enter a valid 10-digit phone number!');
        return;
    }
    
    // Create new user
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        phone: phone,
        password: password,
        createdAt: new Date().toLocaleDateString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    alert(`✅ Account created successfully, ${name}! You can now login.`);
    document.getElementById('signupForm').reset();
    toggleModals(); // Switch to login modal
}

// LOGOUT
function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    localStorage.removeItem('rememberMe');
    alert('Logged out successfully!');
    location.reload();
}

// Check if user should be auto-logged in
function checkAutoLogin() {
    const rememberMe = localStorage.getItem('rememberMe');
    if (rememberMe && currentUser) {
        updateNavbar();
    }
}

// All products database with size variants and descriptions
const allProducts = [
    // Beer
    { name: "Corona", category: "beer", img: "corona.svg", sizes: { "250ml": 140, "650ml": 280 }, description: "Corona is a Mexican lager known for its light, crisp taste and iconic clear bottle. It's perfect for sunny days and beach gatherings." },
    { name: "Stella Artois", category: "beer", img: "stella.svg", sizes: { "250ml": 135, "650ml": 270 }, description: "Stella Artois is a Belgian pilsner with a rich history and smooth, balanced flavor. It's known for its distinctive taste and quality." },
    { name: "Foster's", category: "beer", img: "fosters.svg", sizes: { "250ml": 120, "650ml": 240 }, description: "Foster's is an Australian lager with a clean, refreshing taste. It's brewed to perfection and is a favorite for casual drinking." },
    { name: "Guinness", category: "beer", img: "guinness.svg", sizes: { "250ml": 150, "650ml": 300 }, description: "Guinness is an Irish stout with a distinctive dark color and creamy texture. It's known for its rich, complex flavor profile." },
    { name: "Miller", category: "beer", img: "miller.svg", sizes: { "250ml": 125, "650ml": 250 }, description: "Miller is an American lager with a smooth, crisp taste. It's one of the most popular beers in the US, known for its quality and consistency." },
    { name: "Coors", category: "beer", img: "coors.svg", sizes: { "250ml": 130, "650ml": 260 }, description: "Coors is an American lager brewed with pure Rocky Mountain spring water. It offers a clean, refreshing taste that's perfect for any occasion." },
    { name: "Beck's", category: "beer", img: "becks.svg", sizes: { "250ml": 140, "650ml": 280 }, description: "Beck's is a German pilsner with a crisp, clean taste. It's brewed according to traditional methods and is known for its quality and purity." },
    { name: "Peroni", category: "beer", img: "peroni.svg", sizes: { "250ml": 145, "650ml": 290 }, description: "Peroni is an Italian lager with a smooth, balanced flavor. It's known for its distinctive taste and is a favorite in Europe." },
    { name: "Hoegaarden", category: "beer", img: "hoegaarden.svg", sizes: { "250ml": 160, "650ml": 320 }, description: "Hoegaarden is a Belgian wheat beer with a cloudy appearance and fruity flavor. It's known for its unique taste and refreshing qualities." },
    { name: "Asahi", category: "beer", img: "asahi.svg", sizes: { "250ml": 135, "650ml": 270 }, description: "Asahi is a Japanese lager with a clean, crisp taste. It's one of Japan's most popular beers and is known for its quality and consistency." },
    { name: "Kingfisher", category: "beer", img: "kingfisher1.jpg", sizes: { "250ml": 90, "650ml": 180 }, description: "Kingfisher is India's premium lager beer known for its crisp taste and refreshing flavor. Brewed with the finest ingredients, it's the perfect choice for any occasion." },
    { name: "Budweiser", category: "beer", img: "budweiser1.jpg", sizes: { "250ml": 110, "650ml": 220 }, description: "Budweiser is a classic American lager with a smooth, balanced taste. It's the world's best-selling beer brand, loved for its clean and refreshing profile." },
    { name: "Heineken", category: "beer", img: "heineken.avif", sizes: { "250ml": 130, "650ml": 260 }, description: "Heineken is a Dutch premium lager with a distinctive green bottle. Known for its mild bitterness and smooth taste, it's a sophisticated choice for beer connoisseurs." },
    { name: "Bira 91", category: "beer", img: "bira.jpeg", sizes: { "250ml": 125, "650ml": 250 }, description: "Bira 91 is a premium Indian craft beer with a clean, crisp taste. It's brewed to perfection with a perfect blend of hops and malt for a unique experience." },
    { name: "Tuborg", category: "beer", img: "tuborg.jpeg", sizes: { "250ml": 90, "650ml": 180 }, description: "Tuborg is a Danish premium beer known for its golden color and balanced flavor profile. It offers a refreshing and smooth drinking experience every time." },
    { name: "Carlsberg", category: "beer", img: "carlsberg.jpeg", sizes: { "250ml": 115, "650ml": 230 }, description: "Carlsberg is a legendary Danish lager with a rich brewing heritage. It's crafted with premium ingredients and is known for its smooth, malty taste." },
    
    // Whisky
    { name: "Royal Stag", category: "whisky", img: "royalstag.jpeg", sizes: { "180ml": 250, "360ml": 750, "720ml": 1500 }, description: "Royal Stag is India's most loved blended whisky with a rich, smooth taste. It's aged to perfection and known for its distinctive flavor and quality." },
    { name: "Blenders Pride", category: "whisky", img: "blenders pride.jpeg", sizes: { "180ml": 400, "360ml": 1200, "720ml": 2400 }, description: "Blenders Pride is a premium blended whisky with a smooth and sophisticated taste. It's expertly crafted to deliver a memorable drinking experience." },
    { name: "Imperial Blue Whisky", category: "whisky", img: "imperial.jpeg", sizes: { "180ml": 267, "360ml": 800, "720ml": 1600 }, description: "Imperial Blue is known for its smooth, mellow taste and elegant finish. It's a perfect choice for those who appreciate quality whisky at an affordable price." },
    { name: "Black Dog Reserve", category: "whisky", img: "black dog.jpeg", sizes: { "180ml": 1333, "360ml": 4000, "720ml": 8000 }, description: "Black Dog Reserve is a premium ultra-aged whisky with exceptional depth and complexity. It's crafted for connoisseurs who appreciate fine spirits." },
    { name: "Antiquity Blue Whisky", category: "whisky", img: "antiquity.jpg", sizes: { "180ml": 667, "360ml": 2000, "720ml": 4000 }, description: "Antiquity Blue is a premium blended whisky with a rich, complex flavor. It's known for its smooth taste and elegant finish that lingers on the palate." },
    { name: "Paul John Brilliance Whisky", category: "whisky", img: "Paul John Brilliance.jpeg", sizes: { "180ml": 2077, "360ml": 6230, "720ml": 12460 }, description: "Paul John Brilliance is an exceptional single malt Indian whisky. It's aged in ex-bourbon barrels and offers a complex, sophisticated taste profile." },
    { name: "Jameson Irish Whiskey", category: "whisky", img: "jameson.jpeg", sizes: { "180ml": 1200, "360ml": 2400, "720ml": 4800 }, description: "Jameson Irish Whiskey is a triple-distilled Irish whiskey known for its smooth, balanced flavor and distinctive taste. Perfect for sipping or mixing." },
    { name: "Jack Daniel's", category: "whisky", img: "jack_daniels.jpeg", sizes: { "180ml": 1500, "360ml": 3000, "720ml": 6000 }, description: "Jack Daniel's is a classic Tennessee whiskey with a rich, smoky flavor. It's aged in charcoal mellowed oak barrels for a unique taste experience." },
    { name: "Glenfiddich 12 Year Old", category: "whisky", img: "glenfiddich.jpeg", sizes: { "180ml": 2500, "360ml": 5000, "720ml": 10000 }, description: "Glenfiddich 12 Year Old is a premium single malt Scotch whisky with fruity and floral notes. Aged for 12 years in oak casks for exceptional quality." },
    { name: "Johnnie Walker Blue Label", category: "whisky", img: "johnnie_blue.jpeg", sizes: { "180ml": 5000, "360ml": 10000, "720ml": 20000 }, description: "Johnnie Walker Blue Label is an ultra-premium blended Scotch whisky, crafted from rare whiskies and aged to perfection. A true luxury experience." },
    { name: "Macallan 12 Year Old", category: "whisky", img: "macallan.jpeg", sizes: { "180ml": 3000, "360ml": 6000, "720ml": 12000 }, description: "The Macallan 12 Year Old is a fine single malt Scotch whisky with rich sherry oak flavors and a smooth, elegant finish." },
    { name: "Jim Beam", category: "whisky", img: "jim_beam.jpeg", sizes: { "180ml": 1000, "360ml": 2000, "720ml": 4000 }, description: "Jim Beam is a classic American bourbon whiskey with a smooth, vanilla-infused taste. Perfect for cocktails or neat sipping." },
    { name: "Ballantine's Finest", category: "whisky", img: "ballantines_finest.jpeg", sizes: { "180ml": 800, "360ml": 1600, "720ml": 3200 }, description: "Ballantine's Finest is a well-balanced blended Scotch whisky with a smooth, mellow flavor profile. Ideal for everyday enjoyment." },
    { name: "Glenlivet 12 Year Old", category: "whisky", img: "glenlivet.jpeg", sizes: { "180ml": 2200, "360ml": 4400, "720ml": 8800 }, description: "The Glenlivet 12 Year Old is a single malt Scotch whisky with fresh, fruity aromas and a creamy texture. A benchmark of quality." },
    { name: "Maker's Mark", category: "whisky", img: "makers_mark.jpeg", sizes: { "180ml": 1400, "360ml": 2800, "720ml": 5600 }, description: "Maker's Mark is a handcrafted Kentucky bourbon with a smooth, rich flavor and distinctive red wax seal. Known for its wheated mash bill." },

    { name: "Johnnie Walker Black", category: "scotch", img: "johnnie walkar black.jpeg", sizes: { "180ml": 1067, "360ml": 3200, "720ml": 6400 }, description: "Johnnie Walker Black is an iconic blended Scotch whisky with 12 years of age. It offers a smooth, rich taste with hints of oak and smoke." },
    { name: "Chivas Regal", category: "scotch", img: "chivas regal.jpeg", sizes: { "180ml": 1267, "360ml": 3800, "720ml": 7600 }, description: "Chivas Regal is a premium blended Scotch whisky known for its smooth, refined taste. It's crafted with rare malt whiskies and aged to perfection." },
    { name: "The Glenwalk Scotch", category: "scotch", img: "The Glenwalk Scotch.jpeg", sizes: { "180ml": 533, "360ml": 1600, "720ml": 3200 }, description: "The Glenwalk Scotch is a quality single malt whisky with a smooth and approachable flavor profile. It's perfect for those discovering premium Scotch." },
    { name: "Johnnie Walker Red Label", category: "scotch", img: "Johnnie Walker Red Label.jpeg", sizes: { "180ml": 943, "360ml": 2830, "720ml": 5660 }, description: "Johnnie Walker Red Label is a classic blended Scotch known for its bold, vibrant taste. It's versatile and great for both neat and cocktail enjoyment." },
    { name: "Ballantine's", category: "scotch", img: "Ballantine's.jpeg", sizes: { "180ml": 1883, "360ml": 5650, "720ml": 11300 }, description: "Ballantine's is a premium blended Scotch whisky with a rich heritage. It offers a smooth, complex taste with a warm, lingering finish." },
    { name: "Teacher's Highland Cream", category: "scotch", img: "Teacher's Highland Cream.jpeg", sizes: { "180ml": 677, "360ml": 2030, "720ml": 4060 }, description: "Teacher's Highland Cream is a well-balanced blended Scotch with a smooth, creamy taste. It's crafted from carefully selected highland whiskies." },
    { name: "Glenmorangie Original", category: "scotch", img: "glenmorangie.jpeg", sizes: { "180ml": 2800, "360ml": 5600, "720ml": 11200 }, description: "Glenmorangie Original is a single malt Scotch whisky with a rich, fruity flavor and a smooth finish. Aged in bourbon barrels for exceptional quality." },
    { name: "Lagavulin 16 Year Old", category: "scotch", img: "lagavulin.jpeg", sizes: { "180ml": 4500, "360ml": 9000, "720ml": 18000 }, description: "Lagavulin 16 Year Old is a peaty single malt Scotch whisky with intense smoky flavors and a long, lingering finish. A true Islay classic." },
    { name: "Laphroaig Quarter Cask", category: "scotch", img: "laphroaig.jpeg", sizes: { "180ml": 3200, "360ml": 6400, "720ml": 12800 }, description: "Laphroaig Quarter Cask is a heavily peated single malt Scotch whisky with medicinal and smoky notes. Finished in quarter casks for added complexity." },
    { name: "Talisker 10 Year Old", category: "scotch", img: "talisker.jpeg", sizes: { "180ml": 2900, "360ml": 5800, "720ml": 11600 }, description: "Talisker 10 Year Old is a single malt Scotch whisky from the Isle of Skye, known for its peppery, smoky character and maritime influence." },
    { name: "Bowmore 12 Year Old", category: "scotch", img: "bowmore.jpeg", sizes: { "180ml": 2600, "360ml": 5200, "720ml": 10400 }, description: "Bowmore 12 Year Old is a single malt Scotch whisky with a balance of peat smoke and sweet malt. Aged in bourbon barrels for a smooth taste." },
    { name: "Ardbeg Uigeadail", category: "scotch", img: "ardbeg.jpeg", sizes: { "180ml": 3800, "360ml": 7600, "720ml": 15200 }, description: "Ardbeg Uigeadail is a peaty single malt Scotch whisky with notes of dark chocolate and smoke. Finished in French oak for added sweetness." },
    { name: "Highland Park 12 Year Old", category: "scotch", img: "highland_park.jpeg", sizes: { "180ml": 3100, "360ml": 6200, "720ml": 12400 }, description: "Highland Park 12 Year Old is a single malt Scotch whisky with heather honey and smoky peat. Aged in sherry casks for a rich flavor." },
    { name: "Springbank 10 Year Old", category: "scotch", img: "springbank.jpeg", sizes: { "180ml": 3500, "360ml": 7000, "720ml": 14000 }, description: "Springbank 10 Year Old is a single malt Scotch whisky with a complex profile of fruit, smoke, and salt. A Campbeltown classic." },
    { name: "Caol Ila 12 Year Old", category: "scotch", img: "caol_ila.jpeg", sizes: { "180ml": 2400, "360ml": 4800, "720ml": 9600 }, description: "Caol Ila 12 Year Old is a peaty single malt Scotch whisky with maritime notes and a smooth, smoky finish. Perfect for whisky enthusiasts." },

    // Rum
    { name: "Bacardi", category: "rum", img: "bacardi.webp", sizes: { "180ml": 500, "360ml": 1500, "720ml": 3000 }, description: "Bacardi is the world's most awarded rum with a light, clean taste. It's perfect for mixed drinks or enjoyed neat for a smooth rum experience." },
    { name: "Captain Morgan", category: "rum", img: "captain.webp", sizes: { "180ml": 600, "360ml": 1800, "720ml": 3600 }, description: "Captain Morgan is a spiced rum known for its rich, warming spice notes. It's ideal for creating classic cocktails or enjoying with your favorite mixer." },
    { name: "Old Monk", category: "rum", img: "old monk.webp", sizes: { "180ml": 300, "360ml": 900, "720ml": 1800 }, description: "Old Monk is India's most popular rum with a rich, smooth taste. It's aged to perfection and known for its exceptional quality and value." },
    { name: "Malibu", category: "rum", img: "malibu.webp", sizes: { "180ml": 533, "360ml": 1600, "720ml": 3200 }, description: "Malibu is a coconut-flavored rum that's light, smooth, and tropical. It's perfect for fruity cocktails and brings a taste of the Caribbean." },
    { name: "Ronrico", category: "rum", img: "ronrico.webp", sizes: { "180ml": 467, "360ml": 1400, "720ml": 2800 }, description: "Ronrico is a premium Puerto Rican rum with a smooth, balanced flavor. It's crafted with superior ingredients for an authentic rum experience." },
    { name: "Havana Club", category: "rum", img: "Havana Club.webp", sizes: { "180ml": 667, "360ml": 2000, "720ml": 4000 }, description: "Havana Club is a Cuban rum with a distinctive, smooth taste. It's renowned for its quality and is perfect for traditional rum cocktails." }
];

// Live search functionality
function liveSearch(searchTerm) {
    const searchInput = searchTerm.trim().toLowerCase();
    const resultsContainer = document.getElementById("searchResults");
    
    if (searchInput.length === 0) {
        resultsContainer.style.display = "none";
        return;
    }
    
    // First, try to find products that START with the search term
    let filtered = allProducts.filter(product => 
        product.name.toLowerCase().startsWith(searchInput)
    );
    
    // If no products start with the term, find products that contain the term
    if (filtered.length === 0) {
        filtered = allProducts.filter(product =>
            product.name.toLowerCase().includes(searchInput) ||
            product.category.toLowerCase().includes(searchInput) ||
            (searchInput === "whisky" && product.category === "scotch")
        );
    }
    
    if (filtered.length === 0) {
        resultsContainer.innerHTML = '<div class="search-result-item" style="padding: 10px; color: #999; text-align: center;">No products found</div>';
        resultsContainer.style.display = "block";
        return;
    }
    
    resultsContainer.innerHTML = filtered.map(product => `
        <div class="search-result-item" onclick="closeSearchDropdown(); openProductDetail('${product.name}'); event.stopPropagation();" style="cursor: pointer; transition: background-color 0.2s;" onmouseover="this.style.backgroundColor='#f0f0f0'" onmouseout="this.style.backgroundColor='transparent'">
            <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                <div>
                    <div class="result-name" style="font-weight: bold; color: #333;">${highlightMatch(product.name, searchInput)}</div>
                    <div class="result-category" style="font-size: 12px; color: #888;">${product.category.toUpperCase()}</div>
                </div>
                <div class="result-price" style="color: rgb(55, 184, 0); font-weight: bold; font-size: 14px;">₹${product.sizes ? Object.values(product.sizes)[0] : product.price}</div>
            </div>
        </div>
    `).join('');
    
    resultsContainer.style.display = "block";
}

// Highlight matching text in search results
function highlightMatch(text, searchTerm) {
    if (!searchTerm) return text;
    const regex = new RegExp(`^(${searchTerm})`, 'i');
    return text.replace(regex, '<strong style="color: #0D9488;">$1</strong>') + (text.length > searchTerm.length ? text.substring(searchTerm.length) : '');
}

// Close search dropdown
function closeSearchDropdown() {
    document.getElementById("searchResults").style.display = "none";
    document.getElementById("searchInput").value = "";
}

// Clear search
function clearSearch() {
    document.getElementById("searchInput").value = "";
    document.getElementById("searchResults").style.display = "none";
    document.getElementById("categoryFilter").value = "";
    document.getElementById("priceFilter").value = "";
}

// Open search results page (Flipkart style)
function openSearchResultsPage(searchTerm) {
    const searchInput = searchTerm.trim().toLowerCase();
    
    const filtered = allProducts.filter(product =>
        product.name.toLowerCase().includes(searchInput) ||
        product.category.toLowerCase().includes(searchInput) ||
        (searchInput === "whisky" && product.category === "scotch")
    );
    
    const resultsContainer = document.getElementById("searchResultsContainer");
    resultsContainer.innerHTML = "";
    
    if (filtered.length === 0) {
        resultsContainer.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; font-size: 18px; color: #666;">No products found</div>';
    } else {
        resultsContainer.innerHTML = filtered.map(product => `
            <div class="search-product-card" style="background: white; border-radius: 8px; padding: 15px; box-shadow: 0 1px 4px rgba(0,0,0,0.1); transition: transform 0.3s; cursor: pointer;" onmouseover="this.style.transform='translateY(-5px)'" onmouseout="this.style.transform='translateY(0)'">
                <img src="${product.img}" alt="${product.name}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 5px; margin-bottom: 10px;">
                <h4 style="color: #333; margin: 8px 0; font-size: 14px; font-weight: bold;">${product.name}</h4>
                <p style="color: #888; font-size: 12px; margin: 5px 0;">${product.category.toUpperCase()}</p>
                <p style="color: rgb(55, 184, 0); font-size: 14px; font-weight: bold; margin: 8px 0;">Price: ₹${product.sizes ? Object.values(product.sizes)[0] : product.price}</p>
                <button onclick="addToCartFromSearch('${product.name}')" style="width: 100%; background-color: #0D9488; color: white; border: none; padding: 10px; border-radius: 5px; cursor: pointer; font-weight: bold; font-size: 14px; transition: background-color 0.3s;" onmouseover="this.style.backgroundColor='#0a7a75'" onmouseout="this.style.backgroundColor='#0D9488'">Add to Cart</button>
            </div>
        `).join('');
    }
    
    // Hide search dropdown and show results page
    document.getElementById("searchResults").style.display = "none";
    document.getElementById("searchResultsPage").style.display = "block";
    document.body.style.overflow = "hidden";
}

// Close search results page
function closeSearchPage() {
    document.getElementById("searchResultsPage").style.display = "none";
    document.getElementById("searchInput").value = "";
    document.getElementById("searchResults").style.display = "none";
    document.body.style.overflow = "auto";
}

// Add to cart from search page
function addToCartFromSearch(productName) {
    const product = allProducts.find(p => p.name === productName);
    
    if (!product) {
        alert('Product not found!');
        return;
    }
    
    // If product has sizes, show size selection
    if (product.sizes) {
        // Find the size selector and trigger it
        const sizeSelectId = `size-${productName.replace(/\s+/g, '-')}`;
        const sizeSelect = document.getElementById(sizeSelectId);
        
        if (sizeSelect) {
            alert(`Please select a size for ${productName}`);
            closeSearchPage();
            // Scroll to product
            document.getElementById("cart").scrollIntoView({ behavior: 'smooth' });
        } else {
            // Direct add to cart if size selector not found
            const defaultSize = Object.keys(product.sizes)[0];
            const price = product.sizes[defaultSize];
            
            cart.push({ 
                item: productName, 
                price: price, 
                image: product.img,
                size: defaultSize
            });
            subtotal += price;
            updateCart();
            alert(`✅ ${productName} (${defaultSize}) added to cart!`);
            closeSearchPage();
        }
    } else {
        // Old format products without sizes
        const price = product.price || 0;
        cart.push({ item: productName, price: price, image: product.img });
        subtotal += price;
        updateCart();
        alert(`✅ ${productName} added to cart!`);
        closeSearchPage();
    }
}

// Main search function
function searchProducts() {
    const searchTerm = document.getElementById("searchInput").value.toLowerCase();
    const categoryFilter = document.getElementById("categoryFilter").value;
    const priceFilter = document.getElementById("priceFilter").value;

    let results = allProducts;

    // Filter by search term (include name and category)
    if (searchTerm) {
        results = results.filter(product =>
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm) ||
            (searchTerm === "whisky" && product.category === "scotch")
        );
    }

    // Filter by category
    if (categoryFilter) {
        results = results.filter(product => product.category === categoryFilter);
    }

    // Filter by price (use minimum price from sizes)
    if (priceFilter) {
        results = results.filter(product => {
            const minPrice = Math.min(...Object.values(product.sizes));
            if (priceFilter === "0-500") return minPrice >= 0 && minPrice <= 500;
            if (priceFilter === "500-1000") return minPrice > 500 && minPrice <= 1000;
            if (priceFilter === "1000-3000") return minPrice > 1000 && minPrice <= 3000;
            if (priceFilter === "3000+") return minPrice > 3000;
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
        alert(`Found ${results.length} products!\n\n${results.map(p => p.name + " - ₹" + Math.min(...Object.values(p.sizes))).join("\n")}`);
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
    // Find product image from database
    const product = allProducts.find(p => p.name === item);
    const image = product ? product.img : 'default.jpg';
    
    cart.push({ item, price, image });
    subtotal += price;
    updateCart();
}

function updateCart() {
    let cartList = document.getElementById("cartItems");
    cartList.innerHTML = "";

    cart.forEach((product, index) => {
        // Find product details from allProducts
        const productDetails = allProducts.find(p => p.name === product.item);
        const category = productDetails ? productDetails.category.toUpperCase() : 'PRODUCT';
        
        let li = document.createElement("li");
        li.className = "cart-item-container";
        li.innerHTML = `
            <div class="cart-item">
                <img src="${product.image}" alt="${product.item}" class="cart-item-image">
                <div class="cart-item-details">
                    <h4 class="cart-item-name">${product.item}</h4>
                    <p class="cart-item-category" style="color: #888; font-size: 12px;">Category: ${category}</p>
                    <p class="cart-item-size" style="color: #666; font-size: 13px;">Size: ${product.size || '750ml'}</p>
                    <p class="cart-item-price" style="color: rgb(55, 184, 0); font-weight: bold; font-size: 14px;">Price: ₹${product.price}</p>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${index})">✕ Remove</button>
            </div>
        `;
        cartList.appendChild(li);
    });

    document.getElementById("subtotal").innerText = subtotal;
}

function removeFromCart(index) {
    subtotal -= cart[index].price;
    cart.splice(index, 1);
    updateCart();
    alert('Product removed from cart!');
}

// Handle size selection and price update
function updateSizePrice(productName) {
    const sizeSelect = document.getElementById(`size-${productName.replace(/\s+/g, '-')}`);
    const priceDisplay = document.getElementById(`price-${productName.replace(/\s+/g, '-')}`);
    
    if (sizeSelect && priceDisplay) {
        const product = allProducts.find(p => p.name === productName);
        if (product) {
            const selectedSize = sizeSelect.value;
            const price = product.sizes[selectedSize];
            priceDisplay.textContent = `₹${price}`;
        }
    }
}

// Add to cart with size selection
function addToCartWithSize(productName) {
    const sizeSelect = document.getElementById(`size-${productName.replace(/\s+/g, '-')}`);
    const product = allProducts.find(p => p.name === productName);
    
    if (!sizeSelect || !product) {
        alert('Error: Product not found!');
        return;
    }
    
    const selectedSize = sizeSelect.value;
    const price = product.sizes[selectedSize];
    
    if (!price) {
        alert('Please select a size!');
        return;
    }
    
    // Add to cart with size information
    cart.push({ 
        item: productName, 
        price: price, 
        image: product.img,
        size: selectedSize
    });
    subtotal += price;
    updateCart();
    alert(`✅ ${productName} (${selectedSize}) added to cart!`);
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

function continueShopping() {
    // Hide billing, show cart
    document.getElementById("billing").style.display = "none";
    document.getElementById("cart").style.display = "block";
    
    // Scroll back to top
    document.getElementById("cart").scrollIntoView({ behavior: 'smooth' });
}

function populateBilling() {
    // Copy items to billing
    let billingItems = document.getElementById("billingItems");
    billingItems.innerHTML = "";
    
    cart.forEach((product, index) => {
        // Find product details from allProducts
        const productDetails = allProducts.find(p => p.name === product.item);
        const category = productDetails ? productDetails.category.toUpperCase() : 'PRODUCT';
        
        let li = document.createElement("li");
        li.className = "billing-item-container";
        li.innerHTML = `
            <div class="billing-item">
                <img src="${product.image}" alt="${product.item}" class="billing-item-image">
                <div class="billing-item-details">
                    <h4 class="billing-item-name">${product.item}</h4>
                    <p class="billing-item-category" style="color: #888; font-size: 12px;">Category: ${category}</p>
                    <p class="billing-item-size" style="color: #666; font-size: 13px;">Size: ${product.size || '750ml'}</p>
                    <p class="billing-item-price" style="color: rgb(55, 184, 0); font-weight: bold;">₹${product.price}</p>
                </div>
            </div>
        `;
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

// Toggle More Page
function toggleMorePage() {
    const morePage = document.getElementById('more-page');
    morePage.classList.toggle('active');
}

// Close More page when clicking outside the container
document.addEventListener('click', function(event) {
    const morePage = document.getElementById('more-page');
    if (morePage && event.target === morePage) {
        morePage.classList.remove('active');
    }
});

// Initialize on page load
window.addEventListener('load', function() {
    checkAutoLogin();
});

// PRODUCT DETAIL PAGE FUNCTIONS
function openProductDetail(productName) {
    const product = allProducts.find(p => p.name === productName);
    
    if (!product) {
        alert('Product not found!');
        return;
    }
    
    // Populate product details
    document.getElementById('productDetailImage').src = product.img;
    document.getElementById('productDetailName').textContent = product.name;
    document.getElementById('productDetailCategory').textContent = product.category.toUpperCase();
    document.getElementById('productDetailDescription').textContent = product.description;
    
    // Populate size options
    const sizeSelect = document.getElementById('productDetailSize');
    sizeSelect.innerHTML = '<option value="">Choose a size...</option>';
    
    if (product.sizes) {
        Object.entries(product.sizes).forEach(([size, price]) => {
            const option = document.createElement('option');
            option.value = size;
            option.textContent = `${size} - ₹${price}`;
            sizeSelect.appendChild(option);
        });
    }
    
    // Set initial price
    updateProductDetailPrice();
    
    // Show product detail page
    document.getElementById('productDetailPage').style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Store current product for later use
    window.currentDetailProduct = productName;
}

function closeProductDetail() {
    document.getElementById('productDetailPage').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function updateProductDetailPrice() {
    const sizeSelect = document.getElementById('productDetailSize');
    const product = allProducts.find(p => p.name === window.currentDetailProduct);
    
    if (!product || !sizeSelect.value) {
        document.getElementById('productDetailPrice').textContent = '₹0';
        return;
    }
    
    const price = product.sizes[sizeSelect.value];
    document.getElementById('productDetailPrice').textContent = `₹${price}`;
}

function addToCartFromDetail() {
    const sizeSelect = document.getElementById('productDetailSize');
    const product = allProducts.find(p => p.name === window.currentDetailProduct);
    
    if (!product) {
        alert('Product not found!');
        return;
    }
    
    if (!sizeSelect.value) {
        alert('Please select a size!');
        return;
    }
    
    const selectedSize = sizeSelect.value;
    const price = product.sizes[selectedSize];
    
    cart.push({ 
        item: product.name, 
        price: price, 
        image: product.img,
        size: selectedSize
    });
    subtotal += price;
    updateCart();
    
    alert(`✅ ${product.name} (${selectedSize}) added to cart!`);
    closeProductDetail();
}

function buyNowFromDetail() {
    const sizeSelect = document.getElementById('productDetailSize');
    const product = allProducts.find(p => p.name === window.currentDetailProduct);
    
    if (!product) {
        alert('Product not found!');
        return;
    }
    
    if (!sizeSelect.value) {
        alert('Please select a size!');
        return;
    }
    
    const selectedSize = sizeSelect.value;
    const price = product.sizes[selectedSize];
    
    // Add to cart
    cart.push({ 
        item: product.name, 
        price: price, 
        image: product.img,
        size: selectedSize
    });
    subtotal += price;
    updateCart();
    
    // Close detail page and proceed to checkout
    closeProductDetail();
    alert(`✅ ${product.name} (${selectedSize}) added to cart!`);
    proceedToCheckout();
}

// IMAGE LIGHTBOX FUNCTIONS
function openLightbox(imageSrc) {
    document.getElementById('lightboxImage').src = imageSrc;
    document.getElementById('imageLightbox').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    document.getElementById('imageLightbox').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close lightbox when clicking outside the image
document.addEventListener('DOMContentLoaded', function() {
    const lightbox = document.getElementById('imageLightbox');
    if (lightbox) {
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }
    
    // Close lightbox with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeLightbox();
        }
    });
});