/* =====================================================================
   ABI FASHIONS — SHARED VANILLA JAVASCRIPT (Multi-Page Website)
   Every page (index.html, shop.html, product.html, etc.) loads this file.
   ===================================================================== */

/* =====================================================================
   1. EDITABLE STORE CONFIGURATION
   Replace WhatsApp number, store info, coupons, images, and products here.
   ===================================================================== */
const STORE_CONFIG = {
  name: 'Abi Fashions',
  // Replace with your real WhatsApp business number (country code + digits only)
  whatsappNumber: '919999999999',
  displayPhone: '+91 99999 99999',
  email: 'hello@abifashions.in',
  instagramHandle: '@abifashions.boutique',
  instagramUrl: 'https://instagram.com',
  address: '24 Pondy Bazaar Main Rd, T. Nagar, Chennai, Tamil Nadu 600017',
  hours: 'Monday – Sunday: 10:30 AM – 8:30 PM IST',
  freeShippingThreshold: 2999,
  shippingFee: 149
};

/* =====================================================================
   2. EDITABLE COUPON CODES
   ===================================================================== */
const COUPONS = {
  ABI10: { percent: 10, label: '10% Festive Off on your order' }
};

/* =====================================================================
   3. EDITABLE BOUTIQUE IMAGES
   Replace any path below with your own boutique photos or external URLs.
   ===================================================================== */
const IMAGES = {
  hero: 'src/assets/images/hero_abi_banner_1798214139724.jpg',
  sareeMagenta: 'src/assets/images/saree_magenta_silk_1798214139034.jpg',
  kurtiTeal: 'src/assets/images/kurti_royal_teal_1798214138917.jpg',
  lehengaGold: 'src/assets/images/lehenga_marigold_gold_1798214140252.jpg',
  westernCoral: 'src/assets/images/western_coral_fusion_1798214141068.jpg',
  sareeTeal: 'src/assets/images/saree_teal_banarasi_1798214140353.jpg'
};

/* =====================================================================
   4. EDITABLE PRODUCT CATALOG (12 curated items across 4 categories)
   Set originalPrice higher than price to feature an item on offers.html.
   ===================================================================== */
