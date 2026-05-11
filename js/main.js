/**
 * BIENESTAR EN TU MESA - Lógica Principal
 * Proyecto Escolar - Desarrollo Web
 * Autor: [Tu Nombre Aquí]
 * 
 * Funcionalidades:
 * - Renderizado dinámico de productos
 * - Carrito de compras con localStorage
 * - Filtros por categoría y ordenamiento
 * - Búsqueda en tiempo real
 * - Modales de producto y checkout
 * - Formulario de contacto y newsletter
 */

// ==========================================
// DATOS DE PRODUCTOS (Base de datos simulada)
// ==========================================
const products = [
    {
        id: 1, name: "Quinua Real Orgánica", category: "granos",
        price: 18.90, oldPrice: 24.90, 
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400",
        desc: "Quinua real de los Andes peruanos. Rica en proteínas y aminoácidos esenciales.",
        weight: "500g", rating: 4.9, reviews: 234,
        badges: ["organic", "sale"]
    },
    {
        id: 2, name: "Maca Negra en Polvo", category: "superfoods",
        price: 25.50, oldPrice: 32.00,
        image: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=400",
        desc: "Maca negra pura de Junín. Aumenta energía y vitalidad.",
        weight: "250g", rating: 4.8, reviews: 189,
        badges: ["organic"]
    },
    {
        id: 3, name: "Cacao Orgánico en Polvo", category: "superfoods",
        price: 22.00, oldPrice: null,
        image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400",
        desc: "Cacao premium de Cusco. Alto en antioxidantes.",
        weight: "300g", rating: 4.9, reviews: 312,
        badges: ["organic"]
    },
    {
        id: 4, name: "Miel de Abeja Pura", category: "miel",
        price: 28.90, oldPrice: 35.00,
        image: "https://images.unsplash.com/photo-1587049352846-4a222e774248?w=400",
        desc: "Miel pura de abeja de la selva peruana. Sin procesar.",
        weight: "500ml", rating: 4.7, reviews: 156,
        badges: ["sale"]
    },
    {
        id: 5, name: "Kiwicha Pop Orgánica", category: "granos",
        price: 12.50, oldPrice: null,
        image: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=400",
        desc: "Kiwicha pop crocante. Ideal para ensaladas y yogures.",
        weight: "200g", rating: 4.6, reviews: 98,
        badges: ["organic"]
    },
    {
        id: 6, name: "Camu Camu en Polvo", category: "superfoods",
        price: 35.00, oldPrice: 42.00,
        image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400",
        desc: "Superalimento rico en Vitamina C. Fortalece inmunidad.",
        weight: "150g", rating: 4.8, reviews: 167,
        badges: ["sale"]
    },
    {
        id: 7, name: "Té de Muña Andina", category: "bebidas",
        price: 8.90, oldPrice: null,
        image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=400",
        desc: "Infusión natural de muña. Digestiva y refrescante.",
        weight: "20 bolsitas", rating: 4.5, reviews: 78,
        badges: ["new"]
    },
    {
        id: 8, name: "Mix de Frutos Secos", category: "snacks",
        price: 19.90, oldPrice: 25.00,
        image: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=400",
        desc: "Mezcla de nueces, almendras, pasas y castañas.",
        weight: "300g", rating: 4.7, reviews: 203,
        badges: ["sale"]
    },
    {
        id: 9, name: "Chancaca en Bloque", category: "miel",
        price: 9.50, oldPrice: null,
        image: "https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=400",
        desc: "Endulzante natural de caña de azúcar. Sin refinar.",
        weight: "400g", rating: 4.4, reviews: 65,
        badges: []
    },
    {
        id: 10, name: "Harina de Quinua", category: "granos",
        price: 16.00, oldPrice: null,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400",
        desc: "Harina de quinua sin gluten. Ideal para panqueques.",
        weight: "500g", rating: 4.6, reviews: 112,
        badges: ["new"]
    },
    {
        id: 11, name: "Aguaymanto Deshidratado", category: "snacks",
        price: 14.50, oldPrice: 18.00,
        image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400",
        desc: "Aguaymanto seco, snack dulce y ácido. Rico en vitaminas.",
        weight: "150g", rating: 4.5, reviews: 89,
        badges: ["sale"]
    },
    {
        id: 12, name: "Sangre de Grado", category: "superfoods",
        price: 32.00, oldPrice: null,
        image: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=400",
        desc: "Resina natural con propiedades medicinales ancestrales.",
        weight: "60ml", rating: 4.7, reviews: 145,
        badges: ["organic"]
    },
    {
        id: 13, name: "Jugo de Aguaymanto", category: "bebidas",
        price: 12.00, oldPrice: null,
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400",
        desc: "Jugo natural de aguaymanto. Sin azúcar añadida.",
        weight: "1 Litro", rating: 4.6, reviews: 134,
        badges: ["new"]
    },
    {
        id: 14, name: "Almendras Tostadas", category: "snacks",
        price: 21.00, oldPrice: 26.00,
        image: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=400",
        desc: "Almendras tostadas sin sal. Snack proteico ideal.",
        weight: "250g", rating: 4.8, reviews: 178,
        badges: ["sale"]
    },
    {
        id: 15, name: "Té de Coca Andino", category: "bebidas",
        price: 7.50, oldPrice: null,
        image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=400",
        desc: "Mate de coca tradicional. Alivia el mal de altura.",
        weight: "25 bolsitas", rating: 4.4, reviews: 201,
        badges: []
    },
    {
        id: 16, name: "Cañihua en Hojuelas", category: "granos",
        price: 15.00, oldPrice: null,
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400",
        desc: "Cañihua andina, supergrano rico en hierro y fibra.",
        weight: "400g", rating: 4.7, reviews: 92,
        badges: ["new", "organic"]
    }
];

