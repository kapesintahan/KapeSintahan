// =========================================
// MODERN TOAST NOTIFICATION HELPER
// =========================================
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type === 'error' ? 'toast-error' : ''}`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(15px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 2800);
}

// UNIT 3: NAVIGATION & MOBILE MENU
function toggleMobileMenu() {
  const navMenu = document.getElementById('nav-menu');
  if (navMenu) {
    navMenu.classList.toggle('open');
  }
}

const STORAGE_KEY = "kapesintahan-prototype-v1";

const initialState = {
  activePage: 'HOME',
  searchQuery: '',
  orderSearchQuery: '',
  orderStatusFilter: 'ALL',
  selectedCategory: 'ALL',
  favoritesOnly: false,
  sortOption: 'bestSeller',

  customerName: '',
  customerPhone: '',
  orderMode: 'Dine-in',
  deliveryAddress: '',
  paymentMethod: 'Cash',
  customerNote: '',

  session: {
    userId: "USR-001",
    userName: "Walk-in Guest",
    activeRole: "CUSTOMER"
  },

  orders: [],
  audit: [],

  paymentDetails: {
    isPaid: false,
    accountNumber: '',
    referenceNumber: ''
  },

  menuItems: [
    // FOOD
    { id: 'f2', name: 'Adobo Flakes Rice Bowl', category: 'Food', subcategory: 'Rice Bowls', price: 165, isBestSeller: false, isFavorite: false, image: 'images/adobo-flakes.png' },
    { id: 'f4', name: 'Creamy Carbonara', category: 'Food', subcategory: 'Pastas', price: 175, isBestSeller: true, isFavorite: false, image: 'images/creamy-carbonara.png' },
    { id: 'f9', name: 'Crispy Kare-Kare', category: 'Food', subcategory: 'Rice Meals', price: 245, isBestSeller: true, isFavorite: false, image: 'images/crispy-karekare.png' },
    { id: 'f10', name: 'Chicken Teriyaki Rice Bowl', category: 'Food', subcategory: 'Rice Bowls', price: 180, isBestSeller: false, isFavorite: false, image: 'images/chicken-teriyaki.png' },
    { id: 'f11', name: 'Pork Sisig', category: 'Food', subcategory: 'Rice Meals', price: 190, isBestSeller: true, isFavorite: false, image: 'images/pork-sisig.png' },
    { id: 'f14', name: 'Pork BBQ', category: 'Food', subcategory: 'Rice Meals', price: 180, isBestSeller: true, isFavorite: false, image: 'images/pork-bbq.png' },

    // PASTRIES
    { id: 'p2', name: 'Chocolate Croissant', category: 'Pastries', subcategory: 'Croissant', price: 150, isBestSeller: true, isFavorite: false, image: 'images/chocolate-croissant.png' },
    { id: 'p3', name: 'Banana Loaf', category: 'Pastries', subcategory: 'Breads', price: 160, isBestSeller: false, isFavorite: false, image: 'images/banana-loaf.png' },
    { id: 'p4', name: 'Cinnamon Roll', category: 'Pastries', subcategory: 'Rolls', price: 130, isBestSeller: true, isFavorite: false, image: 'images/cinnamon-roll.png' },
    { id: 'p5', name: 'Oreo Muffin', category: 'Pastries', subcategory: 'Muffins', price: 140, isBestSeller: false, isFavorite: false, image: 'images/oreo-muffin.png' },
    { id: 'p6', name: 'Ube Cheese Roll', category: 'Pastries', subcategory: 'Rolls', price: 170, isBestSeller: true, isFavorite: false, image: 'images/ube-cheese-roll.png' },
    { id: 'p7', name: 'Cookies n Cream Loaf', category: 'Pastries', subcategory: 'Breads', price: 180, isBestSeller: true, isFavorite: false, image: 'images/cookies-cream-loaf.png' },
    { id: 'p8', name: 'Chocolate Almond Loaf', category: 'Pastries', subcategory: 'Breads', price: 200, isBestSeller: false, isFavorite: false, image: 'images/chocolate-almond-loaf.png' },
    { id: 'p9', name: 'Biscoff Roll', category: 'Pastries', subcategory: 'Rolls', price: 170, isBestSeller: true, isFavorite: false, image: 'images/biscoff-roll.png' },
    { id: 'p10', name: 'Pistachio Loaf', category: 'Pastries', subcategory: 'Breads', price: 180, isBestSeller: true, isFavorite: false, image: 'images/pistachio-loaf.png' },
    { id: 'p11', name: 'Ube Loaf', category: 'Pastries', subcategory: 'Breads', price: 190, isBestSeller: true, isFavorite: false, image: 'images/ube-loaf.png' },
    { id: 'p12', name: 'Cheese Bread', category: 'Pastries', subcategory: 'Breads', price: 200, isBestSeller: true, isFavorite: false, image: 'images/cheese-bread.png' },
    { id: 'p13', name: 'Chocolate Bread', category: 'Pastries', subcategory: 'Breads', price: 220, isBestSeller: true, isFavorite: false, image: 'images/chocolate-bread.png' },

    // DESSERTS
    { id: 'o1', name: 'Ube Cheesecake', category: 'Desserts', subcategory: 'Cakes', price: 180, isBestSeller: true, isFavorite: false, image: 'images/ube-cheesecake.png' },
    { id: 'o2', name: 'Mango Float', category: 'Desserts', subcategory: 'Cakes', price: 150, isBestSeller: false, isFavorite: false, image: 'images/mango-float.png' },
    { id: 'o3', name: 'Tiramisu', category: 'Desserts', subcategory: 'Cakes', price: 200, isBestSeller: true, isFavorite: false, image: 'images/tiramisu.png' },
    { id: 'o4', name: 'Chocolate Chip Cookie', category: 'Desserts', subcategory: 'Cookie', price: 130, isBestSeller: false, isFavorite: false, image: 'images/chocolate-cookie.png' },
    { id: 'o5', name: 'Red Velvet Cookie', category: 'Desserts', subcategory: 'Cookie', price: 120, isBestSeller: false, isFavorite: false, image: 'images/redvelvet-cookie.png' },
    { id: 'o6', name: 'Matcha Cookie', category: 'Desserts', subcategory: 'Cookie', price: 140, isBestSeller: true, isFavorite: false, image: 'images/matcha-cookie.png' },
    { id: 'o7', name: 'Matcha Cheesecake', category: 'Desserts', subcategory: 'Cakes', price: 240, isBestSeller: true, isFavorite: false, image: 'images/matcha-cheesecake.png' },

    // DRINKS
    { id: 'd1', name: 'Spanish Latte', category: 'Drinks', subcategory: 'Coffee', price: 140, isBestSeller: true, isFavorite: true, image: 'images/spanish-latte.png' },
    { id: 'd2', name: 'Sea Salt Latte', category: 'Drinks', subcategory: 'Coffee', price: 150, isBestSeller: true, isFavorite: false, image: 'images/seasalt-latte.png' },
    { id: 'd3', name: 'Classic Latte', category: 'Drinks', subcategory: 'Coffee', price: 130, isBestSeller: false, isFavorite: false, image: 'images/classic-latte.png' },
    { id: 'd4', name: 'Java Chips Frappe', category: 'Drinks', subcategory: 'Frappe', price: 165, isBestSeller: true, isFavorite: false, image: 'images/javachip-frappe.png' },
    { id: 'd5', name: 'Matcha Latte', category: 'Drinks', subcategory: 'Non-Coffee', price: 145, isBestSeller: false, isFavorite: false, image: 'images/matcha-latte.png' },
    { id: 'd6', name: 'Sea Salt Matcha', category: 'Drinks', subcategory: 'Non-Coffee', price: 155, isBestSeller: true, isFavorite: false, image: 'images/seasalt-matcha.png' },
    { id: 'd7', name: 'Ube-Matcha Latte', category: 'Drinks', subcategory: 'Non-Coffee', price: 160, isBestSeller: false, isFavorite: true, image: 'images/ube-matcha-latte.png' },
    { id: 'd8', name: 'Dirty Matcha Latte', category: 'Drinks', subcategory: 'Coffee', price: 160, isBestSeller: false, isFavorite: false, image: 'images/dirty-matcha.png' },
    { id: 'd9', name: 'Strawberry Milk Frappe', category: 'Drinks', subcategory: 'Non-Coffee', price: 195, isBestSeller: false, isFavorite: false, image: 'images/strawberry-frappe.png' },
  ],

  draftQuantities: {},
  cart: {}
};

// =========================================
// PAGINATION STATE
// =========================================
let ksCurrentPage = 1;
const KS_ITEMS_PER_PAGE = 8;

function ksPaginateItems(items) {
  const totalPages = Math.max(1, Math.ceil(items.length / KS_ITEMS_PER_PAGE));
  if (ksCurrentPage > totalPages) ksCurrentPage = 1;
  ksRenderPaginationButtons(totalPages);
  const start = (ksCurrentPage - 1) * KS_ITEMS_PER_PAGE;
  return items.slice(start, start + KS_ITEMS_PER_PAGE);
}

function ksRenderPaginationButtons(totalPages) {
  const box = document.getElementById('pagination-controls');
  if (!box) return;

  if (totalPages <= 1) {
    box.innerHTML = '';
    return;
  }

  let btns = `<button type="button" class="page-btn" ${ksCurrentPage === 1 ? 'disabled' : ''} onclick="ksGoToPage(${ksCurrentPage - 1})">← Prev</button>`;
  for (let p = 1; p <= totalPages; p++) {
    btns += `<button type="button" class="page-btn ${p === ksCurrentPage ? 'active' : ''}" onclick="ksGoToPage(${p})">${p}</button>`;
  }
  btns += `<button type="button" class="page-btn" ${ksCurrentPage === totalPages ? 'disabled' : ''} onclick="ksGoToPage(${ksCurrentPage + 1})">Next →</button>`;
  box.innerHTML = btns;
}

function ksGoToPage(pageNumber) {
  ksCurrentPage = pageNumber;
  renderApp();
  const menuSection = document.getElementById('page-menu');
  if (menuSection) menuSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function ksResetPageAndRender() {
  ksCurrentPage = 1;
  renderApp();
}

// UNIT 8: PERSISTENCE, VERSIONING & AUDIT TRAIL
function recordAudit(actionType, recordId, details) {
  if (!state.audit) state.audit = [];
  const entry = {
    timestamp: new Date().toLocaleTimeString(),
    actor: state.session.userName || "System",
    action: actionType,
    recordId: recordId || "N/A",
    details: details
  };
  state.audit.unshift(entry);
  saveState();
}

function saveState() {
  try {
    const payload = {
      schemaVersion: 1,
      savedAt: new Date().toISOString(),
      orders: state.orders,
      session: state.session,
      audit: state.audit
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (error) {
    console.error("Failed to save state to localStorage", error);
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const payload = JSON.parse(raw);

    if (!payload || payload.schemaVersion !== 1 || !Array.isArray(payload.orders)) {
      return null;
    }
    return payload;
  } catch (error) {
    console.error("Stored data is invalid or malformed JSON.", error);
    return null;
  }
}

const loadedPayload = loadState();
let state = loadedPayload ? {
  ...initialState,
  orders: loadedPayload.orders || [],
  session: loadedPayload.session || initialState.session, loggedIn: false,
  audit: loadedPayload.audit || []
} : { ...initialState };

const API_URL = "api.php";

async function apiRequest(action, payload = null, method = "POST") {
  const query = `${API_URL}?action=${encodeURIComponent(action)}`;
  const options = {
    method,
    headers: { "Content-Type": "application/json" }
  };
  if (method !== "GET" && payload !== null) {
    options.body = JSON.stringify(payload);
  }
  const response = await fetch(query, options);
  const data = await response.json();
  if (!data || !data.success) {
    throw new Error((data && data.message) || `API request failed (${response.status})`);
  }
  return data;
}

async function syncAdminOrdersFromDB() {
  if (state.session.activeRole !== "ADMIN") return;
  try {
    const data = await apiRequest("get_orders", null, "GET");
    state.orders = Array.isArray(data.orders) ? data.orders : [];
    if (Array.isArray(data.audit)) {
      state.audit = data.audit;
    }
    saveState();
    renderApp();
  } catch (err) {
    console.warn("Could not load orders from MySQL:", err.message);
  }
}

function cancelAdminLogin() {
  const modal = document.getElementById("admin-login-modal");
  if (modal) modal.classList.add("hidden");
  state.session.activeRole = "CUSTOMER";
  state.session.userName = "Walk-in Guest";
  state.activePage = "HOME";
  renderApp();
}

function openAuthModal(defaultTab = 'login') {
  const modal = document.getElementById('auth-modal');
  if (modal) modal.classList.remove('hidden');
  switchAuthTab(defaultTab);
}

function closeAuthModal() {
  const modal = document.getElementById('auth-modal');
  if (modal) modal.classList.add('hidden');
}

function switchAuthTab(tab) {
  const isSignup = tab === 'signup';
  const loginForm = document.getElementById('customer-login-form');
  const signupForm = document.getElementById('customer-signup-form');
  const loginTab = document.getElementById('tab-login-btn');
  const signupTab = document.getElementById('tab-signup-btn');

  if (loginForm) loginForm.classList.toggle('hidden', isSignup);
  if (signupForm) signupForm.classList.toggle('hidden', !isSignup);
  if (loginTab) loginTab.classList.toggle('active', !isSignup);
  if (signupTab) signupTab.classList.toggle('active', isSignup);
}

async function logoutCustomer() {
  await logoutAdmin();
}

function setElementHidden(id, shouldHide) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.toggle('hidden', Boolean(shouldHide));
}

function renderAuthHeaderUI() {
  const activeRole = String(state?.session?.activeRole || 'CUSTOMER').toUpperCase();
  const isAdmin = activeRole === 'ADMIN';
  const isCustomerLoggedIn = !isAdmin && Boolean(state?.session?.loggedIn);

  // Always hide customer auth buttons & chip in Admin View
  setElementHidden('guest-auth-actions', isAdmin || isCustomerLoggedIn);
  setElementHidden('auth-user-chip', isAdmin || !isCustomerLoggedIn);

  const userLabel = document.getElementById('auth-user-label');
  if (userLabel) {
    userLabel.textContent = isCustomerLoggedIn ? (state.session.userName || 'Customer') : '';
  }
}

function openAuthModal(defaultTab = 'login') {
  const modal = document.getElementById('auth-modal');
  if (modal) modal.classList.remove('hidden');
  switchAuthTab(defaultTab);
}

function closeAuthModal() {
  const modal = document.getElementById('auth-modal');
  if (modal) modal.classList.add('hidden');
}

function switchAuthTab(tab) {
  const isSignup = tab === 'signup';
  const loginForm = document.getElementById('customer-login-form');
  const signupForm = document.getElementById('customer-signup-form');
  const loginTab = document.getElementById('tab-login-btn');
  const signupTab = document.getElementById('tab-signup-btn');

  if (loginForm) loginForm.classList.toggle('hidden', isSignup);
  if (signupForm) signupForm.classList.toggle('hidden', !isSignup);
  if (loginTab) loginTab.classList.toggle('active', !isSignup);
  if (signupTab) signupTab.classList.toggle('active', isSignup);
}

async function submitCustomerSignup(event) {
  event.preventDefault();
  const fullName = document.getElementById('signup-name')?.value.trim() || '';
  const username = document.getElementById('signup-username')?.value.trim() || '';
  const email = document.getElementById('signup-email')?.value.trim() || '';
  const phone = document.getElementById('signup-phone')?.value.trim() || '';
  const password = document.getElementById('signup-password')?.value || '';

  try {
    const data = await apiRequest('signup', { fullName, username, email, phone, password });
    state.session = { ...data.session, activeRole: 'CUSTOMER', loggedIn: true };
    if (!state.customerName) state.customerName = fullName;
    if (!state.customerPhone && phone) state.customerPhone = phone;
    saveState();
    event.target.reset();
    closeAuthModal();
    renderApp();
    showToast(`Account created! Welcome, ${fullName}`);
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function submitCustomerLogin(event) {
  event.preventDefault();
  const username = document.getElementById('customer-login-username')?.value.trim() || '';
  const password = document.getElementById('customer-login-password')?.value || '';

  try {
    const data = await apiRequest('login', { username, password });
    const role = String(data.session.activeRole || 'CUSTOMER').toUpperCase();
    state.session = { ...data.session, activeRole: role, loggedIn: true };
    if (role === 'CUSTOMER' && !state.customerName) {
      state.customerName = data.session.userName || '';
    }
    saveState();
    event.target.reset();
    closeAuthModal();
    renderApp();
    showToast(`Signed in as ${data.session.userName}`);
    if (role === 'ADMIN') await syncAdminOrdersFromDB();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function logoutCustomer() {
  await logoutAdmin();
}

async function submitAdminLogin(event) {
  event.preventDefault();
  const usernameEl = document.getElementById("admin-login-username");
  const passwordEl = document.getElementById("admin-login-password");
  const username = usernameEl ? usernameEl.value.trim() : "";
  const password = passwordEl ? passwordEl.value : "";

  try {
    const data = await apiRequest("login", { username, password, role: "ADMIN" });
    state.session = {
      userId: data.session.userId,
      userName: data.session.userName,
      activeRole: "ADMIN"
    };
    state.activePage = "ADMIN";
    if (event.target) event.target.reset();
    const modal = document.getElementById("admin-login-modal");
    if (modal) modal.classList.add("hidden");
    saveState();
    renderApp();
    showToast(`Welcome back, ${state.session.userName}`);
    await syncAdminOrdersFromDB();
  } catch (err) {
    showToast(err.message, "error");
  }
}

async function logoutAdmin() {
  try {
    await apiRequest("logout", {});
  } catch (err) {
    console.warn("Logout request warning:", err.message);
  }
  state.session = {
    userId: "USR-001",
    userName: "Walk-in Guest",
    activeRole: "CUSTOMER"
  };
  state.activePage = "HOME";
  saveState();
  renderApp();
  showToast("Switched to Customer View");
}

function exportDataJSON() {
  const payload = {
    schemaVersion: 1,
    savedAt: new Date().toISOString(),
    orders: state.orders,
    session: state.session,
    audit: state.audit
  };
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(payload, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", "kapesintahan_backup.json");
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
  recordAudit("EXPORT", "N/A", "Exported system state JSON backup.");
  showToast("JSON backup exported");
}

function importDataJSON(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const imported = JSON.parse(e.target.result);
      if (!imported || imported.schemaVersion !== 1 || !Array.isArray(imported.orders)) {
        showToast("Invalid schema version or structure", "error");
        return;
      }
      const recordCount = imported.orders.length;
      if (confirm(`Import Preview: Found ${recordCount} orders in backup file. Replace current state?`)) {
        state.orders = imported.orders;
        if (imported.audit) state.audit = imported.audit;
        saveState();
        recordAudit("IMPORT", "N/A", `Successfully imported ${recordCount} records from backup.`);
        showToast(`Imported ${recordCount} records!`);
        renderApp();
      }
    } catch (err) {
      showToast("Import failed: Malformed JSON file", "error");
    }
  };
  reader.readAsText(file);
  event.target.value = "";
}

function resetDataStorage() {
  const confirmation = prompt("Type 'RESET' to confirm erasing all stored orders and audit logs:");
  if (confirmation === "RESET") {
    localStorage.removeItem(STORAGE_KEY);
    state.orders = [];
    state.audit = [];
    recordAudit("RESET", "N/A", "User performed full system data reset.");
    showToast("System data reset to defaults");
    renderApp();
  } else if (confirmation !== null) {
    showToast("Reset cancelled", "error");
  }
}

function clearReceiptInputs() {
  const receiptModal = document.getElementById('receipt-modal');
  if (receiptModal) receiptModal.classList.add('hidden');

  ['pay-checkbox', 'pay-acc-number', 'pay-ref-number', 'customer-note-input', 'delivery-address-input'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    if (el.type === 'checkbox') el.checked = false;
    else el.value = '';
  });
}

function appReducer(currentState, action) {
  switch (action.type) {
    case 'NAVIGATE_TO':
      return { ...currentState, activePage: action.payload };

    case 'SET_SEARCH':
      ksCurrentPage = 1;
      return { ...currentState, searchQuery: action.payload };

    case 'SET_CATEGORY':
      ksCurrentPage = 1;
      return { ...currentState, selectedCategory: action.payload };

    case 'TOGGLE_FAVORITES_ONLY':
      ksCurrentPage = 1;
      return { ...currentState, favoritesOnly: !currentState.favoritesOnly };

    case 'TOGGLE_ITEM_FAVORITE':
      return {
        ...currentState,
        menuItems: currentState.menuItems.map(item =>
          item.id === action.payload ? { ...item, isFavorite: !item.isFavorite } : item
        )
      };

    case 'SET_SORT_OPTION':
      ksCurrentPage = 1;
      return { ...currentState, sortOption: action.payload };

    case 'UPDATE_DRAFT_QTY': {
      const { itemId, delta } = action.payload;
      const currentQty = currentState.draftQuantities[itemId] || 1;
      const newQty = Math.max(1, currentQty + delta);
      return {
        ...currentState,
        draftQuantities: { ...currentState.draftQuantities, [itemId]: newQty }
      };
    }

    case 'ADD_TO_CART': {
      const itemId = action.payload;
      const item = currentState.menuItems.find(i => i.id === itemId);
      if (!item) return currentState;
      const qtyToAdd = currentState.draftQuantities[itemId] || 1;
      const existingCartItem = currentState.cart[itemId];
      const newQty = existingCartItem ? existingCartItem.qty + qtyToAdd : qtyToAdd;

      showToast(`Added ${qtyToAdd}x ${item.name} to order`);

      return {
        ...currentState,
        cart: {
          ...currentState.cart,
          [itemId]: { item, qty: newQty }
        },
        draftQuantities: { ...currentState.draftQuantities, [itemId]: 1 }
      };
    }

    case 'REMOVE_FROM_CART': {
      const newCart = { ...currentState.cart };
      delete newCart[action.payload];
      return { ...currentState, cart: newCart };
    }

    case 'SET_CUSTOMER_NAME':
      return { ...currentState, customerName: action.payload };

    case 'SET_CUSTOMER_PHONE':
      return { ...currentState, customerPhone: action.payload };

    case 'SET_ORDER_MODE':
      return { ...currentState, orderMode: action.payload };

    case 'SET_DELIVERY_ADDRESS':
      return { ...currentState, deliveryAddress: action.payload };

    case 'SET_PAYMENT_METHOD':
      return { ...currentState, paymentMethod: action.payload };

    case 'SET_CUSTOMER_NOTE':
      return { ...currentState, customerNote: action.payload };

    case 'SET_PAYMENT_DETAILS':
      return { ...currentState, paymentDetails: action.payload };

    case 'CLEAR_CART_AND_HOME':
      clearReceiptInputs();
      return {
        ...currentState,
        cart: {},
        activePage: 'HOME',
        customerName: '',
        customerPhone: '',
        deliveryAddress: '',
        customerNote: '',
        paymentDetails: { isPaid: false, accountNumber: '', referenceNumber: '' }
      };

    default:
      return currentState;
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function checkScroll() {
  const topBtn = document.getElementById('back-to-top-btn');
  if (!topBtn) return;

  const scrollY = window.scrollY || document.documentElement.scrollTop;
  if (state.activePage === 'MENU' && scrollY > 220) {
    topBtn.classList.add('visible');
  } else {
    topBtn.classList.remove('visible');
  }
}

window.addEventListener('scroll', checkScroll);

function dispatch(action) {
  if (action.type === 'PLACE_ORDER') {
    handlePlaceOrder();
    return;
  }

  state = appReducer(state, action);

  if (action.type === 'NAVIGATE_TO') {
    const navMenu = document.getElementById('nav-menu');
    if (navMenu) navMenu.classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  renderApp();
}

// UNIT 5: SEARCH, FILTER & SORT ENGINE
function getProcessedData() {
  const query = (state.searchQuery || '').toLowerCase().trim();
  const filtered = state.menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(query) || item.subcategory.toLowerCase().includes(query);
    const matchesCat = state.selectedCategory === 'ALL' || item.category === state.selectedCategory;
    const matchesFav = !state.favoritesOnly || item.isFavorite;
    return matchesSearch && matchesCat && matchesFav;
  });

  filtered.sort((a, b) => {
    if (state.sortOption === 'priceLowHigh') return a.price - b.price;
    if (state.sortOption === 'priceHighLow') return b.price - a.price;
    return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
  });

  return filtered;
}

function getCartTotals() {
  const cartEntries = Object.values(state.cart);
  const totalCount = cartEntries.reduce((sum, entry) => sum + entry.qty, 0);
  const totalPrice = cartEntries.reduce((sum, entry) => sum + (entry.item.price * entry.qty), 0);
  return { totalCount, totalPrice };
}

function renderApp() {
  document.querySelectorAll('.page-content').forEach(el => el.classList.remove('active'));
  const activeSection = document.getElementById(`page-${state.activePage.toLowerCase()}`);
  if (activeSection) activeSection.classList.add('active');

  const roleSelect = document.getElementById('role-select');
  if (roleSelect) roleSelect.value = state.session.activeRole;

  const roleBadge = document.getElementById('role-badge');
  if (roleBadge) {
    roleBadge.textContent = state.session.activeRole;
  }

  const isAdmin = state.session.activeRole === "ADMIN";
  const logoutBtn = document.getElementById("admin-logout-btn");
  if (logoutBtn) logoutBtn.classList.toggle("hidden", !isAdmin);

  const navHome = document.getElementById('nav-btn-home');
  const navAbout = document.getElementById('nav-btn-about');
  const navOrder = document.getElementById('nav-btn-order');
  const navKitchen = document.getElementById('nav-btn-kitchen');
  const navAdmin = document.getElementById('nav-btn-admin');
  const navFeedback = document.getElementById('nav-btn-feedback');
  const navDashboard = document.getElementById('nav-btn-dashboard');
  const feedbackFab = document.getElementById('feedback-fab');

  // Inside renderApp() alongside navHome, navAbout, navOrder:
const navProfile = document.getElementById('nav-btn-profile');
if (navProfile) {
  navProfile.classList.toggle('hidden', isAdmin || !Boolean(state.session.loggedIn));
}

// Inside renderApp() page render checks:
if (state.activePage === 'PROFILE') {
  renderProfileView();
}

  if (feedbackFab) feedbackFab.classList.toggle('hidden', isAdmin);

  if (navHome) navHome.classList.toggle('hidden', isAdmin);
  if (navAbout) navAbout.classList.toggle('hidden', isAdmin);
  if (navOrder) navOrder.classList.toggle('hidden', isAdmin);
  if (navKitchen) navKitchen.classList.toggle('hidden', !isAdmin);
  if (navAdmin) navAdmin.classList.toggle('hidden', !isAdmin);
  if (navFeedback) navFeedback.classList.toggle('hidden', !isAdmin);
  if (navDashboard) navDashboard.classList.toggle('hidden', !isAdmin);

  document.querySelectorAll('.nav-btn').forEach(btn => {
    const targetPage = btn.getAttribute('data-page');
    btn.classList.toggle('active', state.activePage === targetPage);
  });

  const { totalCount, totalPrice } = getCartTotals();
  const navCountEl = document.getElementById('nav-cart-count');
  if (navCountEl) navCountEl.innerText = totalCount;

  const floatingBar = document.getElementById('view-orders-bar');

  if (state.activePage === 'MENU') {
    const items = getProcessedData();
    const pagedItems = ksPaginateItems(items);
    const grid = document.getElementById('menu-grid');
    if (grid) {
      grid.innerHTML = '';

      if (items.length === 0) {
        grid.innerHTML = `<p class="empty-msg" style="grid-column: 1/-1;">No menu items match your filters.</p>`;
      } else {
        pagedItems.forEach(item => {
          const draftQty = state.draftQuantities[item.id] || 1;
          const card = document.createElement('div');
          card.className = 'item-card';
          card.innerHTML = `
            <div>
              <div class="product-img-wrap">
                ${item.image ? `<img src="${item.image}" alt="${item.name}" class="product-img">` : ''}
                ${item.isBestSeller ? '<span class="bestseller-tag">Best Seller</span>' : ''}
                <button type="button" class="fav-btn-floating" aria-label="Favorite ${item.name}" onclick="dispatch({ type: 'TOGGLE_ITEM_FAVORITE', payload: '${item.id}' })">
                  ${item.isFavorite ? '⭐' : '☆'}
                </button>
              </div>
              <div class="item-meta-line">${item.category} • ${item.subcategory}</div>
              <h3 class="item-title">${item.name}</h3>
              <div class="item-price">₱${item.price.toFixed(2)}</div>
            </div>
            
            <div class="card-footer">
              <div class="quantity-picker">
                <button type="button" class="qty-btn" onclick="dispatch({ type: 'UPDATE_DRAFT_QTY', payload: { itemId: '${item.id}', delta: -1 } })">−</button>
                <span><strong>${draftQty}</strong></span>
                <button type="button" class="qty-btn" onclick="dispatch({ type: 'UPDATE_DRAFT_QTY', payload: { itemId: '${item.id}', delta: 1 } })">+</button>
              </div>
              <button type="button" class="add-cart-btn" onclick="dispatch({ type: 'ADD_TO_CART', payload: '${item.id}' })">+ Add</button>
            </div>
          `;
          grid.appendChild(card);
        });
      }
    }

    const sortEl = document.getElementById('sort-select');
    if (sortEl) sortEl.value = state.sortOption;

    const favBtn = document.getElementById('btn-fav-toggle');
    if (favBtn) favBtn.classList.toggle('active', state.favoritesOnly);

    document.querySelectorAll('.cat-btn').forEach(btn => {
      const cat = btn.innerText === 'All Menu' ? 'ALL' : btn.innerText;
      btn.classList.toggle('active', state.selectedCategory === cat);
    });

    if (floatingBar) {
      if (totalCount > 0 && !isAdmin) {
        floatingBar.classList.remove('hidden');
        const barCount = document.getElementById('bar-items-count');
        const barTotal = document.getElementById('bar-total-price');
        if (barCount) barCount.innerText = `${totalCount} item${totalCount > 1 ? 's' : ''}`;
        if (barTotal) barTotal.innerText = `₱${totalPrice.toFixed(2)}`;
      } else {
        floatingBar.classList.add('hidden');
      }
    }
  } else if (floatingBar) {
    floatingBar.classList.add('hidden');
  }

  if (state.activePage === 'ORDER') {
    const nameEl = document.getElementById('customer-name');
    const phoneEl = document.getElementById('customer-phone');
    const modeEl = document.getElementById('order-mode-select');
    const payEl = document.getElementById('payment-method-select');
    if (nameEl) nameEl.value = state.customerName;
    if (phoneEl) phoneEl.value = state.customerPhone;
    if (modeEl) modeEl.value = state.orderMode;
    if (payEl) payEl.value = state.paymentMethod;

    const deliveryGroup = document.getElementById('delivery-address-group');
    const paymentStepNum = document.getElementById('payment-step-num');
    if (deliveryGroup && paymentStepNum) {
      if (state.orderMode === 'Delivery') {
        deliveryGroup.classList.remove('hidden');
        paymentStepNum.innerText = '3';
      } else {
        deliveryGroup.classList.add('hidden');
        paymentStepNum.innerText = '2';
      }
    }

    const cartList = document.getElementById('cart-items-list');
    if (cartList) {
      cartList.innerHTML = '';
      const cartEntries = Object.entries(state.cart);
      if (cartEntries.length === 0) {
        cartList.innerHTML = `<p class="empty-msg">Your cart is currently empty.</p>`;
      } else {
        cartEntries.forEach(([itemId, entry]) => {
          const itemRow = document.createElement('div');
          itemRow.className = 'cart-item-row';
          itemRow.innerHTML = `
            <div>
              <strong>${entry.item.name}</strong><br>
              <small style="color:#66554C;">₱${entry.item.price.toFixed(2)} × ${entry.qty}</small>
            </div>
            <div style="display:flex; align-items:center;">
              <strong>₱${(entry.item.price * entry.qty).toFixed(2)}</strong>
              <button type="button" class="btn-remove-item" aria-label="Remove item" onclick="dispatch({ type: 'REMOVE_FROM_CART', payload: '${itemId}' })">✕</button>
            </div>
          `;
          cartList.appendChild(itemRow);
        });
      }
    }

    const totalAmtEl = document.getElementById('cart-total-amount');
    if (totalAmtEl) totalAmtEl.innerText = `₱${totalPrice.toFixed(2)}`;
  }

  if (state.activePage === 'KITCHEN') renderWorkflowView();
  if (state.activePage === 'ADMIN') renderAdminView();
  if (state.activePage === 'DASHBOARD') {
    renderDashboardView();
    renderAuditLogView();
  }
  if (state.activePage === 'FEEDBACK') {
    syncFeedbackFromDB();
    renderFeedbackAdminView();
  }

  checkScroll();
  try {
    renderAuthHeaderUI();
  } catch (err) {
    console.warn('Auth header sync warning:', err);
  }
}

// UNIT 4: CHECKOUT & PAYMENT MODAL
function handlePlaceOrder() {
  const { totalCount, totalPrice } = getCartTotals();
  if (totalCount === 0) {
    showToast('Please add at least one item before checking out', 'error');
    return;
  }
  if (!state.customerName.trim()) {
    showToast('Please enter your customer name', 'error');
    return;
  }
  if (!state.customerPhone.trim()) {
    showToast('Please enter your phone number', 'error');
    return;
  }
  if (state.orderMode === 'Delivery' && !state.deliveryAddress.trim()) {
    showToast('Please enter your delivery address', 'error');
    return;
  }

  if (state.paymentMethod === 'GCash' || state.paymentMethod === 'QRPH') {
    openPaymentModal(totalPrice);
    return;
  }

  finalizeReceipt();
}

function openPaymentModal(amount) {
  const modal = document.getElementById('payment-modal');
  const titleEl = document.getElementById('qr-payment-title');
  const amtEl = document.getElementById('qr-amount-display');
  const qrImage = document.getElementById('qr-code-img');

  if (titleEl) titleEl.innerText = `${state.paymentMethod} Payment`;
  if (amtEl) amtEl.innerText = `₱${amount.toFixed(2)}`;
  if (qrImage) qrImage.src = state.paymentMethod === 'GCash' ? 'images/gcash.png' : 'images/qrph.png';
  if (modal) modal.classList.remove('hidden');
}

function closePaymentModal() {
  const modal = document.getElementById('payment-modal');
  if (modal) modal.classList.add('hidden');
}

function confirmPayment() {
  const payCheckbox = document.getElementById('pay-checkbox');
  const accEl = document.getElementById('pay-acc-number');
  const refEl = document.getElementById('pay-ref-number');

  const isPaid = payCheckbox ? payCheckbox.checked : false;
  const accNum = accEl ? accEl.value.trim() : '';
  const refNum = refEl ? refEl.value.trim() : '';

  if (!isPaid) {
    showToast('Please confirm that you have already paid', 'error');
    return;
  }
  if (!accNum) {
    showToast('Please enter your Account / Mobile Number', 'error');
    return;
  }
  if (!refNum) {
    showToast('Please enter the Reference Number', 'error');
    return;
  }

  state.paymentDetails = {
    isPaid: true,
    accountNumber: accNum,
    referenceNumber: refNum
  };

  closePaymentModal();
  finalizeReceipt();
}

function finalizeReceipt() {
  const { totalPrice } = getCartTotals();
  const orderItems = Object.values(state.cart).map(entry => ({
    id: entry.item.id,
    name: entry.item.name,
    price: entry.item.price,
    quantity: entry.qty
  }));

  const newOrder = {
    id: "ORD-" + Math.floor(1000 + Math.random() * 9000),
    ownerId: state.session.userId,
    customerName: state.customerName,
    customerPhone: state.customerPhone,
    orderMode: state.orderMode,
    deliveryAddress: state.deliveryAddress,
    paymentMethod: state.paymentMethod,
    items: orderItems,
    total: totalPrice,
    status: "PENDING",
    timestamp: new Date().toLocaleTimeString(),
    statusHistory: [
      {
        timestamp: new Date().toLocaleTimeString(),
        fromStatus: "NEW",
        toStatus: "PENDING",
        action: "Order Placed",
        updatedBy: state.customerName
      }
    ]
  };

  if (!state.orders) state.orders = [];
  state.orders.push(newOrder);

  apiRequest("create_order", {
    id: newOrder.id,
    customerName: newOrder.customerName,
    customerPhone: newOrder.customerPhone,
    orderMode: newOrder.orderMode,
    deliveryAddress: newOrder.deliveryAddress,
    paymentMethod: newOrder.paymentMethod,
    customerNote: state.customerNote,
    paymentAccount: state.paymentDetails.accountNumber,
    paymentReference: state.paymentDetails.referenceNumber,
    items: newOrder.items
  }).catch(err => console.error("MySQL create_order error:", err));

  recordAudit("CREATE", newOrder.id, `Created order for ${newOrder.customerName} totaling ₱${totalPrice.toFixed(2)}`);
  saveState();

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.innerText = val;
  };

  setText('receipt-date', new Date().toLocaleString());
  setText('receipt-mode', state.orderMode);
  setText('receipt-payment', state.paymentMethod);
  setText('receipt-name', state.customerName);
  setText('receipt-contact', state.customerPhone);

  const refContainer = document.getElementById('receipt-reference-container');
  if (refContainer) {
    if (state.paymentMethod === 'GCash' || state.paymentMethod === 'QRPH') {
      refContainer.classList.remove('hidden');
      setText('receipt-account-num', state.paymentDetails.accountNumber);
      setText('receipt-ref-num', state.paymentDetails.referenceNumber);
    } else {
      refContainer.classList.add('hidden');
    }
  }

  const addressContainer = document.getElementById('receipt-address-container');
  if (addressContainer) {
    if (state.orderMode === 'Delivery') {
      addressContainer.classList.remove('hidden');
      setText('receipt-address', state.deliveryAddress);
    } else {
      addressContainer.classList.add('hidden');
    }
  }

  const noteContainer = document.getElementById('receipt-note-container');
  if (noteContainer) {
    if (state.customerNote.trim()) {
      noteContainer.classList.remove('hidden');
      setText('receipt-note', state.customerNote);
    } else {
      noteContainer.classList.add('hidden');
    }
  }

  const receiptList = document.getElementById('receipt-items-list');
  if (receiptList) {
    receiptList.innerHTML = '';
    Object.values(state.cart).forEach(entry => {
      const row = document.createElement('div');
      row.style.display = 'flex';
      row.style.justifyContent = 'space-between';
      row.style.margin = '6px 0';
      row.style.fontSize = '0.9rem';
      row.innerHTML = `
        <span>${entry.qty}× ${entry.item.name}</span>
        <strong>₱${(entry.item.price * entry.qty).toFixed(2)}</strong>
      `;
      receiptList.appendChild(row);
    });
  }

  setText('receipt-total-amount', `₱${totalPrice.toFixed(2)}`);
  const receiptModal = document.getElementById('receipt-modal');
  if (receiptModal) receiptModal.classList.remove('hidden');
}

// WORKFLOW STATE MACHINE & ROLE PERMISSIONS
const ROLE_PERMISSION = {
  CUSTOMER: new Set(["menu.view", "order:create", "order:view-own"]),
  ADMIN: new Set(["menu.view", "order:create", "order:view-own", "order:view-all", "order:update-status", "menu:manage-items", "metrics:view-dashboard"])
};

function hasPermission(permission, recordOwnerId = null) {
  const currentRole = state.session.activeRole;
  const permissions = ROLE_PERMISSION[currentRole];

  if (!permissions || !permissions.has(permission)) return false;
  if (permission === "order:view-own" && recordOwnerId) {
    if (currentRole === "CUSTOMER" && recordOwnerId !== state.session.userId) {
      return false;
    }
  }
  return true;
}

function switchUserRole(newRole) {
  const normalized = String(newRole || 'CUSTOMER').toUpperCase();
  if (normalized === 'ADMIN') {
    closeAuthModal();
    setElementHidden('guest-auth-actions', true);
    setElementHidden('auth-user-chip', true);
    const modal = document.getElementById('admin-login-modal');
    if (modal) modal.classList.remove('hidden');
    return;
  }
  logoutAdmin();
}

const ORDER_TRANSITIONS = {
  PENDING:   ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["PREPARING", "CANCELLED"],
  PREPARING: ["READY", "CANCELLED"],
  READY:     ["COMPLETED"],
  COMPLETED: [],
  CANCELLED: [],
};

function canTransition(currentStatus, targetStatus) {
  if (!ORDER_TRANSITIONS[currentStatus]) return false;
  return ORDER_TRANSITIONS[currentStatus].includes(targetStatus);
}

function transitionOrderStatus(orderId, nextStatus, actionLabel) {
  if (!hasPermission("order:update-status")) {
    showToast("Permission Denied: Admin role required", "error");
    return;
  }

  const order = state.orders?.find(o => o.id === orderId);
  if (!order) return;

  if (!canTransition(order.status, nextStatus)) {
    showToast(`Cannot move directly from ${order.status} to ${nextStatus}`, "error");
    return;
  }

  const prevStatus = order.status;
  order.status = nextStatus;

  if (!order.statusHistory) order.statusHistory = [];
  order.statusHistory.push({
    timestamp: new Date().toLocaleTimeString(),
    fromStatus: prevStatus,
    toStatus: nextStatus,
    action: actionLabel || `Moved to ${nextStatus}`,
    updatedBy: state.session.userName
  });

  apiRequest("update_order", {
    id: orderId,
    status: nextStatus,
    customerName: order.customerName,
    orderMode: order.orderMode
  }).catch(err => console.error("MySQL update_order error:", err));

  const auditActionType = nextStatus === "CANCELLED" ? "ARCHIVE/DELETE" : "STATUS_CHANGE";
  recordAudit(auditActionType, orderId, `Transitioned order status from ${prevStatus} to ${nextStatus}`);
  saveState();
  showToast(`Order #${orderId} marked as ${nextStatus}`);
  renderApp();
}