const PRODUCTS = [
  {
    id: 'abi-01',
    name: 'Kanjivaram Rani Silk Saree',
    category: 'Sarees',
    price: 6850,
    originalPrice: 8900,
    fabric: 'Pure Mulberry Silk with Zari',
    care: 'Dry clean only. Store folded in muslin cloth.',
    occasion: 'Weddings & Temple Festivals',
    sizes: ['Free Size (6.3m)'],
    img: IMAGES.sareeMagenta,
    crop: 'crop-top',
    isNew: true,
    addedRank: 12,
    description: 'A luminous rich magenta Kanjivaram weave finished with antique marigold gold temple borders and matching unstitched brocade blouse piece.'
  },
  {
    id: 'abi-02',
    name: 'Peacock Teal Banarasi Saree',
    category: 'Sarees',
    price: 5490,
    originalPrice: 7200,
    fabric: 'Banarasi Brocade Silk',
    care: 'Dry clean only. Air in shade after wear.',
    occasion: 'Receptions & Festive Evenings',
    sizes: ['Free Size (6.3m)'],
    img: IMAGES.sareeTeal,
    crop: 'crop-top',
    isNew: true,
    addedRank: 11,
    description: 'Deep jewel-toned teal Banarasi silk adorned with fine floral kadwa motifs and an intricately woven antique gold pallu.'
  },
  {
    id: 'abi-03',
    name: 'Royal Teal Chanderi Anarkali',
    category: 'Kurtis',
    price: 3290,
    originalPrice: 4100,
    fabric: 'Chanderi Silk with Organza Dupatta',
    care: 'Gentle dry clean recommended. Steam iron inside out.',
    occasion: 'Sangeet, Pooja & Family Gatherings',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    img: IMAGES.kurtiTeal,
    crop: 'crop-top',
    isNew: true,
    addedRank: 10,
    description: 'Floor-grazing royal teal Anarkali kurti detailed with gold resham embroidery on the yoke, paired with churidar bottoms and a scalloped organza dupatta.'
  },
  {
    id: 'abi-04',
    name: 'Marigold Mirror Work Lehenga',
    category: 'Lehengas',
    price: 11900,
    originalPrice: 14500,
    fabric: 'Raw Silk & Embroidered Net Dupatta',
    care: 'Professional dry clean only. Wrap embellished panels in tissue.',
    occasion: 'Haldi, Mehendi & Bridal Festive',
    sizes: ['S', 'M', 'L', 'XL'],
    img: IMAGES.lehengaGold,
    crop: 'crop-top',
    isNew: true,
    addedRank: 9,
    description: 'Radiant marigold gold lehenga choli paired with a coral rose mirror-embroidered blouse and a breezy golden dupatta made to twirl effortlessly.'
  },
  {
    id: 'abi-05',
    name: 'Coral Draped Silk Co-Ord Set',
    category: 'Western Wear',
    price: 2890,
    originalPrice: null,
    fabric: 'Soft Habotai Silk Blend',
    care: 'Hand wash cold or gentle dry clean.',
    occasion: 'Brunch, Cocktails & Resort Evenings',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    img: IMAGES.westernCoral,
    crop: 'crop-top',
    isNew: false,
    addedRank: 8,
    description: 'Contemporary Indo-western asymmetric wrap tunic featuring hand-tacked neckline trims paired with fluid wide-leg palazzo trousers.'
  },
  {
    id: 'abi-06',
    name: 'Zari Pallu Festive Silk Saree',
    category: 'Sarees',
    price: 4950,
    originalPrice: null,
    fabric: 'Soft Kanchipuram Silk Blend',
    care: 'Dry clean recommended. Avoid direct perfume on zari.',
    occasion: 'Festive Dinners & Celebrations',
    sizes: ['Free Size (6.3m)'],
    img: IMAGES.sareeMagenta,
    crop: 'crop-mid',
    isNew: false,
    addedRank: 7,
    description: 'Lightweight festive drape woven in deep magenta tones with classic paisley pallu craftsmanship and crisp pleat retention.'
  },
  {
    id: 'abi-07',
    name: 'Emerald Zardozi Festive Kurti',
    category: 'Kurtis',
    price: 2450,
    originalPrice: 3150,
    fabric: 'Breathable Silk Cotton',
    care: 'Cold gentle hand wash separately.',
    occasion: 'Office Festivities & Day Functions',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    img: IMAGES.kurtiTeal,
    crop: 'crop-mid',
    isNew: false,
    addedRank: 6,
    description: 'Structured straight-cut kurti highlighting intricate neck embroidery inspired by heritage zardozi craft for all-day elegance.'
  },
  {
    id: 'abi-08',
    name: 'Sunset Coral Border Lehenga',
    category: 'Lehengas',
    price: 9450,
    originalPrice: 12000,
    fabric: 'Art Silk with Sequin Border',
    care: 'Dry clean only. Hang skirt with padded clips.',
    occasion: 'Engagement & Diwali Nights',
    sizes: ['S', 'M', 'L', 'XL'],
    img: IMAGES.lehengaGold,
    crop: 'crop-detail',
    isNew: false,
    addedRank: 5,
    description: 'A luminous tiered skirt blending warm marigold silk with coral rose embroidered hem motifs and shimmering gold zari trims.'
  },
  {
    id: 'abi-09',
    name: 'Rose Asymmetrical Cape Tunic',
    category: 'Western Wear',
    price: 2190,
    originalPrice: 2850,
    fabric: 'Modal Satin & Viscose',
    care: 'Gentle machine wash cold inside a laundry bag.',
    occasion: 'Smart Casual & Travel Wear',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    img: IMAGES.westernCoral,
    crop: 'crop-mid',
    isNew: false,
    addedRank: 4,
    description: 'Relaxed boutique silhouette with soft pleated draping across the waist and minimal gold-beaded cuff detailing.'
  },
  {
    id: 'abi-10',
    name: 'Mayura Floral Brocade Saree',
    category: 'Sarees',
    price: 6200,
    originalPrice: null,
    fabric: 'Handloom Silk Brocade',
    care: 'Dry clean only. Refold every few months.',
    occasion: 'Weddings & Cultural Ceremonies',
    sizes: ['Free Size (6.3m)'],
    img: IMAGES.sareeTeal,
    crop: 'crop-detail',
    isNew: false,
    addedRank: 3,
    description: 'Timeless peacock-blue brocade woven with fine golden vines across the body and finished with a broad heritage temple border.'
  },
  {
    id: 'abi-11',
    name: 'Mehendi Gold Dupatta Suit Set',
    category: 'Kurtis',
    price: 3650,
    originalPrice: null,
    fabric: 'Chanderi Cotton Silk',
    care: 'Dry clean first wash, gentle cold wash thereafter.',
    occasion: 'Mehendi & Festive Brunches',
    sizes: ['S', 'M', 'L', 'XL'],
    img: IMAGES.hero,
    crop: 'crop-left',
    isNew: false,
    addedRank: 2,
    description: 'Celebration-ready ethnic three-piece inspired by courtyard marigold tones and rich woven borders for effortless seasonal style.'
  },
  {
    id: 'abi-12',
    name: 'Blush Silk Evening Palazzo Set',
    category: 'Western Wear',
    price: 3150,
    originalPrice: null,
    fabric: 'Crepe Silk Blend',
    care: 'Dry clean recommended for lasting lustre.',
    occasion: 'Cocktail Parties & Anniversaries',
    sizes: ['S', 'M', 'L', 'XL'],
    img: IMAGES.westernCoral,
    crop: 'crop-right',
    isNew: false,
    addedRank: 1,
    description: 'Tailored blush coral co-ord crafted with fluid wide trousers and a sleek draped bodice that transitions from day to dinner.'
  }
];

const LOOKBOOK_ITEMS = [
  { id: 'lb-1', title: 'Courtyard Silk Edit', category: 'Sarees', productId: 'abi-01', img: IMAGES.hero, shape: 'wide', note: 'Magenta zari Kanjivaram styled for sunlit temple weddings and festive mornings.' },
  { id: 'lb-2', title: 'Antique Gold Weave', category: 'Sarees', productId: 'abi-01', img: IMAGES.sareeMagenta, shape: 'tall', note: 'Classic mulberry silk pallu paired with heirloom temple jewellery.' },
  { id: 'lb-3', title: 'Royal Teal Grace', category: 'Kurtis', productId: 'abi-03', img: IMAGES.kurtiTeal, shape: 'mid', note: 'Hand-embroidered Chanderi Anarkali balanced with airy organza drape.' },
  { id: 'lb-4', title: 'Marigold Twirl', category: 'Lehengas', productId: 'abi-04', img: IMAGES.lehengaGold, shape: 'tall', note: 'Sunlit mirror-work lehenga created for haldi, sangeet, and Diwali nights.' },
  { id: 'lb-5', title: 'Peacock Brocade', category: 'Sarees', productId: 'abi-02', img: IMAGES.sareeTeal, shape: 'mid', note: 'Peacock teal Banarasi silk woven with luminous floral gold motifs.' },
  { id: 'lb-6', title: 'Modern Coral Flow', category: 'Western Wear', productId: 'abi-05', img: IMAGES.westernCoral, shape: 'mid', note: 'Asymmetric draped silk co-ord built for contemporary festive evenings.' }
];

/* =====================================================================
   5. STATE & LOCALSTORAGE PERSISTENCE
   (Shared across all 10 separate HTML pages)
   ===================================================================== */