// ==========================================
// VARIABLES GLOBALES
// ==========================================
let cart = [];
let currentFilter = 'todos';

// ==========================================
// FUNCIONES DE RENDERIZADO
// ==========================================

// Renderiza la grilla de productos en el DOM
function renderProducts(productList = products) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    
    grid.innerHTML = '';

    productList.forEach(p => {
        // Generar badges dinámicamente
        const badgesHTML = p.badges.map(b => {
            const labels = { new: 'NUEVO', sale: 'OFERTA', organic: 'ORGÁNICO' };
            return `<span class="badge badge-${b}">${labels[b]}</span>`;
        }).join('');

        // Generar estrellas de rating
        const starsHTML = '<i class="fas fa-star"></i>'.repeat(Math.floor(p.rating));
        
        // Formato de precio con/sin descuento
        const priceHTML = p.oldPrice 
            ? `<span class="price-old">S/ ${p.oldPrice.toFixed(2)}</span>
               <span class="price-current">S/ ${p.price.toFixed(2)}</span>`
            : `<span class="price-current">S/ ${p.price.toFixed(2)}</span>`;

        // Crear tarjeta de producto
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-badges">${badgesHTML}</div>
            <button class="product-wishlist" onclick="toggleWishlist(this)"><i class="far fa-heart"></i></button>
            <img src="${p.image}" alt="${p.name}" class="product-image" onclick="openProductModal(${p.id})">
            <div class="product-info">
                <div class="product-category">${getCategoryName(p.category)}</div>
                <h3 class="product-name">${p.name}</h3>
                <p class="product-desc">${p.desc}</p>
                <div class="product-rating">
                    <span class="stars">${starsHTML}</span>
                    <span style="font-size:0.8rem; color:#999;">(${p.reviews})</span>
                </div>
                <div class="product-weight"><i class="fas fa-weight"></i> ${p.weight}</div>
                <div class="product-bottom">
                    <div class="product-price">${priceHTML}</div>
                    <button class="btn-add-cart" onclick="addToCart(${p.id})">
                        <i class="fas fa-cart-plus"></i> Agregar
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    // Actualizar contador de resultados
    const countEl = document.getElementById('resultCount');
    if (countEl) countEl.textContent = productList.length;
}

// Obtiene nombre legible de categoría
function getCategoryName(cat) {
    const names = {
        granos: 'Granos',
        superfoods: 'Superfoods',
        miel: 'Mieles',
        bebidas: 'Bebidas',
        snacks: 'Snacks'
    };
    return names[cat] || cat;
}

// ==========================================
// FILTROS Y BÚSQUEDA
// ==========================================

// Filtra productos por categoría
function filterCategory(category, element = null) {
    currentFilter = category;
    
    // Actualizar estado visual de categorías
    if (element) {
        document.querySelectorAll('.category-card').forEach(c => c.classList.remove('active'));
        element.classList.add('active');
    }

    // Aplicar filtro
    if (category === 'ofertas') {
        const onSale = products.filter(p => p.badges.includes('sale'));
        renderProducts(onSale);
        document.getElementById('ofertas')?.scrollIntoView({ behavior: 'smooth' });
    } else if (category === 'todos') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered);
    }
    
    document.getElementById('productos')?.scrollIntoView({ behavior: 'smooth' });
}

