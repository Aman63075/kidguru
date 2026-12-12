/**
 * Kidguru Application Logic
 * E-Commerce Shopping Engine, 4-Way Taxonomy Filter, Preview & Modals
 * Integrated with Lenis Smooth Momentum Scroll & Interactive Micro-Animations
 */

// Application State
const state = {
  currentPrimaryTab: 'all',
  currentSubChip: 'all',
  searchQuery: '',
  currentSort: 'featured',
  cart: JSON.parse(localStorage.getItem('kidguru_cart') || '[]'),
  appliedCoupon: JSON.parse(localStorage.getItem('kidguru_coupon') || 'null'),
  lang: localStorage.getItem('kidguru_lang') || 'en',
  user: JSON.parse(localStorage.getItem('kidguru_user') || 'null'),
  previewingProductId: null,
  activePreviewPageIndex: 0
};

// Global Lenis Instance & Login Popup Timer
let lenisInstance = null;
let loginPopupTimer = null;

// ==========================================================================
// LENIS SMOOTH SCROLL INITIALIZATION
// ==========================================================================
function initLenisSmoothScroll() {
  if (typeof Lenis !== 'undefined') {
    lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.05,
      touchMultiplier: 1.8,
      infinite: false
    });

    function raf(time) {
      if (lenisInstance) {
        lenisInstance.raf(time);
        requestAnimationFrame(raf);
      }
    }
    requestAnimationFrame(raf);
    console.log('✓ Lenis smooth scrolling initialized successfully!');
  } else {
    console.log('ℹ Native smooth scrolling active (Lenis CDN fallback).');
  }
}

function pauseLenisScroll() {
  if (lenisInstance) lenisInstance.stop();
}

function resumeLenisScroll() {
  if (lenisInstance) lenisInstance.start();
}

// ==========================================================================
// INITIALIZATION
// ==========================================================================
function initApp() {
  initLenisSmoothScroll();
  applyLanguage();
  renderSubChips();
  renderProducts();
  renderGallery();
  updateCartCounters();
  updateLoginUI();
  setupEventListeners();
  initScrollReveal();
  initScrollSpy();
  initCounterAnimation();
  initButtonRipples();
  initCardTilt();
  startLoginPopupTimer();

  // Set current year in footer
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

function navigateToSection(event, targetId) {
  if (event) event.preventDefault();
  const target = document.getElementById(targetId);
  if (!target) return;

  // Ensure target section is visible immediately
  target.classList.add('is-visible');

  // Update active navbar link immediately
  document.querySelectorAll('.navbar-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${targetId}`);
  });

  // Update URL hash cleanly without browser jump
  if (history.replaceState) {
    history.replaceState(null, '', `#${targetId}`);
  }

  // Calculate exact target Y accounting for sticky 2-row header
  const headerEl = document.querySelector('header');
  const headerOffset = headerEl ? headerEl.offsetHeight + 12 : 126;
  const targetY = Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY - headerOffset));

  // Use native compositor smooth scroll so navigation works reliably across all browsers & devices,
  // while Lenis syncs automatically via onNativeScroll
  window.scrollTo({ top: targetY, behavior: 'smooth' });
  if (lenisInstance) {
    lenisInstance.start();
    setTimeout(() => {
      if (lenisInstance) lenisInstance.resize();
    }, 650);
  }
}

function initScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll('.navbar-link'));
  if (!navLinks.length || !('IntersectionObserver' in window)) return;

  const sectionIds = navLinks
    .map(l => (l.getAttribute('href') || '').replace('#', ''))
    .filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

  sectionIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
}

// ==========================================================================
// BILINGUAL (ENGLISH / HINDI) LANGUAGE ENGINE
// ==========================================================================
function t(key) {
  const dict = (typeof TRANSLATIONS !== 'undefined' && TRANSLATIONS[state.lang]) || (typeof TRANSLATIONS !== 'undefined' && TRANSLATIONS.en) || {};
  return dict[key] || key;
}

function setLanguage(lang) {
  if (lang !== 'en' && lang !== 'hi') return;
  state.lang = lang;
  localStorage.setItem('kidguru_lang', lang);
  applyLanguage();
  renderSubChips();
  renderProducts();
  renderGallery();
  renderCartDrawer();
  updateLoginUI();
  showToast(lang === 'hi' ? 'भाषा हिंदी में बदल दी गई है ✨' : 'Language switched to English ✨');
}

function applyLanguage() {
  document.documentElement.lang = state.lang === 'hi' ? 'hi' : 'en';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (val) el.textContent = val;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const val = t(key);
    if (val) el.placeholder = val;
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === state.lang);
  });
}

// ==========================================================================
// AUTHENTICATION & 55-SECOND RECURRING LOGIN POP-UP
// ==========================================================================
function startLoginPopupTimer() {
  stopLoginPopupTimer();
  if (state.user) return;

  // Pop-up every 55 seconds (within 50-60s range) until the user logs in
  loginPopupTimer = setInterval(() => {
    if (state.user) {
      stopLoginPopupTimer();
      return;
    }

    const anyModalOpen = document.querySelector('.modal-backdrop.active, .drawer-backdrop.active');
    if (!anyModalOpen) {
      openLoginModal(true);
    }
  }, 55000);
}