const STORAGE_KEYS = {
  cart: 'abi_fashions_cart_v1',
  wishlist: 'abi_fashions_wishlist_v1',
  coupon: 'abi_fashions_coupon_v1'
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

const state = {
  cart: loadJSON(STORAGE_KEYS.cart, []),
  wishlist: loadJSON(STORAGE_KEYS.wishlist, []),
  coupon: localStorage.getItem(STORAGE_KEYS.coupon) || '',
  shop: {
    search: '',
    category: 'All',
    maxPrice: 15000,
    sort: 'newest'
  },
  lookbookCat: 'All',
  selectedSize: null,
  checkoutDraft: { name: '', phone: '', pin: '', city: '', addr: '' },
  lastOrder: null,
  lightboxList: [],
  lightboxIndex: 0
};

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(state.cart));
    localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(state.wishlist));
    if (state.coupon) {
      localStorage.setItem(STORAGE_KEYS.coupon, state.coupon);
    } else {
      localStorage.removeItem(STORAGE_KEYS.coupon);
    }
  } catch {
    /* ignore storage quota issues */
  }
  updateHeaderBadges();
}

/* =====================================================================
   6. UTILITIES & UI HELPERS
   ===================================================================== */
const formatINR = (num) => '₹' + Math.round(num).toLocaleString('en-IN');

const getProduct = (id) => PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

const discountPercent = (p) =>
  p.originalPrice && p.originalPrice > p.price
    ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)
    : 0;

function escapeHTML(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildWhatsAppUrl(text) {
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

function imgTag(src, alt, crop = 'crop-top', loading = 'lazy') {
  return `<img src="${escapeHTML(src)}" alt="${escapeHTML(alt)}" data-fallback-title="${escapeHTML(alt)}" class="${escapeHTML(crop)}" loading="${loading}" referrerpolicy="no-referrer" onerror="window.abiHandleImgError(this)" />`;
}

window.abiHandleImgError = function (el) {
  const parent = el.parentElement;
  if (!parent) return;
  const title = el.getAttribute('data-fallback-title') || 'Abi Fashions';
  parent.classList.add('has-fallback');
  el.remove();
  parent.innerHTML = `<div class="fallback-art">
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"></path></svg>
    <span>${escapeHTML(title)}</span>
  </div>`;
};

function ensureToastRegion() {
  let region = document.getElementById('toast-region');
  if (!region) {
    region = document.createElement('div');
    region.id = 'toast-region';
    region.className = 'toast-region';
    region.setAttribute('aria-live', 'polite');
    region.setAttribute('aria-atomic', 'true');
    document.body.appendChild(region);
  }
  return region;
}

function showToast(message, variant = 'default') {
  const region = ensureToastRegion();
  const el = document.createElement('div');
  el.className = `toast ${variant}`;
  el.textContent = message;
  region.appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 220);
  }, 2800);
}

function copyText(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(successMsg, 'success')).catch(() => fallbackCopy(text, successMsg));
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, successMsg) {
  const temp = document.createElement('textarea');
  temp.value = text;
  temp.style.position = 'fixed';
  temp.style.opacity = '0';
  document.body.appendChild(temp);
  temp.select();
  try { document.execCommand('copy'); } catch {}
  temp.remove();
  showToast(successMsg, 'success');
}

function updateHeaderBadges() {
  const cartQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const wishQty = state.wishlist.length;
  const cBadge = document.getElementById('cart-badge');
  const wBadge = document.getElementById('wishlist-badge');

  if (cBadge) {
    cBadge.textContent = String(cartQty);
    cBadge.classList.toggle('empty', cartQty === 0);
  }
  if (wBadge) {
    wBadge.textContent = String(wishQty);
    wBadge.classList.toggle('empty', wishQty === 0);
  }
}

function addToCart(productId, chosenSize = null, qty = 1) {
  const p = getProduct(productId);
  const size = chosenSize || p.sizes[0];
  const existing = state.cart.find((i) => i.id === p.id && i.size === size);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ id: p.id, size, qty });
  }
  saveState();
  showToast(`Added "${p.name}" (${size}) to your bag.`, 'success');
}

function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  const p = getProduct(productId);
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    showToast(`Removed "${p.name}" from wishlist.`);
  } else {
    state.wishlist.push(productId);
    showToast(`Saved "${p.name}" to wishlist.`, 'accent');
  }
  saveState();
}

function calcCartTotals() {
  const subtotal = state.cart.reduce((sum, item) => {
    const p = getProduct(item.id);
    return sum + p.price * item.qty;
  }, 0);
  const couponObj = COUPONS[state.coupon] || null;
  const discount = couponObj ? Math.round((subtotal * couponObj.percent) / 100) : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping = subtotal === 0 || afterDiscount >= STORE_CONFIG.freeShippingThreshold ? 0 : STORE_CONFIG.shippingFee;
  const total = afterDiscount + shipping;
  return { subtotal, discount, couponObj, shipping, total };
}

/* =====================================================================
   7. SHARED PRODUCT CARD HTML
   ===================================================================== */