// Búsqueda en tiempo real con debounce simple
let searchTimeout;
function handleSearch() {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        const query = document.getElementById('searchInput').value.toLowerCase();
        if (!query) {
            renderProducts(products);
            return;
        }
        const filtered = products.filter(p => 
            p.name.toLowerCase().includes(query) || 
            p.desc.toLowerCase().includes(query)
        );
        renderProducts(filtered);
    }, 300);
}

// Ordenamiento de productos
function sortProducts() {
    const sort = document.getElementById('sortSelect').value;
    let sorted = [...products];
    
    // Aplicar filtro actual primero
    if (currentFilter !== 'todos' && currentFilter !== 'ofertas') {
        sorted = sorted.filter(p => p.category === currentFilter);
    }
    if (currentFilter === 'ofertas') {
        sorted = sorted.filter(p => p.badges.includes('sale'));
    }

    // Aplicar ordenamiento
    switch(sort) {
        case 'price-low': sorted.sort((a,b) => a.price - b.price); break;
        case 'price-high': sorted.sort((a,b) => b.price - a.price); break;
        case 'name': sorted.sort((a,b) => a.name.localeCompare(b.name)); break;
    }
    renderProducts(sorted);
}

// ==========================================
// INTERACCIÓN DE PRODUCTOS
// ==========================================

// Toggle de wishlist (favoritos)
function toggleWishlist(btn) {
    btn.classList.toggle('active');
    const icon = btn.querySelector('i');
    if (icon) {
        icon.classList.toggle('far');
        icon.classList.toggle('fas');
    }
    btn.style.background = btn.classList.contains('active') ? '#e63946' : 'white';
    btn.style.color = btn.classList.contains('active') ? 'white' : '#333';
}

// Agregar producto al carrito
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existing = cart.find(item => item.id === productId);
    
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    
    updateCart();
    showToast(product.name, 'Se añadió al carrito');
}

// ==========================================
// GESTIÓN DEL CARRITO
// ==========================================

