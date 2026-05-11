 // DATOS INICIALES (12 productos con imágenes reales y variadas)
const defaultProducts = [
  { id: 1, name: "Aceite de Oliva Extra Virgen", price: 280, category: "aceites", img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd044a?auto=format&fit=crop&w=600&q=80" },
  { id: 2, name: "Pan Integral con Semillas", price: 95, category: "panaderia", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80" },
  { id: 3, name: "Mix Premium de Frutos Secos", price: 165, category: "snacks", img: "https://images.unsplash.com/photo-1536591375626-5e51a17c0702?auto=format&fit=crop&w=600&q=80" },
  { id: 4, name: "Miel de Abeja Silvestre", price: 140, category: "snacks", img: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80" },
  { id: 5, name: "Granola Artesanal con Miel", price: 110, category: "snacks", img: "https://images.unsplash.com/photo-1517093157656-b9eccef91cb1?auto=format&fit=crop&w=600&q=80" },
  { id: 6, name: "Leche de Almendras Sin Azúcar", price: 85, category: "bebidas", img: "https://images.unsplash.com/photo-1600788886242-5c96aabe8750?auto=format&fit=crop&w=600&q=80" },
  { id: 7, name: "Té Verde Matcha Orgánico", price: 190, category: "bebidas", img: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=600&q=80" },
  { id: 8, name: "Galletas de Avena y Pasas", price: 105, category: "panaderia", img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80" },
  { id: 9, name: "Vinagre de Manzana con Madre", price: 125, category: "aceites", img: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80" },
  { id: 10, name: "Chips de Camote Orgánico", price: 75, category: "snacks", img: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=600&q=80" },
  { id: 11, name: "Jugo de Naranja Prensado", price: 65, category: "bebidas", img: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=600&q=80" },
  { id: 12, name: "Pan de Masa Madre", price: 130, category: "panaderia", img: "https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&w=600&q=80" }
];

// ESTADO
let products = JSON.parse(localStorage.getItem('products')) || defaultProducts;
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let isAdmin = false;

// ELEMENTOS
const grid = document.getElementById('product-grid');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.getElementById('cart-count');
const checkoutModal = document.getElementById('checkout-modal');
const adminLoginModal = document.getElementById('admin-login-modal');
const adminPanel = document.getElementById('admin-panel');

// RENDER PRODUCTOS
function renderProducts(filter = 'todos') {
  grid.innerHTML = '';
  const filtered = filter === 'todos' ? products : products.filter(p => p.category === filter);
  
  filtered.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      ${isAdmin ? `<button class="delete-btn" onclick="deleteProduct(${p.id})"><i class="fas fa-trash"></i></button>` : ''}
      <div class="product-img">
        <img src="${p.img}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/300?text=Producto'">
      </div>
      <div class="product-info">
        <span class="product-cat">${p.category}</span>
        <h3 class="product-title">${p.name}</h3>
        <p class="product-price">$${p.price}</p>
        <button class="add-btn" onclick="addToCart(${p.id})">Agregar al Carrito</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// FILTROS
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.filter-btn.active').classList.remove('active');
    btn.classList.add('active');
    renderProducts(btn.dataset.category);
  });
});

// CARRITO
function addToCart(id) {
  const prod = products.find(p => p.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty++;
  else cart.push({ ...prod, qty: 1 });
  saveCart();
  renderCart();
  openCart();
}

function updateQty(id, change) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += change;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}

function renderCart() {
  cartItems.innerHTML = '';
  let total = 0;
  let count = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = '<p style="text-align:center; color:#777; padding:20px;">Tu carrito está vacío</p>';
  } else {
    cart.forEach(item => {
      total += item.price * item.qty;
      count += item.qty;
      const div = document.createElement('div');
      div.className = 'cart-item';
      div.innerHTML = `
        <div class="cart-item-info">
          <strong>${item.name}</strong><br>
          <small>$${item.price} c/u</small>
        </div>
        <div class="cart-item-actions">
          <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
          <strong style="margin-left:10px;">$${item.price * item.qty}</strong>
        </div>
      `;
      cartItems.appendChild(div);
    });
  }

  cartTotal.textContent = `$${total.toFixed(2)}`;
  cartCount.textContent = count;
  localStorage.setItem('cart', JSON.stringify(cart));
}

function saveCart() { localStorage.setItem('cart', JSON.stringify(cart)); }
function openCart() { cartSidebar.classList.add('open'); cartOverlay.classList.add('active'); }
function closeCart() { cartSidebar.classList.remove('open'); cartOverlay.classList.remove('active'); }

document.getElementById('cart-btn').addEventListener('click', openCart);
document.getElementById('close-cart').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// CHECKOUT
document.getElementById('checkout-btn').addEventListener('click', () => {
  if (cart.length === 0) return alert('Agrega productos al carrito primero.');
  checkoutModal.classList.add('active');
  closeCart();
});

document.querySelectorAll('.close-modal').forEach(btn => {
  btn.addEventListener('click', () => {
    checkoutModal.classList.remove('active');
    adminLoginModal.classList.remove('active');
  });
});

document.getElementById('checkout-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('client-name').value;
  const email = document.getElementById('client-email').value;
  const phone = document.getElementById('client-phone').value;
  const address = document.getElementById('client-address').value;
  const payment = document.querySelector('input[name="payment"]:checked').value;

  const btn = e.target.querySelector('button[type="submit"]');
  const originalText = btn.textContent;
  btn.textContent = 'Procesando...';
  btn.disabled = true;

  setTimeout(() => {
    document.getElementById('checkout-form').classList.add('hidden');
    document.getElementById('order-success').classList.remove('hidden');
    console.log('PEDIDO REGISTRADO:', { cliente: { name, email, phone, address }, metodo: payment, items: cart, total: cart.reduce((sum, i) => sum + i.price * i.qty, 0), fecha: new Date().toISOString() });
  }, 1500);
});

document.getElementById('new-order-btn').addEventListener('click', () => {
  cart = [];
  saveCart();
  renderCart();
  document.getElementById('checkout-form').reset();
  document.getElementById('checkout-form').classList.remove('hidden');
  document.getElementById('order-success').classList.add('hidden');
  checkoutModal.classList.remove('active');
});

// ADMIN
document.getElementById('admin-btn').addEventListener('click', () => {
  adminLoginModal.classList.add('active');
});

document.getElementById('admin-login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const pass = document.getElementById('admin-pass').value;
  if (pass === 'admin123') {
    isAdmin = true;
    adminPanel.classList.remove('hidden');
    adminLoginModal.classList.remove('active');
    renderProducts();
    alert('✅ Modo Administrador activado');
  } else {
    alert(' Contraseña incorrecta');
  }
});

document.getElementById('logout-admin').addEventListener('click', () => {
  isAdmin = false;
  adminPanel.classList.add('hidden');
  renderProducts();
  alert('🔒 Sesión de administrador cerrada');
});

document.getElementById('add-product-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('new-name').value;
  const price = parseFloat(document.getElementById('new-price').value);
  const img = document.getElementById('new-img').value || 'https://via.placeholder.com/300?text=Producto';
  const category = document.getElementById('new-category').value;

  products.push({ id: Date.now(), name, price, category, img });
  localStorage.setItem('products', JSON.stringify(products));
  renderProducts();
  e.target.reset();
  alert('✅ Producto agregado correctamente');
});

window.deleteProduct = (id) => {
  if (!confirm('¿Eliminar este producto?')) return;
  products = products.filter(p => p.id !== id);
  localStorage.setItem('products', JSON.stringify(products));
  renderProducts();
};

// MENÚ MÓVIL
document.getElementById('menu-toggle').addEventListener('click', () => {
  document.getElementById('nav-menu').classList.toggle('active');
});

// INICIALIZAR
renderProducts();
renderCart();
      