function renderProductCard(product, opts = {}) {
  const saved = state.wishlist.includes(product.id);
  const off = discountPercent(product);
  const isWishlistView = Boolean(opts.wishlistView);

  return `
    <article class="product-card">
      <div class="product-media-wrap img-frame">
        <a href="product.html?id=${product.id}" style="display:block; width:100%; height:100%;">
          ${imgTag(product.img, product.name, product.crop)}
        </a>
        ${off > 0 ? `<span class="sale-flag">${off}% Off</span>` : ''}
        <button
          class="wish-float ${saved ? 'saved' : ''}"
          data-action="toggle-wish"
          data-id="${product.id}"
          aria-label="${saved ? 'Remove from wishlist' : 'Add to wishlist'}"
          title="${saved ? 'Saved in wishlist' : 'Save to wishlist'}"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>
      <div class="product-body">
        <div class="product-kicker">${escapeHTML(product.category)} · ${product.isNew ? 'New Arrival' : escapeHTML(product.fabric.split(' ')[0])}</div>
        <h3 class="product-title"><a href="product.html?id=${product.id}">${escapeHTML(product.name)}</a></h3>
        <div class="price-row">
          <span class="price-now">${formatINR(product.price)}</span>
          ${product.originalPrice ? `<span class="price-old">${formatINR(product.originalPrice)}</span>` : ''}
        </div>
        <div class="card-actions">
          ${isWishlistView
            ? `<button class="btn btn-primary btn-sm" data-action="move-to-cart" data-id="${product.id}">Move to Cart</button>
               <button class="btn btn-outline btn-sm" data-action="remove-wish" data-id="${product.id}" style="flex:0 0 auto;">Remove</button>`
            : `<button class="btn btn-outline btn-sm" data-action="quick-add" data-id="${product.id}">Add to Bag</button>`
          }
        </div>
      </div>
    </article>
  `;
}

/* =====================================================================
   8. LIGHTBOX MODAL (Created automatically on pages that need zoom)
   ===================================================================== */
function ensureLightbox() {
  let box = document.getElementById('lightbox');
  if (box) return box;

  box = document.createElement('div');
  box.id = 'lightbox';
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Image Preview');
  box.innerHTML = `
    <div class="lightbox-card">
      <button class="lightbox-close" id="lightbox-close" aria-label="Close Preview">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>
      <div class="lightbox-img-wrap">
        <img id="lightbox-img" src="" alt="" referrerpolicy="no-referrer" />
      </div>
      <div class="lightbox-side">
        <div>
          <p class="section-kicker" id="lightbox-cat"></p>
          <h3 id="lightbox-title" style="font-size: 24px; margin-bottom: 10px;"></h3>
          <p id="lightbox-desc" style="font-size: 14px; color: var(--text-secondary); line-height: 1.65;"></p>
        </div>
        <div style="display:flex; flex-direction:column; gap:10px;">
          <a id="lightbox-shop-link" href="shop.html" class="btn btn-primary">Shop This Look</a>
          <div class="lightbox-nav" id="lightbox-nav">
            <button class="btn btn-outline btn-sm" id="lightbox-prev" style="flex:1;">Previous</button>
            <button class="btn btn-outline btn-sm" id="lightbox-next" style="flex:1;">Next</button>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(box);

  box.addEventListener('click', (e) => {
    if (e.target === box) closeLightbox();
  });
  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev').addEventListener('click', () => {
    state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxList.length) % state.lightboxList.length;
    updateLightboxView();
  });
  document.getElementById('lightbox-next').addEventListener('click', () => {
    state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxList.length;
    updateLightboxView();
  });

  document.addEventListener('keydown', (e) => {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft' && state.lightboxList.length > 1) {
      state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxList.length) % state.lightboxList.length;
      updateLightboxView();
    }
    if (e.key === 'ArrowRight' && state.lightboxList.length > 1) {
      state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxList.length;
      updateLightboxView();
    }
  });

  return box;
}

function openLightbox(list, index) {
  state.lightboxList = list;
  state.lightboxIndex = index;
  const box = ensureLightbox();
  updateLightboxView();
  box.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function updateLightboxView() {
  const item = state.lightboxList[state.lightboxIndex];
  if (!item) return;
  document.getElementById('lightbox-img').src = item.img;
  document.getElementById('lightbox-img').alt = item.title;
  document.getElementById('lightbox-cat').textContent = item.category;
  document.getElementById('lightbox-title').textContent = item.title;
  document.getElementById('lightbox-desc').textContent = item.note;
  document.getElementById('lightbox-shop-link').href = `product.html?id=${item.productId}`;
  document.getElementById('lightbox-nav').style.display = state.lightboxList.length > 1 ? 'flex' : 'none';
}

function closeLightbox() {
  const box = document.getElementById('lightbox');
  if (box) box.classList.remove('open');
  document.body.style.overflow = '';
}

/* =====================================================================
   9. MOBILE NAVIGATION SETUP
   ===================================================================== */
function setupMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggle || !drawer) return;

  const close = () => {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    drawer.setAttribute('aria-hidden', String(!open));
    toggle.setAttribute('aria-expanded', String(open));
  });

  drawer.addEventListener('click', (e) => {
    if (e.target === drawer || e.target.closest('a')) close();
  });
}

/* =====================================================================
   10. PAGE INITIALIZERS
   ===================================================================== */
function initHomePage() {
  const grid = document.getElementById('home-new-arrivals');
  if (!grid) return;
  const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);
  grid.innerHTML = newArrivals.map((p) => renderProductCard(p)).join('');
}

function getFilteredProducts() {
  const q = state.shop.search.trim().toLowerCase();
  const list = PRODUCTS.filter((p) => {
    if (state.shop.category !== 'All' && p.category !== state.shop.category) return false;
    if (p.price > state.shop.maxPrice) return false;
    if (q) {
      const hay = `${p.name} ${p.category} ${p.fabric} ${p.occasion} ${p.description}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  if (state.shop.sort === 'low') list.sort((a, b) => a.price - b.price);
  else if (state.shop.sort === 'high') list.sort((a, b) => b.price - a.price);
  else list.sort((a, b) => b.addedRank - a.addedRank);
  return list;
}