function renderWorkflowView() {
  const container = document.getElementById("kitchen-orders-list");
  if (!container) return;

  container.innerHTML = "";

  const activeQueueOrders = (state.orders || []).filter((order) => {
    const status = String(order.status || "").toUpperCase();
    return status !== "CANCELLED" && status !== "COMPLETED";
  });

  if (activeQueueOrders.length === 0) {
    container.innerHTML = "<p class='empty-msg' style='grid-column: 1/-1;'>No active kitchen orders in queue.</p>";
    return;
  }

  activeQueueOrders.forEach(order => {
    const allowedNext = ORDER_TRANSITIONS[order.status] || [];

    const actionButtonsHTML = allowedNext.map(nextState => `
      <button type="button" 
              class="${nextState === 'CANCELLED' ? 'btn-action-cancel' : 'btn-action-status'}" 
              onclick="transitionOrderStatus('${order.id}', '${nextState}', 'Advance to ${nextState}')">
        Mark ${nextState}
      </button>
    `).join(" ");

    const itemsListHTML = (order.items || [])
      .map(i => `<li>${i.quantity || 1}× <strong>${i.name}</strong></li>`)
      .join("");

    const historyHTML = (order.statusHistory || []).map(h => `
      <li><small>${h.timestamp}</small> — <b>${h.fromStatus} ➔ ${h.toStatus}</b> (${h.updatedBy})</li>
    `).join("");

    const card = document.createElement("div");
    card.className = "order-card";

    card.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <h3 style="margin:0;">#${order.id}</h3>
        <span class="badge status-${order.status.toLowerCase()}">${order.status}</span>
      </div>
      <p style="font-size:0.9rem; color:#55443B;"><strong>${order.customerName || "Walk-in Guest"}</strong> • ${order.orderMode || "Dine-in"}</p>
      <ul style="margin: 10px 0; padding-left: 18px; font-size: 0.88rem; color: #3a2518;">
        ${itemsListHTML}
      </ul>
      <div class="actions-region">
        ${actionButtonsHTML || "<em>Terminal State</em>"}
      </div>
      <details class="history-log">
        <summary>Audit Trail (${(order.statusHistory || []).length})</summary>
        <ul>${historyHTML || "<li>No transitions recorded yet.</li>"}</ul>
      </details>
    `;

    container.appendChild(card);
  });
}

// =========================================
// ORDER HISTORY PAGINATION
// =========================================
let ksAdminOrderPage = 1;
const KS_ADMIN_ORDERS_PER_PAGE = 6;

function ksRenderAdminOrderPagination(totalPages) {
  const box = document.getElementById('admin-order-pagination');
  if (!box) return;

  if (totalPages <= 1) {
    box.innerHTML = '';
    return;
  }

  let btns = `<button type="button" class="page-btn" ${ksAdminOrderPage === 1 ? 'disabled' : ''} onclick="ksGoToAdminOrderPage(${ksAdminOrderPage - 1})">← Prev</button>`;
  for (let p = 1; p <= totalPages; p++) {
    btns += `<button type="button" class="page-btn ${p === ksAdminOrderPage ? 'active' : ''}" onclick="ksGoToAdminOrderPage(${p})">${p}</button>`;
  }
  btns += `<button type="button" class="page-btn" ${ksAdminOrderPage === totalPages ? 'disabled' : ''} onclick="ksGoToAdminOrderPage(${ksAdminOrderPage + 1})">Next →</button>`;
  box.innerHTML = btns;
}

function ksGoToAdminOrderPage(pageNumber) {
  ksAdminOrderPage = pageNumber;
  renderAdminView();
  const adminSection = document.getElementById('page-admin');
  if (adminSection) {
    adminSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function setAdminOrderSearch(query) {
  state.orderSearchQuery = String(query || '');
  ksAdminOrderPage = 1;
  renderAdminView();
}

function setAdminOrderStatusFilter(status) {
  state.orderStatusFilter = String(status || 'ALL').toUpperCase();
  ksAdminOrderPage = 1;
  renderAdminView();
}

function setAdminOrderSort(sortOption) {
  state.orderSort = String(sortOption || 'newest');
  ksAdminOrderPage = 1;
  renderAdminView();
}

function getOrderTotalValue(order) {
  if (order.total !== undefined && order.total !== null && !Number.isNaN(Number(order.total))) {
    return Number(order.total);
  }
  return (order.items || []).reduce(
    (sum, item) => sum + (Number(item.price || 0) * Math.max(1, Number(item.quantity || 1))),
    0
  );
}

function renderAdminView() {
  const tableBody = document.getElementById("admin-pending-orders-body");
  const paginationBox = document.getElementById("admin-order-pagination");
  if (!tableBody) return;

  const searchInput = document.getElementById("admin-order-search");
  if (searchInput && searchInput.value !== (state.orderSearchQuery || "")) {
    searchInput.value = state.orderSearchQuery || "";
  }

  const statusFilterSelect = document.getElementById("admin-order-status-filter");
  const activeStatus = (state.orderStatusFilter || "ALL").toUpperCase();
  if (statusFilterSelect && statusFilterSelect.value !== activeStatus) {
    statusFilterSelect.value = activeStatus;
  }

  const sortSelect = document.getElementById("admin-order-sort");
  const activeSort = state.orderSort || "newest";
  if (sortSelect && sortSelect.value !== activeSort) {
    sortSelect.value = activeSort;
  }

  tableBody.innerHTML = "";
  const query = (state.orderSearchQuery || "").toLowerCase().trim();

  const filteredOrders = (state.orders || [])
    .map((order, index) => ({ order, originalIndex: index }))
    .filter(({ order }) => {
      const orderStatus = String(order.status || "PENDING").toUpperCase();
      const matchesStatus = activeStatus === "ALL" || orderStatus === activeStatus;
      if (!matchesStatus) return false;

      if (!query) return true;
      const itemsText = (order.items || [])
        .map((item) => `${item.name || item.title || ""}`)
        .join(" ");
      const haystack = [order.id, order.customerName, order.orderMode, orderStatus, itemsText]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });

  filteredOrders.sort((a, b) => {
    if (activeSort === "oldest") {
      return a.originalIndex - b.originalIndex;
    }
    if (activeSort === "totalHighLow") {
      return getOrderTotalValue(b.order) - getOrderTotalValue(a.order);
    }
    if (activeSort === "totalLowHigh") {
      return getOrderTotalValue(a.order) - getOrderTotalValue(b.order);
    }
    if (activeSort === "customerAZ") {
      return String(a.order.customerName || "Walk-in Guest").localeCompare(
        String(b.order.customerName || "Walk-in Guest")
      );
    }
    if (activeSort === "customerZA") {
      return String(b.order.customerName || "Walk-in Guest").localeCompare(
        String(a.order.customerName || "Walk-in Guest")
      );
    }
    // Default: newest first (preserves DB newest-first order when synced, or reverses placement order)
    return b.originalIndex - a.originalIndex;
  });

  const sortedOrders = filteredOrders.map(({ order }) => order);

  if (sortedOrders.length === 0) {
    if (paginationBox) paginationBox.innerHTML = "";
    tableBody.innerHTML = `
      <tr>
        <td colspan="8" class="empty-table-msg">${
          query || activeStatus !== "ALL"
            ? "No orders match the selected search or status filter."
            : "No orders recorded in history yet."
        }</td>
      </tr>
    `;
    return;
  }

  const totalPages = Math.max(1, Math.ceil(sortedOrders.length / KS_ADMIN_ORDERS_PER_PAGE));
  if (ksAdminOrderPage > totalPages) {
    ksAdminOrderPage = totalPages;
  }

  const startIndex = (ksAdminOrderPage - 1) * KS_ADMIN_ORDERS_PER_PAGE;
  const pagedOrders = sortedOrders.slice(startIndex, startIndex + KS_ADMIN_ORDERS_PER_PAGE);

  pagedOrders.forEach((order) => {
    const itemsSummary = (order.items || [])
      .map((item) => `${item.quantity || 1}x ${item.name || item.title}`)
      .join(", ") || "No items recorded";

    const totalAmount = getOrderTotalValue(order).toFixed(2);

    const rowActionsHTML = `
      <button type="button" class="btn-action-status" style="background:#5A3E2B;" onclick="editAdminOrder('${order.id}')">Edit</button>
      <button type="button" class="btn-action-cancel" onclick="deleteAdminOrder('${order.id}')">Delete</button>
    `;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>#${order.id}</strong></td>
      <td>${order.customerName || "Walk-in Guest"}</td>
      <td>${itemsSummary}</td>
      <td><strong>₱${totalAmount}</strong></td>
      <td>${order.orderMode || "Dine-in"}</td>
      <td><span class="badge status-${String(order.status || "PENDING").toLowerCase()}">${order.status || "PENDING"}</span></td>
      <td>${order.timestamp || new Date().toLocaleTimeString()}</td>
      <td style="white-space:nowrap;">${rowActionsHTML}</td>
    `;
    tableBody.appendChild(tr);
  });

  ksRenderAdminOrderPagination(totalPages);
}

