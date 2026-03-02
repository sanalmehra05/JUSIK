document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');

            // Toggle icon from bars to times (X)
            const icon = mobileMenuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });

        // Close menu when a link is clicked
        const links = document.querySelectorAll('.nav-link');
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            });
        });
    }

    // Scroll Spin Text Animation
    const spinTextElement = document.getElementById('spinText');
    if (spinTextElement) {
        const lines = spinTextElement.querySelectorAll('.line');
        const spinningLetters = [];

        lines.forEach(line => {
            const text = line.innerText;
            line.innerHTML = '';

            let letterIndex = 0;
            text.split('').forEach(char => {
                const span = document.createElement('span');

                // Keep spaces to maintain vertical spacing, but they won't visibly spin
                span.innerText = char === ' ' ? '\u00A0' : char;
                span.classList.add('char');

                // For a spiral effect, offset each letter's starting rotation based on its position index
                span.dataset.spinInfo = letterIndex * 30; // 30 degrees offset per letter
                spinningLetters.push(span);

                line.appendChild(span);
                letterIndex++;
            });
        });

        window.addEventListener('scroll', () => {
            const rect = spinTextElement.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            if (rect.top < windowHeight && rect.bottom > 0) {
                const scrollProgress = 1 - (rect.bottom / (windowHeight + rect.height));

                spinningLetters.forEach((letter) => {
                    const offset = parseFloat(letter.dataset.spinInfo);
                    // Spin horizontally using rotateY. Multiply scrollProgress by a large number for multiple spins.
                    const rotation = (scrollProgress * 1440) - offset; // 1440 = 4 full rotations
                    letter.style.transform = `rotateY(${rotation}deg)`;
                });
            }
        });
    }

    // --- Online Ordering System Demo ---
    let cart = JSON.parse(localStorage.getItem('jusik_cart')) || [];

    // DOM Elements
    const cartToggle = document.getElementById('cartToggle');
    const cartBadge = document.getElementById('cartBadge');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartTotal = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const checkoutModal = document.getElementById('checkoutModal');
    const closeModalBtn = document.getElementById('closeModalBtn');

    const saveCart = () => {
        localStorage.setItem('jusik_cart', JSON.stringify(cart));
        updateCartBadge();
        if (cartSidebar && cartSidebar.classList.contains('active')) {
            renderCart();
        }
    };

    // Toggle Sidebar
    const openCart = () => {
        if (!cartSidebar) return;
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
        renderCart();
    };
    const closeCart = () => {
        if (!cartSidebar) return;
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
    };

    if (cartToggle) cartToggle.addEventListener('click', openCart);
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

    // Add to Cart Logic
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent anything else from clicking

            // For order cards, ensure we get the right target
            const targetBtn = e.target.closest('.add-to-cart-btn');
            if (!targetBtn) return;

            const name = targetBtn.dataset.name;
            const price = parseFloat(targetBtn.dataset.price);

            const existingItem = cart.find(item => item.name === name);
            if (existingItem) {
                existingItem.qty += 1;
            } else {
                cart.push({ name, price, qty: 1 });
            }

            saveCart();
            // Open cart optionally to show user it was added
            if (cartSidebar) {
                openCart();
            } else {
                alert(`${name} added to cart! Open Order Online page to view.`);
            }
        });
    });

    // Update Badge
    const updateCartBadge = () => {
        if (!cartBadge) return;
        const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
        cartBadge.innerText = totalItems;

        if (checkoutBtn) {
            if (totalItems > 0) {
                checkoutBtn.classList.remove('disabled');
            } else {
                checkoutBtn.classList.add('disabled');
            }
        }
    };

    // Initialize badge
    updateCartBadge();

    // Render Cart UI
    const renderCart = () => {
        if (!cartItemsContainer) return;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Your cart is empty.</div>';
            if (cartTotal) cartTotal.innerText = '$0.00';
            return;
        }

        cartItemsContainer.innerHTML = '';
        let total = 0;

        cart.forEach((item, index) => {
            const itemTotal = item.price * item.qty;
            total += itemTotal;

            const itemElement = document.createElement('div');
            itemElement.classList.add('cart-item');
            itemElement.innerHTML = `
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                </div>
                <div class="cart-qty-controls">
                    <button class="qty-btn minus-btn" data-index="${index}">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn plus-btn" data-index="${index}">+</button>
                </div>
                <div class="cart-item-total">$${itemTotal.toFixed(2)}</div>
            `;
            cartItemsContainer.appendChild(itemElement);
        });

        if (cartTotal) cartTotal.innerText = `$${total.toFixed(2)}`;

        // Add event listeners to new qty buttons
        document.querySelectorAll('.minus-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = e.target.dataset.index;
                cart[index].qty -= 1;
                if (cart[index].qty === 0) {
                    cart.splice(index, 1);
                }
                saveCart();
            });
        });

        document.querySelectorAll('.plus-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = e.target.dataset.index;
                cart[index].qty += 1;
                saveCart();
            });
        });
    };

    // Checkout Logic
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) return;

            // Show success modal
            closeCart();
            if (checkoutModal) checkoutModal.classList.add('active');

            // Clear Cart
            cart = [];
            saveCart();
        });
    }

    if (closeModalBtn && checkoutModal) {
        closeModalBtn.addEventListener('click', () => {
            checkoutModal.classList.remove('active');
        });
    }

    // --- Category Navigation Scroll Spy ---
    const categoryLinks = document.querySelectorAll('.category-link');
    const sections = document.querySelectorAll('.order-section');

    if (categoryLinks.length > 0 && sections.length > 0) {
        // Smooth scrolling for category links
        categoryLinks.forEach(link => {
            link.addEventListener('click', function (e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    // Calculate position considering sticky navs
                    const headerOffset = 140;
                    const elementPosition = targetSection.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: "smooth"
                    });
                }
            });
        });

        // Highlight active link on scroll
        window.addEventListener('scroll', () => {
            let current = '';

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                // Add a small buffer (e.g., 150px) to trigger the change earlier
                if (pageYOffset >= (sectionTop - 150)) {
                    current = section.getAttribute('id');
                }
            });

            categoryLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');

                    // Simple auto-scroll the category nav to keep active item in view
                    const nav = document.querySelector('.category-nav');
                    if (nav) {
                        const linkRect = link.getBoundingClientRect();
                        const navRect = nav.getBoundingClientRect();

                        if (linkRect.left < navRect.left || linkRect.right > navRect.right) {
                            nav.scrollLeft += (linkRect.left - navRect.left) - (navRect.width / 2) + (linkRect.width / 2);
                        }
                    }
                }
            });
        });
    }

});
