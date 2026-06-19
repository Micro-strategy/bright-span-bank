// ============================================
// BRIGHT SPAN BANK — App Router & Initialization
// ============================================

const BSBApp = window.BSBApp || {};

BSBApp.state = {
  role: 'customer',
  currentRoute: 'dashboard',
  theme: localStorage.getItem('bsb-theme') || 'dark',
  sidebarOpen: false,
};

// ====== NAVIGATION CONFIG ======
BSBApp.customerNav = [
  { section: 'Main', items: [
    { id: 'dashboard', label: 'Dashboard', icon: 'home' },
    { id: 'transactions', label: 'Transactions', icon: 'activity' },
    { id: 'cards', label: 'Cards', icon: 'credit-card' },
  ]},
  { section: 'Transfers', items: [
    { id: 'local-transfer', label: 'Local Transfer', icon: 'send' },
    { id: 'intl-transfer', label: 'International', icon: 'globe' },
  ]},
  { section: 'Finance', items: [
    { id: 'deposit-withdraw', label: 'Deposit & Withdraw', icon: 'dollar-sign' },
    { id: 'currency-swap', label: 'Currency Swap', icon: 'repeat' },
    { id: 'loans', label: 'Loans', icon: 'briefcase' },
    { id: 'tax-refund', label: 'Tax Refund', icon: 'file-text' },
    { id: 'grants', label: 'Grants', icon: 'award' },
  ]},
  { section: 'Account', items: [
    { id: 'kyc', label: 'KYC Verification', icon: 'shield' },
    { id: 'settings', label: 'Settings', icon: 'settings' },
    { id: 'help-center', label: 'Help Center', icon: 'help-circle' },
    { id: 'live-chat', label: 'Live Chat', icon: 'message-circle', badge: '2' },
  ]},
];

BSBApp.adminNav = [
  { section: 'Overview', items: [
    { id: 'admin-dashboard', label: 'Dashboard', icon: 'home' },
  ]},
  { section: 'Management', items: [
    { id: 'admin-users', label: 'User Management', icon: 'users' },
    { id: 'admin-accounts', label: 'Accounts', icon: 'layers' },
    { id: 'admin-transactions', label: 'Transactions', icon: 'activity' },
    { id: 'admin-cards', label: 'Cards', icon: 'credit-card' },
    { id: 'admin-loans', label: 'Loans', icon: 'briefcase' },
    { id: 'admin-grants', label: 'Grants', icon: 'award' },
    { id: 'admin-tax-refunds', label: 'Tax Refunds', icon: 'file-text' },
  ]},
  { section: 'Operations', items: [
    { id: 'admin-deposits', label: 'Deposits & Withdrawals', icon: 'dollar-sign' },
    { id: 'admin-currency', label: 'Currency Config', icon: 'repeat' },
    { id: 'admin-support', label: 'Live Support', icon: 'message-circle', badge: '5' },
    { id: 'admin-cms', label: 'CMS & Content', icon: 'edit' },
  ]},
  { section: 'System', items: [
    { id: 'admin-security', label: 'Security Center', icon: 'shield' },
    { id: 'admin-notifications', label: 'Notifications', icon: 'bell' },
    { id: 'admin-reports', label: 'Reports & Analytics', icon: 'bar-chart-2' },
    { id: 'admin-system-settings', label: 'System Settings', icon: 'settings' },
  ]},
];