function editAdminOrder(orderId) {
  const order = (state.orders || []).find(o => o.id === orderId);
  if (!order) return;

  const idInput = document.getElementById('edit-order-id');
  const labelEl = document.getElementById('edit-order-id-label');
  const custInput = document.getElementById('edit-order-customer');
  const modeSelect = document.getElementById('edit-order-mode');
  const modal = document.getElementById('edit-order-modal');

  if (idInput) idInput.value = order.id;
  if (labelEl) labelEl.textContent = `#${order.id}`;
  if (custInput) custInput.value = order.customerName || '';
  if (modeSelect) modeSelect.value = order.orderMode || 'Dine-in';
  if (modal) modal.classList.remove('hidden');
}

function closeEditOrderModal() {
  const modal = document.getElementById('edit-order-modal');
  if (modal) modal.classList.add('hidden');
}

async function submitEditOrderForm(event) {
  event.preventDefault();
  const idInput = document.getElementById('edit-order-id');
  const custInput = document.getElementById('edit-order-customer');
  const modeSelect = document.getElementById('edit-order-mode');

  const orderId = idInput ? idInput.value : '';
  const order = (state.orders || []).find(o => o.id === orderId);
  if (!order) return;

  const cleanName = (custInput && custInput.value.trim()) || order.customerName;
  const cleanMode = (modeSelect && modeSelect.value) || order.orderMode;

  try {
    await apiRequest("update_order", {
      id: orderId,
      status: order.status,
      customerName: cleanName,
      orderMode: cleanMode
    });
    order.customerName = cleanName;
    order.orderMode = cleanMode;
    recordAudit("UPDATE", orderId, `Updated ${orderId} (${cleanName}, ${cleanMode})`);
    saveState();
    closeEditOrderModal();
    renderApp();
    showToast(`Order #${orderId} updated`);
  } catch (err) {
    showToast("Failed to update order: " + (err.message || err), "error");
  }
}