function stopLoginPopupTimer() {
  if (loginPopupTimer) {
    clearInterval(loginPopupTimer);
    loginPopupTimer = null;
  }
}

function openLoginModal(isAutoPopup = false) {
  const modal = document.getElementById('loginModalBackdrop');
  if (!modal) return;

  const autoNote = document.getElementById('loginAutoBadge');
  if (autoNote) {
    autoNote.style.display = isAutoPopup ? 'inline-block' : 'none';
  }

  modal.classList.add('active');
  pauseLenisScroll();
  document.body.style.overflow = 'hidden';
}

function closeLoginModal() {
  const modal = document.getElementById('loginModalBackdrop');
  if (modal) {
    modal.classList.remove('active');
    resumeLenisScroll();
    document.body.style.overflow = '';
  }
}

function handleLoginTriggerClick() {
  if (state.user) {
    logoutUser();
  } else {
    openLoginModal(false);
  }
}

function submitLoginForm(e) {
  e.preventDefault();
  const nameInput = document.getElementById('loginUserName');
  const contactInput = document.getElementById('loginUserContact');
  const classInput = document.getElementById('loginUserClass');

  const name = nameInput ? nameInput.value.trim() : '';
  const contact = contactInput ? contactInput.value.trim() : '';
  const childClass = classInput ? classInput.value : 'Nursery';

  if (!name || !contact) {
    showToast(state.lang === 'hi' ? 'कृपया नाम और नंबर/ईमेल भरें' : 'Please enter your name and mobile/email');
    return;
  }

  state.user = {
    name,
    contact,
    childClass,
    loggedInAt: new Date().toISOString()
  };

  localStorage.setItem('kidguru_user', JSON.stringify(state.user));
  stopLoginPopupTimer();
  updateLoginUI();
  closeLoginModal();
  triggerConfetti();

  const firstName = name.split(' ')[0];
  showToast(
    state.lang === 'hi'
      ? `स्वागत है, ${firstName}! लॉग इन सफल रहा 🎉`
      : `Welcome, ${firstName}! Logged in successfully 🎉`
  );
}

function logoutUser() {
  state.user = null;
  localStorage.removeItem('kidguru_user');
  updateLoginUI();
  startLoginPopupTimer();
  showToast(state.lang === 'hi' ? 'लॉग आउट हो गया है' : 'Logged out successfully');
}

function updateLoginUI() {
  const navBtn = document.getElementById('headerLoginBtn');
  const mobBtn = document.getElementById('mobDrawerLoginBtn');

  if (state.user) {
    const firstName = state.user.name.split(' ')[0];
    const shortLabel = `👤 ${firstName} ✕`;
    const fullLabel = `👤 ${firstName} (${t('navLogout')})`;
    if (navBtn) {
      navBtn.textContent = shortLabel;
      navBtn.title = t('navLogout');
      navBtn.classList.add('logged-in');
    }
    if (mobBtn) {
      mobBtn.textContent = fullLabel;
    }
  } else {
    const label = `👤 ${t('navLogin')}`;
    if (navBtn) {
      navBtn.textContent = label;
      navBtn.title = t('navLogin');
      navBtn.classList.remove('logged-in');
    }
    if (mobBtn) {
      mobBtn.textContent = label;
    }
  }
}

// ==========================================================================
// MOBILE NAVIGATION DRAWER & GALLERY & ASK US
// ==========================================================================
function toggleMobileMenu() {
  const drawer = document.getElementById('mobileNavDrawer');
  if (drawer) drawer.classList.toggle('open');
}

function closeMobileMenu() {
  const drawer = document.getElementById('mobileNavDrawer');
  if (drawer) drawer.classList.remove('open');
}

function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid || typeof GALLERY_ITEMS === 'undefined') return;

  grid.innerHTML = GALLERY_ITEMS.map(item => {
    const product = PRODUCTS.find(p => p.id === item.productId);
    const svg = product && product.samplePages && product.samplePages[0] ? product.samplePages[0].previewSvg : '';
    const title = state.lang === 'hi' ? item.titleHi : item.title;
    const category = state.lang === 'hi' ? item.categoryHi : item.category;
    const badge = state.lang === 'hi' ? item.badgeHi : item.badge;

    return `
      <article class="gallery-card" onclick="openPreviewModal('${item.productId}')">
        <div class="gallery-thumb" style="--gal-tint: ${item.tint}">
          <span class="gallery-badge">${badge}</span>
          ${svg}
        </div>
        <div class="gallery-meta">
          <small>${category}</small>
          <h4>${title}</h4>
          <span class="gallery-inspect-cta">${t('galleryInspectBtn')}</span>
        </div>
      </article>
    `;
  }).join('');
}