function refreshShop() {
  const results = document.getElementById('shop-results');
  const countEl = document.getElementById('shop-count');
  const resetBtn = document.getElementById('shop-reset-wrap');
  if (!results) return;

  document.querySelectorAll('[data-action="shop-cat"]').forEach((btn) => {
    const active = btn.getAttribute('data-cat') === state.shop.category;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  const filtered = getFilteredProducts();
  if (countEl) countEl.textContent = `Showing ${filtered.length} of ${PRODUCTS.length} items`;

  const hasFilter = state.shop.search || state.shop.category !== 'All' || state.shop.maxPrice < 15000;
  if (resetBtn) {
    resetBtn.innerHTML = hasFilter
      ? `<button class="text-link" data-action="reset-filters">Reset Filters</button>`
      : `<span>Prices inclusive of applicable taxes</span>`;
  }

  results.innerHTML = filtered.length > 0
    ? `<div class="products-grid">${filtered.map((p) => renderProductCard(p)).join('')}</div>`
    : `<div class="empty-state">
         <h3>No matching outfits found</h3>
         <p>Try clearing your search term or raising the maximum price range to explore more styles.</p>
         <button class="btn btn-primary" data-action="reset-filters">Show All Products</button>
       </div>`;
}

function initShopPage() {
  const params = new URLSearchParams(window.location.search);
  const urlCat = params.get('category');
  if (urlCat && ['Sarees', 'Kurtis', 'Lehengas', 'Western Wear'].includes(urlCat)) {
    state.shop.category = urlCat;
  }

  const search = document.getElementById('shop-search');
  const price = document.getElementById('shop-price');
  const priceLabel = document.getElementById('shop-price-label');
  const sort = document.getElementById('shop-sort');

  if (search) {
    search.addEventListener('input', (e) => {
      state.shop.search = e.target.value;
      refreshShop();
    });
  }
  if (price) {
    price.addEventListener('input', (e) => {
      state.shop.maxPrice = Number(e.target.value);
      if (priceLabel) priceLabel.textContent = formatINR(state.shop.maxPrice);
      refreshShop();
    });
  }
  if (sort) {
    sort.addEventListener('change', (e) => {
      state.shop.sort = e.target.value;
      refreshShop();
    });
  }
  refreshShop();
}

function renderProductPage() {
  const mount = document.getElementById('product-detail-mount');
  if (!mount) return;
  const params = new URLSearchParams(window.location.search);
  const p = getProduct(params.get('id') || 'abi-01');
  if (!state.selectedSize || !p.sizes.includes(state.selectedSize)) {
    state.selectedSize = p.sizes[0];
  }
  const saved = state.wishlist.includes(p.id);
  const off = discountPercent(p);
  const related = PRODUCTS.filter((x) => x.id !== p.id && x.category === p.category)
    .concat(PRODUCTS.filter((x) => x.id !== p.id && x.category !== p.category))
    .slice(0, 4);

  document.title = `${p.name} — Abi Fashions`;
  const waText = `Hello Abi Fashions! I would like to buy:\n• ${p.name}\n• Size: ${state.selectedSize}\n• Price: ${formatINR(p.price)}\nPlease confirm availability and delivery details.`;
  const thumbCrops = [p.crop || 'crop-top', 'crop-mid', 'crop-detail'];

  mount.innerHTML = `
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="index.html">Home</a>
      <span>/</span>
      <a href="shop.html?category=${encodeURIComponent(p.category)}">${escapeHTML(p.category)}</a>
      <span>/</span>
      <span style="color:var(--text);">${escapeHTML(p.name)}</span>
    </nav>

    <div class="pdp-layout">
      <div class="pdp-gallery">
        <div class="pdp-main-img img-frame" id="pdp-main-trigger" data-action="zoom-pdp" data-id="${p.id}">
          ${imgTag(p.img, p.name, thumbCrops[0], 'eager')}
          ${off > 0 ? `<span class="sale-flag">${off}% Off</span>` : ''}
        </div>
        <div class="pdp-thumbs">
          ${thumbCrops.map((crop, idx) => `
            <button class="pdp-thumb img-frame ${idx === 0 ? 'active' : ''}" data-action="pdp-thumb" data-crop="${crop}" aria-label="View angle ${idx + 1}">
              ${imgTag(p.img, `${p.name} view ${idx + 1}`, crop)}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="pdp-info">
        <p class="section-kicker">${escapeHTML(p.category)}${p.isNew ? ' · New Arrival' : ''}</p>
        <h1 class="pdp-title">${escapeHTML(p.name)}</h1>

        <div class="pdp-price">
          <span class="price-now">${formatINR(p.price)}</span>
          ${p.originalPrice ? `<span class="price-old">${formatINR(p.originalPrice)}</span>` : ''}
          ${off > 0 ? `<span class="price-save">Save ${formatINR(p.originalPrice - p.price)} (${off}% off)</span>` : ''}
        </div>

        <p class="pdp-desc">${escapeHTML(p.description)}</p>

        <div class="size-group">
          <div class="size-group-head">
            <span>Select Size: <strong>${escapeHTML(state.selectedSize)}</strong></span>
            <a href="faq.html" class="text-link">Size Guide</a>
          </div>
          <div class="size-options">
            ${p.sizes.map((sz) => `
              <button class="size-btn ${state.selectedSize === sz ? 'selected' : ''}" data-action="pick-size" data-size="${escapeHTML(sz)}">
                ${escapeHTML(sz)}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="pdp-cta-stack">
          <button class="btn btn-primary" data-action="pdp-add" data-id="${p.id}">Add to Bag</button>
          <button class="btn btn-outline" data-action="toggle-wish" data-id="${p.id}" aria-label="Toggle Wishlist">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"></path></svg>
            ${saved ? 'Saved' : 'Wishlist'}
          </button>
        </div>

        <a href="${buildWhatsAppUrl(waText)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp pdp-wa-btn">
          Buy Directly on WhatsApp
        </a>

        <div class="spec-list">
          <div class="spec-row"><span class="spec-label">Fabric</span><span>${escapeHTML(p.fabric)}</span></div>
          <div class="spec-row"><span class="spec-label">Occasion</span><span>${escapeHTML(p.occasion)}</span></div>
          <div class="spec-row"><span class="spec-label">Wash &amp; Care</span><span>${escapeHTML(p.care)}</span></div>
          <div class="spec-row"><span class="spec-label">Delivery</span><span>Free pan-India shipping above ₹2,999 · Dispatches in 24–48 hrs</span></div>
        </div>
      </div>
    </div>
  `;

  const relMount = document.getElementById('product-related-grid');
  if (relMount) {
    relMount.innerHTML = related.map((item) => renderProductCard(item)).join('');
  }
}

function initOffersPage() {
  const grid = document.getElementById('offers-grid');
  if (!grid) return;
  const discounted = PRODUCTS.filter((p) => discountPercent(p) > 0);
  grid.innerHTML = discounted.map((p) => renderProductCard(p)).join('');
}

function renderWishlistPage() {
  const mount = document.getElementById('wishlist-mount');
  const count = document.getElementById('wishlist-count-text');
  if (!mount) return;
  const savedItems = state.wishlist
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  if (count) count.textContent = `${savedItems.length} item${savedItems.length === 1 ? '' : 's'} saved on this device.`;

  mount.innerHTML = savedItems.length > 0
    ? `<div class="products-grid">${savedItems.map((p) => renderProductCard(p, { wishlistView: true })).join('')}</div>`
    : `<div class="empty-state">
         <h3>Your wishlist is currently empty</h3>
         <p>Tap the heart icon on any saree, kurti, lehenga, or fusion piece to save favourites for later.</p>
         <a href="shop.html" class="btn btn-primary">Explore Collections</a>
       </div>`;
}

function renderCartPage() {
  const mount = document.getElementById('cart-mount');
  if (!mount) return;

  if (state.cart.length === 0) {
    mount.innerHTML = `
      <div class="empty-state">
        <h3>Your shopping bag is empty</h3>
        <p>Browse our latest silk sarees, festive kurtis, and lehengas to build your WhatsApp order.</p>
        <a href="shop.html" class="btn btn-primary">Start Shopping</a>
      </div>
    `;
    return;
  }

  const totals = calcCartTotals();
  mount.innerHTML = `
    <div class="cart-layout">
      <div class="panel">
        ${state.cart.map((item, idx) => {
          const p = getProduct(item.id);
          return `
            <div class="cart-item">
              <a href="product.html?id=${p.id}" class="cart-thumb img-frame">
                ${imgTag(p.img, p.name, p.crop)}
              </a>
              <div>
                <h3 style="font-size:18px; margin-bottom:2px;"><a href="product.html?id=${p.id}">${escapeHTML(p.name)}</a></h3>
                <p style="font-size:13px; color:var(--text-muted);">${escapeHTML(p.category)} · Size: ${escapeHTML(item.size)} · ${formatINR(p.price)} each</p>
                <div class="qty-control">
                  <button class="qty-btn" data-action="qty-dec" data-idx="${idx}" aria-label="Decrease quantity">−</button>
                  <span class="qty-val">${item.qty}</span>
                  <button class="qty-btn" data-action="qty-inc" data-idx="${idx}" aria-label="Increase quantity">+</button>
                </div>
                <br />
                <button class="remove-link" data-action="cart-remove" data-idx="${idx}">Remove item</button>
              </div>
              <div class="cart-item-price" style="text-align:right; font-variant-numeric:tabular-nums;">
                <strong style="font-size:16px;">${formatINR(p.price * item.qty)}</strong>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div style="display:flex; flex-direction:column; gap:20px;">
        <div class="panel">
          <h2 style="font-size:21px; margin-bottom:14px;">Order Summary</h2>
          <form class="coupon-form" id="coupon-form">
            <input class="input" id="coupon-input" type="text" placeholder="Coupon code (try ABI10)" value="${escapeHTML(state.coupon)}" aria-label="Coupon code" />
            <button class="btn btn-outline btn-sm" type="submit">Apply</button>
          </form>
          <div class="coupon-msg ${state.coupon && totals.couponObj ? 'ok' : ''}" id="coupon-msg">
            ${state.coupon && totals.couponObj
              ? `Coupon ${escapeHTML(state.coupon)} applied (${totals.couponObj.percent}% off). <button type="button" class="remove-link" style="margin:0 0 0 6px;" data-action="clear-coupon">Remove</button>`
              : 'Have a festive code? Try ABI10 for 10% off.'}
          </div>

          <div class="summary-row"><span>Subtotal</span><span>${formatINR(totals.subtotal)}</span></div>
          ${totals.discount > 0 ? `<div class="summary-row" style="color:var(--teal-dark); font-weight:500;"><span>Discount (${escapeHTML(state.coupon)})</span><span>−${formatINR(totals.discount)}</span></div>` : ''}
          <div class="summary-row"><span>Shipping</span><span>${totals.shipping === 0 ? 'Free' : formatINR(totals.shipping)}</span></div>
          <div class="summary-total"><span>Total Payable</span><span style="color:var(--magenta-dark);">${formatINR(totals.total)}</span></div>
          ${totals.shipping > 0 ? `<p style="font-size:12px; color:var(--text-muted); margin-top:8px;">Add ${formatINR(STORE_CONFIG.freeShippingThreshold - (totals.subtotal - totals.discount))} more for free shipping.</p>` : ''}
        </div>

        <div class="panel">
          <h2 style="font-size:21px; margin-bottom:4px;">Delivery Details</h2>
          <p style="font-size:13px; color:var(--text-muted);">Enter your address to pre-fill your WhatsApp order message.</p>
          <form id="checkout-form" novalidate>
            <div class="form-grid">
              <div class="form-full">
                <label class="field-label" for="co-name">Full Name *</label>
                <input class="input" id="co-name" required placeholder="e.g., Divya Krishnan" value="${escapeHTML(state.checkoutDraft.name)}" />
                <div class="field-error" id="err-co-name"></div>
              </div>
              <div>
                <label class="field-label" for="co-phone">Mobile Number *</label>
                <input class="input" id="co-phone" type="tel" required placeholder="10-digit mobile" value="${escapeHTML(state.checkoutDraft.phone)}" />
                <div class="field-error" id="err-co-phone"></div>
              </div>
              <div>
                <label class="field-label" for="co-pin">Pincode *</label>
                <input class="input" id="co-pin" type="text" required placeholder="600017" maxlength="6" value="${escapeHTML(state.checkoutDraft.pin)}" />
                <div class="field-error" id="err-co-pin"></div>
              </div>
              <div class="form-full">
                <label class="field-label" for="co-city">City &amp; State *</label>
                <input class="input" id="co-city" required placeholder="Chennai, Tamil Nadu" value="${escapeHTML(state.checkoutDraft.city)}" />
                <div class="field-error" id="err-co-city"></div>
              </div>
              <div class="form-full">
                <label class="field-label" for="co-addr">Full Delivery Address *</label>
                <textarea class="textarea" id="co-addr" required placeholder="Door number, street name, landmark..." style="min-height:82px;">${escapeHTML(state.checkoutDraft.addr)}</textarea>
                <div class="field-error" id="err-co-addr"></div>
              </div>
            </div>
            <button type="submit" class="btn btn-whatsapp" style="width:100%; margin-top:16px;">
              Order via WhatsApp (${formatINR(totals.total)})
            </button>
          </form>

          ${state.lastOrder ? `
            <div class="order-confirm-box">
              <h4>Order Draft Ready — ${escapeHTML(state.lastOrder.ref)}</h4>
              <p style="margin-bottom:10px;">Your pre-filled order message for <strong>${formatINR(state.lastOrder.total)}</strong> is ready to send to Abi Fashions on WhatsApp.</p>
              <a href="${state.lastOrder.url}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">Open WhatsApp Message</a>
            </div>
          ` : ''}
        </div>
      </div>
    </div>
  `;

  // Coupon form handler
  const couponForm = document.getElementById('coupon-form');
  if (couponForm) {
    couponForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const code = (document.getElementById('coupon-input').value || '').trim().toUpperCase();
      if (!code) return;
      if (COUPONS[code]) {
        state.coupon = code;
        saveState();
        showToast(`Coupon ${code} applied (${COUPONS[code].percent}% off).`, 'success');
        renderCartPage();
      } else {
        const msg = document.getElementById('coupon-msg');
        if (msg) {
          msg.className = 'coupon-msg err';
          msg.textContent = `"${code}" is not a valid coupon. Try ABI10.`;
        }
      }
    });
  }

  // Checkout draft preservation & submit handler
  const coForm = document.getElementById('checkout-form');
  if (coForm) {
    ['name', 'phone', 'pin', 'city', 'addr'].forEach((key) => {
      const field = document.getElementById(`co-${key}`);
      if (field) {
        field.addEventListener('input', (e) => {
          state.checkoutDraft[key] = e.target.value;
        });
      }
    });

    coForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('co-name').value.trim();
      const phone = document.getElementById('co-phone').value.trim();
      const pin = document.getElementById('co-pin').value.trim();
      const city = document.getElementById('co-city').value.trim();
      const addr = document.getElementById('co-addr').value.trim();

      let ok = true;
      const setErr = (id, msg) => {
        document.getElementById(id).textContent = msg;
        if (msg) ok = false;
      };
      setErr('err-co-name', name.length < 2 ? 'Please enter your full name.' : '');
      setErr('err-co-phone', !/^[6-9]\d{9}$/.test(phone.replace(/\D/g, '').slice(-10)) ? 'Enter a valid 10-digit mobile number.' : '');
      setErr('err-co-pin', !/^\d{6}$/.test(pin) ? 'Enter a 6-digit pincode.' : '');
      setErr('err-co-city', city.length < 2 ? 'Enter your city & state.' : '');
      setErr('err-co-addr', addr.length < 8 ? 'Enter your complete delivery address.' : '');
      if (!ok) return;

      const t = calcCartTotals();
      const ref = 'AF-' + String(Math.floor(1000 + Math.random() * 9000));
      const itemLines = state.cart.map((item) => {
        const p = getProduct(item.id);
        return `- ${p.name} (Size: ${item.size}) x ${item.qty} = ${formatINR(p.price * item.qty)}`;
      }).join('\n');

      const message = [
        `Hello Abi Fashions! New Order (${ref})`,
        '',
        'Items:',
        itemLines,
        '',
        `Subtotal: ${formatINR(t.subtotal)}`,
        t.discount > 0 ? `Discount (${state.coupon}): -${formatINR(t.discount)}` : null,
        `Shipping: ${t.shipping === 0 ? 'Free' : formatINR(t.shipping)}`,
        `Total Payable: ${formatINR(t.total)}`,
        '',
        'Delivery Details:',
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Address: ${addr}`,
        `City: ${city} - ${pin}`
      ].filter((line) => line !== null).join('\n');

      const url = buildWhatsAppUrl(message);
      state.lastOrder = { ref, total: t.total, url };
      showToast(`Order ${ref} ready! Opening WhatsApp.`, 'success');
      renderCartPage();

      const a = document.createElement('a');
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      document.body.appendChild(a);
      a.click();
      a.remove();
    });
  }
}