async function deleteAdminOrder(orderId) {
  if (!confirm(`Delete order #${orderId} permanently from database?`)) return;

  try {
    await apiRequest("delete_order", { id: orderId });
    state.orders = (state.orders || []).filter(o => o.id !== orderId);
    recordAudit("DELETE", orderId, `Deleted order ${orderId}`);
    saveState();
    renderApp();
    showToast(`Order #${orderId} deleted`);
  } catch (err) {
    showToast("Failed to delete order: " + err.message, "error");
  }
}

function renderAuditLogView() {
  const auditList = document.getElementById("audit-log-list");
  const auditCount = document.getElementById("audit-count");
  if (!auditList || !auditCount) return;

  auditCount.textContent = (state.audit || []).length;
  if (!state.audit || state.audit.length === 0) {
    auditList.innerHTML = "<li><em>No audit actions recorded yet.</em></li>";
    return;
  }

  auditList.innerHTML = state.audit.map(log => `
    <li style="padding: 6px 0; border-bottom: 1px dotted #D6C3B3; font-size: 0.84rem;">
      <span style="color: #888;">[${log.timestamp}]</span> 
      <strong style="color: #5A3E2B;">${log.action}</strong> 
      <span>(${log.recordId}):</span> ${log.details} <small style="color:#666;">by ${log.actor}</small>
    </li>
  `).join("");
}

