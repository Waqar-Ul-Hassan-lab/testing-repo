/*
  Speedbite app logic
  Data-driven rendering, interactive drawers, dialog views, filtering, and localStorage persistence.
*/

const state = {
  activeCategory: 'all',
  searchTerm: '',
  sortBy: 'featured',
  products: [],
  cart: loadState('speedbite-cart', []),
  wishlist: loadState('speedbite-wishlist', []),
};

const products = [
  {
    id: 1,
    name: 'Velvet Origin Bar',
    category: 'bars',
    price: 14,
    rating: 4.9,
    description: 'Dark chocolate, toasted cacao nibs, and a velvet finish built for slow tasting.',
    notes: ['Single-origin', '70% cocoa', 'Caramel finish'],
    tone: ['#6e3d22', '#30150e', '#120806'],
    featured: true,
  },
  {
    id: 2,
    name: 'Salted Ember Truffles',
    category: 'truffles',
    price: 18,
    rating: 4.8,
    description: 'Silky ganache with sea salt and a smoked cocoa shell.',
    notes: ['Small batch', 'Sea salt', 'Smoked cocoa'],
    tone: ['#9a5d2f', '#472310', '#180b08'],
    featured: true,
  },
  {
    id: 3,
    name: 'Hazelnut Noir Pralines',
    category: 'pralines',
    price: 20,
    rating: 5.0,
    description: 'Crunchy praline heart wrapped in deep chocolate and nutty caramel.',
    notes: ['Roasted hazelnut', 'Caramel core', 'Gift box'],
    tone: ['#4f2b1b', '#29160f', '#120806'],
    featured: true,
  },
  {
    id: 4,
    name: 'Ruby Raspberry Squares',
    category: 'bars',
    price: 15,
    rating: 4.7,
    description: 'Bright berry acidity balanced with a smooth cocoa base.',
    notes: ['Fruity finish', 'Aromatic', 'Limited edition'],
    tone: ['#8f2f43', '#4a1c2b', '#140809'],
    featured: false,
  },
  {
    id: 5,
    name: 'Amber Caramel Bonbons',
    category: 'bonbons',
    price: 22,
    rating: 4.9,
    description: 'A glossy shell hiding buttery caramel with a clean snap.',
    notes: ['Gloss finish', 'Buttery caramel', 'Hand-finished'],
    tone: ['#8a4c20', '#4f2613', '#160b07'],
    featured: true,
  },
  {
    id: 6,
    name: 'Midnight Espresso Collection',
    category: 'gifts',
    price: 32,
    rating: 4.8,
    description: 'A boxed experience for espresso lovers with layered tasting notes.',
    notes: ['Gift-ready', 'Coffee pairing', 'Luxury box'],
    tone: ['#3a1f16', '#1e120d', '#0c0706'],
    featured: false,
  },
  {
    id: 7,
    name: 'Cocoa Orchard Medley',
    category: 'gifts',
    price: 28,
    rating: 4.6,
    description: 'A bright gift assortment balancing fruit, nut, and cocoa depth.',
    notes: ['Assorted pieces', 'Seasonal', 'Balanced profile'],
    tone: ['#7a5531', '#351d12', '#120806'],
    featured: false,
  },
  {
    id: 8,
    name: 'Velour Pistachio Bites',
    category: 'truffles',
    price: 19,
    rating: 4.7,
    description: 'Pistachio cream layered in a satin shell with a clean, nut-forward finish.',
    notes: ['Pistachio cream', 'Nut-forward', 'Weekend drop'],
    tone: ['#5d6b2d', '#2d3118', '#101006'],
    featured: false,
  },
  {
    id: 9,
    name: 'Signature Discovery Box',
    category: 'gifts',
    price: 40,
    rating: 5.0,
    description: 'A premium sampler featuring the house best-sellers and seasonal specials.',
    notes: ['Top seller', 'Sampler', 'Best for gifting'],
    tone: ['#654127', '#2e1a10', '#100806'],
    featured: true,
  },
];

