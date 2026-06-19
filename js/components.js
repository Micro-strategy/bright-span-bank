// ============================================
// BRIGHT SPAN BANK — Reusable UI Components
// ============================================

const BSBComponents = window.BSBComponents || {};

// Feather icon helper
BSBComponents.icon = (name, size = 20) => {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><use href="#icon-${name}"/></svg>`;
};

// Stat card
BSBComponents.statCard = ({ label, value, icon, iconClass, change, changeDir }) => {
  const changeHtml = change ? `<div class="stat-change ${changeDir || 'up'}">${changeDir === 'up' ? '↑' : '↓'} ${change}</div>` : '';
  return `
    <div class="stat-card animate-fade-in-up">
      <div class="stat-icon ${iconClass || 'blue'}">${BSBComponents.icon(icon)}</div>
      <div class="stat-label">${label}</div>
      <div class="stat-value">${value}</div>
      ${changeHtml}
    </div>`;
};

// Data table
BSBComponents.dataTable = ({ columns, rows, id }) => {
  const thead = columns.map(c => `<th>${c.label}</th>`).join('');
  const tbody = rows.map(row => {
    const cells = columns.map(c => {
      const val = typeof c.render === 'function' ? c.render(row) : (row[c.key] || '');
      return `<td class="${c.class || ''}">${val}</td>`;
    }).join('');
    return `<tr>${cells}</tr>`;
  }).join('');
  return `
    <div class="data-table-wrapper">
      <table class="data-table" id="${id || ''}">
        <thead><tr>${thead}</tr></thead>
        <tbody>${tbody}</tbody>
      </table>
    </div>`;
};

// Badge
BSBComponents.badge = (text, className) => {
  return `<span class="badge ${className}">${text}</span>`;
};

// Card
BSBComponents.card = ({ title, headerRight, body, footer, accent, id }) => {
  const accentClass = accent ? `card-accent ${accent}` : '';
  const headerR = headerRight || '';
  const footerHtml = footer ? `<div class="card-footer">${footer}</div>` : '';
  return `
    <div class="card ${accentClass}" ${id ? `id="${id}"` : ''}>
      <div class="card-header">
        <h3>${title}</h3>
        <div>${headerR}</div>
      </div>
      <div class="card-body">${body}</div>
      ${footerHtml}
    </div>`;
};

// Modal
BSBComponents.modal = ({ id, title, body, footer, size }) => {
  const sizeClass = size === 'lg' ? 'modal-lg' : size === 'xl' ? 'modal-xl' : '';
  const footerHtml = footer ? `<div class="modal-footer">${footer}</div>` : '';
  return `
    <div class="modal-backdrop" id="${id}">
      <div class="modal ${sizeClass}" onclick="event.stopPropagation()">
        <div class="modal-header">
          <h3>${title}</h3>
          <button class="modal-close" onclick="BSBComponents.closeModal('${id}')">${BSBComponents.icon('x', 18)}</button>
        </div>
        <div class="modal-body">${body}</div>
        ${footerHtml}
      </div>
    </div>`;
};

BSBComponents.openModal = (id) => {
  const el = document.getElementById(id);
  if (el) { el.classList.add('active'); el.onclick = (e) => { if (e.target === el) BSBComponents.closeModal(id); }; }
};

BSBComponents.closeModal = (id) => {
  const el = document.getElementById(id);
  if (el) el.classList.remove('active');
};

// Toast
BSBComponents.toast = (title, message, type = 'info') => {
  const iconMap = { success: 'check-circle', error: 'x-circle', warning: 'alert-triangle', info: 'info' };
  const container = document.getElementById('toast-container');
  if (!container) return;
  const id = 'toast-' + Date.now();
  const html = `
    <div class="toast" id="${id}">
      <div class="toast-icon ${type}">${BSBComponents.icon(iconMap[type] || 'info')}</div>
      <div class="toast-message"><strong>${title}</strong><span>${message}</span></div>
      <button class="toast-close" onclick="BSBComponents.removeToast('${id}')">${BSBComponents.icon('x', 14)}</button>
    </div>`;
  container.insertAdjacentHTML('beforeend', html);
  setTimeout(() => BSBComponents.removeToast(id), 5000);
};

BSBComponents.removeToast = (id) => {
  const el = document.getElementById(id);
  if (el) { el.classList.add('removing'); setTimeout(() => el.remove(), 300); }
};

// Tabs
BSBComponents.tabs = (tabsConfig, activeTab, containerId) => {
  const tabBtns = tabsConfig.map(t =>
    `<button class="tab-btn ${t.id === activeTab ? 'active' : ''}" onclick="BSBComponents.switchTab('${containerId}', '${t.id}')">${t.label}</button>`
  ).join('');
  return `<div class="tabs" id="${containerId}-tabs">${tabBtns}</div>`;
};

BSBComponents.switchTab = (containerId, tabId) => {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  container.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  const btn = container.querySelector(`.tab-btn[onclick*="'${tabId}'"]`);
  const content = document.getElementById(`${containerId}-${tabId}`);
  if (btn) btn.classList.add('active');
  if (content) content.classList.add('active');
};

// Filter tabs (pill style)
BSBComponents.filterTabs = (filters, activeFilter, callback) => {
  return filters.map(f =>
    `<button class="filter-tab ${f.id === activeFilter ? 'active' : ''}" onclick="${callback}('${f.id}')">${f.label}${f.count !== undefined ? ` (${f.count})` : ''}</button>`
  ).join('');
};

// Bank card display
BSBComponents.bankCard = (card) => {
  return `
    <div class="bank-card ${card.gradient}" data-card-id="${card.id}">
      <div class="card-top">
        <div>
          <div class="card-type">${card.type} Card</div>
          <div class="card-chip"></div>
        </div>
        <div style="text-align:right">
          <div style="font-size:10px;opacity:0.7;text-transform:uppercase">Balance</div>
          <div style="font-size:1rem;font-weight:700">${BSB.formatCurrency(card.balance)}</div>
        </div>
      </div>
      <div class="card-number">${card.number}</div>
      <div class="card-bottom">
        <div>
          <div class="card-holder-label">Card Holder</div>
          <div class="card-holder-name">${card.holder}</div>
        </div>
        <div style="text-align:center">
          <div class="card-expiry-label">Expires</div>
          <div class="card-expiry">${card.expiry}</div>
        </div>
        <div class="card-network">${card.network}</div>
      </div>
    </div>`;
};

// Quick action
BSBComponents.quickAction = ({ icon, label, color, onclick }) => {
  return `
    <div class="quick-action" onclick="${onclick || ''}">
      <div class="qa-icon" style="background:${color || 'var(--color-primary-light)'};color:${color ? 'white' : 'var(--color-primary)'}">
        ${BSBComponents.icon(icon)}
      </div>
      <div class="qa-label">${label}</div>
    </div>`;
};

// Recipient card
BSBComponents.recipientCard = (ben, selected) => {
  return `
    <div class="recipient-card ${selected ? 'selected' : ''}" onclick="BSBComponents.selectRecipient('${ben.id}')">
      <div class="recipient-avatar" style="background:${ben.color}">${ben.avatar}</div>
      <div class="recipient-name">${ben.name.split(' ')[0]}</div>
    </div>`;
};

BSBComponents.selectRecipient = (benId) => {
  document.querySelectorAll('.recipient-card').forEach(c => c.classList.remove('selected'));
  const el = document.querySelector(`[onclick*="${benId}"]`);
  if (el) el.classList.add('selected');
};

// Chat message
BSBComponents.chatMessage = (msg) => {
  const dir = msg.sender === 'user' ? 'sent' : 'received';
  return `
    <div class="chat-message ${dir}">
      <div class="msg-avatar">${msg.avatar}</div>
      <div>
        <div class="msg-bubble">${msg.message}</div>
        <div class="msg-time">${msg.time}</div>
      </div>
    </div>`;
};

// Page header
BSBComponents.pageHeader = ({ title, subtitle, breadcrumb, actions }) => {
  const bc = breadcrumb ? `<div class="page-breadcrumb">${breadcrumb.map((b, i) => i < breadcrumb.length - 1 ? `<a href="${b.href || '#'}">${b.label}</a> /` : `<span>${b.label}</span>`).join(' ')}</div>` : '';
  const actHtml = actions || '';
  return `
    <div class="page-header">
      ${bc}
      <div class="flex items-center justify-between">
        <div>
          <h1>${title}</h1>
          ${subtitle ? `<p class="page-subtitle">${subtitle}</p>` : ''}
        </div>
        <div class="flex gap-3">${actHtml}</div>
      </div>
    </div>`;
};

// Transaction row
BSBComponents.transactionRow = (tx) => {
  const amountClass = tx.amount > 0 ? 'text-success' : 'text-danger';
  const sign = tx.amount > 0 ? '+' : '';
  return `
    <tr>
      <td>
        <div class="flex items-center gap-3">
          <div class="stat-icon ${tx.amount > 0 ? 'green' : 'red'}" style="width:36px;height:36px">
            ${BSBComponents.icon(BSB.getTransactionIcon(tx.type), 16)}
          </div>
          <div>
            <div class="cell-bold">${tx.description}</div>
            <div class="cell-muted text-xs">${tx.method}</div>
          </div>
        </div>
      </td>
      <td class="${amountClass} font-semibold">${sign}${BSB.formatCurrency(tx.amount)}</td>
      <td>${BSBComponents.badge(tx.type, 'badge-neutral')}</td>
      <td>${BSBComponents.badge(tx.status, BSB.getStatusBadge(tx.status))}</td>
      <td class="cell-muted">${tx.reference}</td>
      <td class="cell-muted">${BSB.formatDateTime(tx.date)}</td>
      <td>
        <button class="btn btn-ghost btn-sm" onclick="BSBComponents.toast('Details', 'Transaction ${tx.id}', 'info')">
          ${BSBComponents.icon('eye', 16)}
        </button>
      </td>
    </tr>`;
};

// Empty state
BSBComponents.emptyState = (icon, title, message, action) => {
  const actionHtml = action ? `<button class="btn btn-primary" onclick="${action.onclick || ''}">${action.label}</button>` : '';
  return `
    <div class="empty-state">
      ${BSBComponents.icon(icon, 64)}
      <h3>${title}</h3>
      <p>${message}</p>
      ${actionHtml}
    </div>`;
};

// Pagination
BSBComponents.pagination = (current, total) => {
  let html = `<button class="page-btn" ${current === 1 ? 'disabled' : ''}>${BSBComponents.icon('chevron-left', 16)}</button>`;
  for (let i = 1; i <= total; i++) {
    html += `<button class="page-btn ${i === current ? 'active' : ''}">${i}</button>`;
  }
  html += `<button class="page-btn" ${current === total ? 'disabled' : ''}>${BSBComponents.icon('chevron-right', 16)}</button>`;
  return `<div class="pagination">${html}</div>`;
};

// Progress bar
BSBComponents.progressBar = (percent, type) => {
  return `<div class="progress-bar ${type || ''}"><div class="progress-fill" style="width:${percent}%"></div></div>`;
};

// Toolbar
BSBComponents.toolbar = ({ left, right }) => {
  return `
    <div class="toolbar">
      <div class="toolbar-left">${left || ''}</div>
      <div class="toolbar-right">${right || ''}</div>
    </div>`;
};

// Settings item with toggle
BSBComponents.settingsItem = ({ title, desc, checked, id }) => {
  return `
    <div class="settings-item">
      <div class="settings-info">
        <div class="settings-title">${title}</div>
        <div class="settings-desc">${desc}</div>
      </div>
      <label class="toggle-switch">
        <input type="checkbox" ${checked ? 'checked' : ''} id="${id || ''}">
        <span class="toggle-slider"></span>
      </label>
    </div>`;
};

// Upload zone
BSBComponents.uploadZone = (label, hint) => {
  return `
    <div class="upload-zone" onclick="this.querySelector('input')?.click()">
      ${BSBComponents.icon('upload-cloud', 40)}
      <h4>${label || 'Click to upload or drag & drop'}</h4>
      <p>${hint || 'PDF, JPG, PNG (max 10MB)'}</p>
      <input type="file" style="display:none">
    </div>`;
};

// KYC Level card
BSBComponents.kycLevel = ({ title, desc, icon, iconClass, status, btnLabel, btnAction }) => {
  const statusBadge = status ? BSBComponents.badge(status, BSB.getStatusBadge(status)) : '';
  const btn = btnLabel ? `<button class="btn btn-sm ${status === 'verified' ? 'btn-success' : 'btn-primary'}" onclick="${btnAction || ''}">${btnLabel}</button>` : '';
  return `
    <div class="kyc-level">
      <div class="level-icon ${iconClass || 'blue'}" style="background:var(--color-primary-light)">${BSBComponents.icon(icon || 'shield', 24)}</div>
      <div class="level-info">
        <div class="level-title">${title}</div>
        <div class="level-desc">${desc}</div>
      </div>
      ${statusBadge}
      ${btn}
    </div>`;
};

// Loan card
BSBComponents.loanCard = (loan) => {
  return `
    <div class="loan-card">
      <div class="loan-icon" style="background:var(--color-primary-light);color:var(--color-primary)">
        ${BSBComponents.icon(loan.icon)}
      </div>
      <h4>${loan.name}</h4>
      <p>${loan.desc}</p>
      <div class="loan-rate">${loan.rate}</div>
      <div class="loan-rate-label">Starting APR</div>
      <div class="text-xs text-muted mb-4">Up to ${BSB.formatCurrency(loan.maxAmount)} · ${loan.term}</div>
      <button class="btn btn-primary btn-sm w-full" onclick="BSBComponents.toast('Application', 'Loan application form opened', 'info')">Apply Now</button>
    </div>`;
};

// Timeline item
BSBComponents.timelineItem = ({ title, desc, time, color }) => {
  return `
    <div class="timeline-item">
      <div class="timeline-dot ${color || 'blue'}"></div>
      <div class="timeline-content">
        <div class="timeline-title">${title}</div>
        <div class="timeline-desc">${desc}</div>
        <div class="timeline-time">${time}</div>
      </div>
    </div>`;
};

window.BSBComponents = BSBComponents;
