// ============================================
// BRIGHT SPAN BANK — Customer Pages Module
// ============================================

const BSBPages = window.BSBPages || {};

// ====== STATE & HELPERS ======
BSBPages.state = {
  activeCardId: BSB.cards[0].id,
  selectedRecipientId: BSB.beneficiaries[0].id,
  currencyWallets: {
    USD: BSB.currentUser.balance,
    EUR: 5000.00,
    GBP: 2500.00
  }
};

// ====== 1. DASHBOARD PAGE ======
BSBPages.renderDashboard = () => {
  const user = BSB.currentUser;
  
  // Calculate stats
  const totalBalance = user.balance;
  
  // Quick Actions markup
  const quickActionsHtml = [
    { icon: 'send', label: 'Transfer Money', color: 'rgba(59, 130, 246, 0.15)', onclick: "BSBApp.navigate('local-transfer')" },
    { icon: 'file-text', label: 'Pay Bills', color: 'rgba(139, 92, 246, 0.15)', onclick: "BSBApp.navigate('local-transfer')" },
    { icon: 'dollar-sign', label: 'Request Money', color: 'rgba(6, 214, 160, 0.15)', onclick: "BSBComponents.openModal('request-money-modal')" },
    { icon: 'info', label: 'Bank Details', color: 'rgba(245, 158, 11, 0.15)', onclick: "BSBComponents.openModal('bank-details-modal')" }
  ].map(qa => BSBComponents.quickAction(qa)).join('');

  // Beneficiaries slider markup
  const beneficiariesHtml = BSB.beneficiaries.map(ben => {
    return `
      <div class="recipient-card" onclick="BSBPages.openQuickTransfer('${ben.id}')">
        <div class="recipient-avatar" style="background:${ben.color}">${ben.avatar}</div>
        <div class="recipient-name">${ben.name.split(' ')[0]}</div>
      </div>`;
  }).join('');

  // Recent Transactions markup (latest 5)
  const latestTxns = BSB.transactions.slice(0, 5);
  const txnsRows = latestTxns.map(tx => BSBComponents.transactionRow(tx)).join('');

  // Delayed execution to draw chart
  setTimeout(() => {
    const ctx = document.getElementById('dashboard-chart');
    if (ctx) {
      new Chart(ctx, {
        type: 'line',
        data: {
          labels: BSB.monthlyData.labels,
          datasets: [
            {
              label: 'Deposits',
              data: BSB.monthlyData.income,
              borderColor: '#10b981',
              backgroundColor: 'rgba(16, 185, 129, 0.05)',
              fill: true,
              tension: 0.4
            },
            {
              label: 'Expenses',
              data: BSB.monthlyData.expenses,
              borderColor: '#ef4444',
              backgroundColor: 'rgba(239, 68, 68, 0.05)',
              fill: true,
              tension: 0.4
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'top' }
          },
          scales: {
            y: { grid: { color: 'rgba(148, 163, 184, 0.1)' } },
            x: { grid: { display: false } }
          }
        }
      });
    }
  }, 50);

  // Render components
  return `
    ${BSBComponents.pageHeader({
      title: `Welcome back, ${user.firstName}`,
      subtitle: `Here's your account overview for today.`,
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'Dashboard' }]
    })}

    <!-- Stat Cards -->
    <div class="stats-grid">
      ${BSBComponents.statCard({
        label: 'Available Balance / Limit',
        value: BSB.formatCurrency(user.availableBalance) + ` / ` + BSB.formatCurrency(user.accountLimit),
        icon: 'credit-card',
        iconClass: 'blue'
      })}
      ${BSBComponents.statCard({
        label: 'This Month Deposits',
        value: BSB.formatCurrency(BSB.monthlyDeposits),
        icon: 'trending-up',
        iconClass: 'green',
        change: '12.4%',
        changeDir: 'up'
      })}
      ${BSBComponents.statCard({
        label: 'This Month Expenses',
        value: BSB.formatCurrency(BSB.monthlyExpenses),
        icon: 'trending-down',
        iconClass: 'red',
        change: '4.2%',
        changeDir: 'down'
      })}
      ${BSBComponents.statCard({
        label: 'Total Transaction Volume',
        value: BSB.formatCurrency(BSB.totalTransactionVolume),
        icon: 'activity',
        iconClass: 'gold'
      })}
    </div>

    <!-- Main Grid -->
    <div class="grid grid-cols-3 gap-6 mt-6">
      <!-- Left Column: Chart & Stats (Col-span 2) -->
      <div class="col-span-2 flex flex-col gap-6">
        <!-- Income vs Expenses Chart Card -->
        <div class="card">
          <div class="card-header">
            <h3>Income vs Expenses</h3>
            <span class="text-xs text-muted">Last 12 Months Analytics</span>
          </div>
          <div class="card-body">
            <div style="position:relative; height:320px;">
              <canvas id="dashboard-chart"></canvas>
            </div>
          </div>
        </div>

        <!-- Recent Transactions -->
        <div class="card">
          <div class="card-header justify-between flex items-center">
            <h3>Recent Transactions</h3>
            <button class="btn btn-ghost btn-sm" onclick="BSBApp.navigate('transactions')">View All</button>
          </div>
          <div class="card-body p-0">
            <div class="data-table-wrapper">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Description</th>
                    <th>Amount</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Reference</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${txnsRows}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Quick Actions, Recipients, Assistance -->
      <div class="flex flex-col gap-6">
        <!-- Quick Actions Card -->
        <div class="card">
          <div class="card-header"><h3>Quick Actions</h3></div>
          <div class="card-body">
            <div class="quick-actions-grid">${quickActionsHtml}</div>
          </div>
        </div>

        <!-- Quick Transfer Card -->
        <div class="card">
          <div class="card-header"><h3>Quick Transfer</h3></div>
          <div class="card-body">
            <div class="recipients-slider-wrapper">
              <div class="recipients-slider">${beneficiariesHtml}</div>
            </div>
          </div>
        </div>

        <!-- Live Assistance Card -->
        <div class="card card-accent blue">
          <div class="card-body flex items-center gap-4">
            <div class="stat-icon blue" style="width:48px;height:48px;border-radius:12px">
              ${BSBComponents.icon('message-circle', 24)}
            </div>
            <div>
              <h4 class="font-bold mb-1">Need Assistance?</h4>
              <p class="text-xs text-muted mb-2">Our AI banking advisor is available 24/7 to resolve any issue.</p>
              <button class="btn btn-primary btn-xs" onclick="BSBApp.navigate('live-chat')">Start Live Chat</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal 1: Bank Details -->
    ${BSBComponents.modal({
      id: 'bank-details-modal',
      title: 'Your Bank Details',
      body: `
        <div class="flex flex-col gap-4">
          <div class="flex justify-between border-b pb-2 border-secondary">
            <span class="text-muted text-sm">Account Holder</span>
            <strong class="text-sm">${user.firstName} ${user.lastName}</strong>
          </div>
          <div class="flex justify-between border-b pb-2 border-secondary">
            <span class="text-muted text-sm">Account Number</span>
            <strong class="text-sm flex items-center gap-2">
              ${user.accountNumber}
              <button class="btn btn-ghost btn-xs p-1" onclick="navigator.clipboard.writeText('${user.accountNumber}'); BSBComponents.toast('Copied', 'Account number copied to clipboard', 'success');">
                ${BSBComponents.icon('copy', 14)}
              </button>
            </strong>
          </div>
          <div class="flex justify-between border-b pb-2 border-secondary">
            <span class="text-muted text-sm">Account Type</span>
            <strong class="text-sm">${user.accountType}</strong>
          </div>
          <div class="flex justify-between border-b pb-2 border-secondary">
            <span class="text-muted text-sm">Bank Code (IBAN)</span>
            <strong class="text-sm">US84 BSBP 1093 5621 0028 47</strong>
          </div>
          <div class="flex justify-between">
            <span class="text-muted text-sm">BIC / SWIFT Code</span>
            <strong class="text-sm">BSBPUS33XXX</strong>
          </div>
        </div>
      `,
      footer: `<button class="btn btn-secondary" onclick="BSBComponents.closeModal('bank-details-modal')">Close</button>`
    })}

    <!-- Modal 2: Request Money -->
    ${BSBComponents.modal({
      id: 'request-money-modal',
      title: 'Request Money',
      body: `
        <form id="request-money-form" onsubmit="event.preventDefault(); BSBComponents.closeModal('request-money-modal'); BSBComponents.toast('Success', 'Payment request link generated!', 'success');">
          <div class="form-group">
            <label>Request From (Name/Email)</label>
            <input type="text" class="w-full" required placeholder="john.doe@email.com">
          </div>
          <div class="form-group mt-3">
            <label>Amount (USD)</label>
            <input type="number" step="0.01" class="w-full" required placeholder="0.00">
          </div>
          <div class="form-group mt-3">
            <label>Note (Optional)</label>
            <textarea class="w-full" rows="3" placeholder="Split diner bills, rent etc..."></textarea>
          </div>
          <button type="submit" class="btn btn-primary w-full mt-4">Generate Secure Request Link</button>
        </form>
      `
    })}

    <!-- Modal 3: Quick Transfer Form -->
    ${BSBComponents.modal({
      id: 'quick-transfer-modal',
      title: 'Quick Transfer',
      body: `
        <div id="quick-transfer-modal-content"></div>
      `
    })}
  `;
};

BSBPages.openQuickTransfer = (benId) => {
  const ben = BSB.beneficiaries.find(b => b.id === benId);
  if (!ben) return;

  const content = document.getElementById('quick-transfer-modal-content');
  if (content) {
    content.innerHTML = `
      <form onsubmit="BSBPages.handleQuickTransferSubmit(event, '${ben.id}')">
        <div class="flex items-center gap-3 mb-4 bg-secondary p-3 rounded-lg border border-secondary">
          <div class="recipient-avatar" style="background:${ben.color};width:40px;height:40px;border-radius:10px;display:flex;align-items:center;justify-content:center;color:white;font-weight:bold">${ben.avatar}</div>
          <div>
            <div class="font-bold text-sm">${ben.name}</div>
            <div class="text-xs text-muted">${ben.bank} · Account ${ben.accountNumber}</div>
          </div>
        </div>
        <div class="form-group">
          <label>Transfer Amount (USD)</label>
          <div class="input-wrapper">
            <span style="position:absolute;left:12px;color:var(--text-secondary)">$</span>
            <input type="number" step="0.01" min="1" max="${BSB.currentUser.availableBalance}" class="w-full pl-8" required id="quick-transfer-amount" placeholder="0.00">
          </div>
          <p class="text-xs text-muted mt-1">Available: ${BSB.formatCurrency(BSB.currentUser.availableBalance)}</p>
        </div>
        <button type="submit" class="btn btn-primary w-full mt-4">Confirm and Send Instantly</button>
      </form>
    `;
    BSBComponents.openModal('quick-transfer-modal');
  }
};

BSBPages.handleQuickTransferSubmit = (event, benId) => {
  event.preventDefault();
  const ben = BSB.beneficiaries.find(b => b.id === benId);
  const amount = parseFloat(document.getElementById('quick-transfer-amount').value);

  if (amount > BSB.currentUser.availableBalance) {
    BSBComponents.toast('Insufficient Funds', 'You do not have enough available balance.', 'error');
    return;
  }

  // Process transaction
  BSB.currentUser.balance -= amount;
  BSB.currentUser.availableBalance -= amount;

  const newTx = {
    id: 'TXN-' + Math.floor(10000 + Math.random() * 90000),
    type: 'transfer',
    method: 'Local Transfer',
    amount: -amount,
    currency: 'USD',
    status: 'completed',
    description: `Transfer to ${ben.name}`,
    reference: 'REF-QT-' + Math.floor(10000 + Math.random() * 90000),
    date: new Date().toISOString().slice(0, 19),
    recipient: ben.name
  };

  BSB.transactions.unshift(newTx);
  BSB.totalTransactionVolume += amount;
  BSB.monthlyExpenses += amount;

  BSBComponents.closeModal('quick-transfer-modal');
  BSBComponents.toast('Transfer Successful', `$${amount.toFixed(2)} sent to ${ben.name}`, 'success');

  // Re-render
  BSBApp.renderPage();
};

// ====== 2. TRANSACTIONS PAGE ======
BSBPages.renderTransactions = () => {
  // Local state for search & filters
  setTimeout(() => {
    BSBPages.filterTransactions();
  }, 50);

  return `
    ${BSBComponents.pageHeader({
      title: 'Account Statement',
      subtitle: 'View, filter, and export all your transaction records.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'Transactions' }],
      actions: `
        <button class="btn btn-secondary flex items-center gap-2" onclick="BSBPages.exportTransactions()">
          ${BSBComponents.icon('download', 16)} Export CSV
        </button>
      `
    })}

    <!-- Filter Toolbar -->
    <div class="card mb-6">
      <div class="card-body flex flex-col md:flex-row gap-4 justify-between items-center">
        <!-- Search -->
        <div class="input-wrapper w-full md:w-80">
          <svg style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--text-secondary)" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><use href="#icon-search"/></svg>
          <input type="text" id="tx-search" class="w-full pl-10" placeholder="Search description, reference..." oninput="BSBPages.filterTransactions()">
        </div>
        <!-- Dropdowns -->
        <div class="flex gap-3 w-full md:w-auto justify-end">
          <div class="flex flex-col gap-1">
            <select id="tx-type-filter" class="form-select select-field" onchange="BSBPages.filterTransactions()">
              <option value="all">All Types</option>
              <option value="deposit">Deposits</option>
              <option value="withdrawal">Withdrawals</option>
              <option value="transfer">Transfers</option>
            </select>
          </div>
          <div class="flex flex-col gap-1">
            <select id="tx-status-filter" class="form-select select-field" onchange="BSBPages.filterTransactions()">
              <option value="all">All Statuses</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <!-- Transactions Card -->
    <div class="card">
      <div class="card-body p-0">
        <div class="data-table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>Description</th>
                <th>Amount</th>
                <th>Category</th>
                <th>Status</th>
                <th>Reference</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="transactions-table-body">
              <!-- Rendered dynamically -->
            </tbody>
          </table>
        </div>
        <div class="card-footer flex justify-between items-center pb-4 pt-4 border-t border-secondary" id="transactions-pagination">
          <!-- Rendered dynamically -->
        </div>
      </div>
    </div>
  `;
};

BSBPages.filterTransactions = () => {
  const query = document.getElementById('tx-search')?.value.toLowerCase() || '';
  const typeFilter = document.getElementById('tx-type-filter')?.value || 'all';
  const statusFilter = document.getElementById('tx-status-filter')?.value || 'all';

  const filtered = BSB.transactions.filter(tx => {
    const matchesSearch = tx.description.toLowerCase().includes(query) || tx.reference.toLowerCase().includes(query);
    const matchesType = typeFilter === 'all' || tx.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || tx.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const tbody = document.getElementById('transactions-table-body');
  const pagination = document.getElementById('transactions-pagination');
  if (!tbody) return;

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7">${BSBComponents.emptyState('activity', 'No transactions found', 'Try adjusting your filters or search keywords.')}</td></tr>`;
    if (pagination) pagination.innerHTML = '';
    return;
  }

  // Render first page (10 items max)
  tbody.innerHTML = filtered.slice(0, 10).map(tx => BSBComponents.transactionRow(tx)).join('');

  if (pagination) {
    const totalPages = Math.ceil(filtered.length / 10);
    pagination.innerHTML = `
      <span class="text-xs text-muted">Showing 1-${Math.min(filtered.length, 10)} of ${filtered.length} transactions</span>
      ${BSBComponents.pagination(1, totalPages)}
    `;
  }
};