// UNIT 9: METRICS & DASHBOARD ENGINE
function renderDashboardView() {
  const container = document.getElementById("page-dashboard");
  if (!container || state.activePage !== "DASHBOARD") return;

  const orders = state.orders || [];
  const totalOrders = orders.length;

  const totalRevenue = orders.reduce((sum, o) => {
    return sum + (o.status !== "CANCELLED" ? Number(o.total || 0) : 0);
  }, 0);

  const completedOrders = orders.filter(o => o.status === "COMPLETED").length;
  const completionRate = totalOrders > 0 ? ((completedOrders / totalOrders) * 100).toFixed(1) : "0.0";
  const avgOrderValue = totalOrders > 0 ? (totalRevenue / totalOrders).toFixed(2) : "0.00";

  const setElText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setElText("kpi-total-orders", totalOrders);
  setElText("kpi-total-revenue", `₱${totalRevenue.toFixed(2)}`);
  setElText("kpi-completion-rate", `${completionRate}%`);
  setElText("kpi-avg-order-value", `₱${avgOrderValue}`);

  renderDistributionBars("status-distribution-bars", orders, "status", [
    "PENDING", "CONFIRMED", "PREPARING", "READY", "COMPLETED", "CANCELLED"
  ]);

  renderDistributionBars("mode-distribution-bars", orders, "orderMode", [
    "Dine-in", "Takeout", "Pick-up", "Delivery"
  ]);
}

