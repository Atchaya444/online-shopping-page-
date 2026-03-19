/* ========================================
   NOVABUY — MAIN APPLICATION SCRIPT
   ======================================== */

// ── Product Data ──
const PRODUCTS = [
  {
    id: 1,
    name: 'AuraSound Pro Headphones',
    price: 4999,
    originalPrice: 7999,
    category: 'electronics',
    rating: 4.8,
    reviews: 324,
    image: 'images/headphones.png',
    tag: 'sale',
  },
  {
    id: 2,
    name: 'Nexus Fit Smartwatch',
    price: 8499,
    originalPrice: 12999,
    category: 'electronics',
    rating: 4.7,
    reviews: 518,
    image: 'images/smartwatch.png',
    tag: 'hot',
  },
  {
    id: 3,
    name: 'VelocityX Urban Sneakers',
    price: 3299,
    originalPrice: null,
    category: 'fashion',
    rating: 4.5,
    reviews: 189,
    image: 'images/sneakers.png',
    tag: 'new',
  },
  {
    id: 4,
    name: 'ZenPack Travel Backpack',
    price: 2499,
    originalPrice: 3999,
    category: 'accessories',
    rating: 4.6,
    reviews: 275,
    image: 'images/backpack.png',
    tag: 'sale',
  },
  {
    id: 5,
    name: 'Prism Noir Sunglasses',
    price: 1899,
    originalPrice: null,
    category: 'accessories',
    rating: 4.4,
    reviews: 142,
    image: 'images/sunglasses.png',
    tag: 'new',
  },
  {
    id: 6,
    name: 'OptiLens DSLR Camera',
    price: 54999,
    originalPrice: 69999,
    category: 'electronics',
    rating: 4.9,
    reviews: 612,
    image: 'images/camera.png',
    tag: 'hot',
  },
  {
    id: 7,
    name: 'BoomBox Portable Speaker',
    price: 2999,
    originalPrice: 4499,
    category: 'electronics',
    rating: 4.3,
    reviews: 201,
    image: 'images/speaker.jpg',
    tag: 'sale',
  },
  {
    id: 8,
    name: 'TypeForce Mechanical Keyboard',
    price: 6499,
    originalPrice: null,
    category: 'electronics',
    rating: 4.7,
    reviews: 388,
    image: 'images/keyboard.jpg',
    tag: 'new',
  },
  {
    id: 9,
    name: 'Midnight Silk Gown',
    price: 8999,
    originalPrice: 12999,
    category: 'fashion',
    rating: 4.9,
    reviews: 156,
    image: 'images/maxi.svg',
    tag: 'hot',
  },
  {
    id: 10,
    name: 'Aura Glow Foundation',
    price: 1499,
    originalPrice: null,
    category: 'beauty',
    rating: 4.6,
    reviews: 420,
    image: 'images/foundation.svg',
    tag: 'new',
  },
  {
    id: 11,
    name: 'Noir Essence Perfume',
    price: 4599,
    originalPrice: 5999,
    category: 'beauty',
    rating: 4.8,
    reviews: 890,
    image: 'images/perfume.png',
    tag: 'sale',
  },
  {
    id: 12,
    name: 'Floral Summer Maxi',
    price: 2199,
    originalPrice: null,
    category: 'fashion',
    rating: 4.5,
    reviews: 312,
    image: 'images/maxi.svg',
    tag: 'new',
  }
];

// ── Cart State ──
let cart = [];