function submitAskUsForm(e) {
  e.preventDefault();
  const name = document.getElementById('askUserName')?.value.trim() || '';
  const age = document.getElementById('askChildAge')?.value.trim() || '';
  const question = document.getElementById('askUserQuestion')?.value.trim() || '';

  if (!question) {
    showToast(state.lang === 'hi' ? 'कृपया अपना सवाल लिखें' : 'Please enter your question');
    return;
  }

  let msg = `${WHATSAPP_CONFIG.defaultGreeting} I have a question from the Kidguru website:\n`;
  if (name) msg += `*Name:* ${name}\n`;
  if (age) msg += `*Child Age/Class:* ${age}\n`;
  msg += `*Question:* ${question}`;

  window.open(`https://wa.me/${WHATSAPP_CONFIG.phoneNumber}?text=${encodeURIComponent(msg)}`, '_blank');
  showToast(state.lang === 'hi' ? 'WhatsApp पर सवाल भेजा जा रहा है 💬' : 'Opening WhatsApp to send your question 💬');
  e.target.reset();
}

// ==========================================================================
// DYNAMIC MICRO-INTERACTIONS & SCROLL REVEAL
// ==========================================================================
function initScrollReveal() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal-on-scroll').forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));
}

function initCounterAnimation() {
  const metricRibbon = document.querySelector('.metrics-ribbon');
  if (!metricRibbon || !('IntersectionObserver' in window)) return;

  let hasAnimated = false;
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !hasAnimated) {
      hasAnimated = true;
      document.querySelectorAll('[data-counter-target]').forEach(counter => {
        const target = parseInt(counter.dataset.counterTarget, 10);
        const suffix = counter.dataset.counterSuffix || '';
        let start = 0;
        const duration = 1400;
        const startTime = performance.now();

        function updateCounter(now) {
          const elapsed = now - startTime;
          const progress = Math.min(1, elapsed / duration);
          // EaseOutExpo
          const current = Math.floor(progress === 1 ? target : target * (1 - Math.pow(2, -10 * progress)));
          counter.textContent = current.toLocaleString('en-IN') + suffix;

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target.toLocaleString('en-IN') + suffix;
          }
        }
        requestAnimationFrame(updateCounter);
      });
      observer.disconnect();
    }
  }, { threshold: 0.2 });

  observer.observe(metricRibbon);
}

function initButtonRipples() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn, .btn-card-add, .btn-card-preview, .tab-btn, .chip');
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const circle = document.createElement('span');
    const diameter = Math.max(rect.width, rect.height);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - rect.left - radius}px`;
    circle.style.top = `${e.clientY - rect.top - radius}px`;
    circle.classList.add('ripple-circle');

    const existing = btn.querySelector('.ripple-circle');
    if (existing) existing.remove();

    btn.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
  });
}

function initCardTilt() {
  if (window.innerWidth < 860) return; // Only on desktop mouse
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  grid.addEventListener('mousemove', (e) => {
    const card = e.target.closest('.product-card');
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotX = ((y - centerY) / centerY) * -5;
    const rotY = ((x - centerX) / centerX) * 5;

    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-5px)`;
  });

  grid.addEventListener('mouseleave', (e) => {
    const card = e.target.closest('.product-card');
    if (card) {
      card.style.transform = '';
    }
  }, true);
}

// ==========================================================================
// 4-WAY TAXONOMY & FILTER ENGINE
// ==========================================================================
function selectPrimaryTab(tabId) {
  state.currentPrimaryTab = tabId;
  state.currentSubChip = 'all';

  // Update tab UI buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });

  renderSubChips();
  renderProducts();
}

function renderSubChips() {
  const container = document.getElementById('subChipsContainer');
  if (!container) return;

  let html = '';
  const activeTab = state.currentPrimaryTab;

  if (activeTab === 'all') {
    html = `
      <button class="chip ${state.currentSubChip === 'all' ? 'active' : ''}" onclick="selectSubChip('all')">⚡ All Packs</button>
      <button class="chip ${state.currentSubChip === 'mini' ? 'active' : ''}" onclick="selectSubChip('mini')">🔥 ₹49 Mini Packs</button>
      <button class="chip ${state.currentSubChip === 'curriculum' ? 'active' : ''}" onclick="selectSubChip('curriculum')">🎓 Class Complete Packs</button>
      <button class="chip ${state.currentSubChip === 'free' ? 'active' : ''}" onclick="selectSubChip('free')">🎁 100% Free Pack</button>
    `;
  } else if (activeTab === 'class') {
    html = `<button class="chip ${state.currentSubChip === 'all' ? 'active' : ''}" onclick="selectSubChip('all')">All Classes</button>`;
    TAXONOMY.classes.filter(c => c.id !== 'all').forEach(c => {
      html += `<button class="chip ${state.currentSubChip === c.id ? 'active' : ''}" onclick="selectSubChip('${c.id}')">🎒 ${c.label} <small>(${c.ageHint})</small></button>`;
    });
  } else if (activeTab === 'age') {
    html = `<button class="chip ${state.currentSubChip === 'all' ? 'active' : ''}" onclick="selectSubChip('all')">All Ages</button>`;
    TAXONOMY.ages.filter(a => a.id !== 'all').forEach(a => {
      html += `<button class="chip ${state.currentSubChip === a.id ? 'active' : ''}" onclick="selectSubChip('${a.id}')">👶 ${a.label}</button>`;
    });
  } else if (activeTab === 'subject') {
    html = `<button class="chip ${state.currentSubChip === 'all' ? 'active' : ''}" onclick="selectSubChip('all')">All Subjects</button>`;
    TAXONOMY.subjects.filter(s => s.id !== 'all').forEach(s => {
      html += `<button class="chip ${state.currentSubChip === s.id ? 'active' : ''}" onclick="selectSubChip('${s.id}')">${s.icon} ${s.label}</button>`;
    });
  } else if (activeTab === 'printed') {
    html = `
      <button class="chip ${state.currentSubChip === 'all' ? 'active' : ''}" onclick="selectSubChip('all')">📦 All Printed Books</button>
      <button class="chip ${state.currentSubChip === 'pdf' ? 'active' : ''}" onclick="selectSubChip('pdf')">⚡ Printable PDFs Only</button>
    `;
  }

  container.innerHTML = html;
}