const testimonials = [
  {
    quote: 'The layout feels like a luxury campaign, but the shopping flow is still fast and intuitive.',
    name: 'Ava M.',
    role: 'Food editor',
  },
  {
    quote: 'The cart and wishlist make it feel like a real storefront even though it is completely front-end.',
    name: 'Daniel R.',
    role: 'Retail strategist',
  },
  {
    quote: 'Warm, dark, and polished. The visual direction avoids that generic AI look immediately.',
    name: 'Nora S.',
    role: 'Brand designer',
  },
];

const faqs = [
  {
    question: 'How fresh are the products?',
    answer: 'Speedbite highlights a 48-hour freshness promise in the concept experience, with package and storage guidance surfaced throughout the storefront.',
  },
  {
    question: 'Can I save items for later?',
    answer: 'Yes. Wishlist choices persist in localStorage so returning visitors can continue where they left off.',
  },
  {
    question: 'Does the site work on mobile?',
    answer: 'The layout is fully responsive, with a mobile navigation drawer, stacked grids, and touch-friendly controls.',
  },
  {
    question: 'Is checkout fully live?',
    answer: 'The checkout screen is a polished mockup for now, which keeps the build pure front-end while still demonstrating the product experience.',
  },
];

const stores = [
  {
    name: 'Downtown Atelier',
    city: 'London',
    hours: 'Mon-Sat · 10:00 - 19:00',
    address: '18 Cocoa Lane, Mayfair',
  },
  {
    name: 'Harbor Tasting Room',
    city: 'Amsterdam',
    hours: 'Daily · 11:00 - 21:00',
    address: '44 Wharf Street, Canal District',
  },
  {
    name: 'The Golden Salon',
    city: 'Dubai',
    hours: 'Daily · 12:00 - 23:00',
    address: '3 Dune Boulevard, Design Quarter',
  },
];

const categoryLabels = {
  all: 'All',
  bars: 'Bars',
  truffles: 'Truffles',
  pralines: 'Pralines',
  bonbons: 'Bonbons',
  gifts: 'Gift boxes',
};

const elements = {
  navToggle: document.getElementById('navToggle'),
  siteNav: document.getElementById('siteNav'),
  cartButton: document.getElementById('cartButton'),
  wishlistButton: document.getElementById('wishlistButton'),
  cartDrawer: document.getElementById('cartDrawer'),
  wishlistDrawer: document.getElementById('wishlistDrawer'),
  cartItems: document.getElementById('cartItems'),
  wishlistItems: document.getElementById('wishlistItems'),
  cartTotal: document.getElementById('cartTotal'),
  cartCount: document.getElementById('cartCount'),
  wishlistCount: document.getElementById('wishlistCount'),
  productGrid: document.getElementById('productGrid'),
  categoryStrip: document.getElementById('categoryStrip'),
  searchInput: document.getElementById('searchInput'),
  sortSelect: document.getElementById('sortSelect'),
  testimonialGrid: document.getElementById('testimonialGrid'),
  faqList: document.getElementById('faqList'),
  storeList: document.getElementById('storeList'),
  productDialog: document.getElementById('productDialog'),
  productDialogContent: document.getElementById('productDialogContent'),
  closeProductDialog: document.getElementById('closeProductDialog'),
  giftDialog: document.getElementById('giftDialog'),
  giftDialogContent: document.getElementById('giftDialogContent'),
  closeGiftDialog: document.getElementById('closeGiftDialog'),
  openGiftPicker: document.getElementById('openGiftPicker'),
  heroStoryButton: document.getElementById('heroStoryButton'),
  contactForm: document.getElementById('contactForm'),
  formStatus: document.getElementById('formStatus'),
  backToTop: document.getElementById('backToTop'),
  siteHeader: document.querySelector('.site-header'),
};

state.products = products.slice();

init();

function init() {
  // Render all static content first so the page feels complete before interaction starts.
  renderCategories();
  renderTestimonials();
  renderFaq();
  renderStores();
  renderProducts();
  renderCart();
  renderWishlist();
  wireEvents();
  observeRevealables();
  syncBadges();
}