BSBPages.exportTransactions = () => {
  BSBComponents.toast('Export Statement', 'Transaction records exported as CSV successfully', 'success');
};

// ====== 3. CARDS PAGE ======
BSBPages.renderCards = () => {
  setTimeout(() => {
    BSBPages.renderActiveCardDetails();
  }, 50);

  const cardListHtml = BSB.cards.map(card => {
    const activeClass = card.id === BSBPages.state.activeCardId ? 'border-primary' : '';
    return `
      <div class="card-item-container ${activeClass}" style="cursor:pointer; border-radius:16px; border: 2px solid transparent; transition: all 0.2s" onclick="BSBPages.selectCard('${card.id}')">
        ${BSBComponents.bankCard(card)}
      </div>
    `;
  }).join('');

  return `
    ${BSBComponents.pageHeader({
      title: 'Cards Management',
      subtitle: 'Manage physical and virtual cards, block/unblock, and track card spending.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'Cards' }],
      actions: `
        <button class="btn btn-primary flex items-center gap-2" onclick="BSBComponents.openModal('new-card-modal')">
          ${BSBComponents.icon('plus', 16)} Request New Card
        </button>
      `
    })}

    <!-- Cards Slider -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
      ${cardListHtml}
    </div>

    <!-- Active Card Details & Controls -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Card Settings (Col-span 2) -->
      <div class="col-span-2 card">
        <div class="card-header justify-between flex items-center">
          <h3>Card Settings & Controls</h3>
          <span class="badge badge-info" id="detail-card-id">CRD-001</span>
        </div>
        <div class="card-body">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 class="font-bold border-b pb-2 mb-4 border-secondary text-sm">Security Controls</h4>
              <div class="flex flex-col gap-4">
                ${BSBComponents.settingsItem({ title: 'Freeze Card', desc: 'Temporarily lock all card operations', id: 'control-freeze' })}
                ${BSBComponents.settingsItem({ title: 'Online Payments', desc: 'Allow online transactions and e-commerce', checked: true, id: 'control-online' })}
                ${BSBComponents.settingsItem({ title: 'International Transactions', desc: 'Allow use outside the United States', checked: true, id: 'control-intl' })}
                ${BSBComponents.settingsItem({ title: 'ATM Withdrawals', desc: 'Allow cash withdrawals at ATM terminals', checked: true, id: 'control-atm' })}
              </div>
            </div>
            <div>
              <h4 class="font-bold border-b pb-2 mb-4 border-secondary text-sm">Card Billing Information</h4>
              <div class="flex flex-col gap-3">
                <div class="flex justify-between pb-2 border-b border-secondary">
                  <span class="text-xs text-muted">Card Holder</span>
                  <strong class="text-xs" id="detail-holder">ALEXANDER MITCHELL</strong>
                </div>
                <div class="flex justify-between pb-2 border-b border-secondary">
                  <span class="text-xs text-muted">Expiration Date</span>
                  <strong class="text-xs" id="detail-expiry">09/28</strong>
                </div>
                <div class="flex justify-between pb-2 border-b border-secondary">
                  <span class="text-xs text-muted">CVV Code</span>
                  <strong class="text-xs flex items-center gap-1">
                    <span id="detail-cvv">***</span>
                    <button class="btn btn-ghost btn-xs p-1" onclick="BSBPages.revealCVV()">
                      ${BSBComponents.icon('eye', 12)}
                    </button>
                  </strong>
                </div>
                <div class="flex justify-between pb-2 border-b border-secondary">
                  <span class="text-xs text-muted">Spending Limit</span>
                  <strong class="text-xs" id="detail-limit">$50,000.00</strong>
                </div>
                <div class="flex justify-between pb-2">
                  <span class="text-xs text-muted">Card Status</span>
                  <span id="detail-status-badge"></span>
                </div>
              </div>
              <div class="flex gap-3 mt-6">
                <button class="btn btn-secondary flex-1 btn-sm" onclick="BSBPages.changePin()">Change PIN</button>
                <button class="btn btn-danger flex-1 btn-sm" onclick="BSBPages.reportLost()">Report Lost/Stolen</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Card Analytics -->
      <div class="card">
        <div class="card-header"><h3>Card Analytics</h3></div>
        <div class="card-body">
          <div style="position:relative; height:180px;" class="mb-4">
            <canvas id="card-spending-chart"></canvas>
          </div>
          <div class="flex justify-between text-xs text-muted">
            <span>This Month Spending</span>
            <strong class="text-primary font-bold text-sm" id="detail-spending-this-month">$0.00</strong>
          </div>
          <div class="flex justify-between text-xs text-muted mt-2">
            <span>Last Month Spending</span>
            <strong id="detail-spending-last-month">$0.00</strong>
          </div>
        </div>
      </div>
    </div>

    <!-- Request New Card Modal -->
    ${BSBComponents.modal({
      id: 'new-card-modal',
      title: 'Request a New Card',
      body: `
        <form onsubmit="BSBPages.handleRequestCardSubmit(event)">
          <div class="form-group">
            <label>Card Type</label>
            <select class="w-full" id="new-card-type" required>
              <option value="virtual">Virtual Card (Instant Setup)</option>
              <option value="physical">Physical Card (Delivered in 5 days)</option>
            </select>
          </div>
          <div class="form-group mt-3">
            <label>Card Network</label>
            <select class="w-full" id="new-card-network" required>
              <option value="VISA">Visa</option>
              <option value="MASTERCARD">Mastercard</option>
              <option value="AMEX">American Express</option>
            </select>
          </div>
          <div class="form-group mt-3">
            <label>Link to Account / Wallet</label>
            <select class="w-full">
              <option value="USD">Savings Account (USD) - *5621</option>
            </select>
          </div>
          <button type="submit" class="btn btn-primary w-full mt-4">Generate Secure Card</button>
        </form>
      `
    })}
  `;
};