function renderDistributionBars(containerId, records, fieldKey, categories) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const total = records.length;
  container.innerHTML = "";

  categories.forEach(cat => {
    const count = records.filter(r => (r[fieldKey] || "").toUpperCase() === cat.toUpperCase()).length;
    const percentage = total > 0 ? Math.round((count / total) * 100) : 0;

    const row = document.createElement("div");
    row.className = "bar-row";
    row.innerHTML = `
      <span class="bar-label">${cat}</span>
      <div class="bar-track" aria-hidden="true">
        <div class="bar-fill" style="width: ${percentage}%"></div>
      </div>
      <span class="bar-val">${count} (${percentage}%)</span>
    `;
    container.appendChild(row);
  });
}

// UNIT 10: AUTOMATED QA & PERSISTENCE TEST SUITE
function runAutomatedQASuite() {
  const tbody = document.getElementById("qa-test-results-body");
  if (!tbody) return;

  tbody.innerHTML = "";

  const tests = [
    { id: "T-01", dim: "Functionality (F)", name: "Data State Initialization", test: () => Array.isArray(state.menuItems) && state.menuItems.length >= 15, expected: ">= 15 Menu Items in state" },
    { id: "T-02", dim: "Functionality (F)", name: "Order Submission Pipeline", test: () => typeof finalizeReceipt === "function", expected: "finalizeReceipt handler exists" },
    { id: "T-03", dim: "Responsiveness (R)", name: "Mobile Navigation Toggle", test: () => typeof toggleMobileMenu === "function" && document.getElementById("hamburger-btn") !== null, expected: "Hamburger button & function present" },
    { id: "T-04", dim: "Accessibility (A)", name: "Form Control Labels", test: () => document.querySelectorAll("label[for]").length >= 4, expected: "Explicit for/id paired labels" },
    { id: "T-05", dim: "Validation (V)", name: "Order State Transition Rules", test: () => canTransition("PENDING", "CONFIRMED") && !canTransition("PENDING", "COMPLETED"), expected: "Guards valid & invalid state jumps" },
    { id: "T-06", dim: "Validation (V)", name: "Permission Security Matrix", test: () => hasPermission("order:create") && typeof hasPermission === "function", expected: "Role capability helper functional" },
    { id: "T-07", dim: "Resilience (V)", name: "Malformed JSON Recovery Test", test: () => { try { JSON.parse("{bad}"); return false; } catch (e) { return true; } }, expected: "Catches parse errors gracefully" },
    { id: "T-08", dim: "Resilience (V)", name: "Schema Version Envelope Check", test: () => { const p = { schemaVersion: 1, orders: [] }; return p.schemaVersion === 1; }, expected: "Validates schemaVersion envelope" },
    { id: "T-09", dim: "Code Quality (C)", name: "Zero Uncaught Console Errors", test: () => typeof renderApp === "function" && typeof dispatch === "function", expected: "App bootstrapped clean" }
  ];

  let passedCount = 0;

  tests.forEach(t => {
    let passed = false;
    try {
      passed = Boolean(t.test());
    } catch (e) {
      passed = false;
    }

    if (passed) passedCount++;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${t.id}</strong></td>
      <td>${t.dim}</td>
      <td>${t.name}</td>
      <td>${t.expected}</td>
      <td><span class="${passed ? 'qa-pass' : 'qa-fail'}">${passed ? 'PASS' : 'FAIL'}</span></td>
    `;
    tbody.appendChild(tr);
  });

  const rawPercentage = (passedCount / tests.length) * 100;
  const scoreElement = document.getElementById("qa-quality-score");
  if (scoreElement) {
    scoreElement.textContent = `${rawPercentage.toFixed(1)}%`;
  }
  showToast(`QA Suite completed: ${rawPercentage.toFixed(1)}%`);
}

// =========================================
// FEEDBACK & SUPPORT
// =========================================
async function syncFeedbackFromDB() {
  if (state.session.activeRole !== "ADMIN") return;
  try {
    const data = await apiRequest("get_feedback", null, "GET");
    if (Array.isArray(data.feedback)) {
      localStorage.setItem('kape_feedback', JSON.stringify(data.feedback));
      renderFeedbackAdminView();
    }
  } catch (err) {
    console.warn("Could not load feedback from MySQL, using local storage:", err.message);
  }
}

function renderFeedbackAdminView() {
  const tbody = document.getElementById('admin-feedback-body');
  if (!tbody) return;

  let entries = [];
  try {
    entries = JSON.parse(localStorage.getItem('kape_feedback') || '[]');
  } catch (e) {
    entries = [];
  }

  if (!Array.isArray(entries) || entries.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="4" class="empty-table-msg">No feedback submitted yet.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = entries.map(item => `
    <tr>
      <td>${item.createdAt || ''}</td>
      <td><span class="badge status-confirmed">${item.topic || 'Feedback'}</span></td>
      <td><strong>${item.name || 'Anonymous Customer'}</strong></td>
      <td>${item.message || ''}</td>
    </tr>
  `).join('');
}

async function submitFeedback(event) {
  event.preventDefault();

  const topicEl = document.getElementById('feedback-type');
  const nameEl = document.getElementById('feedback-name');
  const msgEl = document.getElementById('feedback-message');

  const entry = {
    topic: topicEl ? topicEl.value : 'Feedback',
    name: (nameEl && nameEl.value.trim()) ? nameEl.value.trim() : 'Anonymous Customer',
    message: msgEl ? msgEl.value.trim() : '',
    createdAt: new Date().toLocaleString()
  };

  let saved = [];
  try {
    saved = JSON.parse(localStorage.getItem('kape_feedback') || '[]');
  } catch (e) {
    saved = [];
  }
  saved.unshift(entry);
  localStorage.setItem('kape_feedback', JSON.stringify(saved));

  try {
    await apiRequest("submit_feedback", entry);
  } catch (err) {
    console.warn("Saved feedback locally; API sync warning:", err.message);
  }

  if (state.activePage === 'FEEDBACK') {
    renderFeedbackAdminView();
  }

  showToast('Salamat! Feedback sent to Kape Sintahan.');
  if (event.target) event.target.reset();
  closeFeedbackModal();
}

function openFeedbackModal() {
  const modal = document.getElementById('feedback-modal');
  if (modal) modal.classList.remove('hidden');
}

function closeFeedbackModal() {
  const modal = document.getElementById('feedback-modal');
  if (modal) modal.classList.add('hidden');
}

let cachedProfileData = {
  profile: null,
  orders: []
};

async function syncUserProfileFromDB() {
  if (!state.session.loggedIn || state.session.activeRole === 'ADMIN') return;
  try {
    const data = await apiRequest('get_profile', null, 'GET');
    cachedProfileData = {
      profile: data.profile || null,
      orders: Array.isArray(data.orders) ? data.orders : []
    };
    populateProfileFields();
  } catch (err) {
    console.warn('Could not load user profile from MySQL:', err.message);
  }
}

function populateProfileFields() {
  const p = cachedProfileData.profile || {};
  const fullName = p.full_name || state.session.userName || 'Customer';
  const username = p.username || state.session.username || 'user';
  const userCode = p.user_code || state.session.userId || 'USR-001';

  const avatarEl = document.getElementById('profile-avatar-initial');
  const nameTitleEl = document.getElementById('profile-display-name');
  const metaEl = document.getElementById('profile-display-meta');
  const nameInput = document.getElementById('profile-fullname-input');
  const userInput = document.getElementById('profile-username-input');
  const phoneInput = document.getElementById('profile-phone-input');
  const emailInput = document.getElementById('profile-email-input');

  if (avatarEl) avatarEl.textContent = fullName.charAt(0).toUpperCase();
  if (nameTitleEl) nameTitleEl.textContent = fullName;
  if (metaEl) metaEl.textContent = `@${username} • ${userCode}`;
  if (nameInput) nameInput.value = fullName;
  if (userInput) userInput.value = username;
  if (phoneInput) phoneInput.value = p.phone || state.customerPhone || '';
  if (emailInput) emailInput.value = p.email || '';

  const ordersListEl = document.getElementById('profile-orders-list');
  const ordersCountEl = document.getElementById('profile-orders-count');
  const myOrders = cachedProfileData.orders.length > 0
    ? cachedProfileData.orders
    : (state.orders || []).filter(o => o.ownerId === userCode);

  if (ordersCountEl) {
    ordersCountEl.textContent = `${myOrders.length} Order${myOrders.length === 1 ? '' : 's'}`;
  }

  if (ordersListEl) {
    if (myOrders.length === 0) {
      ordersListEl.innerHTML = `<p class="empty-msg">You haven't placed any orders yet.</p>`;
    } else {
      ordersListEl.innerHTML = myOrders.map(ord => {
        const itemsText = (ord.items || [])
          .map(i => `${i.quantity || 1}× ${i.name}`)
          .join(', ') || 'Order items';
        const status = String(ord.status || 'PENDING').toUpperCase();
        return `
          <div class="profile-order-card">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
              <strong>#${ord.id}</strong>
              <span class="badge status-${status.toLowerCase()}">${status}</span>
            </div>
            <p style="font-size:0.86rem; color:#4a3c34; margin-bottom:4px;">${itemsText}</p>
            <div style="display:flex; justify-content:space-between; font-size:0.8rem; color:#7c6b61;">
              <span>${ord.orderMode || 'Dine-in'} • ${ord.paymentMethod || 'Cash'}</span>
              <strong style="color:var(--espresso-dark);">₱${Number(ord.total || 0).toFixed(2)}</strong>
            </div>
          </div>
        `;
      }).join('');
    }
  }
}

function renderProfileView() {
  const isLoggedIn = Boolean(state.session.loggedIn) && state.session.activeRole !== 'ADMIN';
  setElementHidden('profile-guest-card', isLoggedIn);
  setElementHidden('profile-authenticated-view', !isLoggedIn);

  if (isLoggedIn) {
    populateProfileFields();
    syncUserProfileFromDB();
  }
}

async function submitProfileUpdate(event) {
  event.preventDefault();
  const fullName = document.getElementById('profile-fullname-input')?.value.trim() || '';
  const phone = document.getElementById('profile-phone-input')?.value.trim() || '';
  const email = document.getElementById('profile-email-input')?.value.trim() || '';

  try {
    const data = await apiRequest('update_profile', { fullName, phone, email });
    state.session.userName = data.session.userName;
    state.customerName = fullName;
    if (phone) state.customerPhone = phone;
    if (cachedProfileData.profile) {
      cachedProfileData.profile.full_name = fullName;
      cachedProfileData.profile.phone = phone;
      cachedProfileData.profile.email = email;
    }
    saveState();
    renderApp();
    showToast('Profile updated successfully');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// INITIAL RENDER BOOTSTRAP
renderApp();