// ── DOM Elements ──
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const productsGrid = $('#productsGrid');
const cartToggle = $('#cartToggle');
const cartOverlay = $('#cartOverlay');
const cartDrawer = $('#cartDrawer');
const cartClose = $('#cartClose');
const cartItems = $('#cartItems');
const cartEmpty = $('#cartEmpty');
const cartEmptyShop = $('#cartEmptyShop');
const cartFooter = $('#cartFooter');
const cartBadge = $('#cartBadge');
const cartSubtotal = $('#cartSubtotal');
const cartShipping = $('#cartShipping');
const cartTotal = $('#cartTotal');
const checkoutBtn = $('#checkoutBtn');
const checkoutModal = $('#checkoutModal');
const checkoutClose = $('#checkoutClose');
const checkoutForm = $('#checkoutForm');
const placeOrderBtn = $('#placeOrderBtn');
const successScreen = $('#successScreen');
const orderIdEl = $('#orderId');
const downloadInvoice = $('#downloadInvoice');
const continueShopping = $('#continueShopping');
const toastContainer = $('#toastContainer');
const header = $('#header');

// ── Utility Helpers ──
function formatCurrency(n) {
  return '₹' + n.toLocaleString('en-IN');
}

function generateOrderId() {
  return 'NB-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 6).toUpperCase();
}

function stars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.3 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

// ── Placeholder SVG for missing images ──
function placeholderSVG(name) {
  const colors = ['#7c3aed', '#14b8a6', '#ec4899', '#f59e0b'];
  const c = colors[name.length % colors.length];
  const letter = name.charAt(0).toUpperCase();
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" fill="${c}" opacity=".18"/><text x="200" y="220" text-anchor="middle" font-size="120" font-family="sans-serif" fill="${c}" opacity=".6">${letter}</text></svg>`)}`;
}

// ── Render Products ──
function renderProducts(filter = 'all') {
  const filtered = filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);
  productsGrid.innerHTML = '';

  filtered.forEach((p, i) => {
    const img = p.image || placeholderSVG(p.name);
    const tagMap = { new: 'product-card__tag--new', sale: 'product-card__tag--sale', hot: 'product-card__tag--hot' };
    const tagLabel = { new: 'New', sale: 'Sale', hot: 'Hot' };

    const card = document.createElement('div');
    card.className = `product-card reveal reveal-delay-${(i % 4) + 1}`;
    card.innerHTML = `
      <div class="product-card__img-wrap">
        <img src="${img}" alt="${p.name}" loading="lazy" />
        <span class="product-card__tag ${tagMap[p.tag]}">${tagLabel[p.tag]}</span>
        <button class="product-card__quick-add" data-id="${p.id}" aria-label="Add ${p.name} to cart">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </button>
      </div>
      <div class="product-card__body">
        <div class="product-card__category">${p.category}</div>
        <h3 class="product-card__name">${p.name}</h3>
        <div class="product-card__rating">
          <span class="product-card__stars">${stars(p.rating)}</span>
          <span class="product-card__reviews">(${p.reviews})</span>
        </div>
        <div class="product-card__footer">
          <div>
            <span class="product-card__price">${formatCurrency(p.price)}</span>
            ${p.originalPrice ? `<span class="product-card__price-old">${formatCurrency(p.originalPrice)}</span>` : ''}
          </div>
        </div>
      </div>`;
    productsGrid.appendChild(card);
  });

  // Re-observe for scroll-reveal
  initScrollReveal();
  initTilt();
}

// ── 3D Tilt Effect ──
function initTilt() {
  $$('.product-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
      card.style.zIndex = '10';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
      card.style.zIndex = '1';
    });
  });
}

// ── Category Filters ──
$('#categoryFilters').addEventListener('click', (e) => {
  if (!e.target.classList.contains('cat-btn')) return;
  $$('.cat-btn').forEach((b) => b.classList.remove('active'));
  e.target.classList.add('active');
  renderProducts(e.target.dataset.cat);
});

// ── Add to Cart ──
productsGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('.product-card__quick-add');
  if (!btn) return;
  const id = parseInt(btn.dataset.id);
  addToCart(id);

  // Fly animation
  const rect = btn.getBoundingClientRect();
  const fly = document.createElement('div');
  fly.className = 'fly-item';
  fly.style.left = rect.left + 'px';
  fly.style.top = rect.top + 'px';
  fly.innerHTML = '🛒';
  fly.style.fontSize = '1.4rem';
  document.body.appendChild(fly);
  setTimeout(() => fly.remove(), 700);
});

