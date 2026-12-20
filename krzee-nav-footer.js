(function () {
    "use strict";

    // Injects navbar, footer, cart drawer, and checkout modal markup, and manages active state & search
    document.addEventListener('DOMContentLoaded', () => {
        injectLayout();
        highlightActiveLink();
        setupSearch();
        if (window.__KRZEE_INIT_CART_EVENTS__) {
            window.__KRZEE_INIT_CART_EVENTS__();
        }
    });

    function injectLayout() {
        // 1. Inject Navbar
        const navContainer = document.getElementById('site-nav');
        if (navContainer) {
            navContainer.innerHTML = `
                <header class="fixed top-0 left-0 w-full z-50 bg-asphalt/85 backdrop-blur-md border-b border-white/5 transition-all duration-300">
                    <nav class="max-w-[1400px] mx-auto flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4">
                        <div class="flex items-center gap-3">
                            <!-- Mobile Menu Toggle Button -->
                            <button id="mobile-menu-toggle" aria-label="Toggle Navigation Menu" class="md:hidden flex items-center justify-center w-9 h-9 border border-white/10 rounded text-concrete hover:text-citron transition-colors bg-white/[0.02]">
                                <svg id="hamburger-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <line x1="3" y1="12" x2="21" y2="12"></line>
                                    <line x1="3" y1="6" x2="21" y2="6"></line>
                                    <line x1="3" y1="18" x2="21" y2="18"></line>
                                </svg>
                                <svg id="close-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="hidden">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            </button>
                            <a href="index.html" data-testid="nav-logo" class="font-display text-xl sm:text-2xl tracking-tight text-white hover:text-hazard transition-colors">KRZEE</a>
                        </div>

                        <!-- Desktop Navigation Links -->
                        <div class="hidden md:flex items-center gap-8 font-mono text-[11px] tracking-widest uppercase text-concrete/90">
                            <a href="shop.html" class="hover:text-citron transition-colors nav-link-shop">Shop</a>
                            <a href="index.html#collections" class="hover:text-citron transition-colors nav-link-collections">Collections</a>
                            <a href="index.html#about" class="hover:text-citron transition-colors nav-link-about">About</a>
                            <a href="index.html#team" class="hover:text-citron transition-colors nav-link-team">Team</a>
                            <a href="index.html#contact" class="hover:text-citron transition-colors nav-link-contact">Contact</a>
                            <a href="wishlist.html" class="hover:text-citron transition-colors nav-link-wishlist">Wishlist</a>
                        </div>
                        
                        <!-- Search + Cart controls -->
                        <div class="flex items-center gap-4 sm:gap-6 text-concrete font-mono text-xs">
                            <!-- Desktop Search bar -->
                            <form id="nav-search-form" class="relative hidden sm:flex items-center">
                                <input type="text" id="nav-search-input" placeholder="SEARCH //" class="bg-transparent border-b border-white/10 text-white placeholder-steel font-mono text-[10px] tracking-wider py-1 px-2 focus:outline-none focus:border-citron transition-colors w-28 md:w-36">
                                <button type="submit" class="absolute right-2 text-steel hover:text-white bg-transparent border-none cursor-pointer">
                                    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                                </button>
                            </form>
                            
                            <!-- Shopping Cart Icon Toggle -->
                            <button id="cart-toggle-btn" data-testid="cart-toggle" class="relative bg-transparent border-none p-1 cursor-pointer text-concrete hover:text-citron transition-colors flex items-center" aria-label="Open Cart">
                                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                                    <line x1="3" y1="6" x2="21" y2="6"></line>
                                    <path d="M16 10a4 4 0 0 1-8 0"></path>
                                </svg>
                                <span id="cart-count" class="absolute -top-1 -right-1.5 bg-citron text-asphalt font-mono font-bold text-[8px] rounded-full w-4 h-4 flex items-center justify-center scale-0 transition-transform duration-300">0</span>
                            </button>
                        </div>
                    </nav>

                    <!-- Mobile Navigation Drawer -->
                    <div id="mobile-nav-drawer" class="fixed inset-x-0 top-[57px] sm:top-[65px] bg-asphalt/95 backdrop-blur-xl border-b border-white/10 z-40 transition-all duration-300 transform -translate-y-full opacity-0 pointer-events-none px-6 py-6 font-mono text-xs uppercase shadow-2xl">
                        <!-- Mobile Search Form -->
                        <form id="mobile-search-form" class="relative flex items-center mb-5">
                            <input type="text" id="mobile-search-input" placeholder="SEARCH CATALOG //" class="w-full bg-white/5 border border-white/10 rounded p-3 text-white placeholder-steel text-xs font-mono focus:border-citron focus:outline-none">
                            <button type="submit" class="absolute right-3 text-steel hover:text-white bg-transparent border-none">
                                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                            </button>
                        </form>
                        <div class="flex flex-col gap-3 text-concrete">
                            <a href="shop.html" class="py-2.5 border-b border-white/5 hover:text-citron transition-colors nav-link-shop flex items-center justify-between">
                                <span>Shop Catalog</span>
                                <span class="text-steel text-[10px]">&rarr;</span>
                            </a>
                            <a href="index.html#collections" class="py-2.5 border-b border-white/5 hover:text-citron transition-colors nav-link-collections flex items-center justify-between">
                                <span>Collections</span>
                                <span class="text-steel text-[10px]">&rarr;</span>
                            </a>
                            <a href="index.html#about" class="py-2.5 border-b border-white/5 hover:text-citron transition-colors nav-link-about flex items-center justify-between">
                                <span>About KRZEE</span>
                                <span class="text-steel text-[10px]">&rarr;</span>
                            </a>
                            <a href="index.html#team" class="py-2.5 border-b border-white/5 hover:text-citron transition-colors nav-link-team flex items-center justify-between">
                                <span>Designers & Team</span>
                                <span class="text-steel text-[10px]">&rarr;</span>
                            </a>
                            <a href="index.html#contact" class="py-2.5 border-b border-white/5 hover:text-citron transition-colors nav-link-contact flex items-center justify-between">
                                <span>Contact Desk</span>
                                <span class="text-steel text-[10px]">&rarr;</span>
                            </a>
                            <a href="wishlist.html" class="py-2.5 hover:text-citron transition-colors nav-link-wishlist flex items-center justify-between">
                                <span>Saved Wishlist</span>
                                <span class="text-steel text-[10px]">&rarr;</span>
                            </a>
                        </div>
                    </div>
                </header>
            `;

            setupMobileMenuToggle();
        }

        // 2. Inject Cart Drawer and Overlay
        if (!document.getElementById('cart-drawer')) {
            const drawerDiv = document.createElement('div');
            drawerDiv.id = 'cart-drawer';
            drawerDiv.innerHTML = `
                <div class="p-4 sm:p-6 border-b border-white/10 flex justify-between items-center">
                    <h2 class="font-display text-xl sm:text-2xl text-white tracking-wide">YOUR BAG</h2>
                    <button id="cart-close-btn" class="bg-transparent border-none text-steel hover:text-white p-1 cursor-pointer">
                        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>
                
                <div id="cart-items" class="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 custom-scrollbar" data-lenis-prevent>
                    <!-- items dynamic -->
                </div>
                
                <div class="p-4 sm:p-6 border-t border-white/10 bg-white/[0.01]">
                    <div class="space-y-2 mb-4 sm:mb-6 font-mono text-xs">
                        <div class="flex justify-between text-steel">
                            <span>SUBTOTAL</span>
                            <span id="cart-subtotal">₹0</span>
                        </div>
                        <div class="flex justify-between text-steel">
                            <span>ESTIMATED GST (18%)</span>
                            <span id="cart-tax">₹0</span>
                        </div>
                        <div class="flex justify-between text-white font-bold border-t border-white/5 pt-2 mt-2">
                            <span>TOTAL AMOUNT</span>
                            <span id="cart-total">₹0</span>
                        </div>
                    </div>
                    
                    <button id="checkout-btn" class="btn-hazard w-full justify-center text-xs sm:text-sm py-3.5">
                        PROCEED TO CHECKOUT &rarr;
                    </button>
                </div>
            `;

            const overlayDiv = document.createElement('div');
            overlayDiv.id = 'cart-overlay';

            document.body.appendChild(overlayDiv);
            document.body.appendChild(drawerDiv);
        }

        // 3. Inject Footer
        const footerContainer = document.getElementById('site-footer');
        if (footerContainer) {
            footerContainer.innerHTML = `
                <footer class="bg-asphalt text-concrete border-t border-white/10 py-12 sm:py-16 bg-grid">
                    <div class="max-w-[1400px] mx-auto px-4 sm:px-6 grid sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 relative z-10">
                        <div>
                            <span class="font-display text-3xl text-white">KRZEE</span>
                            <p class="text-steel text-xs font-mono mt-4 leading-relaxed">WEAR YOUR IDENTITY<br>DROP 01 // Est. 2023</p>
                        </div>
                        <div>
                            <h4 class="font-mono text-xs tracking-widest text-citron uppercase mb-4 sm:mb-6">Collections</h4>
                            <ul class="space-y-2.5 font-mono text-[11px] text-steel uppercase list-none p-0">
                                <li><a href="shop.html?cat=oversized" class="hover:text-white transition-colors">Oversized T-Shirts</a></li>
                                <li><a href="shop.html?cat=regular" class="hover:text-white transition-colors">Regular Fit T-Shirts</a></li>
                                <li><a href="shop.html?cat=kids" class="hover:text-white transition-colors">Kids Collection</a></li>
                                <li><a href="shop.html?cat=couple" class="hover:text-white transition-colors">Couple Collection</a></li>
                                <li><a href="shop.html?cat=hoodie" class="hover:text-white transition-colors">Hoodies</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 class="font-mono text-xs tracking-widest text-citron uppercase mb-4 sm:mb-6">Support</h4>
                            <p class="text-steel text-xs leading-relaxed font-mono">
                                info@krzee.in<br>
                                WhatsApp: +91 70452 21282<br>
                                Mumbai, Maharashtra
                            </p>
                        </div>
                        <div>
                            <h4 class="font-mono text-xs tracking-widest text-citron uppercase mb-4">Follow Us</h4>
                            <div id="footer-socials" class="flex gap-4">
                                <a href="https://instagram.com/krzee.in" target="_blank" aria-label="Instagram" class="text-steel hover:text-white transition-colors p-1">
                                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                                </a>
                                <a href="https://wa.me/917045221282" target="_blank" aria-label="WhatsApp" class="text-steel hover:text-white transition-colors p-1">
                                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div class="max-w-[1400px] mx-auto px-4 sm:px-6 mt-12 sm:mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono text-steel relative z-10 text-center md:text-left">
                        <span>&copy; 2026 KRZEE. ALL RIGHTS RESERVED.</span>
                        <span>DEVELOPED WITH ATTENTION TO DETAIL.</span>
                    </div>
                </footer>
            `;
        }
    }

    function setupMobileMenuToggle() {
        const toggleBtn = document.getElementById('mobile-menu-toggle');
        const mobileDrawer = document.getElementById('mobile-nav-drawer');
        const hamburgerIcon = document.getElementById('hamburger-icon');
        const closeIcon = document.getElementById('close-icon');

        if (!toggleBtn || !mobileDrawer) return;

        let isOpen = false;

        function toggleMenu(state) {
            isOpen = typeof state === 'boolean' ? state : !isOpen;
            if (isOpen) {
                mobileDrawer.classList.remove('-translate-y-full', 'opacity-0', 'pointer-events-none');
                mobileDrawer.classList.add('translate-y-0', 'opacity-100', 'pointer-events-auto');
                if (hamburgerIcon) hamburgerIcon.classList.add('hidden');
                if (closeIcon) closeIcon.classList.remove('hidden');
            } else {
                mobileDrawer.classList.add('-translate-y-full', 'opacity-0', 'pointer-events-none');
                mobileDrawer.classList.remove('translate-y-0', 'opacity-100', 'pointer-events-auto');
                if (hamburgerIcon) hamburgerIcon.classList.remove('hidden');
                if (closeIcon) closeIcon.classList.add('hidden');
            }
        }

        toggleBtn.addEventListener('click', () => toggleMenu());

        // Close mobile drawer when clicking any mobile link
        mobileDrawer.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => toggleMenu(false));
        });
    }

    function highlightActiveLink() {
        const path = window.location.pathname;
        const page = path.substring(path.lastIndexOf('/') + 1);
        
        // Remove active class from all first
        document.querySelectorAll('#site-nav nav a, #mobile-nav-drawer a').forEach(a => {
            a.classList.remove('text-citron');
        });

        if (page === 'shop.html') {
            document.querySelectorAll('.nav-link-shop').forEach(el => el.classList.add('text-citron'));
        } else if (page === 'wishlist.html') {
            document.querySelectorAll('.nav-link-wishlist').forEach(el => el.classList.add('text-citron'));
        }
    }

    function setupSearch() {
        const form = document.getElementById('nav-search-form');
        const input = document.getElementById('nav-search-input');
        const mobileForm = document.getElementById('mobile-search-form');
        const mobileInput = document.getElementById('mobile-search-input');

        function handleQuerySubmit(q) {
            const query = q.trim();
            if (query.length > 0) {
                window.location.href = `shop.html?q=${encodeURIComponent(query)}`;
            }
        }

        if (form && input) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                handleQuerySubmit(input.value);
            });
        }

        if (mobileForm && mobileInput) {
            mobileForm.addEventListener('submit', (e) => {
                e.preventDefault();
                handleQuerySubmit(mobileInput.value);
            });
        }

        // If on shop.html, we also bind live typing
        const isShopPage = window.location.pathname.endsWith('shop.html');
        if (isShopPage) {
            if (input) {
                input.addEventListener('input', () => {
                    if (typeof window.__KRZEE_LIVE_FILTER__ === 'function') {
                        window.__KRZEE_LIVE_FILTER__(input.value.trim());
                    }
                });
            }
            if (mobileInput) {
                mobileInput.addEventListener('input', () => {
                    if (typeof window.__KRZEE_LIVE_FILTER__ === 'function') {
                        window.__KRZEE_LIVE_FILTER__(mobileInput.value.trim());
                    }
                });
            }
        }
    }

})();