function renderLookbookPage() {
  const grid = document.getElementById('lookbook-grid');
  if (!grid) return;

  document.querySelectorAll('[data-action="lookbook-cat"]').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-cat') === state.lookbookCat);
  });

  const items = state.lookbookCat === 'All'
    ? LOOKBOOK_ITEMS
    : LOOKBOOK_ITEMS.filter((i) => i.category === state.lookbookCat);

  grid.innerHTML = items.map((item, idx) => `
    <article class="lookbook-item ${item.shape}" data-action="open-lightbox" data-idx="${idx}">
      <div class="img-frame">
        ${imgTag(item.img, item.title, 'crop-top')}
      </div>
      <div class="lookbook-caption">
        <h3>${escapeHTML(item.title)}</h3>
        <span class="lookbook-tag">${escapeHTML(item.category)}</span>
      </div>
    </article>
  `).join('');
}

function initContactPage() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const confirmBox = document.getElementById('contact-confirm');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('ct-name').value.trim();
    const email = document.getElementById('ct-email').value.trim();
    const msg = document.getElementById('ct-msg').value.trim();

    let ok = true;
    const setErr = (id, text) => {
      document.getElementById(id).textContent = text;
      if (text) ok = false;
    };
    setErr('err-ct-name', name.length < 2 ? 'Please enter your name.' : '');
    setErr('err-ct-email', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Please enter a valid email address.' : '');
    setErr('err-ct-msg', msg.length < 8 ? 'Please add a short message (at least 8 characters).' : '');
    if (!ok) return;

    form.reset();
    if (confirmBox) confirmBox.style.display = 'block';
    showToast('Inquiry sent! Our stylists will reply soon.', 'success');
  });
}