function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveState(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function wireEvents() {
  elements.navToggle.addEventListener('click', toggleMobileNav);
  elements.cartButton.addEventListener('click', () => openDrawer(elements.cartDrawer));
  elements.wishlistButton.addEventListener('click', () => openDrawer(elements.wishlistDrawer));
  elements.cartDrawer.addEventListener('click', handleDrawerBackdropClick);
  elements.wishlistDrawer.addEventListener('click', handleDrawerBackdropClick);
  document.querySelectorAll('[data-close-drawer]').forEach((button) => button.addEventListener('click', () => closeDrawer(elements.cartDrawer)));
  document.querySelectorAll('[data-close-wishlist]').forEach((button) => button.addEventListener('click', () => closeDrawer(elements.wishlistDrawer)));
  elements.closeProductDialog.addEventListener('click', () => elements.productDialog.close());
  elements.closeGiftDialog.addEventListener('click', () => elements.giftDialog.close());
  elements.searchInput.addEventListener('input', handleSearch);
  elements.sortSelect.addEventListener('change', handleSort);
  elements.contactForm.addEventListener('submit', handleContactSubmit);
  elements.backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  elements.heroStoryButton.addEventListener('click', () => scrollToSection('story'));
  elements.openGiftPicker.addEventListener('click', openGiftBuilder);

  // Anchor clicks on mobile should close the expanded menu after navigation.
  elements.siteNav.addEventListener('click', (event) => {
    if (event.target.matches('a')) {
      elements.siteNav.classList.remove('is-open');
      elements.navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('click', handleDocumentClick);
  document.addEventListener('keydown', handleKeyboardShortcuts);
  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', handleResize);
}

function renderCategories() {
  const categories = ['all', ...new Set(products.map((product) => product.category))];
  elements.categoryStrip.innerHTML = categories
    .map(
      (category) => `
        <button class="category-chip ${category === state.activeCategory ? 'is-active' : ''}" type="button" data-category="${category}">
          ${categoryLabels[category] || category}
        </button>
      `,
    )
    .join('');
}

function renderProducts() {
  const filtered = getFilteredProducts();

  elements.productGrid.innerHTML = filtered
    .map(
      (product) => `
        <article class="product-card reveal is-visible" style="--tone-start:${product.tone[0]}; --tone-mid:${product.tone[1]}; --tone-end:${product.tone[2]};">
          <div class="product-card__visual">
            <span class="product-card__badge">${product.featured ? 'Featured' : 'House pick'}</span>
          </div>
          <div class="product-card__content">
            <h3 class="product-card__title">${product.name}</h3>
            <div class="product-card__meta">
              <span>${capitalize(product.category)}</span>
              <span>${renderStars(product.rating)}</span>
            </div>
            <p class="product-card__description">${product.description}</p>
            <div class="product-card__meta">
              <strong>$${product.price.toFixed(2)}</strong>
              <span>${product.rating.toFixed(1)} rating</span>
            </div>
            <div class="product-card__actions">
              <button class="button button-primary" type="button" data-view-product="${product.id}">Quick view</button>
              <button class="ghost-button" type="button" data-add-cart="${product.id}">Add to cart</button>
              <button class="ghost-button" type="button" data-toggle-wishlist="${product.id}">${isWishlisted(product.id) ? 'Remove save' : 'Save for later'}</button>
            </div>
          </div>
        </article>
      `,
    )
    .join('');

  if (!filtered.length) {
    elements.productGrid.innerHTML = '<div class="info-card"><h3>No products found</h3><p>Try a different search or category.</p></div>';
  }
}

function renderTestimonials() {
  elements.testimonialGrid.innerHTML = testimonials
    .map(
      (item) => `
        <article class="testimonial-card reveal is-visible">
          <p>“${item.quote}”</p>
          <cite>${item.name}</cite>
          <span>${item.role}</span>
        </article>
      `,
    )
    .join('');
}

function renderFaq() {
  elements.faqList.innerHTML = faqs
    .map(
      (item, index) => `
        <details class="faq-item reveal is-visible" ${index === 0 ? 'open' : ''}>
          <summary>${item.question}</summary>
          <p>${item.answer}</p>
        </details>
      `,
    )
    .join('');
}

function renderStores() {
  elements.storeList.innerHTML = stores
    .map(
      (store) => `
        <article class="store-item reveal is-visible">
          <strong>${store.name}</strong>
          <p>${store.address}</p>
          <p>${store.city}</p>
          <p>${store.hours}</p>
        </article>
      `,
    )
    .join('');
}

function renderCart() {
  if (!state.cart.length) {
    elements.cartItems.innerHTML = '<div class="info-card"><h3>Your cart is empty</h3><p>Add a few signature pieces to begin.</p></div>';
    elements.cartTotal.textContent = '$0.00';
    syncBadges();
    return;
  }

  const items = state.cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    return { ...product, quantity: item.quantity };
  });

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  elements.cartItems.innerHTML = items
    .map(
      (item) => `
        <article class="drawer-item">
          <div class="drawer-item-top">
            <strong>${item.name}</strong>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
          </div>
          <p>${item.quantity} x $${item.price.toFixed(2)}</p>
          <div class="product-card__actions">
            <button class="ghost-button" type="button" data-decrease-cart="${item.id}">-</button>
            <button class="ghost-button" type="button" data-increase-cart="${item.id}">+</button>
            <button class="ghost-button" type="button" data-remove-cart="${item.id}">Remove</button>
          </div>
        </article>
      `,
    )
    .join('');

  elements.cartTotal.textContent = `$${total.toFixed(2)}`;
  syncBadges();
}

function renderWishlist() {
  if (!state.wishlist.length) {
    elements.wishlistItems.innerHTML = '<div class="info-card"><h3>Your wishlist is empty</h3><p>Save products while you browse to build a custom list.</p></div>';
    syncBadges();
    return;
  }

  elements.wishlistItems.innerHTML = state.wishlist
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean)
    .map(
      (item) => `
        <article class="drawer-item">
          <div class="drawer-item-top">
            <strong>${item.name}</strong>
            <span>$${item.price.toFixed(2)}</span>
          </div>
          <p>${item.description}</p>
          <div class="product-card__actions">
            <button class="ghost-button" type="button" data-add-cart="${item.id}">Add to cart</button>
            <button class="ghost-button" type="button" data-toggle-wishlist="${item.id}">Remove</button>
          </div>
        </article>
      `,
    )
    .join('');

  syncBadges();
}

function renderProductDialog(product) {
  elements.productDialogContent.innerHTML = `
    <div class="dialog-layout">
      <div class="dialog-visual" style="--tone-start:${product.tone[0]}; --tone-mid:${product.tone[1]}; --tone-end:${product.tone[2]};"></div>
      <div class="dialog-copy">
        <p class="eyebrow">${capitalize(product.category)}</p>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="dialog-meta">
          <div><strong>$${product.price.toFixed(2)}</strong><span>Price</span></div>
          <div><strong>${product.rating.toFixed(1)}</strong><span>Rating</span></div>
          <div><strong>${product.featured ? 'Featured' : 'Classic'}</strong><span>Profile</span></div>
        </div>
        <div class="pairing-tags">${product.notes.map((note) => `<span>${note}</span>`).join('')}</div>
        <div class="dialog-actions">
          <button class="button button-primary" type="button" data-add-cart="${product.id}">Add to cart</button>
          <button class="button button-secondary" type="button" data-toggle-wishlist="${product.id}">${isWishlisted(product.id) ? 'Remove from wishlist' : 'Save to wishlist'}</button>
        </div>
      </div>
    </div>
  `;
  elements.productDialog.showModal();
}

function openGiftBuilder() {
  const featured = products.filter((product) => product.featured).slice(0, 3);
  elements.giftDialogContent.innerHTML = `
    <div class="gift-grid">
      <div>
        <p class="eyebrow">Gift concierge</p>
        <h3>Build a custom box</h3>
        <p>Choose a mood, then preview a ready-made recommendation based on the house signature items.</p>
      </div>
      <label>
        <span>Gift mood</span>
        <select id="giftMood">
          <option value="celebration">Celebration</option>
          <option value="romance">Romance</option>
          <option value="thank-you">Thank you</option>
          <option value="corporate">Corporate</option>
        </select>
      </label>
      <div class="gift-preview" id="giftPreview"></div>
      <button class="button button-primary" type="button" id="saveGiftBox">Save gift set to wishlist</button>
    </div>
  `;
  elements.giftDialog.showModal();

  const moodSelect = document.getElementById('giftMood');
  const giftPreview = document.getElementById('giftPreview');
  const saveGiftBox = document.getElementById('saveGiftBox');

  const updatePreview = () => {
    const mood = moodSelect.value;
    const picks = buildGiftPick(mood, featured);
    giftPreview.innerHTML = `<strong>${mood.toUpperCase()}</strong><p>${picks.join(', ')}</p>`;
  };

  moodSelect.addEventListener('change', updatePreview);
  saveGiftBox.addEventListener('click', () => {
    featured.forEach((product) => addToWishlist(product.id));
    renderWishlist();
    renderProducts();
    elements.giftDialog.close();
  });

  updatePreview();
}

function buildGiftPick(mood, featured) {
  const mapping = {
    celebration: [featured[0]?.name, featured[1]?.name, 'Signature Discovery Box'],
    romance: ['Velvet Origin Bar', 'Salted Ember Truffles', 'Ruby Raspberry Squares'],
    'thank-you': ['Hazelnut Noir Pralines', 'Amber Caramel Bonbons', 'Cocoa Orchard Medley'],
    corporate: ['Midnight Espresso Collection', 'Signature Discovery Box', 'Velour Pistachio Bites'],
  };

  return mapping[mood].filter(Boolean);
}

function handleDocumentClick(event) {
  const productButton = event.target.closest('[data-view-product]');
  const cartButton = event.target.closest('[data-add-cart]');
  const wishlistButton = event.target.closest('[data-toggle-wishlist]');
  const categoryButton = event.target.closest('[data-category]');
  const increaseButton = event.target.closest('[data-increase-cart]');
  const decreaseButton = event.target.closest('[data-decrease-cart]');
  const removeButton = event.target.closest('[data-remove-cart]');

  if (productButton) {
    const product = products.find((item) => item.id === Number(productButton.dataset.viewProduct));
    if (product) renderProductDialog(product);
  }

  if (cartButton) {
    addToCart(Number(cartButton.dataset.addCart));
  }

  if (wishlistButton) {
    toggleWishlist(Number(wishlistButton.dataset.toggleWishlist));
  }

  if (categoryButton) {
    state.activeCategory = categoryButton.dataset.category;
    renderCategories();
    renderProducts();
  }

  if (increaseButton) {
    updateCartItem(Number(increaseButton.dataset.increaseCart), 1);
  }

  if (decreaseButton) {
    updateCartItem(Number(decreaseButton.dataset.decreaseCart), -1);
  }

  if (removeButton) {
    removeFromCart(Number(removeButton.dataset.removeCart));
  }
}

function handleDrawerBackdropClick(event) {
  if (event.target === elements.cartDrawer) {
    closeDrawer(elements.cartDrawer);
  }

  if (event.target === elements.wishlistDrawer) {
    closeDrawer(elements.wishlistDrawer);
  }
}

function handleKeyboardShortcuts(event) {
  if (event.key === 'Escape') {
    closeDrawer(elements.cartDrawer);
    closeDrawer(elements.wishlistDrawer);
    if (elements.productDialog.open) elements.productDialog.close();
    if (elements.giftDialog.open) elements.giftDialog.close();
  }
}

function handleSearch(event) {
  state.searchTerm = event.target.value.trim().toLowerCase();
  renderProducts();
}

function handleSort(event) {
  state.sortBy = event.target.value;
  renderProducts();
}

function handleContactSubmit(event) {
  event.preventDefault();
  const formData = new FormData(elements.contactForm);
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim();

  if (!name || !email.includes('@')) {
    elements.formStatus.textContent = 'Please add a name and valid email address.';
    return;
  }

  elements.formStatus.textContent = 'Thanks. Your inquiry has been queued for the tasting team.';
  elements.contactForm.reset();
}

function handleScroll() {
  elements.siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
  elements.backToTop.classList.toggle('is-visible', window.scrollY > 700);
  updateActiveNav();
}

function handleResize() {
  if (window.innerWidth > 1024) {
    elements.siteNav.classList.remove('is-open');
    elements.navToggle.setAttribute('aria-expanded', 'false');
  }
}

function toggleMobileNav() {
  const isOpen = elements.siteNav.classList.toggle('is-open');
  elements.navToggle.setAttribute('aria-expanded', String(isOpen));
}

function openDrawer(drawer) {
  closeDrawer(elements.cartDrawer);
  closeDrawer(elements.wishlistDrawer);
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
}

function closeDrawer(drawer) {
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
}

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  elements.siteNav.classList.remove('is-open');
  elements.navToggle.setAttribute('aria-expanded', 'false');
}