BSBPages.selectCard = (cardId) => {
  BSBPages.state.activeCardId = cardId;
  BSBApp.renderPage();
};

BSBPages.renderActiveCardDetails = () => {
  const card = BSB.cards.find(c => c.id === BSBPages.state.activeCardId) || BSB.cards[0];
  
  document.getElementById('detail-card-id').textContent = card.id;
  document.getElementById('detail-holder').textContent = card.holder;
  document.getElementById('detail-expiry').textContent = card.expiry;
  document.getElementById('detail-limit').textContent = BSB.formatCurrency(card.limit);
  
  const statusBadge = document.getElementById('detail-status-badge');
  if (statusBadge) {
    statusBadge.className = '';
    statusBadge.insertAdjacentHTML('afterbegin', BSBComponents.badge(card.status, BSB.getStatusBadge(card.status)));
  }

  document.getElementById('detail-spending-this-month').textContent = BSB.formatCurrency(card.spending.thisMonth);
  document.getElementById('detail-spending-last-month').textContent = BSB.formatCurrency(card.spending.lastMonth);

  // Setup Freeze input state
  const freezeInput = document.getElementById('control-freeze');
  if (freezeInput) {
    freezeInput.checked = (card.status === 'frozen');
    freezeInput.onchange = (e) => {
      card.status = e.target.checked ? 'frozen' : 'active';
      BSBComponents.toast('Card Status Updated', `Card is now ${card.status}`, e.target.checked ? 'warning' : 'success');
      BSBApp.renderPage();
    };
  }

  // Draw spending chart
  const ctx = document.getElementById('card-spending-chart');
  if (ctx) {
    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['This Month', 'Last Month'],
        datasets: [{
          data: [card.spending.thisMonth, card.spending.lastMonth],
          backgroundColor: ['#3b82f6', '#8b5cf6'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        }
      }
    });
  }
};

BSBPages.revealCVV = () => {
  const card = BSB.cards.find(c => c.id === BSBPages.state.activeCardId);
  if (card) {
    const cvvEl = document.getElementById('detail-cvv');
    if (cvvEl) {
      cvvEl.textContent = cvvEl.textContent === '***' ? Math.floor(100 + Math.random() * 900).toString() : '***';
    }
  }
};

BSBPages.changePin = () => {
  BSBComponents.toast('Security Notice', 'PIN code change wizard requested. Code sent to phone via SMS.', 'info');
};

BSBPages.reportLost = () => {
  BSBComponents.toast('Emergency Block', 'Card blocked instantly. A customer representative will contact you.', 'danger');
};

BSBPages.handleRequestCardSubmit = (event) => {
  event.preventDefault();
  const type = document.getElementById('new-card-type').value;
  const network = document.getElementById('new-card-network').value;
  const colors = ['gradient-1', 'gradient-2', 'gradient-3', 'gradient-4'];
  const randColor = colors[Math.floor(Math.random() * colors.length)];
  const cardNo = (network === 'AMEX' ? '37' : network === 'MASTERCARD' ? '53' : '45') + Math.floor(10 + Math.random() * 90) + ' •••• •••• ' + Math.floor(1000 + Math.random() * 9000);

  const newCard = {
    id: 'CRD-00' + (BSB.cards.length + 1),
    type: type,
    network: network,
    number: cardNo,
    holder: 'ALEXANDER MITCHELL',
    expiry: '12/31',
    cvv: '***',
    balance: 0,
    limit: type === 'virtual' ? 10000.00 : 30000.00,
    status: 'active',
    gradient: randColor,
    spending: { thisMonth: 0, lastMonth: 0 }
  };

  BSB.cards.push(newCard);
  BSBPages.state.activeCardId = newCard.id;
  BSBComponents.closeModal('new-card-modal');
  BSBComponents.toast('Card Setup Successful', `New virtual ${network} card activated!`, 'success');
  BSBApp.renderPage();
};

// ====== 4. LOCAL TRANSFER ======
BSBPages.renderLocalTransfer = () => {
  setTimeout(() => {
    // Fill in values if quick selected
    BSBPages.selectBeneficiaryForm(BSBPages.state.selectedRecipientId);
  }, 50);

  const beneficiariesHtml = BSB.beneficiaries.map(ben => {
    const selectedClass = ben.id === BSBPages.state.selectedRecipientId ? 'selected' : '';
    return `
      <div class="recipient-card ${selectedClass}" onclick="BSBPages.selectBeneficiaryForm('${ben.id}')" data-ben-id="${ben.id}">
        <div class="recipient-avatar" style="background:${ben.color}">${ben.avatar}</div>
        <div class="recipient-name">${ben.name.split(' ')[0]}</div>
      </div>`;
  }).join('');

  const banksOptions = BSB.banks.map(b => `<option value="${b}">${b}</option>`).join('');
  const methodsOptions = BSB.paymentMethods.map(m => `<option value="${m.id}">${m.name}</option>`).join('');

  return `
    ${BSBComponents.pageHeader({
      title: 'Local Fund Transfer',
      subtitle: 'Transfer funds securely to saved beneficiaries or any other local bank account.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'Local Transfer' }]
    })}

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Transfer Form (Col-span 2) -->
      <div class="col-span-2 card">
        <div class="card-header"><h3>Secure Transfer Details</h3></div>
        <div class="card-body">
          <form onsubmit="BSBPages.handleLocalTransferFormSubmit(event)">
            
            <div class="form-group mb-4">
              <label>Select Saved Beneficiary</label>
              <div class="recipients-slider-wrapper">
                <div class="recipients-slider" style="justify-content:flex-start">${beneficiariesHtml}</div>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="form-group">
                <label>Recipient Name</label>
                <input type="text" id="trf-recipient-name" class="w-full" required placeholder="Full name">
              </div>
              <div class="form-group">
                <label>Recipient Bank</label>
                <select id="trf-recipient-bank" class="w-full" required>
                  <option value="">Choose bank...</option>
                  ${banksOptions}
                </select>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
              <div class="form-group">
                <label>Account Number / IBAN</label>
                <input type="text" id="trf-recipient-account" class="w-full" required placeholder="Enter bank account number">
              </div>
              <div class="form-group">
                <label>Payment Method</label>
                <select id="trf-recipient-method" class="w-full" required>
                  ${methodsOptions}
                </select>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
              <div class="form-group">
                <label>Transfer Amount (USD)</label>
                <div class="input-wrapper">
                  <span style="position:absolute;left:12px;color:var(--text-secondary)">$</span>
                  <input type="number" step="0.01" min="1" max="${BSB.currentUser.availableBalance}" id="trf-recipient-amount" class="w-full pl-8" required placeholder="0.00">
                </div>
                <p class="text-xs text-muted mt-1">Available: ${BSB.formatCurrency(BSB.currentUser.availableBalance)}</p>
              </div>
              <div class="form-group">
                <label>Transfer Reference / Note</label>
                <input type="text" id="trf-recipient-desc" class="w-full" required placeholder="Rent, utility, bill, etc.">
              </div>
            </div>

            <button type="submit" class="btn btn-primary w-full mt-6 flex items-center justify-center gap-2">
              ${BSBComponents.icon('send', 18)} Initiate Secure Transfer
            </button>
          </form>
        </div>
      </div>

      <!-- Quick Details Card -->
      <div class="flex flex-col gap-6">
        <div class="card">
          <div class="card-header"><h3>Limit Information</h3></div>
          <div class="card-body">
            <div class="flex justify-between text-xs text-muted">
              <span>Daily Transfer Limit</span>
              <strong>$50,000.00</strong>
            </div>
            <div class="flex justify-between text-xs text-muted mt-2">
              <span>Used Today</span>
              <strong>$4,700.00</strong>
            </div>
            <div class="flex justify-between text-xs text-muted mt-2 mb-3">
              <span>Remaining limit</span>
              <strong>$45,300.00</strong>
            </div>
            ${BSBComponents.progressBar(9.4, 'blue')}
          </div>
        </div>

        <div class="card card-accent gold">
          <div class="card-body">
            <h4 class="font-bold mb-2">Need Instant Transfer?</h4>
            <p class="text-xs text-muted mb-3">Zelle and Wire transfers are executed instantly. Standard local transfers may take up to 24 hours.</p>
          </div>
        </div>
      </div>
    </div>
  `;
};

BSBPages.selectBeneficiaryForm = (benId) => {
  BSBPages.state.selectedRecipientId = benId;
  const ben = BSB.beneficiaries.find(b => b.id === benId);
  if (!ben) return;

  // Highlight selected card
  document.querySelectorAll('.recipient-card').forEach(c => {
    c.classList.toggle('selected', c.dataset.benId === benId);
  });

  const nameInput = document.getElementById('trf-recipient-name');
  const bankInput = document.getElementById('trf-recipient-bank');
  const accountInput = document.getElementById('trf-recipient-account');

  if (nameInput) nameInput.value = ben.name;
  if (bankInput) bankInput.value = ben.bank;
  if (accountInput) accountInput.value = ben.accountNumber;
};