function addToCart(id) {
  const existing = cart.find((i) => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, qty: 1 });
  }
  updateCartUI();
  showToast('Added to cart!', 'success');
}

function removeFromCart(id) {
  cart = cart.filter((i) => i.id !== id);
  updateCartUI();
}

function updateQty(id, delta) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
    return;
  }
  updateCartUI();
}

function getCartTotal() {
  return cart.reduce((sum, ci) => {
    const p = PRODUCTS.find((pr) => pr.id === ci.id);
    return sum + p.price * ci.qty;
  }, 0);
}

function updateCartUI() {
  const count = cart.reduce((s, i) => s + i.qty, 0);

  // Badge
  cartBadge.textContent = count;
  if (count > 0) {
    cartBadge.classList.add('show');
    cartBadge.classList.remove('pop');
    void cartBadge.offsetWidth; // reflow
    cartBadge.classList.add('pop');
  } else {
    cartBadge.classList.remove('show');
  }

  // Cart items
  if (cart.length === 0) {
    cartEmpty.style.display = 'flex';
    cartFooter.style.display = 'none';
    // Remove all cart-item elements
    cartItems.querySelectorAll('.cart-item').forEach((el) => el.remove());
    return;
  }

  cartEmpty.style.display = 'none';
  cartFooter.style.display = 'block';

  // Remove old rendered items
  cartItems.querySelectorAll('.cart-item').forEach((el) => el.remove());

  cart.forEach((ci) => {
    const p = PRODUCTS.find((pr) => pr.id === ci.id);
    const img = p.image || placeholderSVG(p.name);
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <div class="cart-item__img"><img src="${img}" alt="${p.name}" /></div>
      <div class="cart-item__info">
        <div class="cart-item__name">${p.name}</div>
        <div class="cart-item__price">${formatCurrency(p.price)}</div>
        <div class="cart-item__actions">
          <button class="qty-btn" data-id="${p.id}" data-delta="-1">−</button>
          <span class="cart-item__qty">${ci.qty}</span>
          <button class="qty-btn" data-id="${p.id}" data-delta="1">+</button>
        </div>
      </div>
      <button class="cart-item__remove" data-id="${p.id}" aria-label="Remove">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>`;
    cartItems.appendChild(el);
  });

  const subtotal = getCartTotal();
  const shipping = subtotal >= 999 ? 0 : 99;
  cartSubtotal.textContent = formatCurrency(subtotal);
  cartShipping.textContent = shipping === 0 ? 'Free' : formatCurrency(shipping);
  cartTotal.textContent = formatCurrency(subtotal + shipping);
}

// Cart item event delegation
cartItems.addEventListener('click', (e) => {
  const qtyBtn = e.target.closest('.qty-btn');
  if (qtyBtn) {
    updateQty(parseInt(qtyBtn.dataset.id), parseInt(qtyBtn.dataset.delta));
    return;
  }
  const removeBtn = e.target.closest('.cart-item__remove');
  if (removeBtn) {
    removeFromCart(parseInt(removeBtn.dataset.id));
  }
});

// ── Cart Drawer Toggle ──
function openCart() {
  cartOverlay.classList.add('open');
  cartDrawer.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  cartOverlay.classList.remove('open');
  cartDrawer.classList.remove('open');
  document.body.style.overflow = '';
}

cartToggle.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
cartEmptyShop.addEventListener('click', () => {
  closeCart();
  document.querySelector('#products').scrollIntoView({ behavior: 'smooth' });
});

// ── Checkout Modal ──
function openCheckout() {
  closeCart();
  setTimeout(() => {
    checkoutModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }, 300);
}
function closeCheckout() {
  checkoutModal.classList.remove('open');
  document.body.style.overflow = '';
}

checkoutBtn.addEventListener('click', openCheckout);
checkoutClose.addEventListener('click', closeCheckout);
checkoutModal.addEventListener('click', (e) => {
  if (e.target === checkoutModal) closeCheckout();
});

// ── Form Validation ──
function validate() {
  let valid = true;
  const fields = [
    { id: 'fullName', err: 'fullNameError', test: (v) => v.trim().length >= 2 },
    { id: 'email', err: 'emailError', test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
    { id: 'phone', err: 'phoneError', test: (v) => /^\+?\d[\d\s-]{7,14}$/.test(v.trim()) },
    { id: 'address', err: 'addressError', test: (v) => v.trim().length >= 5 },
    { id: 'pincode', err: 'pincodeError', test: (v) => /^\d{5,6}$/.test(v.trim()) },
    { id: 'payment', err: 'paymentError', test: (v) => v !== '' },
  ];

  fields.forEach((f) => {
    const input = $(`#${f.id}`);
    const err = $(`#${f.err}`);
    if (!f.test(input.value)) {
      input.classList.add('error');
      err.classList.add('show');
      valid = false;
    } else {
      input.classList.remove('error');
      err.classList.remove('show');
    }
  });
  return valid;
}