function selectSubChip(chipId) {
  state.currentSubChip = chipId;
  renderSubChips();
  renderProducts();
}

function handleSearchInput(e) {
  state.searchQuery = e.target.value.toLowerCase().trim();
  renderProducts();
}

function quickSearchKeyword(keyword) {
  const searchInput = document.getElementById('catalogSearchInput');
  if (searchInput) {
    searchInput.value = keyword;
    state.searchQuery = keyword.toLowerCase().trim();
    renderProducts();
    document.getElementById('worksheetsCatalog').scrollIntoView({ behavior: 'smooth' });
  }
}

function handleSortChange(e) {
  state.currentSort = e.target.value;
  renderProducts();
}

function clearAllFilters() {
  state.currentPrimaryTab = 'all';
  state.currentSubChip = 'all';
  state.searchQuery = '';

  const searchInput = document.getElementById('catalogSearchInput');
  if (searchInput) searchInput.value = '';

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === 'all');
  });

  renderSubChips();
  renderProducts();
}

// ==========================================================================
// PRODUCT RENDERING
// ==========================================================================
function getFilteredProducts() {
  let list = PRODUCTS.filter(p => {
    // 1. Keyword Search
    if (state.searchQuery) {
      const searchBlob = `${p.name} ${p.shortDesc} ${p.classes.join(' ')} ${p.ages.join(' ')} ${p.subjects.join(' ')} ${p.curriculumSkills.join(' ')}`.toLowerCase();
      if (!searchBlob.includes(state.searchQuery)) return false;
    }

    // 2. Primary Tab & Subchip Filtering
    if (state.currentPrimaryTab === 'all') {
      if (state.currentSubChip === 'mini') return p.price <= 99 && p.price > 0;
      if (state.currentSubChip === 'curriculum') return p.badgeType === 'curriculum' || p.name.includes('Curriculum');
      if (state.currentSubChip === 'free') return p.price === 0;
    } else if (state.currentPrimaryTab === 'class') {
      if (state.currentSubChip !== 'all' && !p.classes.includes(state.currentSubChip)) return false;
    } else if (state.currentPrimaryTab === 'age') {
      if (state.currentSubChip !== 'all' && !p.ages.includes(state.currentSubChip)) return false;
    } else if (state.currentPrimaryTab === 'subject') {
      if (state.currentSubChip !== 'all' && !p.subjects.includes(state.currentSubChip)) return false;
    } else if (state.currentPrimaryTab === 'printed') {
      if (state.currentSubChip === 'pdf') return p.format.includes('PDF');
      return p.format.includes('Printed');
    }

    return true;
  });

  // 3. Sorting
  if (state.currentSort === 'price-low') {
    list.sort((a, b) => a.price - b.price);
  } else if (state.currentSort === 'price-high') {
    list.sort((a, b) => b.price - a.price);
  } else if (state.currentSort === 'sheets') {
    list.sort((a, b) => parseInt(b.sheets) - parseInt(a.sheets));
  } else if (state.currentSort === 'rating') {
    list.sort((a, b) => b.rating - a.rating);
  }

  return list;
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const emptyState = document.getElementById('catalogEmptyState');
  const statusEl = document.getElementById('filterStatusText');
  const clearBtn = document.getElementById('clearFiltersBtn');

  if (!grid) return;

  const filtered = getFilteredProducts();

  // Update Status and Clear Button
  const isFiltered = state.searchQuery || state.currentPrimaryTab !== 'all' || state.currentSubChip !== 'all';
  if (clearBtn) clearBtn.style.display = isFiltered ? 'inline-block' : 'none';

  if (statusEl) {
    let msg = state.lang === 'hi'
      ? `${filtered.length} लर्निंग पैक्स दिखाए जा रहे हैं`
      : `Showing ${filtered.length} learning pack${filtered.length === 1 ? '' : 's'}`;
    if (state.currentSubChip !== 'all') msg += state.lang === 'hi' ? ` ("${state.currentSubChip}")` : ` in "${state.currentSubChip}"`;
    if (state.searchQuery) msg += state.lang === 'hi' ? ` — "${state.searchQuery}"` : ` matching "${state.searchQuery}"`;
    statusEl.textContent = msg;
  }

  if (filtered.length === 0) {
    grid.innerHTML = '';
    if (emptyState) emptyState.style.display = 'block';
    return;
  }

  if (emptyState) emptyState.style.display = 'none';

  grid.innerHTML = filtered.map(p => {
    const inCart = state.cart.some(item => item.id === p.id);
    const priceDisplay = p.price === 0 ? 'FREE' : `₹${p.price}`;
    const oldPriceDisplay = p.originalPrice ? `₹${p.originalPrice}` : '';

    return `
      <article class="product-card">
        <div class="product-card-art" style="--art-tint: ${p.tint}">
          <span class="card-top-tag">${p.tag}</span>
          <span class="card-center-emoji">${p.emoji}</span>
          <span class="card-format-tag">${p.format}</span>
        </div>
        <div class="product-body">
          <h3 class="product-title">${p.name}</h3>
          <p class="product-short-desc">${p.shortDesc}</p>
          
          <div class="product-meta-pills">
            <span class="pill-tag" style="background:#e8f4fd; color:#0e65ad; font-weight:800;">📄 ${p.sheets}</span>
            <span class="pill-tag">${p.classes[0]}</span>
            ${p.classes[1] ? `<span class="pill-tag">${p.classes[1]}</span>` : ''}
          </div>

          <div class="product-card-foot">
            <div class="product-price-block">
              <span class="price-now">${priceDisplay}</span>
              ${oldPriceDisplay ? `<span class="price-was">${oldPriceDisplay}</span>` : ''}
            </div>

            <div class="card-actions-group">
              <button class="btn-card-preview" onclick="openPreviewModal('${p.id}')">${t('previewBtn')}</button>
              <button class="btn-card-add ${inCart ? 'added-state' : ''}" onclick="handleAddToCart('${p.id}')">
                ${inCart ? t('addedBtn') : t('addBtn')}
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// ==========================================================================
// CART & COMMERCE LOGIC
// ==========================================================================
function handleAddToCart(productId) {
  if (productId === 'free-starter-20') {
    openFreeLeadModal();
    return;
  }
  addToCart(productId);
}

function addToCart(productId, customItem = null) {
  const existing = state.cart.find(x => x.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    if (customItem) {
      state.cart.push(customItem);
    } else {
      const p = PRODUCTS.find(x => x.id === productId);
      if (!p) return;
      state.cart.push({
        id: p.id,
        name: p.name,
        price: p.price,
        format: p.format,
        emoji: p.emoji,
        qty: 1
      });
    }
  }

  saveCart();
  triggerConfetti();
  bumpCartBadge();

  const itemName = customItem ? customItem.name : PRODUCTS.find(x => x.id === productId)?.name;
  showToast(`Added "${itemName}" to cart ✨`);
}

function addMegaBundleToCart() {
  const megaItem = {
    id: MEGA_BUNDLE_DATA.id,
    name: MEGA_BUNDLE_DATA.name,
    price: MEGA_BUNDLE_DATA.price,
    format: MEGA_BUNDLE_DATA.format,
    emoji: MEGA_BUNDLE_DATA.emoji,
    qty: 1
  };
  addToCart(MEGA_BUNDLE_DATA.id, megaItem);
  openCartDrawer();
}

function bumpCartBadge() {
  const pill = document.getElementById('headerCartCounter');
  if (pill) {
    pill.classList.add('bump');
    setTimeout(() => pill.classList.remove('bump'), 300);
  }
}

function changeCartItemQty(id, delta) {
  const item = state.cart.find(x => x.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter(x => x.id !== id);
  }

  saveCart();
}

function saveCart() {
  localStorage.setItem('kidguru_cart', JSON.stringify(state.cart));
  updateCartCounters();
  renderCartDrawer();
  renderProducts(); // Refresh add button states
}

function updateCartCounters() {
  const total = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const headerCounter = document.getElementById('headerCartCounter');
  const mobCounter = document.getElementById('mobCartCounter');

  if (headerCounter) headerCounter.textContent = total;
  if (mobCounter) mobCounter.textContent = total;
}

function openCartDrawer() {
  renderCartDrawer();
  const drawer = document.getElementById('cartDrawerBackdrop');
  if (drawer) {
    drawer.classList.add('active');
    pauseLenisScroll();
    document.body.style.overflow = 'hidden';
  }
}

function closeCartDrawer() {
  const drawer = document.getElementById('cartDrawerBackdrop');
  if (drawer) {
    drawer.classList.remove('active');
    resumeLenisScroll();
    document.body.style.overflow = '';
  }
}

function renderCartDrawer() {
  const listContainer = document.getElementById('cartItemsList');
  const footerContainer = document.getElementById('cartFooterBlock');
  const countSubtitle = document.getElementById('drawerItemSubtitle');

  const totalItems = state.cart.reduce((sum, i) => sum + i.qty, 0);
  if (countSubtitle) {
    countSubtitle.textContent = `${totalItems} learning pack${totalItems === 1 ? '' : 's'} selected`;
  }

  if (state.cart.length === 0) {
    if (listContainer) {
      listContainer.innerHTML = `
        <div style="text-align:center; padding: 48px 16px; color: var(--ink-muted);">
          <div style="font-size: 52px; margin-bottom: 12px;">🛒</div>
          <h4 style="color: var(--navy); margin-bottom: 6px; font-size: 18px;">Your cart is empty</h4>
          <p style="font-size: 13px; margin-bottom: 20px;">Pick a learning pack or claim your 20 free worksheets.</p>
          <button class="btn btn-yellow" onclick="closeCartDrawer(); document.getElementById('worksheetsCatalog').scrollIntoView({behavior:'smooth'})">
            Browse Learning Packs
          </button>
        </div>
      `;
    }
    if (footerContainer) footerContainer.innerHTML = '';
    return;
  }

  // Render Cart Item Rows
  let rawSubtotal = 0;
  let hasPrintedBooks = false;

  const itemsHtml = state.cart.map(item => {
    const lineTotal = item.price * item.qty;
    rawSubtotal += lineTotal;
    if (item.format.includes('Printed')) hasPrintedBooks = true;

    return `
      <div class="cart-row-item">
        <div class="cart-row-icon">${item.emoji}</div>
        <div class="cart-row-info">
          <h4>${item.name}</h4>
          <small>${item.format} • ₹${item.price} each</small>
          <div class="cart-qty-controls">
            <button class="qty-step-btn" onclick="changeCartItemQty('${item.id}', -1)">−</button>
            <span class="qty-number">${item.qty}</span>
            <button class="qty-step-btn" onclick="changeCartItemQty('${item.id}', 1)">+</button>
          </div>
        </div>
        <div style="font-weight: 800; color: var(--navy); font-size: 15px;">
          ₹${lineTotal}
        </div>
      </div>
    `;
  }).join('');

  // Free Bonus Reward Progress Bar (Gamification)
  const bonusTarget = 249;
  const progressPercent = Math.min(100, Math.round((rawSubtotal / bonusTarget) * 100));
  const diff = bonusTarget - rawSubtotal;
  let bonusBarHtml = '';
  if (diff > 0) {
    bonusBarHtml = `
      <div class="cart-bonus-box">
        <strong>🎁 Add ₹${diff} more to unlock Free Coloring Activity Bonus!</strong>
        <div class="bonus-progress-bar">
          <div class="bonus-progress-fill" style="width: ${progressPercent}%;"></div>
        </div>
      </div>
    `;
  } else {
    bonusBarHtml = `
      <div class="cart-bonus-box" style="background:#ecfdf5; border-color:#6ee7b7;">
        <strong style="color:var(--green);">🎉 Congratulations! Free Coloring Activity Bonus Unlocked!</strong>
      </div>
    `;
  }

  if (listContainer) listContainer.innerHTML = bonusBarHtml + itemsHtml;

  // Calculate discounts if coupon applied
  let discountAmount = 0;
  if (state.appliedCoupon) {
    const coupon = COUPONS[state.appliedCoupon];
    if (coupon && rawSubtotal >= coupon.minOrder) {
      if (coupon.type === 'flat') {
        discountAmount = coupon.discount;
      } else if (coupon.type === 'percent') {
        discountAmount = Math.round((rawSubtotal * coupon.discount) / 100);
      }
    } else {
      // Coupon threshold no longer met
      state.appliedCoupon = null;
      localStorage.removeItem('kidguru_coupon');
    }
  }

  const finalTotal = Math.max(0, rawSubtotal - discountAmount);

  // Render Footer Area
  const couponSection = state.appliedCoupon ? `
    <div class="applied-coupon-pill">
      <span>🎉 Coupon <strong>${state.appliedCoupon}</strong> applied (-₹${discountAmount})</span>
      <button onclick="removeCoupon()" style="background:none; border:none; cursor:pointer; color:var(--coral); font-weight:bold;">✕</button>
    </div>
  ` : `
    <div class="coupon-input-group">
      <input type="text" id="couponCodeInput" placeholder="Promo code (e.g. WELCOME50)" />
      <button onclick="applyCouponCode()">Apply</button>
    </div>
  `;

  const printedAddressField = hasPrintedBooks ? `
    <div class="delivery-field-group">
      <label for="shippingAddressInput">📦 Courier Delivery Address & PIN code (for Printed Books):</label>
      <input type="text" id="shippingAddressInput" placeholder="Full house address, landmark, PIN code" />
    </div>
  ` : '';

  if (footerContainer) {
    footerContainer.innerHTML = `
      ${couponSection}
      ${printedAddressField}

      <div class="price-summary-line">
        <span>Subtotal</span>
        <span>₹${rawSubtotal}</span>
      </div>
      ${discountAmount > 0 ? `
        <div class="price-summary-line" style="color:var(--green); font-weight:700;">
          <span>Coupon Discount</span>
          <span>-₹${discountAmount}</span>
        </div>
      ` : ''}
      <div class="price-summary-line">
        <span>Digital PDF Delivery</span>
        <span style="color:var(--green); font-weight:700;">FREE (WhatsApp)</span>
      </div>

      <div class="total-summary-line">
        <span>Total Payable</span>
        <span>₹${finalTotal}</span>
      </div>

      <button class="btn btn-navy" style="width: 100%; justify-content: center; font-size: 15px;" onclick="checkoutViaWhatsApp()">
        Confirm Order on WhatsApp ↗
      </button>

      <div style="display:flex; justify-content:space-between; align-items:center; margin-top: 10px; font-size: 11px; color: var(--ink-muted);">
        <span>🔒 Direct & Safe Support</span>
        <span>⚡ Instant Download Link</span>
      </div>
    `;
  }
}

function applyCouponCode() {
  const input = document.getElementById('couponCodeInput');
  if (!input) return;

  const code = input.value.trim().toUpperCase();
  if (!COUPONS[code]) {
    showToast('Invalid coupon code. Try WELCOME50');
    return;
  }

  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  if (subtotal < COUPONS[code].minOrder) {
    showToast(`Order value must be at least ₹${COUPONS[code].minOrder} for this code.`);
    return;
  }

  state.appliedCoupon = code;
  localStorage.setItem('kidguru_coupon', JSON.stringify(code));
  showToast(`Coupon "${code}" applied successfully! 🎉`);
  renderCartDrawer();
}

function removeCoupon() {
  state.appliedCoupon = null;
  localStorage.removeItem('kidguru_coupon');
  showToast('Coupon removed.');
  renderCartDrawer();
}

function checkoutViaWhatsApp() {
  if (state.cart.length === 0) return;

  const addressInput = document.getElementById('shippingAddressInput');
  const address = addressInput ? addressInput.value.trim() : '';

  const itemsLines = state.cart.map(item => {
    return `• ${item.name} (${item.format}) × ${item.qty} = ₹${item.price * item.qty}`;
  }).join('\n');

  let rawSubtotal = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  let discount = 0;
  if (state.appliedCoupon && COUPONS[state.appliedCoupon]) {
    const c = COUPONS[state.appliedCoupon];
    discount = c.type === 'flat' ? c.discount : Math.round((rawSubtotal * c.discount) / 100);
  }
  const finalTotal = Math.max(0, rawSubtotal - discount);

  let msg = `${WHATSAPP_CONFIG.defaultGreeting} I want to order from *${WHATSAPP_CONFIG.businessName}*:\n\n${itemsLines}\n\n`;
  msg += `*Subtotal:* ₹${rawSubtotal}\n`;
  if (discount > 0) {
    msg += `*Coupon (${state.appliedCoupon}):* -₹${discount}\n`;
  }
  msg += `*Final Amount:* ₹${finalTotal}\n`;

  if (address) {
    msg += `\n📦 *Shipping Address:* ${address}\n`;
  }

  msg += `\nPlease confirm order & share payment details (UPI/GPay/PhonePe). Thank you!`;

  window.open(`https://wa.me/${WHATSAPP_CONFIG.phoneNumber}?text=${encodeURIComponent(msg)}`, '_blank');
}

// ==========================================================================
// PREVIEW MODAL
// ==========================================================================
function openPreviewModal(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;

  state.previewingProductId = productId;
  state.activePreviewPageIndex = 0;

  renderPreviewModalContent(p);

  const modal = document.getElementById('previewModalBackdrop');
  if (modal) {
    modal.classList.add('active');
    pauseLenisScroll();
    document.body.style.overflow = 'hidden';
  }
}

function renderPreviewModalContent(product) {
  document.getElementById('previewModalTitle').textContent = product.name;
  document.getElementById('previewModalTag').textContent = product.tag;
  document.getElementById('previewModalPrice').textContent = product.price === 0 ? 'FREE' : `₹${product.price}`;

  // Skills chips
  const skillsContainer = document.getElementById('previewModalSkills');
  skillsContainer.innerHTML = product.curriculumSkills.map(s => `<span class="modal-skill-chip">${s}</span>`).join('');

  // Sample SVG sheet preview
  renderPreviewSamplePage(product);

  // Highlights list
  const highlightsContainer = document.getElementById('previewModalHighlights');
  highlightsContainer.innerHTML = product.highlights.map(h => `<li>${h}</li>`).join('');

  // Add button binding
  const addBtn = document.getElementById('previewModalAddBtn');
  addBtn.onclick = () => {
    closePreviewModal();
    handleAddToCart(product.id);
  };
}

function renderPreviewSamplePage(product) {
  const box = document.getElementById('previewSheetBox');
  const samples = product.samplePages || [];

  if (samples.length === 0) {
    box.innerHTML = `<div style="padding:20px; color:var(--ink-muted);">Sample preview coming soon!</div>`;
    return;
  }

  const sample = samples[state.activePreviewPageIndex] || samples[0];
  let pageButtons = '';
  if (samples.length > 1) {
    pageButtons = `
      <div style="display:flex; justify-content:center; gap:8px; margin-top:8px;">
        ${samples.map((_, idx) => `
          <button class="chip ${state.activePreviewPageIndex === idx ? 'active' : ''}" style="padding:4px 10px; font-size:11px;" onclick="switchPreviewPage(${idx})">
            Page ${idx + 1}
          </button>
        `).join('')}
      </div>
    `;
  }

  box.innerHTML = `
    <div style="font-size: 11px; font-weight: 800; color: var(--blue); text-transform: uppercase; margin-bottom: 4px;">
      ${sample.badge} Sample Preview
    </div>
    <div style="font-family: var(--font-heading); font-size: 16px; color: var(--navy); margin-bottom: 8px;">
      ${sample.title}
    </div>
    ${sample.previewSvg}
    ${pageButtons}
    <small style="color: var(--ink-muted); font-size: 11px; display:block; margin-top:6px;">
      Crisp high-resolution 300 DPI • Ink-saving clear outlines
    </small>
  `;
}

function switchPreviewPage(index) {
  state.activePreviewPageIndex = index;
  const p = PRODUCTS.find(x => x.id === state.previewingProductId);
  if (p) renderPreviewSamplePage(p);
}

function closePreviewModal() {
  const modal = document.getElementById('previewModalBackdrop');
  if (modal) {
    modal.classList.remove('active');
    resumeLenisScroll();
    document.body.style.overflow = '';
  }
}

// ==========================================================================
// FREE LEAD MAGNET MODAL
// ==========================================================================
function openFreeLeadModal() {
  const modal = document.getElementById('freeLeadModalBackdrop');
  if (modal) {
    modal.classList.add('active');
    pauseLenisScroll();
    document.body.style.overflow = 'hidden';
  }
}

function closeFreeLeadModal() {
  const modal = document.getElementById('freeLeadModalBackdrop');
  if (modal) {
    modal.classList.remove('active');
    resumeLenisScroll();
    document.body.style.overflow = '';
  }
}

function claimFreeOnWhatsApp() {
  const nameInput = document.getElementById('freeLeadName');
  const classInput = document.getElementById('freeLeadClass');
  const parentName = nameInput ? nameInput.value.trim() : '';
  const childClass = classInput ? classInput.value.trim() : '';

  let msg = `${WHATSAPP_CONFIG.defaultGreeting} I would like to receive the *FREE 20 Worksheets Starter Pack* for my child.`;
  if (parentName) msg += `\nParent Name: ${parentName}`;
  if (childClass) msg += `\nChild's Stage: ${childClass}`;
  msg += `\nPlease send the direct PDF download link!`;

  window.open(`https://wa.me/${WHATSAPP_CONFIG.phoneNumber}?text=${encodeURIComponent(msg)}`, '_blank');
  triggerConfetti();
  closeFreeLeadModal();
}

function directDownloadSample() {
  triggerConfetti();
  showToast('Preparing your 20 Free Worksheets PDF sample... 📥');
  setTimeout(() => {
    closeFreeLeadModal();
    showToast('Download link sent to WhatsApp! ✨');
  }, 1200);
}

// ==========================================================================
// INTERACTIVE CONFETTI & CELEBRATION PARTICLES
// ==========================================================================
function triggerConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const colors = ['#fec72c', '#1579d0', '#0ea666', '#ff4757', '#7048e8', '#f97316'];

  for (let i = 0; i < 45; i++) {
    particles.push({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      vx: (Math.random() - 0.5) * 14,
      vy: (Math.random() - 0.5) * 14 - 3,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 10
    });
  }

  let animationId;
  function updateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let activeCount = 0;

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.25; // gravity
      p.alpha -= 0.018;
      p.rotation += p.rotSpeed;

      if (p.alpha > 0) {
        activeCount++;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      }
    });

    if (activeCount > 0) {
      animationId = requestAnimationFrame(updateConfetti);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      cancelAnimationFrame(animationId);
    }
  }

  updateConfetti();
}