BSBPages.handleLocalTransferFormSubmit = (event) => {
  event.preventDefault();
  const name = document.getElementById('trf-recipient-name').value;
  const bank = document.getElementById('trf-recipient-bank').value;
  const amount = parseFloat(document.getElementById('trf-recipient-amount').value);
  const desc = document.getElementById('trf-recipient-desc').value;
  const methodId = document.getElementById('trf-recipient-method').value;
  const method = BSB.paymentMethods.find(m => m.id === methodId)?.name || 'Local Transfer';

  if (amount > BSB.currentUser.availableBalance) {
    BSBComponents.toast('Insufficient Balance', 'Unable to execute transaction.', 'error');
    return;
  }

  // Deduct
  BSB.currentUser.balance -= amount;
  BSB.currentUser.availableBalance -= amount;

  // Add transaction
  const newTx = {
    id: 'TXN-' + Math.floor(10000 + Math.random() * 90000),
    type: 'transfer',
    method: method,
    amount: -amount,
    currency: 'USD',
    status: 'completed',
    description: `Transfer to ${name} (${bank})`,
    reference: 'REF-TRF-' + Math.floor(10000 + Math.random() * 90000),
    date: new Date().toISOString().slice(0, 19),
    recipient: name
  };

  BSB.transactions.unshift(newTx);
  BSB.totalTransactionVolume += amount;
  BSB.monthlyExpenses += amount;

  BSBComponents.toast('Transfer Submitted', `$${amount.toFixed(2)} transfer to ${name} processed!`, 'success');
  BSBApp.navigate('dashboard');
};