// ====== ROUTE MAP ======
BSBApp.routes = {
  // Customer routes
  'dashboard': () => (typeof BSBPages !== 'undefined' && BSBPages.renderDashboard) ? BSBPages.renderDashboard() : '<div class="empty-state"><h3>Loading...</h3></div>',
  'transactions': () => BSBPages.renderTransactions ? BSBPages.renderTransactions() : '',
  'cards': () => BSBPages.renderCards ? BSBPages.renderCards() : '',
  'local-transfer': () => BSBPages.renderLocalTransfer ? BSBPages.renderLocalTransfer() : '',
  'intl-transfer': () => BSBPages.renderInternationalTransfer ? BSBPages.renderInternationalTransfer() : '',
  'deposit-withdraw': () => BSBPages.renderDepositWithdraw ? BSBPages.renderDepositWithdraw() : '',
  'currency-swap': () => BSBPages.renderCurrencySwap ? BSBPages.renderCurrencySwap() : '',
  'loans': () => BSBPages.renderLoans ? BSBPages.renderLoans() : '',
  'tax-refund': () => BSBPages.renderTaxRefund ? BSBPages.renderTaxRefund() : '',
  'grants': () => BSBPages.renderGrants ? BSBPages.renderGrants() : '',
  'kyc': () => BSBPages.renderKYC ? BSBPages.renderKYC() : '',
  'settings': () => BSBPages.renderSettings ? BSBPages.renderSettings() : '',
  'help-center': () => BSBPages.renderHelpCenter ? BSBPages.renderHelpCenter() : '',
  'live-chat': () => BSBPages.renderLiveChat ? BSBPages.renderLiveChat() : '',
  // Admin routes
  'admin-dashboard': () => (typeof BSBAdmin !== 'undefined' && BSBAdmin.renderDashboard) ? BSBAdmin.renderDashboard() : '',
  'admin-users': () => BSBAdmin.renderUsers ? BSBAdmin.renderUsers() : '',
  'admin-accounts': () => BSBAdmin.renderAccounts ? BSBAdmin.renderAccounts() : '',
  'admin-transactions': () => BSBAdmin.renderTransactions ? BSBAdmin.renderTransactions() : '',
  'admin-cards': () => BSBAdmin.renderCards ? BSBAdmin.renderCards() : '',
  'admin-loans': () => BSBAdmin.renderLoans ? BSBAdmin.renderLoans() : '',
  'admin-grants': () => BSBAdmin.renderGrants ? BSBAdmin.renderGrants() : '',
  'admin-tax-refunds': () => BSBAdmin.renderTaxRefunds ? BSBAdmin.renderTaxRefunds() : '',
  'admin-deposits': () => BSBAdmin.renderDeposits ? BSBAdmin.renderDeposits() : '',
  'admin-currency': () => BSBAdmin.renderCurrency ? BSBAdmin.renderCurrency() : '',
  'admin-support': () => BSBAdmin.renderSupport ? BSBAdmin.renderSupport() : '',
  'admin-cms': () => BSBAdmin.renderCMS ? BSBAdmin.renderCMS() : '',
  'admin-security': () => BSBAdmin.renderSecurity ? BSBAdmin.renderSecurity() : '',
  'admin-notifications': () => BSBAdmin.renderNotifications ? BSBAdmin.renderNotifications() : '',
  'admin-reports': () => BSBAdmin.renderReports ? BSBAdmin.renderReports() : '',
  'admin-system-settings': () => BSBAdmin.renderSystemSettings ? BSBAdmin.renderSystemSettings() : '',
};

// ====== NAVIGATION ======
BSBApp.navigate = (route) => {
  BSBApp.state.currentRoute = route;
  window.location.hash = '/' + route;
  BSBApp.renderPage();
  BSBApp.updateActiveNav();
  // Close sidebar on mobile
  if (window.innerWidth <= 1024) {
    BSBApp.closeSidebar();
  }
  // Scroll to top
  document.getElementById('page-content').scrollTop = 0;
};

BSBApp.renderPage = () => {
  const content = document.getElementById('page-content');
  const route = BSBApp.state.currentRoute;
  const renderer = BSBApp.routes[route];
  if (renderer) {
    content.innerHTML = renderer();
  } else {
    content.innerHTML = `
      <div class="empty-state" style="margin-top:100px">
        ${BSBComponents.icon('alert-triangle', 64)}
        <h3>Page Not Found</h3>
        <p>The page you're looking for doesn't exist.</p>
        <button class="btn btn-primary" onclick="BSBApp.navigate('dashboard')">Go to Dashboard</button>
      </div>`;
  }
};

BSBApp.updateActiveNav = () => {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.route === BSBApp.state.currentRoute);
  });
};

// ====== SIDEBAR ======
BSBApp.renderSidebar = () => {
  const nav = document.getElementById('sidebar-nav');
  const navConfig = BSBApp.state.role === 'admin' ? BSBApp.adminNav : BSBApp.customerNav;

  let html = '';
  navConfig.forEach(section => {
    html += `<div class="nav-section">`;
    html += `<div class="nav-section-title">${section.section}</div>`;
    section.items.forEach(item => {
      const isActive = item.id === BSBApp.state.currentRoute ? 'active' : '';
      const badge = item.badge ? `<span class="nav-badge">${item.badge}</span>` : '';
      html += `
        <div class="nav-item ${isActive}" data-route="${item.id}" onclick="BSBApp.navigate('${item.id}')">
          ${BSBComponents.icon(item.icon)}
          <span>${item.label}</span>
          ${badge}
        </div>`;
    });
    html += `</div>`;
  });

  // Logout button
  html += `
    <div class="nav-section" style="margin-top: auto; padding-top: var(--space-4); border-top: 1px solid var(--border-secondary);">
      <div class="nav-item" onclick="BSBApp.logout()" style="color: var(--color-danger)">
        ${BSBComponents.icon('log-out')}
        <span>Sign Out</span>
      </div>
    </div>`;

  nav.innerHTML = html;
};