// ==========================================================================
// TOAST NOTIFICATIONS
// ==========================================================================
function showToast(message) {
  const toast = document.getElementById('appToastBar');
  const text = document.getElementById('appToastText');
  if (!toast || !text) return;

  text.textContent = message;
  toast.classList.add('active');

  setTimeout(() => {
    toast.classList.remove('active');
  }, 2600);
}

// ==========================================================================
// EVENT LISTENERS & SETUP
// ==========================================================================
function setupEventListeners() {
  // Search input with debounce
  const searchInput = document.getElementById('catalogSearchInput');
  if (searchInput) {
    let debounceTimer;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => handleSearchInput(e), 200);
    });
  }

  // Sort dropdown
  const sortSelect = document.getElementById('catalogSortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', handleSortChange);
  }

  // Backdrop clicks for Modals
  window.addEventListener('click', (e) => {
    if (e.target.id === 'cartDrawerBackdrop') closeCartDrawer();
    if (e.target.id === 'previewModalBackdrop') closePreviewModal();
    if (e.target.id === 'freeLeadModalBackdrop') closeFreeLeadModal();
    if (e.target.id === 'loginModalBackdrop') closeLoginModal();
  });

  // Escape key to close modals
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCartDrawer();
      closePreviewModal();
      closeFreeLeadModal();
      closeLoginModal();
      closeMobileMenu();
    }
  });

  // Handle window resize for confetti canvas
  window.addEventListener('resize', () => {
    const canvas = document.getElementById('confettiCanvas');
    if (canvas) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
  });
}

// Kickstart on DOM load
window.addEventListener('DOMContentLoaded', initApp);
