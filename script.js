document.addEventListener('DOMContentLoaded', () => {
    // Vanilla Tilt for product cards
    VanillaTilt.init(document.querySelectorAll(".product-card"), {
        max: 8,
        speed: 400,
        glare: true,
        "max-glare": 0.2,
    });

    // Dark Mode Toggle
    const darkToggle = document.getElementById('darkToggle');
    if (darkToggle) {
        darkToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDarkMode = document.body.classList.contains('dark-mode');
            localStorage.setItem('darkMode', isDarkMode);
            darkToggle.textContent = isDarkMode ? '☀️' : '🌙';
        });

        // Check for saved dark mode preference
        const savedDarkMode = localStorage.getItem('darkMode');
        if (savedDarkMode === 'true') {
            document.body.classList.add('dark-mode');
            darkToggle.textContent = '☀️';
        } else {
            darkToggle.textContent = '🌙';
        }
    }

    // Checkout Dropdown Functionality
    const checkoutLink = document.getElementById('checkoutLink');
    const checkoutDropdown = document.getElementById('checkoutDropdown');
    const closeCheckout = document.getElementById('closeCheckout');
    const checkoutContent = document.getElementById('checkoutContent');
    const checkoutTotalSpan = document.getElementById('checkoutTotal');
    const checkoutFooter = document.getElementById('checkoutFooter');
    const checkoutEmpty = document.getElementById('checkoutEmpty');
    const btnCheckout = document.getElementById('btnCheckout');

    // --- NEW: Notification container ---
    const notificationContainer = document.createElement('div');
    notificationContainer.id = 'notification-container';
    document.body.appendChild(notificationContainer);
    // --- END NEW ---

    let cart = [];

    // Function to update the cart display
    function updateCartDisplay() {
        checkoutContent.innerHTML = '';
        if (cart.length === 0) {
            checkoutEmpty.style.display = 'block';
            checkoutFooter.style.display = 'none';
            btnCheckout.style.display = 'none';
        } else {
            checkoutEmpty.style.display = 'none';
            checkoutFooter.style.display = 'flex';
            btnCheckout.style.display = 'block';
            let total = 0;
            cart.forEach(item => {
                const itemElement = document.createElement('div');
                itemElement.classList.add('checkout-item');
                itemElement.innerHTML = `
                    <span class="checkout-item-name">${item.name}</span>
                    <span class="checkout-item-qty">x${item.quantity}</span>
                    <span class="checkout-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
                `;
                checkoutContent.appendChild(itemElement);
                total += item.price * item.quantity;
            });
            checkoutTotalSpan.textContent = total.toFixed(2);
        }
    }

    // --- NEW: Function to show on-page notification ---
    function showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.classList.add('notification', `notification-${type}`, 'animate__animated', 'animate__fadeInDown');
        notification.textContent = message;
        notificationContainer.appendChild(notification);

        setTimeout(() => {
            notification.classList.remove('animate__fadeInDown');
            notification.classList.add('animate__fadeOutUp');
            notification.addEventListener('animationend', () => {
                notification.remove();
            }, { once: true });
        }, 3000); // Notification disappears after 3 seconds
    }
    // --- END NEW ---

    // Function to add a product to the cart
    function addProductToCart(productName, productPrice) {
        const existingItem = cart.find(item => item.name === productName);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ name: productName, price: productPrice, quantity: 1 });
        }
        updateCartDisplay();
        showCheckoutDropdown(); // Show cart after adding item
        showNotification(`"${productName}" added to cart! Check your cart.`, 'success'); // On-page message
    }

    // Function to show the checkout dropdown
    function showCheckoutDropdown() {
        checkoutDropdown.style.display = 'flex';
        checkoutDropdown.classList.add('animate__animated', 'animate__fadeInRight');
    }

    // Function to hide the checkout dropdown
    function hideCheckoutDropdown() {
        checkoutDropdown.classList.remove('animate__animated', 'animate__fadeInRight');
        checkoutDropdown.classList.add('animate__animated', 'animate__fadeOutRight');
        checkoutDropdown.addEventListener('animationend', () => {
            checkoutDropdown.style.display = 'none';
            checkoutDropdown.classList.remove('animate__animated', 'animate__fadeOutRight');
        }, { once: true });
    }

    // Open checkout dropdown
    if (checkoutLink) {
        checkoutLink.addEventListener('click', (e) => {
            e.preventDefault();
            if (checkoutDropdown.style.display === 'flex') {
                hideCheckoutDropdown();
            } else {
                showCheckoutDropdown();
            }
        });
    }

    // Close checkout dropdown
    if (closeCheckout) {
        closeCheckout.addEventListener('click', hideCheckoutDropdown);
    }

    // Close dropdown if clicked outside
    document.addEventListener('click', (e) => {
        if (!checkoutDropdown.contains(e.target) && !checkoutLink.contains(e.target) && checkoutDropdown.style.display === 'flex') {
            hideCheckoutDropdown();
        }
    });

    // Handle "Add to Cart" and "Buy Now" clicks
    document.querySelectorAll('.product-card').forEach(card => {
        const productName = card.querySelector('.product-name').textContent;
        const productPriceText = card.querySelector('.product-price').textContent;
        const productPrice = parseFloat(productPriceText.replace('$', ''));

        const addToCartBtn = card.querySelector('.add-to-cart-btn');
        const buyNowBtn = card.querySelector('.buy-now-btn');

        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', () => {
                addProductToCart(productName, productPrice);
            });
        }

        if (buyNowBtn) {
            buyNowBtn.addEventListener('click', () => {
                addProductToCart(productName, productPrice);
                // The item is added to the cart, cart dropdown appears, and on-page message shows.
                // No additional action needed as per your request "it goes to the cart and displays a msg".
            });
        }
    });

    // Exit Intent Popup
    document.addEventListener('mouseleave', (e) => {
        if (e.clientY < 10) { // If mouse moves close to the top of the viewport
            if (!sessionStorage.getItem('exitMessageShown')) { // Using sessionStorage for current session
                showNotification('Don\'t leave yet! Grab a deal before you go!', 'info'); // On-page message for exit
                sessionStorage.setItem('exitMessageShown', 'true'); // Set a flag so it doesn't show repeatedly in this session
            }
        }
    });

    // Initialize cart display on load
    updateCartDisplay();
});
const stars = document.querySelectorAll(".stars span");
const ratingInput = document.getElementById("rating");
const form = document.getElementById("reviewForm");
const reviewsList = document.getElementById("reviewsList");

stars.forEach(star => {
  star.addEventListener("click", () => {
    ratingInput.value = star.dataset.value;
    stars.forEach(s => s.classList.remove("active"));
    star.classList.add("active");
    let prev = star.previousElementSibling;
    while (prev) {
      prev.classList.add("active");
      prev = prev.previousElementSibling;
    }
  });
});

form.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const review = document.getElementById("review").value;
  const rating = ratingInput.value;

  if (!rating) {
    alert("Please select a star rating!");
    return;
  }

  const card = document.createElement("div");
  card.classList.add("review-card");
  card.innerHTML = `
    <h3>${name}</h3>
    <div class="stars-display">${"★".repeat(rating)}${"☆".repeat(5 - rating)}</div>
    <p>${review}</p>
  `;

  reviewsList.prepend(card); // new reviews show on top
  form.reset();
  stars.forEach(s => s.classList.remove("active"));
});