// ── Place Order ──
let lastOrder = null;

checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validate()) return;

  const orderId = generateOrderId();
  lastOrder = {
    orderId,
    date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }),
    customer: {
      name: $('#fullName').value.trim(),
      email: $('#email').value.trim(),
      phone: $('#phone').value.trim(),
      address: $('#address').value.trim(),
      pincode: $('#pincode').value.trim(),
    },
    payment: $('#payment').value,
    items: cart.map((ci) => {
      const p = PRODUCTS.find((pr) => pr.id === ci.id);
      return { name: p.name, price: p.price, qty: ci.qty, total: p.price * ci.qty };
    }),
    subtotal: getCartTotal(),
    shipping: getCartTotal() >= 999 ? 0 : 99,
    total: getCartTotal() + (getCartTotal() >= 999 ? 0 : 99),
  };

  closeCheckout();
  setTimeout(() => showSuccess(orderId), 350);
  cart = [];
  updateCartUI();
  checkoutForm.reset();
});

// ── Success Screen ──
function showSuccess(orderId) {
  orderIdEl.textContent = `Order #${orderId}`;
  successScreen.classList.add('open');
  document.body.style.overflow = 'hidden';
  launchConfetti();
}
function closeSuccess() {
  successScreen.classList.remove('open');
  document.body.style.overflow = '';
}

