(() => {
  'use strict';
  const config = window.SABINA_CONFIG || {};
  const products = Array.isArray(window.SABINA_WORKS) ? window.SABINA_WORKS : [];
  const categories = [
    { id: 'todos', label: 'Todo' },
    { id: 'pan-dulce', label: 'Pan Dulce (500 g)' },
    { id: 'budines', label: 'Budines (350 g)' },
    { id: 'galletitas', label: 'Galletitas Navideñas' },
    { id: 'ano-nuevo', label: 'Año Nuevo 2027' },
  ];
  const cart = new Map();
  let activeFilter = 'todos';
  const currency = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 });

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function applyText() {
    const text = config.text || {};
    const bindings = {
      'hero-eyebrow': text.heroEyebrow,
      'hero-title': text.heroTitle,
      'hero-title-emphasis': text.heroTitleEmphasis,
      'hero-description': text.heroDescription,
      'catalog-eyebrow': text.catalogEyebrow,
      'catalog-title': text.catalogTitle,
      'catalog-description': text.catalogDescription,
      'order-eyebrow': text.orderEyebrow,
      'order-title': text.orderTitle,
      'order-title-emphasis': text.orderTitleEmphasis,
      'order-description': text.orderDescription,
      'contact-eyebrow': text.contactEyebrow,
      'contact-title': text.contactTitle,
      'contact-title-emphasis': text.contactTitleEmphasis,
      'contact-description': text.contactDescription,
    };
    Object.entries(bindings).forEach(([id, value]) => {
      if (typeof value === 'string') document.getElementById(id).textContent = value;
    });
    document.getElementById('festive-banner').textContent = config.festiveBanner || '';
  }

  function createFilters() {
    const filterList = document.getElementById('catalog-filters');
    categories.forEach((category) => {
      const button = element('button', `filter-button${category.id === 'todos' ? ' is-active' : ''}`, category.label);
      button.type = 'button';
      button.dataset.filter = category.id;
      button.setAttribute('aria-pressed', String(category.id === 'todos'));
      filterList.append(button);
    });
    filterList.addEventListener('click', (event) => {
      const button = event.target.closest('[data-filter]');
      if (!button) return;
      activeFilter = button.dataset.filter;
      filterList.querySelectorAll('[data-filter]').forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      renderProducts();
    });
  }

  function createCard(product) {
    const card = element('article', 'product-card');
    const imageWrap = element('div', 'product-image-wrap');
    const image = document.createElement('img');
    image.src = product.image;
    image.alt = product.alt || product.title;
    image.loading = 'lazy';
    image.decoding = 'async';
    image.style.objectPosition = product.objectPosition || '50% 50%';
    imageWrap.append(image);
    if (product.badge) imageWrap.append(element('span', 'product-badge', product.badge));
    const details = element('div', 'product-details');
    details.append(element('p', 'product-presentation', product.presentation));
    details.append(element('h3', 'product-title', product.title));
    details.append(element('p', 'product-description', product.description));
    if (product.photoReference) details.append(element('p', 'photo-reference', product.photoReference));
    details.append(element('p', 'product-price', currency.format(product.price)));
    const actions = element('div', 'product-actions');
    const quantity = element('input', 'quantity-input');
    quantity.type = 'number';
    quantity.min = '1';
    quantity.max = '99';
    quantity.value = '1';
    quantity.setAttribute('aria-label', `Cantidad de ${product.title}`);
    const add = element('button', 'add-button', 'Sumar al pedido');
    add.type = 'button';
    add.addEventListener('click', () => {
      const amount = Math.min(99, Math.max(1, Number(quantity.value) || 1));
      cart.set(product.id, { product, quantity: (cart.get(product.id)?.quantity || 0) + amount });
      renderCart();
      document.getElementById('cart-summary').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    actions.append(quantity, add);
    details.append(actions);
    card.append(imageWrap, details);
    return card;
  }

  function renderProducts() {
    const grid = document.getElementById('product-grid');
    const visible = products.filter((product) => activeFilter === 'todos' || product.category === activeFilter);
    grid.replaceChildren(...visible.map(createCard));
    document.getElementById('catalog-count').textContent = `${visible.length} ${visible.length === 1 ? 'producto' : 'productos'}`;
  }

  function updateQuantity(id, quantity) {
    const item = cart.get(id);
    if (!item) return;
    if (quantity <= 0) cart.delete(id);
    else cart.set(id, { ...item, quantity });
    renderCart();
  }

  function renderCart() {
    const list = document.getElementById('cart-items');
    const empty = document.getElementById('cart-empty');
    const total = document.getElementById('cart-total');
    const checkout = document.getElementById('whatsapp-order');
    list.replaceChildren();
    let sum = 0;
    cart.forEach(({ product, quantity }) => {
      sum += product.price * quantity;
      const row = element('div', 'cart-item');
      row.append(element('div', 'cart-item-copy', product.title));
      const qty = element('input', 'cart-quantity');
      qty.type = 'number'; qty.min = '0'; qty.max = '99'; qty.value = String(quantity);
      qty.setAttribute('aria-label', `Cantidad de ${product.title}`);
      qty.addEventListener('change', () => updateQuantity(product.id, Math.min(99, Math.max(0, Number(qty.value) || 0))));
      row.append(qty);
      row.append(element('strong', 'cart-item-price', currency.format(product.price * quantity)));
      list.append(row);
    });
    empty.hidden = cart.size > 0;
    total.textContent = currency.format(sum);
    checkout.disabled = cart.size === 0;
    checkout.href = cart.size ? buildWhatsappUrl() : '#cart-summary';
  }

  function buildWhatsappUrl() {
    const name = document.getElementById('customer-name').value.trim();
    const note = document.getElementById('customer-note').value.trim();
    const lines = ['Hola, Sabina. Quería hacer este pedido para las fiestas:'];
    cart.forEach(({ product, quantity }) => lines.push(`- ${quantity} x ${product.title} (${currency.format(product.price * quantity)})`));
    lines.push(`Total estimado: ${document.getElementById('cart-total').textContent}`);
    if (name) lines.push(`Nombre: ${name}`);
    if (note) lines.push(`Nota: ${note}`);
    lines.push('¿Me ayudás a coordinar entrega o retiro?');
    return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  function configureContact() {
    const phone = config.whatsappNumber || '';
    const display = phone.replace(/^549/, '');
    document.getElementById('contact-phone').textContent = `154-${display.slice(0, 4)}${display.slice(4)}`;
    const whatsapp = document.getElementById('contact-whatsapp');
    whatsapp.href = `https://wa.me/${phone}`;
    const instagram = document.getElementById('contact-instagram');
    instagram.href = config.instagram || '#';
    instagram.textContent = '@deli.sabina';
  }

  function setupNavigation() {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.getElementById('site-nav');
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    });
    nav.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    });
  }

  applyText();
  configureContact();
  createFilters();
  renderProducts();
  renderCart();
  setupNavigation();
  document.getElementById('customer-name').addEventListener('input', () => { if (cart.size) document.getElementById('whatsapp-order').href = buildWhatsappUrl(); });
  document.getElementById('customer-note').addEventListener('input', () => { if (cart.size) document.getElementById('whatsapp-order').href = buildWhatsappUrl(); });
})();