// Eliminar producto del carrito
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Cambiar cantidad de producto en carrito
function changeQty(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

// Actualizar interfaz del carrito
function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const shipping = subtotal >= 99 ? 0 : 10;
    const total = subtotal + shipping;

    // Actualizar contadores
    const countElements = document.querySelectorAll('#cartCount, #cartItemsCount');
    countElements.forEach(el => {
        if (el) el.textContent = totalItems;
    });

    const cartItemsEl = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartFooter = document.getElementById('cartFooter');

    if (!cartItemsEl) return;

    if (cart.length === 0) {
        if (cartEmpty) cartEmpty.style.display = 'block';
        if (cartFooter) cartFooter.style.display = 'none';
        cartItemsEl.innerHTML = '';
        if (cartEmpty) cartItemsEl.appendChild(cartEmpty);
    } else {
        if (cartEmpty) cartEmpty.style.display = 'none';
        if (cartFooter) cartFooter.style.display = 'block';
        cartItemsEl.innerHTML = '';
        
        cart.forEach((item, index) => {
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.style.animationDelay = `${index * 0.05}s`;
            div.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">S/ ${item.price.toFixed(2)}</div>
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            cartItemsEl.appendChild(div);
        });
    }

    // Actualizar totales
    const subtotalEl = document.getElementById('cartSubtotal');
    const shippingEl = document.getElementById('cartShipping');
    const totalEl = document.getElementById('cartTotal');
    
    if (subtotalEl) subtotalEl.textContent = `S/ ${subtotal.toFixed(2)}`;
    if (shippingEl) shippingEl.textContent = shipping === 0 ? 'GRATIS' : `S/ ${shipping.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `S/ ${total.toFixed(2)}`;
}

// Toggle de visibilidad del carrito
function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    if (sidebar) sidebar.classList.toggle('active');
    if (overlay) overlay.classList.toggle('active');
}

// ==========================================
// MODALES
// ==========================================

// Abrir modal de detalle de producto
function openProductModal(productId) {
    const p = products.find(prod => prod.id === productId);
    if (!p) return;
    
    const starsHTML = '<i class="fas fa-star"></i>'.repeat(Math.floor(p.rating));
    const modalBody = document.getElementById('modalBody');
    
    if (modalBody) {
        modalBody.innerHTML = `
            <div class="modal-product">
                <img src="${p.image}" alt="${p.name}">
                <div class="modal-product-info">
                    <h4>${p.name}</h4>
                    <div class="product-rating" style="margin-bottom:10px;">
                        <span class="stars">${starsHTML}</span>
                        <span>(${p.reviews} reseñas)</span>
                    </div>
                    <div class="price">S/ ${p.price.toFixed(2)}</div>
                    <p style="color:#666; margin-bottom:15px;">${p.desc}</p>
                    <p style="font-size:0.9rem; color:#999;"><i class="fas fa-weight"></i> ${p.weight}</p>
                </div>
            </div>
            <button class="btn btn-primary" onclick="addToCart(${p.id}); closeProductModal();" style="width:100%; justify-content:center;">
                <i class="fas fa-cart-plus"></i> Agregar al Carrito
            </button>
        `;
    }
    
    const modal = document.getElementById('productModal');
    if (modal) modal.classList.add('active');
}

// Cerrar modal de producto
function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (modal) modal.classList.remove('active');
}

// Cerrar modal al hacer clic en overlay
function closeModalOnOverlay(event, modalId) {
    const modal = document.getElementById(modalId);
    if (event.target === modal) {
        modal.classList.remove('active');
    }
}

// ==========================================
// CHECKOUT / FINALIZAR COMPRA
// ==========================================

// Abrir modal de checkout
function checkout() {
    if (cart.length === 0) {
        showToast('Carrito vacío', 'Agrega productos antes de continuar', 'warning');
        return;
    }
    
    toggleCart();
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const shipping = subtotal >= 99 ? 0 : 10;
    const total = subtotal + shipping;
    
    let html = '<div style="margin-bottom:20px; padding:15px; background:#f8f9fa; border-radius:10px;">';
    html += '<h4 style="margin-bottom:10px;">Resumen del Pedido</h4>';
    cart.forEach(item => {
        html += `<div style="display:flex; justify-content:space-between; margin-bottom:5px; font-size:0.9rem;">
            <span>${item.name} x${item.qty}</span>
            <span>S/ ${(item.price * item.qty).toFixed(2)}</span>
        </div>`;
    });
    html += `<div style="border-top:2px solid #ddd; margin-top:10px; padding-top:10px;">
        <div style="display:flex; justify-content:space-between; font-weight:700;">
            <span>Total:</span>
            <span style="color:var(--primary-dark); font-size:1.2rem;">S/ ${total.toFixed(2)}</span>
        </div>
    </div></div>`;
    
    const summaryEl = document.getElementById('orderSummary');
    if (summaryEl) summaryEl.innerHTML = html;
    
    const checkoutModal = document.getElementById('checkoutModal');
    if (checkoutModal) checkoutModal.classList.add('active');
}

// Cerrar modal de checkout
function closeCheckout() {
    const modal = document.getElementById('checkoutModal');
    if (modal) modal.classList.remove('active');
}

// Procesar pedido (simulado)
function placeOrder(event) {
    if (event) event.preventDefault();
    
    closeCheckout();
    cart = [];
    updateCart();
    
    const successModal = document.getElementById('successModal');
    if (successModal) successModal.classList.add('active');
}

// Cerrar modal de éxito
function closeSuccess() {
    const modal = document.getElementById('successModal');
    if (modal) modal.classList.remove('active');
}

// ==========================================
// NOTIFICACIONES Y UTILIDADES
// ==========================================

// Mostrar notificación toast
function showToast(title, message, type = 'success') {
    const toast = document.getElementById('toast');
    const titleEl = document.getElementById('toastTitle');
    const msgEl = document.getElementById('toastMsg');
    
    if (!toast) return;
    
    if (titleEl) titleEl.textContent = title;
    if (msgEl) msgEl.textContent = message;
    
    toast.classList.add('show');
    
    // Auto-ocultar después de 3 segundos
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Suscribirse al newsletter
function subscribeNewsletter() {
    const email = document.getElementById('newsletterEmail')?.value;
    if (email && email.includes('@')) {
        showToast('¡Suscrito!', 'Recibirás nuestras ofertas exclusivas');
        const input = document.getElementById('newsletterEmail');
        if (input) input.value = '';
    } else {
        showToast('Error', 'Ingresa un correo válido', 'error');
    }
}

// Manejar envío de formulario de contacto
function handleContact(event) {
    if (event) event.preventDefault();
    showToast('Mensaje Enviado', 'Te responderemos pronto');
    const form = document.getElementById('contactForm');
    if (form) form.reset();
}

// ==========================================
// NAVEGACIÓN Y UI
// ==========================================

// Toggle menú móvil
function toggleMenu() {
    const nav = document.getElementById('navLinks');
    if (nav) nav.classList.toggle('active');
}

// Actualizar estado activo de navegación
function setActive(element) {
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
    if (element) element.classList.add('active');
}

// Scroll to top button visibility
function handleScrollTop() {
    const btn = document.getElementById('scrollTop');
    if (!btn) return;
    
    if (window.scrollY > 400) {
        btn.classList.add('visible');
    } else {
        btn.classList.remove('visible');
    }
}

// ==========================================
// INICIALIZACIÓN
// ==========================================

// Configurar event listeners cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    // Render inicial de productos
    renderProducts();
    
    // Event listeners para búsqueda
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
        searchBtn.addEventListener('click', handleSearch);
    }
    
    // Event listeners para carrito
    const cartBtn = document.getElementById('cartBtn');
    const cartClose = document.getElementById('cartClose');
    const cartOverlay = document.getElementById('cartOverlay');
    
    if (cartBtn) cartBtn.addEventListener('click', toggleCart);
    if (cartClose) cartClose.addEventListener('click', toggleCart);
    if (cartOverlay) cartOverlay.addEventListener('click', toggleCart);
    
    // Event listeners para modales
    const modalClose = document.getElementById('modalClose');
    const productModal = document.getElementById('productModal');
    if (modalClose) modalClose.addEventListener('click', closeProductModal);
    if (productModal) {
        productModal.addEventListener('click', (e) => closeModalOnOverlay(e, 'productModal'));
    }
    
    const checkoutModalClose = document.getElementById('checkoutModalClose');
    const checkoutModal = document.getElementById('checkoutModal');
    if (checkoutModalClose) checkoutModalClose.addEventListener('click', closeCheckout);
    if (checkoutModal) {
        checkoutModal.addEventListener('click', (e) => closeModalOnOverlay(e, 'checkoutModal'));
    }
    
    // Botón de éxito
    const closeSuccessBtn = document.getElementById('closeSuccessBtn');
    if (closeSuccessBtn) {
        closeSuccessBtn.addEventListener('click', closeSuccess);
    }
    
    // Checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkout);
    }
    
    // Formulario de checkout
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', placeOrder);
    }
    
    // Formulario de contacto
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContact);
    }
    
    // Newsletter
    const newsletterBtn = document.getElementById('newsletterBtn');
    if (newsletterBtn) {
        newsletterBtn.addEventListener('click', subscribeNewsletter);
    }
    
    // Ver ofertas button
    const verOfertasBtn = document.getElementById('verOfertasBtn');
    if (verOfertasBtn) {
        verOfertasBtn.addEventListener('click', () => filterCategory('ofertas'));
    }
    
    // Categorías - click delegation
    const categoriesGrid = document.querySelector('.categories-grid');
    if (categoriesGrid) {
        categoriesGrid.addEventListener('click', (e) => {
            const card = e.target.closest('.category-card');
            if (card) {
                document.querySelectorAll('.category-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                const category = card.dataset.category;
                if (category) filterCategory(category);
            }
        });
    }
    
    // Footer links con categorías
    document.querySelectorAll('.footer-col a[data-category]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const category = link.dataset.category;
            if (category) filterCategory(category);
        });
    });
    
    // Scroll to top
    const scrollTopBtn = document.getElementById('scrollTop');
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    
    // Listener para scroll
    window.addEventListener('scroll', handleScrollTop);
    
    // Sort select
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', sortProducts);
    }
    
    // Navegación con scroll suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                // Cerrar menú móvil si está abierto
                const nav = document.getElementById('navLinks');
                if (nav) nav.classList.remove('active');
            }
        });
    });
});