function updateActiveNav() {
  const sections = document.querySelectorAll('main section[id]');
  let current = '';

  sections.forEach((section) => {
    const top = section.offsetTop - 140;
    if (window.scrollY >= top) {
      current = section.id;
    }
  });

  document.querySelectorAll('.site-nav a').forEach((link) => {
    link.classList.toggle('is-active', link.getAttribute('href') === `#${current}`);
  });
}

function observeRevealables() {
  // Reveal cards and sections once they enter the viewport.
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
}

function getFilteredProducts() {
  const sorted = products.filter((product) => {
    const categoryMatch = state.activeCategory === 'all' || product.category === state.activeCategory;
    const searchMatch = !state.searchTerm || [product.name, product.description, ...product.notes].join(' ').toLowerCase().includes(state.searchTerm);
    return categoryMatch && searchMatch;
  });

  const copy = sorted.slice();

  switch (state.sortBy) {
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price);
    case 'rating-desc':
      return copy.sort((a, b) => b.rating - a.rating);
    case 'featured':
    default:
      return copy.sort((a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating);
  }
}

function addToCart(id) {
  const item = state.cart.find((entry) => entry.id === id);
  if (item) {
    item.quantity += 1;
  } else {
    state.cart.push({ id, quantity: 1 });
  }
  saveState('speedbite-cart', state.cart);
  renderCart();
}

function updateCartItem(id, delta) {
  const item = state.cart.find((entry) => entry.id === id);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    state.cart = state.cart.filter((entry) => entry.id !== id);
  }

  saveState('speedbite-cart', state.cart);
  renderCart();
}

function removeFromCart(id) {
  state.cart = state.cart.filter((entry) => entry.id !== id);
  saveState('speedbite-cart', state.cart);
  renderCart();
}

function toggleWishlist(id) {
  if (isWishlisted(id)) {
    state.wishlist = state.wishlist.filter((item) => item !== id);
  } else {
    state.wishlist.push(id);
  }

  saveState('speedbite-wishlist', state.wishlist);
  renderWishlist();
  renderProducts();
}

function addToWishlist(id) {
  if (!isWishlisted(id)) {
    state.wishlist.push(id);
    saveState('speedbite-wishlist', state.wishlist);
  }
}

function isWishlisted(id) {
  return state.wishlist.includes(id);
}

function syncBadges() {
  const cartCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  elements.cartCount.textContent = String(cartCount);
  elements.wishlistCount.textContent = String(state.wishlist.length);
}

function renderStars(rating) {
  return '★★★★★'.slice(0, Math.round(rating));
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
