(function () {
    "use strict";

    let cart = [];

    function loadCart() {
        const saved = localStorage.getItem('krzee_cart');
        if (saved) {
            try { cart = JSON.parse(saved); } catch (e) { cart = []; }
        }
        updateCartCount();
        renderCart();
        if (typeof window.__KRZEE_RENDER_CHECKOUT__ === 'function') {
            window.__KRZEE_RENDER_CHECKOUT__();
        }
    }

    function saveCart() {
        localStorage.setItem('krzee_cart', JSON.stringify(cart));
        updateCartCount();
        renderCart();
        if (typeof window.__KRZEE_RENDER_CHECKOUT__ === 'function') {
            window.__KRZEE_RENDER_CHECKOUT__();
        }
    }

    function updateCartCount() {
        const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        const badge = document.getElementById('cart-count');
        if (badge) {
            badge.textContent = totalCount;
            if (totalCount > 0) {
                badge.classList.remove('scale-0');
                badge.classList.add('scale-100');
            } else {
                badge.classList.remove('scale-100');
                badge.classList.add('scale-0');
            }
        }
    }

    function addToCart(productId, size, colorName, colorHex) {
        const product = window.products.find(p => p.id === productId);
        if (!product) return;

        // Default to first colorway if not specified
        const chosenColor = colorName && colorHex ? 
            { name: colorName, hex: colorHex } : 
            (product.colorways && product.colorways[0] ? product.colorways[0] : { name: 'Default', hex: '#FF4B1F' });

        const existing = cart.find(item => 
            item.productId === productId && 
            item.size === size && 
            item.colorHex === chosenColor.hex
        );

        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({
                productId,
                title: product.title,
                price: product.price,
                size,
                colorName: chosenColor.name,
                colorHex: chosenColor.hex,
                quantity: 1,
                category: product.category
            });
        }
        saveCart();
        toggleCart(true);
    }

    function updateQuantity(productId, size, colorHex, change) {
        const item = cart.find(i => 
            i.productId === productId && 
            i.size === size && 
            i.colorHex === colorHex
        );
        if (!item) return;

        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(i => !(
                i.productId === productId && 
                i.size === size && 
                i.colorHex === colorHex
            ));
        }
        saveCart();
    }

    function removeItem(productId, size, colorHex) {
        cart = cart.filter(i => !(
            i.productId === productId && 
            i.size === size && 
            i.colorHex === colorHex
        ));
        saveCart();
    }

    function toggleCart(forceOpen) {
        const drawer = document.getElementById('cart-drawer');
        const overlay = document.getElementById('cart-overlay');
        if (!drawer || !overlay) return;

        const isOpen = drawer.classList.contains('open');
        const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : !isOpen;

        if (shouldOpen) {
            drawer.classList.add('open');
            overlay.classList.add('open');
            if (window.__KRZEE_LENIS__) window.__KRZEE_LENIS__.stop();
        } else {
            drawer.classList.remove('open');
            overlay.classList.remove('open');
            if (window.__KRZEE_LENIS__) window.__KRZEE_LENIS__.start();
        }
    }

    function renderCart() {
        const container = document.getElementById('cart-items');
        const subtotalEl = document.getElementById('cart-subtotal');
        const taxEl = document.getElementById('cart-tax');
        const totalEl = document.getElementById('cart-total');
        if (!container) return;

        if (cart.length === 0) {
            container.innerHTML = `
                <div class="h-full flex flex-col items-center justify-center text-steel font-mono text-[10px] gap-3">
                  <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5" class="opacity-50">
                     <circle cx="9" cy="21" r="1"></circle>
                     <circle cx="20" cy="21" r="1"></circle>
                     <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                  </svg>
                  <span>YOUR BAG IS EMPTY</span>
                </div>`;
            if (subtotalEl) subtotalEl.textContent = '₹0';
            if (taxEl) taxEl.textContent = '₹0';
            if (totalEl) totalEl.textContent = '₹0';
            
            const chkBtn = document.getElementById('checkout-btn');
            if (chkBtn) {
                chkBtn.setAttribute('disabled', 'true');
                chkBtn.style.opacity = '0.5';
            }
            return;
        }

        const chkBtn = document.getElementById('checkout-btn');
        if (chkBtn) {
            chkBtn.removeAttribute('disabled');
            chkBtn.style.opacity = '1';
        }

        let subtotal = 0;
        container.innerHTML = '';

        cart.forEach(item => {
            const itemSub = item.price * item.quantity;
            subtotal += itemSub;

            const itemEl = document.createElement('div');
            itemEl.className = 'flex flex-col xs:flex-row sm:items-center justify-between gap-3 p-3 bg-white/[0.02] border border-white/5 rounded';

            // Find the product to get the high-quality image URL
            const product = window.products.find(p => p.id === item.productId);
            const itemImg = product ? product.image : '';

            itemEl.innerHTML = `
                <div class="flex items-center gap-3 min-w-0 flex-1">
                  <div class="w-10 h-10 shrink-0 bg-asphalt border border-white/10 rounded flex items-center justify-center overflow-hidden">
                    <img src="${itemImg}" alt="${item.title}" class="w-full h-full object-cover" />
                  </div>
                  <div class="flex-1 min-w-0">
                    <h4 class="font-display text-sm text-white truncate leading-none mb-1">${item.title}</h4>
                    <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[9px] text-steel">
                      <span>SIZE: ${item.size}</span>
                      <span>·</span>
                      <span class="flex items-center gap-1">
                        <span class="w-1.5 h-1.5 rounded-full inline-block" style="background-color: ${item.colorHex}"></span>
                        ${item.colorName}
                      </span>
                      <span>·</span>
                      <span>₹${item.price}</span>
                    </div>
                  </div>
                </div>
                <div class="flex items-center justify-between sm:justify-end gap-2.5 shrink-0">
                  <div class="flex items-center gap-1 border border-white/10 rounded overflow-hidden font-mono text-[9px]">
                    <button class="qty-btn px-2 py-0.5 bg-white/5 hover:bg-white/10 text-white font-bold" onclick="window.__KRZEE_CART_QTY__('${item.productId}', '${item.size}', '${item.colorHex}', -1)">-</button>
                    <span class="w-4 text-center font-bold">${item.quantity}</span>
                    <button class="qty-btn px-2 py-0.5 bg-white/5 hover:bg-white/10 text-white font-bold" onclick="window.__KRZEE_CART_QTY__('${item.productId}', '${item.size}', '${item.colorHex}', 1)">+</button>
                  </div>
                  <button class="text-steel hover:text-hazard transition-colors bg-transparent border-none p-1 cursor-pointer" aria-label="Remove item" onclick="window.__KRZEE_CART_REMOVE__('${item.productId}', '${item.size}', '${item.colorHex}')">
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                  </button>
                </div>`;
            container.appendChild(itemEl);
        });

        const tax = Math.round(subtotal * 0.18);
        const total = subtotal + tax;

        if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
        if (taxEl) taxEl.textContent = `₹${tax.toLocaleString('en-IN')}`;
        if (totalEl) totalEl.textContent = `₹${total.toLocaleString('en-IN')}`;
    }

    function openCheckout() {
        // If we are currently on checkouts pages or not, we can redirect or show modal
        // The user says checkout.html is full checkout, let's redirect to checkout.html instead of showing the modal on other pages!
        // This is a cleaner, more complete checkout build-out experience.
        toggleCart(false);
        window.location.href = 'checkout.html';
    }

    function initCartEvents() {
        const toggleBtn = document.getElementById('cart-toggle-btn');
        if (toggleBtn) toggleBtn.addEventListener('click', () => toggleCart());
        
        const closeBtn = document.getElementById('cart-close-btn');
        if (closeBtn) closeBtn.addEventListener('click', () => toggleCart(false));
        
        const overlay = document.getElementById('cart-overlay');
        if (overlay) overlay.addEventListener('click', () => toggleCart(false));

        const checkoutBtn = document.getElementById('checkout-btn');
        if (checkoutBtn) checkoutBtn.addEventListener('click', () => openCheckout());
    }

    // Expose functions globally
    window.cart = cart;
    window.addToCart = addToCart;
    window.toggleCart = toggleCart;
    window.renderCart = renderCart;
    window.__KRZEE_CART_QTY__ = updateQuantity;
    window.__KRZEE_CART_REMOVE__ = removeItem;
    window.__KRZEE_INIT_CART_EVENTS__ = initCartEvents;
    
    // Auto load cart on script read
    loadCart();

})();