// ====== 5. INTERNATIONAL TRANSFER ======
BSBPages.renderInternationalTransfer = () => {
  setTimeout(() => {
    BSBPages.calculateIntlExchange();
  }, 50);

  const currenciesOptions = BSB.currencies.filter(c => c.code !== 'USD').map(c => `<option value="${c.code}">${c.flag} ${c.code} - ${c.name}</option>`).join('');

  return `
    ${BSBComponents.pageHeader({
      title: 'International Wire Transfer',
      subtitle: 'Send global payments instantly using mid-market exchange rates.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'International Transfer' }]
    })}

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="col-span-2 card">
        <div class="card-header"><h3>Global Payment Portal</h3></div>
        <div class="card-body">
          <form onsubmit="BSBPages.handleIntlTransferSubmit(event)">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="form-group">
                <label>Recipient Name</label>
                <input type="text" id="intl-recipient-name" class="w-full" required placeholder="Legal full name">
              </div>
              <div class="form-group">
                <label>SWIFT / BIC Code</label>
                <input type="text" id="intl-recipient-swift" class="w-full" required placeholder="8 or 11 character code">
              </div>
            </div>

            <div class="form-group mt-3">
              <label>Recipient IBAN / Account Number</label>
              <input type="text" id="intl-recipient-iban" class="w-full" required placeholder="International Bank Account Number">
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
              <div class="form-group">
                <label>You Send (USD)</label>
                <input type="number" step="0.01" min="1" max="${BSB.currentUser.availableBalance}" id="intl-amount-usd" class="w-full" required value="1000" oninput="BSBPages.calculateIntlExchange()">
              </div>
              <div class="form-group">
                <label>Target Currency</label>
                <select id="intl-target-currency" class="w-full" onchange="BSBPages.calculateIntlExchange()">
                  ${currenciesOptions}
                </select>
              </div>
              <div class="form-group">
                <label>Recipient Gets (Estimated)</label>
                <input type="text" id="intl-amount-target" class="w-full bg-secondary" readonly value="0.00">
              </div>
            </div>

            <div class="mt-4 p-3 rounded bg-secondary border border-secondary text-xs" id="intl-fx-rate-display">
              <!-- FX rate details filled dynamically -->
            </div>

            <button type="submit" class="btn btn-primary w-full mt-6 flex items-center justify-center gap-2">
              ${BSBComponents.icon('globe', 18)} Send Wire Transfer
            </button>
          </form>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3>Exchange Rate Index</h3></div>
        <div class="card-body p-0">
          <div class="data-table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Currency</th>
                  <th>Sell Rate</th>
                </tr>
              </thead>
              <tbody>
                ${BSB.currencies.slice(1, 6).map(c => `<tr><td>${c.flag} ${c.code}</td><td>1 USD = ${c.rate} ${c.code}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `;
};

BSBPages.calculateIntlExchange = () => {
  const usdAmount = parseFloat(document.getElementById('intl-amount-usd')?.value) || 0;
  const targetCode = document.getElementById('intl-target-currency')?.value || 'EUR';
  const targetCurrency = BSB.currencies.find(c => c.code === targetCode);

  if (!targetCurrency) return;

  const targetAmount = usdAmount * targetCurrency.rate;
  const formattedTarget = targetCurrency.symbol + targetAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const amountEl = document.getElementById('intl-amount-target');
  const fxEl = document.getElementById('intl-fx-rate-display');

  if (amountEl) amountEl.value = formattedTarget;
  if (fxEl) {
    fxEl.innerHTML = `
      <div class="flex justify-between mb-1">
        <span>FX Exchange Rate:</span>
        <strong>1.00 USD = ${targetCurrency.rate.toFixed(4)} ${targetCode}</strong>
      </div>
      <div class="flex justify-between">
        <span>Processing Fee:</span>
        <strong>$15.00 Flat Fee</strong>
      </div>
    `;
  }
};

BSBPages.handleIntlTransferSubmit = (event) => {
  event.preventDefault();
  const name = document.getElementById('intl-recipient-name').value;
  const swift = document.getElementById('intl-recipient-swift').value;
  const usdAmount = parseFloat(document.getElementById('intl-amount-usd').value);
  const targetCode = document.getElementById('intl-target-currency').value;
  const finalDebit = usdAmount + 15.00; // Flat fee

  if (finalDebit > BSB.currentUser.availableBalance) {
    BSBComponents.toast('Insufficient Funds', 'Transfer amount + wire fee exceeds available balance', 'error');
    return;
  }

  BSB.currentUser.balance -= finalDebit;
  BSB.currentUser.availableBalance -= finalDebit;

  const newTx = {
    id: 'TXN-' + Math.floor(10000 + Math.random() * 90000),
    type: 'transfer',
    method: 'International Wire',
    amount: -usdAmount,
    currency: 'USD',
    status: 'pending',
    description: `Intl Transfer to ${name} (${targetCode})`,
    reference: 'REF-INT-' + Math.floor(10000 + Math.random() * 90000),
    date: new Date().toISOString().slice(0, 19),
    recipient: name
  };

  const feeTx = {
    id: 'TXN-' + Math.floor(10000 + Math.random() * 90000),
    type: 'withdrawal',
    method: 'Service Fee',
    amount: -15.00,
    currency: 'USD',
    status: 'completed',
    description: `Wire Transfer Fee - Ref: ${newTx.id}`,
    reference: 'REF-FEE-' + Math.floor(10000 + Math.random() * 90000),
    date: new Date().toISOString().slice(0, 19),
    recipient: null
  };

  BSB.transactions.unshift(newTx, feeTx);
  BSB.totalTransactionVolume += finalDebit;
  BSB.monthlyExpenses += finalDebit;

  BSBComponents.toast('Wire Transfer Scheduled', `$${usdAmount.toFixed(2)} Wire Transfer to ${name} initiated!`, 'success');
  BSBApp.navigate('dashboard');
};

// ====== 6. DEPOSIT & WITHDRAW PAGE ======
BSBPages.renderDepositWithdraw = () => {
  return `
    ${BSBComponents.pageHeader({
      title: 'Deposit & Withdrawal',
      subtitle: 'Add money instantly to your wallet or withdraw securely to external accounts.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'Deposit/Withdraw' }]
    })}

    <div class="card" id="dep-with-tabs-container">
      <div class="card-header border-b border-secondary">
        ${BSBComponents.tabs([
          { id: 'deposit', label: 'Deposit Funds' },
          { id: 'withdraw', label: 'Withdraw Funds' }
        ], 'deposit', 'dep-with-tabs-container')}
      </div>
      <div class="card-body">
        
        <!-- DEPOSIT CONTENT -->
        <div class="tab-content active" id="dep-with-tabs-container-deposit">
          <form onsubmit="BSBPages.handleDepositSubmit(event)">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="form-group">
                <label>Deposit Source</label>
                <select class="w-full" id="dep-source" required>
                  <option value="card">Linked Debit Card - Visa ****4521</option>
                  <option value="wire">Bank Wire Transfer ACH</option>
                  <option value="crypto">Bitcoin Wallet Address</option>
                </select>
              </div>
              <div class="form-group">
                <label>Deposit Amount (USD)</label>
                <input type="number" step="0.01" min="5" id="dep-amount" class="w-full" required placeholder="0.00">
              </div>
            </div>
            <button type="submit" class="btn btn-primary mt-4 w-full">Process Instant Deposit</button>
          </form>
        </div>

        <!-- WITHDRAW CONTENT -->
        <div class="tab-content" id="dep-with-tabs-container-withdraw">
          <form onsubmit="BSBPages.handleWithdrawSubmit(event)">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="form-group">
                <label>Withdrawal Destination</label>
                <select class="w-full" id="wth-dest" required>
                  <option value="bank">External bank Account - *7832</option>
                  <option value="paypal">PayPal Wallet Address</option>
                  <option value="crypto">Bitcoin BTC Address</option>
                </select>
              </div>
              <div class="form-group">
                <label>Withdrawal Amount (USD)</label>
                <input type="number" step="0.01" min="5" max="${BSB.currentUser.availableBalance}" id="wth-amount" class="w-full" required placeholder="0.00">
                <p class="text-xs text-muted mt-1">Available: ${BSB.formatCurrency(BSB.currentUser.availableBalance)}</p>
              </div>
            </div>
            <button type="submit" class="btn btn-primary mt-4 w-full">Request Withdrawal</button>
          </form>
        </div>

      </div>
    </div>
  `;
};

BSBPages.handleDepositSubmit = (event) => {
  event.preventDefault();
  const source = document.getElementById('dep-source').value;
  const amount = parseFloat(document.getElementById('dep-amount').value);

  BSB.currentUser.balance += amount;
  BSB.currentUser.availableBalance += amount;

  const newTx = {
    id: 'TXN-' + Math.floor(10000 + Math.random() * 90000),
    type: 'deposit',
    method: source === 'card' ? 'Card' : source === 'wire' ? 'ACH' : 'Crypto',
    amount: amount,
    currency: 'USD',
    status: 'completed',
    description: `Online Deposit via ${source === 'card' ? 'Debit Card' : source === 'wire' ? 'Bank Wire' : 'Crypto Wallet'}`,
    reference: 'REF-DEP-' + Math.floor(10000 + Math.random() * 90000),
    date: new Date().toISOString().slice(0, 19),
    recipient: null
  };

  BSB.transactions.unshift(newTx);
  BSB.totalTransactionVolume += amount;
  BSB.monthlyDeposits += amount;

  BSBComponents.toast('Deposit Received', `$${amount.toFixed(2)} credited to your account!`, 'success');
  BSBApp.navigate('dashboard');
};

BSBPages.handleWithdrawSubmit = (event) => {
  event.preventDefault();
  const dest = document.getElementById('wth-dest').value;
  const amount = parseFloat(document.getElementById('wth-amount').value);

  if (amount > BSB.currentUser.availableBalance) {
    BSBComponents.toast('Insufficient Funds', 'Cannot process withdrawal.', 'error');
    return;
  }

  BSB.currentUser.balance -= amount;
  BSB.currentUser.availableBalance -= amount;

  const newTx = {
    id: 'TXN-' + Math.floor(10000 + Math.random() * 90000),
    type: 'withdrawal',
    method: dest === 'bank' ? 'Bank ACH' : dest === 'paypal' ? 'PayPal' : 'Crypto',
    amount: -amount,
    currency: 'USD',
    status: 'pending',
    description: `Withdrawal request to ${dest === 'bank' ? 'ACH bank' : dest === 'paypal' ? 'PayPal account' : 'Crypto address'}`,
    reference: 'REF-WTH-' + Math.floor(10000 + Math.random() * 90000),
    date: new Date().toISOString().slice(0, 19),
    recipient: null
  };

  BSB.transactions.unshift(newTx);
  BSB.totalTransactionVolume += amount;
  BSB.monthlyExpenses += amount;

  BSBComponents.toast('Withdrawal Requested', `$${amount.toFixed(2)} withdrawal request submitted for approval.`, 'info');
  BSBApp.navigate('dashboard');
};

// ====== 7. CURRENCY SWAP PAGE ======
BSBPages.renderCurrencySwap = () => {
  setTimeout(() => {
    BSBPages.calculateSwapRate();
  }, 50);

  const swapOptions = BSB.currencies.map(c => `<option value="${c.code}">${c.flag} ${c.code} - ${c.name}</option>`).join('');

  return `
    ${BSBComponents.pageHeader({
      title: 'Currency Swap / Wallet Converter',
      subtitle: 'Instantly swap between USD, EUR, and GBP balances at competitive wholesale pricing.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'Currency Swap' }]
    })}

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Swap Engine (Col-span 2) -->
      <div class="col-span-2 card">
        <div class="card-header"><h3>Swap Converter</h3></div>
        <div class="card-body">
          <form onsubmit="BSBPages.handleSwapSubmit(event)">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="form-group">
                <label>From Currency Wallet</label>
                <select id="swap-from-curr" class="w-full" onchange="BSBPages.calculateSwapRate()">
                  <option value="USD">🇺🇸 USD - US Dollar</option>
                  <option value="EUR">🇪🇺 EUR - Euro</option>
                  <option value="GBP">🇬🇧 GBP - British Pound</option>
                </select>
              </div>
              <div class="form-group">
                <label>To Currency Wallet</label>
                <select id="swap-to-curr" class="w-full" onchange="BSBPages.calculateSwapRate()">
                  <option value="EUR">🇪🇺 EUR - Euro</option>
                  <option value="USD">🇺🇸 USD - US Dollar</option>
                  <option value="GBP">🇬🇧 GBP - British Pound</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
              <div class="form-group">
                <label>Swap Amount</label>
                <input type="number" step="0.01" min="1" id="swap-amount" class="w-full" required value="500" oninput="BSBPages.calculateSwapRate()">
                <p class="text-xs text-muted mt-1" id="swap-available-balance">Available: $0.00</p>
              </div>
              <div class="form-group">
                <label>Amount Received (Estimated)</label>
                <input type="text" id="swap-received" class="w-full bg-secondary" readonly>
              </div>
            </div>

            <div class="mt-4 p-3 rounded bg-secondary border border-secondary text-xs flex justify-between" id="swap-rate-info">
              <!-- filled dynamically -->
            </div>

            <button type="submit" class="btn btn-primary w-full mt-6">Confirm and Execute Swap</button>
          </form>
        </div>
      </div>

      <!-- Wallets Card -->
      <div class="card">
        <div class="card-header"><h3>My Multi-Currency Wallets</h3></div>
        <div class="card-body flex flex-col gap-4">
          <div class="bg-secondary p-3 rounded border border-secondary flex justify-between items-center">
            <div class="flex items-center gap-2">
              <span class="text-2xl">🇺🇸</span>
              <div>
                <strong class="text-sm font-bold block">USD Wallet</strong>
                <span class="text-xs text-muted">Base Account</span>
              </div>
            </div>
            <strong class="text-sm" id="wallet-usd-val">$0.00</strong>
          </div>
          <div class="bg-secondary p-3 rounded border border-secondary flex justify-between items-center">
            <div class="flex items-center gap-2">
              <span class="text-2xl">🇪🇺</span>
              <div>
                <strong class="text-sm font-bold block">EUR Wallet</strong>
                <span class="text-xs text-muted">Primary European</span>
              </div>
            </div>
            <strong class="text-sm" id="wallet-eur-val">€0.00</strong>
          </div>
          <div class="bg-secondary p-3 rounded border border-secondary flex justify-between items-center">
            <div class="flex items-center gap-2">
              <span class="text-2xl">🇬🇧</span>
              <div>
                <strong class="text-sm font-bold block">GBP Wallet</strong>
                <span class="text-xs text-muted">United Kingdom Wallet</span>
              </div>
            </div>
            <strong class="text-sm" id="wallet-gbp-val">£0.00</strong>
          </div>
        </div>
      </div>
    </div>

    <!-- Swap History -->
    <div class="card mt-6">
      <div class="card-header"><h3>Recent Wallet swaps</h3></div>
      <div class="card-body p-0">
        <div class="data-table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>Reference</th>
                <th>Swap Details</th>
                <th>Exchange Rate</th>
                <th>Executed Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${BSB.exchangeHistory.map(ex => `
                <tr>
                  <td class="font-semibold text-xs">${ex.id}</td>
                  <td>${ex.fromAmount} ${ex.from} → ${ex.toAmount} ${ex.to}</td>
                  <td>1 ${ex.from} = ${ex.rate.toFixed(4)} ${ex.to}</td>
                  <td class="cell-muted text-xs">${BSB.formatDateTime(ex.date)}</td>
                  <td>${BSBComponents.badge(ex.status, 'badge-success badge-dot')}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
};

BSBPages.calculateSwapRate = () => {
  const fromCode = document.getElementById('swap-from-curr')?.value || 'USD';
  const toCode = document.getElementById('swap-to-curr')?.value || 'EUR';
  const amount = parseFloat(document.getElementById('swap-amount')?.value) || 0;

  const walletVal = BSBPages.state.currencyWallets[fromCode] || 0;
  
  const fromCurr = BSB.currencies.find(c => c.code === fromCode) || BSB.currencies[0];
  const toCurr = BSB.currencies.find(c => c.code === toCode) || BSB.currencies[0];

  const usdValue = amount / fromCurr.rate;
  const targetValue = usdValue * toCurr.rate;

  const effectiveRate = toCurr.rate / fromCurr.rate;

  const balanceText = fromCurr.symbol + walletVal.toLocaleString('en-US', { minimumFractionDigits: 2 });
  const receivedText = toCurr.symbol + targetValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const availEl = document.getElementById('swap-available-balance');
  const receivedEl = document.getElementById('swap-received');
  const rateInfoEl = document.getElementById('swap-rate-info');

  if (availEl) availEl.textContent = `Available: ${balanceText}`;
  if (receivedEl) receivedEl.value = receivedText;
  if (rateInfoEl) {
    rateInfoEl.innerHTML = `
      <span>Exchange index: 1 ${fromCode} = ${effectiveRate.toFixed(4)} ${toCode}</span>
      <strong>Zero swap fee</strong>
    `;
  }

  // Set wallet cards values
  const usdWVal = document.getElementById('wallet-usd-val');
  const eurWVal = document.getElementById('wallet-eur-val');
  const gbpWVal = document.getElementById('wallet-gbp-val');

  if (usdWVal) usdWVal.textContent = BSB.formatCurrency(BSBPages.state.currencyWallets.USD, 'USD');
  if (eurWVal) eurWVal.textContent = BSB.formatCurrency(BSBPages.state.currencyWallets.EUR, 'EUR');
  if (gbpWVal) gbpWVal.textContent = BSB.formatCurrency(BSBPages.state.currencyWallets.GBP, 'GBP');
};

BSBPages.handleSwapSubmit = (event) => {
  event.preventDefault();
  const from = document.getElementById('swap-from-curr').value;
  const to = document.getElementById('swap-to-curr').value;
  const amount = parseFloat(document.getElementById('swap-amount').value);

  if (from === to) {
    BSBComponents.toast('Exchange Error', 'Cannot swap to the same wallet currency.', 'error');
    return;
  }

  const walletVal = BSBPages.state.currencyWallets[from] || 0;
  if (amount > walletVal) {
    BSBComponents.toast('Insufficient Balance', `You do not have enough ${from} to convert.`, 'error');
    return;
  }

  const fromCurr = BSB.currencies.find(c => c.code === from);
  const toCurr = BSB.currencies.find(c => c.code === to);

  const usdVal = amount / fromCurr.rate;
  const targetVal = usdVal * toCurr.rate;

  BSBPages.state.currencyWallets[from] -= amount;
  BSBPages.state.currencyWallets[to] += targetVal;

  // If base USD is adjusted, keep main balance in sync
  if (from === 'USD') {
    BSB.currentUser.balance -= amount;
    BSB.currentUser.availableBalance -= amount;
  } else if (to === 'USD') {
    BSB.currentUser.balance += targetVal;
    BSB.currentUser.availableBalance += targetVal;
  }

  const newHist = {
    id: 'EXC-' + Math.floor(100 + Math.random() * 900),
    from: from,
    to: to,
    fromAmount: amount,
    toAmount: parseFloat(targetVal.toFixed(2)),
    rate: toCurr.rate / fromCurr.rate,
    date: new Date().toISOString().slice(0, 19),
    status: 'completed'
  };

  BSB.exchangeHistory.unshift(newHist);

  // Add transaction line for statement
  const stmtTx = {
    id: 'TXN-' + Math.floor(10000 + Math.random() * 90000),
    type: 'transfer',
    method: 'Currency Swap',
    amount: from === 'USD' ? -amount : to === 'USD' ? targetVal : 0,
    currency: 'USD',
    status: 'completed',
    description: `Exchanged ${amount} ${from} to ${to}`,
    reference: 'REF-EXC-' + newHist.id,
    date: new Date().toISOString().slice(0, 19),
    recipient: null
  };

  if (stmtTx.amount !== 0) {
    BSB.transactions.unshift(stmtTx);
  }

  BSBComponents.toast('Exchange Successful', `Converted ${amount} ${from} to ${toCode = to}`, 'success');
  BSBApp.renderPage();
};

// ====== 8. LOANS PAGE ======
BSBPages.renderLoans = () => {
  const productsHtml = BSB.loanProducts.map(p => BSBComponents.loanCard(p)).join('');
  const appsHtml = BSB.loanApplications.map(app => `
    <tr>
      <td class="font-bold text-xs">${app.id}</td>
      <td>${app.type}</td>
      <td class="font-semibold">${BSB.formatCurrency(app.amount)}</td>
      <td>${app.rate}</td>
      <td>${app.term}</td>
      <td>${app.monthlyPayment ? BSB.formatCurrency(app.monthlyPayment) + '/mo' : '-'}</td>
      <td>${BSB.formatDate(app.appliedDate)}</td>
      <td>${BSBComponents.badge(app.status, BSB.getStatusBadge(app.status))}</td>
    </tr>
  `).join('');

  return `
    ${BSBComponents.pageHeader({
      title: 'Credit & Loan Services',
      subtitle: 'Apply for flexible, low-APR loans and view your application status.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'Loans' }],
      actions: `
        <button class="btn btn-primary" onclick="BSBComponents.openModal('apply-loan-modal')">Apply for Loan</button>
      `
    })}

    <div class="card" id="loans-tabs-container">
      <div class="card-header border-b border-secondary">
        ${BSBComponents.tabs([
          { id: 'products', label: 'Loan Products' },
          { id: 'applications', label: 'My Applications' }
        ], 'products', 'loans-tabs-container')}
      </div>
      <div class="card-body">
        
        <!-- PRODUCTS TAB -->
        <div class="tab-content active" id="loans-tabs-container-products">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            ${productsHtml}
          </div>
        </div>

        <!-- APPLICATIONS TAB -->
        <div class="tab-content" id="loans-tabs-container-applications">
          <div class="data-table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Application ID</th>
                  <th>Loan Type</th>
                  <th>Applied Amount</th>
                  <th>APR Rate</th>
                  <th>Term</th>
                  <th>Est. Repayment</th>
                  <th>Applied Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                ${appsHtml}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>

    <!-- Apply Modal -->
    ${BSBComponents.modal({
      id: 'apply-loan-modal',
      title: 'Apply for Finance',
      body: `
        <form onsubmit="BSBPages.handleLoanSubmit(event)">
          <div class="form-group">
            <label>Select Loan Product</label>
            <select class="w-full" id="apply-loan-product" required>
              ${BSB.loanProducts.map(p => `<option value="${p.id}">${p.name} (${p.rate} APR)</option>`).join('')}
            </select>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
            <div class="form-group">
              <label>Amount Requested (USD)</label>
              <input type="number" class="w-full" id="apply-loan-amount" required placeholder="5000">
            </div>
            <div class="form-group">
              <label>Term / Period</label>
              <select class="w-full" id="apply-loan-term">
                <option value="12 months">12 Months (1 Year)</option>
                <option value="24 months">24 Months (2 Years)</option>
                <option value="36 months">36 Months (3 Years)</option>
                <option value="60 months">60 Months (5 Years)</option>
              </select>
            </div>
          </div>
          <div class="form-group mt-3">
            <label>Purpose of Loan</label>
            <textarea class="w-full" rows="3" required placeholder="Provide brief purpose details..."></textarea>
          </div>
          <button type="submit" class="btn btn-primary w-full mt-4">Submit Loan Application</button>
        </form>
      `
    })}
  `;
};

BSBPages.handleLoanSubmit = (event) => {
  event.preventDefault();
  const prodId = document.getElementById('apply-loan-product').value;
  const prod = BSB.loanProducts.find(p => p.id === prodId);
  const amount = parseFloat(document.getElementById('apply-loan-amount').value);
  const term = document.getElementById('apply-loan-term').value;

  const newApp = {
    id: 'LN-' + Math.floor(1000 + Math.random() * 9000),
    type: prod.name,
    amount: amount,
    rate: prod.rate,
    term: term,
    status: 'pending',
    appliedDate: new Date().toISOString().slice(0, 10),
    monthlyPayment: parseFloat((amount * 1.05 / parseInt(term)).toFixed(2)) // Rough estimation
  };

  BSB.loanApplications.unshift(newApp);
  BSBComponents.closeModal('apply-loan-modal');
  BSBComponents.toast('Application Received', `Loan request ${newApp.id} submitted!`, 'success');
  BSBApp.renderPage();
};

// ====== 9. TAX REFUND PAGE ======
BSBPages.renderTaxRefund = () => {
  return `
    ${BSBComponents.pageHeader({
      title: 'Tax Refund Management',
      subtitle: 'Track your government tax refund status, file refund accounts, or set direct deposits.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'Tax Refund' }]
    })}

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="col-span-2 card">
        <div class="card-header justify-between flex items-center">
          <h3>Refund Applications</h3>
          <button class="btn btn-primary btn-sm" onclick="BSBComponents.openModal('file-tax-modal')">File Refund Request</button>
        </div>
        <div class="card-body p-0">
          <div class="data-table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Refund ID</th>
                  <th>Tax Year</th>
                  <th>Refund Amount</th>
                  <th>Filed Date</th>
                  <th>Paid / Expected Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                ${BSB.taxRefunds.map(tr => `
                  <tr>
                    <td class="font-semibold text-xs">${tr.id}</td>
                    <td>${tr.year}</td>
                    <td class="font-bold text-success">${BSB.formatCurrency(tr.amount)}</td>
                    <td>${BSB.formatDate(tr.filedDate)}</td>
                    <td>${tr.paidDate ? BSB.formatDate(tr.paidDate) : tr.expectedDate ? BSB.formatDate(tr.expectedDate) : '-'}</td>
                    <td>${BSBComponents.badge(tr.status, BSB.getStatusBadge(tr.status))}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3>Direct Deposit configuration</h3></div>
        <div class="card-body">
          <p class="text-xs text-muted mb-4">Route your IRS tax refund directly to your Bright Span checking account for fast processing.</p>
          <div class="bg-secondary p-3 rounded border border-secondary text-xs mb-3">
            <div class="mb-1 text-muted">Routing Number:</div>
            <strong class="block text-sm mb-2">021000021</strong>
            <div class="mb-1 text-muted">Account Number:</div>
            <strong class="block text-sm">${BSB.currentUser.accountNumber}</strong>
          </div>
          <button class="btn btn-secondary btn-sm w-full" onclick="BSBComponents.toast('Setup Complete', 'Direct deposit info copied to clipboard', 'success')">Copy Direct Deposit Setup</button>
        </div>
      </div>
    </div>

    <!-- Tax Request Modal -->
    ${BSBComponents.modal({
      id: 'file-tax-modal',
      title: 'File IRS Tax Refund',
      body: `
        <form onsubmit="BSBPages.handleTaxSubmit(event)">
          <div class="form-group">
            <label>Tax Year</label>
            <select class="w-full" id="tax-year" required>
              <option value="2025">Tax Year 2025</option>
              <option value="2026">Tax Year 2026 (Quarterly Estimated)</option>
            </select>
          </div>
          <div class="form-group mt-3">
            <label>Claim Amount (Estimated)</label>
            <input type="number" class="w-full" id="tax-amount" required placeholder="1200.00">
          </div>
          <div class="form-group mt-3">
            <label>Attach W2 / Tax Forms (PDF)</label>
            ${BSBComponents.uploadZone('Upload W2 / 1099 Forms', 'Only PDF formatted documents')}
          </div>
          <button type="submit" class="btn btn-primary w-full mt-4">Submit Refund claim</button>
        </form>
      `
    })}
  `;
};

BSBPages.handleTaxSubmit = (event) => {
  event.preventDefault();
  const year = document.getElementById('tax-year').value;
  const amount = parseFloat(document.getElementById('tax-amount').value);

  const newRef = {
    id: 'TAX-' + Math.floor(100 + Math.random() * 900),
    year: year,
    amount: amount,
    status: 'processing',
    filedDate: new Date().toISOString().slice(0, 10),
    expectedDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10) // 60 days
  };

  BSB.taxRefunds.unshift(newRef);
  BSBComponents.closeModal('file-tax-modal');
  BSBComponents.toast('Refund Claim Filed', `Claim ${newRef.id} filed successfully!`, 'success');
  BSBApp.renderPage();
};

// ====== 10. GRANTS PAGE ======
BSBPages.renderGrants = () => {
  return `
    ${BSBComponents.pageHeader({
      title: 'Government & Corporate Grants',
      subtitle: 'Apply for small business, education, or innovation grants directly inside the panel.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'Grants' }],
      actions: `
        <button class="btn btn-primary" onclick="BSBComponents.openModal('apply-grant-modal')">Apply for Grant</button>
      `
    })}

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="col-span-2 card">
        <div class="card-header"><h3>Current Applications</h3></div>
        <div class="card-body p-0">
          <div class="data-table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Application ID</th>
                  <th>Grant Sector</th>
                  <th>Claimant Name</th>
                  <th>Value</th>
                  <th>Submission Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                ${BSB.grantApplications.map(g => `
                  <tr>
                    <td class="font-semibold text-xs">${g.id}</td>
                    <td>${g.purpose}</td>
                    <td>${g.name}</td>
                    <td class="font-bold">${BSB.formatCurrency(g.amount)}</td>
                    <td>${BSB.formatDate(g.date)}</td>
                    <td>${BSBComponents.badge(g.status, BSB.getStatusBadge(g.status))}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3>Active Opportunities</h3></div>
        <div class="card-body flex flex-col gap-4">
          <div class="bg-secondary p-3 rounded border border-secondary text-xs">
            <strong class="text-primary block font-bold mb-1">Small Business Development Grant</strong>
            <p class="text-muted mb-2">Funded by corporate sponsors to support technological innovation in local businesses.</p>
            <div class="text-bold">Grant Amount: up to $50,000</div>
          </div>
          <div class="bg-secondary p-3 rounded border border-secondary text-xs">
            <strong class="text-primary block font-bold mb-1">Bright Future Education Grant</strong>
            <p class="text-muted mb-2">For high education tuition fees coverage.</p>
            <div class="text-bold">Grant Amount: up to $10,000</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Apply Grant Modal -->
    ${BSBComponents.modal({
      id: 'apply-grant-modal',
      title: 'Apply for Grant Opportunity',
      body: `
        <form onsubmit="BSBPages.handleGrantSubmit(event)">
          <div class="form-group">
            <label>Select Opportunity</label>
            <select class="w-full" id="grant-sector" required>
              <option value="Education Fund">Bright Future Education Grant ($10,000)</option>
              <option value="Small Business Development">Small Business Development Grant ($50,000)</option>
            </select>
          </div>
          <div class="form-group mt-3">
            <label>Legal Entity Name / Claimant Name</label>
            <input type="text" class="w-full" id="grant-claimant" required value="${BSB.currentUser.firstName} ${BSB.currentUser.lastName}">
          </div>
          <div class="form-group mt-3">
            <label>Business Plan / Grant Proposal Document</label>
            ${BSBComponents.uploadZone('Upload Proposal (PDF/Word)', 'Supporting documents required')}
          </div>
          <button type="submit" class="btn btn-primary w-full mt-4">Submit Grant Application</button>
        </form>
      `
    })}
  `;
};

BSBPages.handleGrantSubmit = (event) => {
  event.preventDefault();
  const sector = document.getElementById('grant-sector').value;
  const name = document.getElementById('grant-claimant').value;
  const amount = sector.includes('Small Business') ? 50000 : 10000;

  const newGrant = {
    id: 'GRT-' + Math.floor(100 + Math.random() * 900),
    type: sector.includes('Small Business') ? 'Company' : 'Individual',
    name: name,
    amount: amount,
    purpose: sector,
    status: 'pending',
    date: new Date().toISOString().slice(0, 10)
  };

  BSB.grantApplications.unshift(newGrant);
  BSBComponents.closeModal('apply-grant-modal');
  BSBComponents.toast('Grant Application Submitted', `Application ${newGrant.id} registered!`, 'success');
  BSBApp.renderPage();
};

// ====== 11. KYC VERIFICATION PAGE ======
BSBPages.renderKYC = () => {
  const user = BSB.currentUser;

  return `
    ${BSBComponents.pageHeader({
      title: 'KYC Document Verification',
      subtitle: 'Complete identity checks to unlock unlimited transaction operations and international cards.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'KYC Verification' }]
    })}

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="col-span-2 flex flex-col gap-6">
        <div class="card">
          <div class="card-header"><h3>Verification Levels</h3></div>
          <div class="card-body flex flex-col gap-4">
            ${BSBComponents.kycLevel({
              title: 'Tier 1: Basic Profile Details',
              desc: 'Email, phone verification and personal details registration.',
              icon: 'user',
              iconClass: 'blue',
              status: 'verified'
            })}
            ${BSBComponents.kycLevel({
              title: 'Tier 2: Identity Verification',
              desc: 'Upload Government issued ID card, Passport or Driver License.',
              icon: 'shield',
              iconClass: 'green',
              status: user.kycLevel === 'advanced' ? 'verified' : 'pending',
              btnLabel: user.kycLevel === 'advanced' ? null : 'Verify Now',
              btnAction: "BSBComponents.openModal('kyc-upload-modal')"
            })}
            ${BSBComponents.kycLevel({
              title: 'Tier 3: Address Verification',
              desc: 'Provide utility bill or bank statement showing legal address.',
              icon: 'map-pin',
              iconClass: 'gold',
              status: user.kycLevel === 'advanced' ? 'verified' : 'pending',
              btnLabel: user.kycLevel === 'advanced' ? null : 'Verify Now',
              btnAction: "BSBComponents.openModal('kyc-upload-modal')"
            })}
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3>Why Complete KYC?</h3></div>
        <div class="card-body">
          <ul class="flex flex-col gap-3 text-xs text-muted">
            <li class="flex gap-2">
              <span class="text-success">✔</span>
              <span>Daily limits increased from $10k to $50k</span>
            </li>
            <li class="flex gap-2">
              <span class="text-success">✔</span>
              <span>Unlock international transfers and foreign currency wallets</span>
            </li>
            <li class="flex gap-2">
              <span class="text-success">✔</span>
              <span>Apply for mortgage and auto loans instantly</span>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- KYC Upload Modal -->
    ${BSBComponents.modal({
      id: 'kyc-upload-modal',
      title: 'Submit Identity Proof Documents',
      body: `
        <form onsubmit="BSBPages.handleKYCSubmit(event)">
          <div class="form-group">
            <label>Document Category</label>
            <select class="w-full" id="kyc-doc-type" required>
              <option value="passport">International Passport</option>
              <option value="driver">Driver's License</option>
              <option value="idcard">National Identity Card</option>
            </select>
          </div>
          <div class="form-group mt-3">
            <label>Front Cover / Document Page</label>
            ${BSBComponents.uploadZone('Upload Front Cover Page', 'JPG, PNG or PDF (Max 10MB)')}
          </div>
          <div class="form-group mt-3">
            <label>Back Page (If applicable)</label>
            ${BSBComponents.uploadZone('Upload Back Cover Page', 'JPG, PNG or PDF (Max 10MB)')}
          </div>
          <button type="submit" class="btn btn-primary w-full mt-4">Initiate Verification</button>
        </form>
      `
    })}
  `;
};

BSBPages.handleKYCSubmit = (event) => {
  event.preventDefault();
  BSB.currentUser.kycLevel = 'advanced';
  BSBComponents.closeModal('kyc-upload-modal');
  BSBComponents.toast('Documents Received', 'Documents are now pending validation by our review board.', 'info');
  BSBApp.renderPage();
};

// ====== 12. SETTINGS PAGE ======
BSBPages.renderSettings = () => {
  const user = BSB.currentUser;

  return `
    ${BSBComponents.pageHeader({
      title: 'Profile Settings',
      subtitle: 'Manage your contact information, security preferences, and banking configurations.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'Settings' }]
    })}

    <div class="card" id="settings-tabs-container">
      <div class="card-header border-b border-secondary">
        ${BSBComponents.tabs([
          { id: 'profile', label: 'Profile Information' },
          { id: 'security', label: 'Security Controls' },
          { id: 'notifications', label: 'Notification Settings' }
        ], 'profile', 'settings-tabs-container')}
      </div>
      <div class="card-body">
        
        <!-- PROFILE TAB -->
        <div class="tab-content active" id="settings-tabs-container-profile">
          <form onsubmit="BSBPages.handleProfileSave(event)">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="form-group">
                <label>First Name</label>
                <input type="text" class="w-full bg-secondary" readonly value="${user.firstName}">
              </div>
              <div class="form-group">
                <label>Last Name</label>
                <input type="text" class="w-full bg-secondary" readonly value="${user.lastName}">
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
              <div class="form-group">
                <label>Email Address</label>
                <input type="email" class="w-full bg-secondary" readonly value="${user.email}">
              </div>
              <div class="form-group">
                <label>Phone Number</label>
                <input type="text" id="set-profile-phone" class="w-full" value="${user.phone}">
              </div>
            </div>
            <div class="form-group mt-3">
              <label>Street Address</label>
              <input type="text" id="set-profile-address" class="w-full" value="${user.address}">
            </div>
            <button type="submit" class="btn btn-primary mt-4">Save Profile Changes</button>
          </form>
        </div>

        <!-- SECURITY TAB -->
        <div class="tab-content" id="settings-tabs-container-security">
          <div class="flex flex-col gap-4">
            ${BSBComponents.settingsItem({
              title: 'Two-Factor Authentication (2FA)',
              desc: 'Protect logins and transaction validation with authenticator token keys.',
              checked: user.twoFactorEnabled,
              id: 'set-sec-2fa'
            })}
            ${BSBComponents.settingsItem({
              title: 'SMS Alert Codes',
              desc: 'Receive transaction OTP validation codes instantly on your device.',
              checked: true,
              id: 'set-sec-sms'
            })}
            <div class="border-t border-secondary pt-4 mt-2">
              <h4 class="font-bold mb-3 text-sm">Update Password</h4>
              <form onsubmit="event.preventDefault(); BSBComponents.toast('Password Updated', 'Your security password has been changed.', 'success');">
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div class="form-group">
                    <label>Current Password</label>
                    <input type="password" class="w-full" required>
                  </div>
                  <div class="form-group">
                    <label>New Password</label>
                    <input type="password" class="w-full" required>
                  </div>
                  <div class="form-group flex items-end">
                    <button type="submit" class="btn btn-primary w-full">Update Password</button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

        <!-- NOTIFICATIONS TAB -->
        <div class="tab-content" id="settings-tabs-container-notifications">
          <div class="flex flex-col gap-4">
            ${BSBComponents.settingsItem({
              title: 'Email statement reports',
              desc: 'Receive monthly account statement in PDF format via email.',
              checked: user.notificationsEnabled,
              id: 'set-not-stmt'
            })}
            ${BSBComponents.settingsItem({
              title: 'Push notifications',
              desc: 'Get instant alerts for deposits and withdrawals in the dashboard.',
              checked: true,
              id: 'set-not-push'
            })}
          </div>
        </div>

      </div>
    </div>
  `;
};

BSBPages.handleProfileSave = (event) => {
  event.preventDefault();
  const phone = document.getElementById('set-profile-phone').value;
  const address = document.getElementById('set-profile-address').value;

  BSB.currentUser.phone = phone;
  BSB.currentUser.address = address;

  BSBComponents.toast('Profile Saved', 'Your contact info has been updated.', 'success');
  BSBApp.renderPage();
};

// ====== 13. HELP CENTER PAGE ======
BSBPages.renderHelpCenter = () => {
  setTimeout(() => {
    BSBPages.filterFAQs();
  }, 50);

  const ticketsHtml = BSB.supportTickets.map(t => `
    <div class="bg-secondary p-3 rounded border border-secondary flex justify-between items-center mb-3 text-xs">
      <div>
        <strong class="block mb-1 font-bold text-sm">${t.subject}</strong>
        <span class="text-muted">Ticket ID: ${t.id} · Priority: ${BSBComponents.badge(t.priority, t.priority === 'high' ? 'badge-danger' : 'badge-neutral')}</span>
      </div>
      <div style="text-align:right">
        ${BSBComponents.badge(t.status.replace('_', ' '), BSB.getStatusBadge(t.status))}
        <div class="text-xxs text-muted mt-1">Last activity: ${t.lastReply}</div>
      </div>
    </div>
  `).join('');

  return `
    ${BSBComponents.pageHeader({
      title: 'Help Center & Support',
      subtitle: 'Find answers, browse FAQs, or open support request tickets.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'Help Center' }]
    })}

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- FAQs (Col-span 2) -->
      <div class="col-span-2 card">
        <div class="card-header border-b border-secondary pb-3">
          <div class="w-full flex items-center justify-between">
            <h3>Frequently Asked Questions</h3>
            <div class="input-wrapper" style="width:280px">
              <svg style="position:absolute;left:10px;top:50%;transform:translateY(-50%);color:var(--text-secondary)" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><use href="#icon-search"/></svg>
              <input type="text" id="faq-search" class="w-full pl-8 py-1 text-xs" placeholder="Search questions..." oninput="BSBPages.filterFAQs()">
            </div>
          </div>
        </div>
        <div class="card-body flex flex-col gap-4" id="faq-list">
          <!-- Filled dynamically -->
        </div>
      </div>

      <!-- Tickets & Direct Assistance -->
      <div class="flex flex-col gap-6">
        <div class="card">
          <div class="card-header justify-between flex items-center">
            <h3>My Support Tickets</h3>
            <button class="btn btn-ghost btn-sm" onclick="BSBComponents.openModal('create-ticket-modal')">Open Ticket</button>
          </div>
          <div class="card-body">
            ${ticketsHtml}
          </div>
        </div>

        <div class="card card-accent blue">
          <div class="card-body">
            <h4 class="font-bold mb-2">Need Immediate Support?</h4>
            <p class="text-xs text-muted mb-3">Initiate a live session with our banking agents to instantly resolve account blocks, limits, or security disputes.</p>
            <button class="btn btn-primary btn-sm w-full" onclick="BSBApp.navigate('live-chat')">Open Live Chat Window</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Create Ticket Modal -->
    ${BSBComponents.modal({
      id: 'create-ticket-modal',
      title: 'Open Support Request Ticket',
      body: `
        <form onsubmit="BSBPages.handleTicketSubmit(event)">
          <div class="form-group">
            <label>Subject Topic</label>
            <input type="text" id="ticket-subject" class="w-full" required placeholder="Card blocked, deposit missing, limits, etc.">
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
            <div class="form-group">
              <label>Topic Category</label>
              <select class="w-full" id="ticket-category" required>
                <option value="card">Cards Management</option>
                <option value="transfers">Transfers and Deposits</option>
                <option value="loans">Loans and Financing</option>
                <option value="security">Security & KYC</option>
              </select>
            </div>
            <div class="form-group">
              <label>Priority level</label>
              <select class="w-full" id="ticket-priority" required>
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>
            </div>
          </div>
          <div class="form-group mt-3">
            <label>Detailed Request Explanation</label>
            <textarea class="w-full" rows="4" required placeholder="State your problem clearly..."></textarea>
          </div>
          <button type="submit" class="btn btn-primary w-full mt-4">File Support Request</button>
        </form>
      `
    })}
  `;
};

BSBPages.filterFAQs = () => {
  const query = document.getElementById('faq-search')?.value.toLowerCase() || '';
  const faqList = document.getElementById('faq-list');
  if (!faqList) return;

  const filtered = BSB.faqs.filter(faq => faq.q.toLowerCase().includes(query) || faq.a.toLowerCase().includes(query));

  if (filtered.length === 0) {
    faqList.innerHTML = `<p class="text-xs text-muted">No matching questions found.</p>`;
    return;
  }

  faqList.innerHTML = filtered.map((faq, i) => `
    <div class="faq-item border-b border-secondary pb-3">
      <h4 class="font-semibold text-sm flex gap-2 items-center cursor-pointer" onclick="this.nextElementSibling.classList.toggle('hidden');">
        <span class="text-primary">Q:</span>
        <span>${faq.q}</span>
      </h4>
      <p class="text-xs text-muted mt-2 pl-6" style="line-height:1.5">${faq.a}</p>
    </div>
  `).join('');
};

BSBPages.handleTicketSubmit = (event) => {
  event.preventDefault();
  const subject = document.getElementById('ticket-subject').value;
  const priority = document.getElementById('ticket-priority').value;

  const newTicket = {
    id: 'TKT-' + Math.floor(100 + Math.random() * 900),
    subject: subject,
    status: 'open',
    priority: priority,
    created: new Date().toISOString().slice(0, 10),
    lastReply: 'Just now'
  };

  BSB.supportTickets.unshift(newTicket);
  BSBComponents.closeModal('create-ticket-modal');
  BSBComponents.toast('Ticket Created', `Support ticket ${newTicket.id} registered!`, 'success');
  BSBApp.renderPage();
};

// ====== 14. LIVE CHAT PAGE ======
BSBPages.renderLiveChat = () => {
  setTimeout(() => {
    BSBPages.scrollChatToBottom();
  }, 50);

  const messagesHtml = BSB.chatMessages.map(m => BSBComponents.chatMessage(m)).join('');

  return `
    ${BSBComponents.pageHeader({
      title: 'Online Chat Support',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'Support Chat' }]
    })}

    <div class="card flex flex-col" style="height: calc(100vh - 220px); min-height: 480px">
      <!-- Chat Header -->
      <div class="card-header border-b border-secondary justify-between flex items-center">
        <div class="flex items-center gap-3">
          <div class="avatar" style="background:var(--color-primary);width:36px;height:36px">BS</div>
          <div>
            <h4 class="font-bold text-sm">Bright Span AI Advisor</h4>
            <span class="text-xs text-success flex items-center gap-1">
              <span style="display:inline-block;width:6px;height:6px;background:#10b981;border-radius:50%"></span>
              Online Assistant
            </span>
          </div>
        </div>
        <button class="btn btn-ghost btn-sm" onclick="BSBComponents.toast('Session Info', 'Secured Chat Session ID: BSB-89301', 'info')">
          ${BSBComponents.icon('lock', 16)} Secured
        </button>
      </div>

      <!-- Chat Thread -->
      <div class="card-body flex-1 overflow-y-auto p-4 flex flex-col gap-4" id="chat-messages-thread" style="background:var(--bg-secondary)">
        ${messagesHtml}
      </div>

      <!-- Chat Footer / Input -->
      <div class="card-footer border-t border-secondary p-3 bg-primary">
        <form onsubmit="BSBPages.handleSendChatMessage(event)" class="flex gap-2">
          <input type="text" id="chat-input-msg" class="w-full text-sm" required placeholder="Type message or ask about your balance, loans...">
          <button type="submit" class="btn btn-primary px-4">Send</button>
        </form>
      </div>
    </div>
  `;
};

BSBPages.scrollChatToBottom = () => {
  const thread = document.getElementById('chat-messages-thread');
  if (thread) {
    thread.scrollTop = thread.scrollHeight;
  }
};

BSBPages.handleSendChatMessage = (event) => {
  event.preventDefault();
  const input = document.getElementById('chat-input-msg');
  if (!input) return;
  const msgText = input.value.trim();
  if (!msgText) return;

  // Add user message
  const userMsg = {
    id: BSB.chatMessages.length + 1,
    sender: 'user',
    name: 'You',
    avatar: 'AM',
    message: msgText,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };

  BSB.chatMessages.push(userMsg);
  
  // Clear input and append HTML
  input.value = '';
  const thread = document.getElementById('chat-messages-thread');
  if (thread) {
    thread.insertAdjacentHTML('beforeend', BSBComponents.chatMessage(userMsg));
    BSBPages.scrollChatToBottom();
  }

  // Trigger automatic mock response after 1 second
  setTimeout(() => {
    let botReply = '';
    const lower = msgText.toLowerCase();

    if (lower.includes('balance') || lower.includes('how much money')) {
      botReply = `Your available balance is ${BSB.formatCurrency(BSB.currentUser.availableBalance)} USD. Total assets inclusive of virtual cards is ${BSB.formatCurrency(BSB.currentUser.balance)} USD.`;
    } else if (lower.includes('loan') || lower.includes('finance')) {
      botReply = `We currently offer Personal, Home, and Business loans starting at 3.49% APR. You can file an application directly in the "Loans" module from the sidebar.`;
    } else if (lower.includes('card')) {
      botReply = `You have ${BSB.cards.length} active cards. You can freeze/unfreeze cards or request new virtual/physical cards in the "Cards" module.`;
    } else if (lower.includes('tax') || lower.includes('refund')) {
      botReply = `Your IRS Tax Refund status for tax year 2025 is currently "processing". Estimated release date is July 1st, 2026.`;
    } else {
      botReply = `Thank you for your message. I've logged request regarding "${msgText.slice(0, 30)}...". Let me know if you need specific help with card freezing, balance checking, or loan products.`;
    }

    const agentMsg = {
      id: BSB.chatMessages.length + 1,
      sender: 'agent',
      name: 'Support',
      avatar: 'BS',
      message: botReply,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    BSB.chatMessages.push(agentMsg);
    if (thread) {
      thread.insertAdjacentHTML('beforeend', BSBComponents.chatMessage(agentMsg));
      BSBPages.scrollChatToBottom();
    }
  }, 1000);
};

window.BSBPages = BSBPages;