continueShopping.addEventListener('click', () => {
  closeSuccess();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── Confetti ──
function launchConfetti() {
  const colors = ['#7c3aed', '#14b8a6', '#ec4899', '#f59e0b', '#22c55e', '#2563eb'];
  for (let i = 0; i < 60; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.top = '-10px';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.width = (Math.random() * 8 + 6) + 'px';
    piece.style.height = (Math.random() * 8 + 6) + 'px';
    piece.style.animationDelay = Math.random() * 1.5 + 's';
    piece.style.animationDuration = (Math.random() * 1.5 + 2) + 's';
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 4000);
  }
}

// ── Invoice PDF Generation ──
downloadInvoice.addEventListener('click', () => {
  if (!lastOrder) return;
  generateInvoicePDF(lastOrder);
});

function generateInvoicePDF(order) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  const pageW = doc.internal.pageSize.getWidth();
  let y = 20;

  // — Header background
  doc.setFillColor(26, 31, 53);
  doc.rect(0, 0, pageW, 50, 'F');

  // — Brand
  doc.setTextColor(160, 130, 255);
  doc.setFontSize(26);
  doc.setFont('helvetica', 'bold');
  doc.text('NovaBuy', 20, y + 10);

  doc.setTextColor(200, 200, 220);
  doc.setFontSize(10);
  doc.text('INVOICE', pageW - 20, y + 2, { align: 'right' });
  doc.setFontSize(9);
  doc.text(`#${order.orderId}`, pageW - 20, y + 10, { align: 'right' });
  doc.text(`Date: ${order.date}`, pageW - 20, y + 18, { align: 'right' });

  y = 62;

  // — Customer Info
  doc.setTextColor(80, 80, 100);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text('BILLED TO', 20, y);
  y += 7;
  doc.setTextColor(30, 30, 50);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text(order.customer.name, 20, y);
  y += 6;
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text(order.customer.email, 20, y);
  y += 5;
  doc.text(order.customer.phone, 20, y);
  y += 5;
  doc.text(order.customer.address + ', ' + order.customer.pincode, 20, y);
  y += 5;
  doc.text('Payment: ' + order.payment.toUpperCase(), 20, y);

  y += 16;

  // — Table Header
  doc.setFillColor(240, 240, 250);
  doc.rect(15, y - 5, pageW - 30, 10, 'F');
  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(80, 80, 100);
  doc.text('ITEM', 20, y + 1);
  doc.text('QTY', 120, y + 1, { align: 'center' });
  doc.text('PRICE', 148, y + 1, { align: 'right' });
  doc.text('TOTAL', pageW - 20, y + 1, { align: 'right' });

  y += 12;
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(30, 30, 50);
  doc.setFontSize(9);

  order.items.forEach((item) => {
    doc.text(item.name.substring(0, 40), 20, y);
    doc.text(String(item.qty), 120, y, { align: 'center' });
    doc.text(formatCurrency(item.price), 148, y, { align: 'right' });
    doc.text(formatCurrency(item.total), pageW - 20, y, { align: 'right' });
    y += 8;
  });

  // — Divider
  y += 4;
  doc.setDrawColor(220, 220, 230);
  doc.line(15, y, pageW - 15, y);
  y += 10;

  // — Totals
  doc.setFontSize(9);
  doc.text('Subtotal', 130, y);
  doc.text(formatCurrency(order.subtotal), pageW - 20, y, { align: 'right' });
  y += 7;
  doc.text('Shipping', 130, y);
  doc.text(order.shipping === 0 ? 'Free' : formatCurrency(order.shipping), pageW - 20, y, { align: 'right' });
  y += 10;

  doc.setFillColor(124, 58, 237);
  doc.roundedRect(125, y - 6, pageW - 140, 14, 3, 3, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('TOTAL', 132, y + 3);
  doc.text(formatCurrency(order.total), pageW - 22, y + 3, { align: 'right' });

  // — Footer
  y = doc.internal.pageSize.getHeight() - 20;
  doc.setTextColor(160, 160, 180);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text('Thank you for shopping at NovaBuy! For support, email support@novabuy.com', pageW / 2, y, { align: 'center' });

  // — Save
  doc.save(`NovaBuy_Invoice_${order.orderId}.pdf`);
  showToast('Invoice downloaded!', 'success');
}

// ── Toast Notifications ──
function showToast(message, type = 'success') {
  const icons = { success: '✅', error: '❌' };
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.innerHTML = `<span class="toast__icon">${icons[type]}</span><span>${message}</span>`;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'toastOut .3s forwards';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// ── Scroll Reveal (Intersection Observer) ──
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );
  $$('.reveal:not(.visible)').forEach((el) => observer.observe(el));
}

// ── Counter Animation (Stats) ──
function animateCounters() {
  $$('.stat__value[data-count]').forEach((el) => {
    const target = parseInt(el.dataset.count);
    let current = 0;
    const increment = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current.toLocaleString('en-IN') + (el.closest('.stat').querySelector('.stat__label').textContent.includes('%') ? '%' : '+');
    }, 30);
  });
}

// Observe stats section
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        animateCounters();
        statsObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.4 }
);
document.querySelector('.stats') && statsObserver.observe(document.querySelector('.stats'));

// ── Header scroll effect ──
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
});

// ── Init ──
renderProducts();