BSBApp.toggleSidebar = () => {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  BSBApp.state.sidebarOpen = !BSBApp.state.sidebarOpen;
  sidebar.classList.toggle('open', BSBApp.state.sidebarOpen);
  overlay.classList.toggle('active', BSBApp.state.sidebarOpen);
};

BSBApp.closeSidebar = () => {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  BSBApp.state.sidebarOpen = false;
  sidebar.classList.remove('open');
  overlay.classList.remove('active');
};

// ====== THEME ======
BSBApp.toggleTheme = () => {
  BSBApp.state.theme = BSBApp.state.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', BSBApp.state.theme);
  localStorage.setItem('bsb-theme', BSBApp.state.theme);
  BSBApp.updateThemeIcon();
};

BSBApp.updateThemeIcon = () => {
  const ref = document.getElementById('theme-icon-ref');
  if (ref) {
    ref.setAttribute('href', BSBApp.state.theme === 'dark' ? '#icon-moon' : '#icon-sun');
  }
};

// ====== LOGIN/LOGOUT ======
BSBApp.handleLogin = (event) => {
  event.preventDefault();

  // Get selected role
  const activeRole = document.querySelector('.role-option.active');
  BSBApp.state.role = activeRole ? (activeRole.querySelector('.role-title').textContent.toLowerCase() === 'admin' ? 'admin' : 'customer') : 'customer';

  // Update user display
  const isAdmin = BSBApp.state.role === 'admin';
  const name = isAdmin ? 'Admin Panel' : BSB.currentUser.firstName + ' ' + BSB.currentUser.lastName;
  const roleLabel = isAdmin ? 'Super Administrator' : 'Premium Account';
  const avatar = isAdmin ? 'AD' : BSB.currentUser.avatar;

  document.getElementById('sidebar-user-name').textContent = name;
  document.getElementById('sidebar-user-role').textContent = roleLabel;
  document.getElementById('sidebar-user-avatar').textContent = avatar;
  document.getElementById('topbar-avatar').textContent = avatar;
  document.getElementById('topbar-name').textContent = isAdmin ? 'Admin' : BSB.currentUser.firstName;

  // Show app
  document.getElementById('login-screen').style.display = 'none';
  document.getElementById('app-shell').classList.add('active');

  // Set default route
  BSBApp.state.currentRoute = isAdmin ? 'admin-dashboard' : 'dashboard';

  // Render
  BSBApp.renderSidebar();
  BSBApp.renderPage();

  // Welcome toast
  setTimeout(() => {
    BSBComponents.toast('Welcome back!', isAdmin ? 'Admin control panel loaded' : `Good to see you, ${BSB.currentUser.firstName}`, 'success');
  }, 500);
};

BSBApp.selectRole = (role, el) => {
  document.querySelectorAll('.role-option').forEach(o => o.classList.remove('active'));
  el.classList.add('active');
};

BSBApp.logout = () => {
  document.getElementById('login-screen').style.display = '';
  document.getElementById('app-shell').classList.remove('active');
  BSBApp.state.currentRoute = 'dashboard';
  BSBApp.state.role = 'customer';
  window.location.hash = '';
};

// ====== HASH ROUTING ======
BSBApp.handleHashChange = () => {
  const hash = window.location.hash.replace('#/', '').replace('#', '');
  if (hash && BSBApp.routes[hash]) {
    BSBApp.state.currentRoute = hash;
    BSBApp.renderPage();
    BSBApp.updateActiveNav();
  }
};

// ====== INITIALIZATION ======
BSBApp.init = () => {
  // Apply theme
  document.documentElement.setAttribute('data-theme', BSBApp.state.theme);
  BSBApp.updateThemeIcon();

  // Hash change listener
  window.addEventListener('hashchange', BSBApp.handleHashChange);

  // Chart.js defaults
  if (typeof Chart !== 'undefined') {
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.plugins.legend.labels.usePointStyle = true;
    Chart.defaults.plugins.legend.labels.pointStyleWidth = 10;
    Chart.defaults.plugins.legend.labels.boxHeight = 8;
    Chart.defaults.elements.line.tension = 0.4;
    Chart.defaults.elements.line.borderWidth = 2;
    Chart.defaults.elements.point.radius = 3;
    Chart.defaults.elements.point.hoverRadius = 6;
    Chart.defaults.scales.linear = Chart.defaults.scales.linear || {};
  }

  console.log('🏦 Bright Span Bank initialized');
};

// Boot
document.addEventListener('DOMContentLoaded', BSBApp.init);

window.BSBApp = BSBApp;