/* =====================================================================
   11. GLOBAL CLICK DELEGATION
   ===================================================================== */
function setupGlobalActions(page) {
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.getAttribute('data-action');
    const id = el.getAttribute('data-id');

    switch (action) {
      case 'quick-add':
        addToCart(id);
        break;
      case 'pdp-add':
        addToCart(id, state.selectedSize);
        break;
      case 'toggle-wish':
        toggleWishlist(id);
        if (page === 'home') initHomePage();
        if (page === 'shop') refreshShop();
        if (page === 'product') renderProductPage();
        if (page === 'offers') initOffersPage();
        if (page === 'wishlist') renderWishlistPage();
        break;
      case 'remove-wish':
        state.wishlist = state.wishlist.filter((w) => w !== id);
        saveState();
        showToast('Removed item from wishlist.');
        renderWishlistPage();
        break;
      case 'move-to-cart':
        addToCart(id);
        state.wishlist = state.wishlist.filter((w) => w !== id);
        saveState();
        renderWishlistPage();
        break;
      case 'copy-coupon':
        copyText(el.getAttribute('data-code') || 'ABI10', 'Coupon ABI10 copied! Apply it in your bag.');
        break;
      case 'shop-cat':
        state.shop.category = el.getAttribute('data-cat') || 'All';
        refreshShop();
        break;
      case 'reset-filters': {
        state.shop = { search: '', category: 'All', maxPrice: 15000, sort: 'newest' };
        const s = document.getElementById('shop-search');
        const pr = document.getElementById('shop-price');
        const pl = document.getElementById('shop-price-label');
        const so = document.getElementById('shop-sort');
        if (s) s.value = '';
        if (pr) pr.value = '15000';
        if (pl) pl.textContent = formatINR(15000);
        if (so) so.value = 'newest';
        refreshShop();
        break;
      }
      case 'pick-size':
        state.selectedSize = el.getAttribute('data-size');
        renderProductPage();
        break;
      case 'pdp-thumb': {
        const crop = el.getAttribute('data-crop');
        const mainImg = document.querySelector('#pdp-main-trigger img');
        if (mainImg && crop) mainImg.className = crop;
        document.querySelectorAll('.pdp-thumb').forEach((t) => t.classList.remove('active'));
        el.classList.add('active');
        break;
      }
      case 'zoom-pdp': {
        const p = getProduct(id);
        openLightbox([{ img: p.img, category: p.category, title: p.name, note: p.description, productId: p.id }], 0);
        break;
      }
      case 'qty-inc': {
        const idx = Number(el.getAttribute('data-idx'));
        if (state.cart[idx]) {
          state.cart[idx].qty += 1;
          saveState();
          renderCartPage();
        }
        break;
      }
      case 'qty-dec': {
        const idx = Number(el.getAttribute('data-idx'));
        if (state.cart[idx]) {
          if (state.cart[idx].qty > 1) state.cart[idx].qty -= 1;
          else state.cart.splice(idx, 1);
          saveState();
          renderCartPage();
        }
        break;
      }
      case 'cart-remove': {
        const idx = Number(el.getAttribute('data-idx'));
        state.cart.splice(idx, 1);
        saveState();
        showToast('Item removed from bag.');
        renderCartPage();
        break;
      }
      case 'clear-coupon':
        state.coupon = '';
        saveState();
        showToast('Coupon removed.');
        renderCartPage();
        break;
      case 'lookbook-cat':
        state.lookbookCat = el.getAttribute('data-cat') || 'All';
        renderLookbookPage();
        break;
      case 'open-lightbox': {
        const idx = Number(el.getAttribute('data-idx'));
        const items = state.lookbookCat === 'All'
          ? LOOKBOOK_ITEMS
          : LOOKBOOK_ITEMS.filter((i) => i.category === state.lookbookCat);
        openLightbox(items, idx);
        break;
      }
      case 'toggle-faq': {
        const item = el.closest('.faq-item');
        if (!item) return;
        const isOpen = item.classList.toggle('open');
        el.setAttribute('aria-expanded', String(isOpen));
        break;
      }
    }
  });
}

/* =====================================================================
   12. BOOTSTRAP CURRENT PAGE
   ===================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.getAttribute('data-page') || 'home';
  setupMobileMenu();
  updateHeaderBadges();
  setupGlobalActions(page);

  if (page === 'home') initHomePage();
  if (page === 'shop') initShopPage();
  if (page === 'product') renderProductPage();
  if (page === 'offers') initOffersPage();
  if (page === 'wishlist') renderWishlistPage();
  if (page === 'cart') renderCartPage();
  if (page === 'lookbook') renderLookbookPage();
  if (page === 'contact') initContactPage();
});
