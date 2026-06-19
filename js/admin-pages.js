// ============================================
// BRIGHT SPAN BANK — Admin Pages Module
// ============================================

const BSBAdmin = window.BSBAdmin || {};

// ====== STATE & HELPERS ======
BSBAdmin.state = {
  activeUserId: null,
  activeTicketId: BSB.supportTickets[0].id,
  selectedTxId: null
};

// ====== 1. ADMIN DASHBOARD PAGE ======
BSBAdmin.renderDashboard = () => {
  const stats = BSB.adminStats;
  const auditLogsHtml = BSB.adminAuditLogs.map(log => {
    let statusClass = 'badge-success';
    if (log.status === 'failed') statusClass = 'badge-danger';
    if (log.status === 'warning') statusClass = 'badge-warning';

    return `
      <div class="flex justify-between items-center border-b border-secondary pb-3 text-xs mb-3">
        <div>
          <strong class="block font-bold text-sm">${log.action}</strong>
          <span class="text-muted">${log.user} · IP: ${log.ip} · ${log.location}</span>
        </div>
        <div style="text-align:right">
          ${BSBComponents.badge(log.status, statusClass)}
          <div class="text-xxs text-muted mt-1">${BSB.formatDateTime(log.timestamp)}</div>
        </div>
      </div>
    `;
  }).join('');

  setTimeout(() => {
    const ctx = document.getElementById('admin-revenue-chart');
    if (ctx) {
      new Chart(ctx, {
        type: 'bar',
        data: {
          labels: BSB.monthlyData.labels,
          datasets: [
            {
              label: 'Monthly Net Revenue (USD)',
              data: BSB.adminMonthlyRevenue,
              backgroundColor: '#3b82f6',
              borderRadius: 6
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: { grid: { color: 'rgba(148, 163, 184, 0.1)' } },
            x: { grid: { display: false } }
          }
        }
      });
    }
  }, 50);

  return `
    ${BSBComponents.pageHeader({
      title: 'Admin Control Center',
      subtitle: 'Global system configuration, transaction audit boards, and user accounts overview.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'Admin Dashboard' }]
    })}

    <!-- Stats Row -->
    <div class="stats-grid">
      ${BSBComponents.statCard({ label: 'Total Registered Users', value: BSB.formatNumber(stats.totalUsers), icon: 'users', iconClass: 'blue' })}
      ${BSBComponents.statCard({ label: 'Total Funds Deposited', value: BSB.formatCurrency(stats.totalDeposits), icon: 'trending-up', iconClass: 'green' })}
      ${BSBComponents.statCard({ label: 'Total Funds Withdrawn', value: BSB.formatCurrency(stats.totalWithdrawals), icon: 'trending-down', iconClass: 'red' })}
      ${BSBComponents.statCard({ label: 'Gross Net Revenue', value: BSB.formatCurrency(stats.totalRevenue), icon: 'activity', iconClass: 'gold' })}
    </div>

    <!-- Main Admin Layout -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
      
      <!-- Chart and System Audit (Col-span 2) -->
      <div class="col-span-2 flex flex-col gap-6">
        <!-- Revenue Chart -->
        <div class="card">
          <div class="card-header"><h3>Monthly Revenue Growth</h3></div>
          <div class="card-body">
            <div style="position:relative; height:300px">
              <canvas id="admin-revenue-chart"></canvas>
            </div>
          </div>
        </div>

        <!-- Audit Board -->
        <div class="card">
          <div class="card-header justify-between flex items-center">
            <h3>Security & Audit Log Board</h3>
            <button class="btn btn-ghost btn-sm" onclick="BSBAdmin.flushAuditLogs()">Clear Logs</button>
          </div>
          <div class="card-body" id="admin-audit-board-list">
            ${auditLogsHtml}
          </div>
        </div>
      </div>

      <!-- Quick Operations and Targets -->
      <div class="flex flex-col gap-6">
        <div class="card card-accent blue">
          <div class="card-header"><h3>Operations Queue</h3></div>
          <div class="card-body flex flex-col gap-3">
            <button class="btn btn-secondary w-full text-left flex justify-between btn-sm" onclick="BSBApp.navigate('admin-loans')">
              <span>Review Loan Requests</span>
              <span class="badge badge-warning">Pending</span>
            </button>
            <button class="btn btn-secondary w-full text-left flex justify-between btn-sm" onclick="BSBApp.navigate('admin-grants')">
              <span>Review Grant claims</span>
              <span class="badge badge-warning">Pending</span>
            </button>
            <button class="btn btn-secondary w-full text-left flex justify-between btn-sm" onclick="BSBApp.navigate('admin-tax-refunds')">
              <span>Review Tax Refunds</span>
              <span class="badge badge-warning">Pending</span>
            </button>
            <button class="btn btn-secondary w-full text-left flex justify-between btn-sm" onclick="BSBApp.navigate('admin-support')">
              <span>Respond to Support Tickets</span>
              <span class="badge badge-info">Tickets</span>
            </button>
          </div>
        </div>

        <!-- Fast System Config -->
        <div class="card">
          <div class="card-header"><h3>System Health</h3></div>
          <div class="card-body">
            <div class="flex justify-between items-center text-xs text-muted mb-2">
              <span>API Server Gateway</span>
              <strong class="text-success">HEALTHY (99.98% uptime)</strong>
            </div>
            <div class="flex justify-between items-center text-xs text-muted mb-2">
              <span>Database Sync</span>
              <strong class="text-success">ONLINE</strong>
            </div>
            <div class="flex justify-between items-center text-xs text-muted mb-3">
              <span>Verification Board queue</span>
              <strong>${stats.pendingRequests} records</strong>
            </div>
            ${BSBComponents.progressBar(92, 'green')}
          </div>
        </div>
      </div>

    </div>
  `;
};

BSBAdmin.flushAuditLogs = () => {
  BSB.adminAuditLogs = [];
  const list = document.getElementById('admin-audit-board-list');
  if (list) list.innerHTML = `<p class="text-xs text-muted">Audit logs cleared.</p>`;
  BSBComponents.toast('Logs Cleared', 'Security logs have been flushed.', 'info');
};

// ====== 2. USER MANAGEMENT PAGE ======
BSBAdmin.renderUsers = () => {
  setTimeout(() => {
    BSBAdmin.filterUsers();
  }, 50);

  return `
    ${BSBComponents.pageHeader({
      title: 'Global User Accounts',
      subtitle: 'Manage profile details, switch account statuses, or manually credit balances.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'User Management' }],
      actions: `
        <button class="btn btn-primary" onclick="BSBComponents.openModal('admin-new-user-modal')">Create New User</button>
      `
    })}

    <!-- Toolbar Filters -->
    <div class="card mb-6">
      <div class="card-body flex flex-col md:flex-row gap-4 justify-between items-center">
        <div class="input-wrapper w-full md:w-80">
          <svg style="position:absolute;left:10px;top:50%;transform:translateY(-50%);color:var(--text-secondary)" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><use href="#icon-search"/></svg>
          <input type="text" id="admin-user-search" class="w-full pl-10" placeholder="Search user name or email..." oninput="BSBAdmin.filterUsers()">
        </div>
        <div class="flex gap-3 w-full md:w-auto justify-end">
          <select id="admin-user-status-filter" class="form-select select-field" onchange="BSBAdmin.filterUsers()">
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Users Table -->
    <div class="card">
      <div class="card-body p-0">
        <div class="data-table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>User ID</th>
                <th>Name / Email</th>
                <th>KYC Level</th>
                <th>Total Balance</th>
                <th>Joined Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody id="admin-users-table-body">
              <!-- Dynamically populated -->
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Edit User Modal -->
    ${BSBComponents.modal({
      id: 'admin-edit-user-modal',
      title: 'Modify User Profile Details',
      body: `
        <div id="admin-edit-user-form-content"></div>
      `
    })}

    <!-- Create User Modal -->
    ${BSBComponents.modal({
      id: 'admin-new-user-modal',
      title: 'Register New Customer Profile',
      body: `
        <form onsubmit="BSBAdmin.handleCreateUser(event)">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="form-group">
              <label>First Name</label>
              <input type="text" id="admin-nu-first" class="w-full" required placeholder="John">
            </div>
            <div class="form-group">
              <label>Last Name</label>
              <input type="text" id="admin-nu-last" class="w-full" required placeholder="Doe">
            </div>
          </div>
          <div class="form-group mt-3">
            <label>Email Address</label>
            <input type="email" id="admin-nu-email" class="w-full" required placeholder="john.doe@email.com">
          </div>
          <div class="form-group mt-3">
            <label>Initial Deposit (USD)</label>
            <input type="number" id="admin-nu-balance" class="w-full" required placeholder="1000.00" value="0.00">
          </div>
          <button type="submit" class="btn btn-primary w-full mt-4">Complete Registration</button>
        </form>
      `
    })}
  `;
};

BSBAdmin.filterUsers = () => {
  const query = document.getElementById('admin-user-search')?.value.toLowerCase() || '';
  const statusFilter = document.getElementById('admin-user-status-filter')?.value || 'all';

  const filtered = BSB.adminUsers.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(query) || u.email.toLowerCase().includes(query);
    const matchesStatus = statusFilter === 'all' || u.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const tbody = document.getElementById('admin-users-table-body');
  if (!tbody) return;

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7">${BSBComponents.emptyState('users', 'No users found', 'Try checking filters or search parameters.')}</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(u => `
    <tr>
      <td class="font-bold text-xs">${u.id}</td>
      <td>
        <div>
          <div class="cell-bold">${u.name}</div>
          <div class="cell-muted text-xs">${u.email}</div>
        </div>
      </td>
      <td>${BSBComponents.badge(u.kyc, BSB.getStatusBadge(u.kyc))}</td>
      <td class="font-bold">${BSB.formatCurrency(u.balance)}</td>
      <td class="cell-muted text-xs">${BSB.formatDate(u.joined)}</td>
      <td>${BSBComponents.badge(u.status, BSB.getStatusBadge(u.status))}</td>
      <td>
        <div class="flex gap-2">
          <button class="btn btn-ghost btn-xs" onclick="BSBAdmin.openEditUser('${u.id}')">
            ${BSBComponents.icon('edit', 14)}
          </button>
          <button class="btn btn-ghost btn-xs text-danger" onclick="BSBAdmin.toggleUserSuspension('${u.id}')">
            ${BSBComponents.icon('shield', 14)} Toggle Block
          </button>
        </div>
      </td>
    </tr>
  `).join('');
};

BSBAdmin.openEditUser = (userId) => {
  BSBAdmin.state.activeUserId = userId;
  const u = BSB.adminUsers.find(x => x.id === userId);
  if (!u) return;

  const content = document.getElementById('admin-edit-user-form-content');
  if (content) {
    content.innerHTML = `
      <form onsubmit="BSBAdmin.handleEditUserSave(event)">
        <div class="form-group">
          <label>Full Name</label>
          <input type="text" id="admin-eu-name" class="w-full" required value="${u.name}">
        </div>
        <div class="form-group mt-3">
          <label>Email Address</label>
          <input type="email" id="admin-eu-email" class="w-full" required value="${u.email}">
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
          <div class="form-group">
            <label>KYC Level</label>
            <select id="admin-eu-kyc" class="w-full">
              <option value="basic" ${u.kyc === 'basic' ? 'selected' : ''}>Basic</option>
              <option value="pending" ${u.kyc === 'pending' ? 'selected' : ''}>Pending Verification</option>
              <option value="verified" ${u.kyc === 'verified' ? 'selected' : ''}>Verified</option>
            </select>
          </div>
          <div class="form-group">
            <label>Status</label>
            <select id="admin-eu-status" class="w-full">
              <option value="active" ${u.status === 'active' ? 'selected' : ''}>Active</option>
              <option value="suspended" ${u.status === 'suspended' ? 'selected' : ''}>Suspended</option>
              <option value="inactive" ${u.status === 'inactive' ? 'selected' : ''}>Inactive</option>
            </select>
          </div>
        </div>
        <div class="form-group mt-3">
          <label>Adjust Balance Manually (USD)</label>
          <input type="number" step="0.01" id="admin-eu-balance" class="w-full" value="${u.balance}">
        </div>
        <button type="submit" class="btn btn-primary w-full mt-4">Save Profile Changes</button>
      </form>
    `;
    BSBComponents.openModal('admin-edit-user-modal');
  }
};

BSBAdmin.handleEditUserSave = (event) => {
  event.preventDefault();
  const u = BSB.adminUsers.find(x => x.id === BSBAdmin.state.activeUserId);
  if (!u) return;

  const oldBalance = u.balance;
  
  u.name = document.getElementById('admin-eu-name').value;
  u.email = document.getElementById('admin-eu-email').value;
  u.kyc = document.getElementById('admin-eu-kyc').value;
  u.status = document.getElementById('admin-eu-status').value;
  u.balance = parseFloat(document.getElementById('admin-eu-balance').value);

  // If we are editing current logged-in customer, update their main session stats too
  if (u.id === BSB.currentUser.id) {
    BSB.currentUser.firstName = u.name.split(' ')[0];
    BSB.currentUser.lastName = u.name.split(' ')[1] || '';
    BSB.currentUser.email = u.email;
    BSB.currentUser.kycLevel = u.kyc === 'verified' ? 'advanced' : 'basic';
    BSB.currentUser.balance = u.balance;
    BSB.currentUser.availableBalance = u.balance * 0.97; // Keep safe boundary
  }

  // Log audit
  if (oldBalance !== u.balance) {
    BSB.adminAuditLogs.unshift({
      id: 'LOG-' + Math.floor(100 + Math.random() * 900),
      action: 'Balance Adjusted',
      user: `Admin`,
      ip: '127.0.0.1',
      location: 'Localhost',
      timestamp: new Date().toISOString(),
      status: 'success'
    });
  }

  BSBComponents.closeModal('admin-edit-user-modal');
  BSBComponents.toast('Profile Updated', 'Customer record updated successfully', 'success');
  BSBAdmin.filterUsers();
};

BSBAdmin.toggleUserSuspension = (userId) => {
  const u = BSB.adminUsers.find(x => x.id === userId);
  if (u) {
    u.status = u.status === 'suspended' ? 'active' : 'suspended';
    BSBComponents.toast('Security Action', `User ${u.name} is now ${u.status}`, u.status === 'suspended' ? 'warning' : 'success');
    BSBAdmin.filterUsers();
  }
};

BSBAdmin.handleCreateUser = (event) => {
  event.preventDefault();
  const first = document.getElementById('admin-nu-first').value;
  const last = document.getElementById('admin-nu-last').value;
  const email = document.getElementById('admin-nu-email').value;
  const balance = parseFloat(document.getElementById('admin-nu-balance').value);

  const newUser = {
    id: 'USR-00' + (BSB.adminUsers.length + 1),
    name: `${first} ${last}`,
    email: email,
    role: 'customer',
    status: 'active',
    balance: balance,
    kyc: 'basic',
    joined: new Date().toISOString().slice(0, 10),
    lastLogin: '-'
  };

  BSB.adminUsers.push(newUser);
  BSBComponents.closeModal('admin-new-user-modal');
  BSBComponents.toast('User Created', `Account for ${first} registered!`, 'success');
  BSBAdmin.filterUsers();
};

// ====== 3. ACCOUNT MANAGEMENT PAGE ======
BSBAdmin.renderAccounts = () => {
  return `
    ${BSBComponents.pageHeader({
      title: 'Limit & Wallet Configuration',
      subtitle: 'Review and adjust deposit boundaries or maximum account transaction limits.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'Account Limits' }]
    })}

    <div class="card">
      <div class="card-body p-0">
        <div class="data-table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Account Class</th>
                <th>Wallet Balance</th>
                <th>Daily Limit Cap</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${BSB.adminUsers.map(u => {
                const limit = u.id === BSB.currentUser.id ? BSB.currentUser.accountLimit : 50000;
                return `
                  <tr>
                    <td>
                      <div class="cell-bold">${u.name}</div>
                      <div class="cell-muted text-xs">${u.id}</div>
                    </td>
                    <td>${BSBComponents.badge(u.id === BSB.currentUser.id ? 'Premium Account' : 'Savings Wallet', 'badge-neutral')}</td>
                    <td class="font-bold">${BSB.formatCurrency(u.balance)}</td>
                    <td><strong>${BSB.formatCurrency(limit)}</strong></td>
                    <td>
                      <button class="btn btn-secondary btn-xs" onclick="BSBAdmin.openLimitAdjust('${u.id}', ${limit})">
                        Adjust Limits
                      </button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Adjust Limit Modal -->
    ${BSBComponents.modal({
      id: 'admin-limit-modal',
      title: 'Adjust Customer Account Limits',
      body: `
        <form onsubmit="BSBAdmin.handleLimitSave(event)">
          <div class="form-group">
            <label>Maximum Daily Limit (USD)</label>
            <input type="number" id="admin-limit-value" class="w-full" required>
          </div>
          <button type="submit" class="btn btn-primary w-full mt-4">Confirm Settings</button>
        </form>
      `
    })}
  `;
};

BSBAdmin.openLimitAdjust = (userId, currentLimit) => {
  BSBAdmin.state.activeUserId = userId;
  const input = document.getElementById('admin-limit-value');
  if (input) input.value = currentLimit;
  BSBComponents.openModal('admin-limit-modal');
};

BSBAdmin.handleLimitSave = (event) => {
  event.preventDefault();
  const limit = parseFloat(document.getElementById('admin-limit-value').value);

  if (BSBAdmin.state.activeUserId === BSB.currentUser.id) {
    BSB.currentUser.accountLimit = limit;
  }

  BSBComponents.closeModal('admin-limit-modal');
  BSBComponents.toast('Limit Cap Saved', `Daily transaction cap adjusted.`, 'success');
  BSBApp.renderPage();
};

// ====== 4. TRANSACTION MANAGEMENT PAGE ======
BSBAdmin.renderTransactions = () => {
  setTimeout(() => {
    BSBAdmin.filterTxQueue();
  }, 50);

  return `
    ${BSBComponents.pageHeader({
      title: 'System Audit Portal',
      subtitle: 'Monitor all transactions and manage approval triggers for large fund operations.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'Audit board' }]
    })}

    <!-- Filters -->
    <div class="card mb-6">
      <div class="card-body flex flex-col md:flex-row gap-4 justify-between items-center">
        <div class="input-wrapper w-full md:w-80">
          <svg style="position:absolute;left:10px;top:50%;transform:translateY(-50%);color:var(--text-secondary)" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><use href="#icon-search"/></svg>
          <input type="text" id="admin-tx-search" class="w-full pl-10" placeholder="Search reference..." oninput="BSBAdmin.filterTxQueue()">
        </div>
        <div class="flex gap-3 w-full md:w-auto">
          <select id="admin-tx-status" class="form-select select-field" onchange="BSBAdmin.filterTxQueue()">
            <option value="all">All Statuses</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Tx Table -->
    <div class="card">
      <div class="card-body p-0">
        <div class="data-table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>TX ID</th>
                <th>Description</th>
                <th>Method</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody id="admin-tx-table-body">
              <!-- filled dynamically -->
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
};

BSBAdmin.filterTxQueue = () => {
  const query = document.getElementById('admin-tx-search')?.value.toLowerCase() || '';
  const statusFilter = document.getElementById('admin-tx-status')?.value || 'all';

  const filtered = BSB.transactions.filter(tx => {
    const matchesSearch = tx.id.toLowerCase().includes(query) || tx.reference.toLowerCase().includes(query) || tx.description.toLowerCase().includes(query);
    const matchesStatus = statusFilter === 'all' || tx.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const tbody = document.getElementById('admin-tx-table-body');
  if (!tbody) return;

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7">${BSBComponents.emptyState('activity', 'No transactions logged', 'System ledger is currently empty.')}</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(tx => {
    const actionBtn = tx.status === 'pending' ? `
      <button class="btn btn-success btn-xs" onclick="BSBAdmin.approveTx('${tx.id}')">Approve</button>
      <button class="btn btn-danger btn-xs" onclick="BSBAdmin.rejectTx('${tx.id}')">Reject</button>
    ` : '-';

    return `
      <tr>
        <td class="font-bold text-xs">${tx.id}</td>
        <td>
          <div class="cell-bold">${tx.description}</div>
          <div class="cell-muted text-xxs">${tx.reference}</div>
        </td>
        <td>${tx.method}</td>
        <td class="font-semibold ${tx.amount > 0 ? 'text-success' : 'text-danger'}">${tx.amount > 0 ? '+' : ''}${BSB.formatCurrency(tx.amount)}</td>
        <td class="cell-muted text-xs">${BSB.formatDateTime(tx.date)}</td>
        <td>${BSBComponents.badge(tx.status, BSB.getStatusBadge(tx.status))}</td>
        <td><div class="flex gap-1">${actionBtn}</div></td>
      </tr>
    `;
  }).join('');
};

BSBAdmin.approveTx = (txId) => {
  const tx = BSB.transactions.find(x => x.id === txId);
  if (tx) {
    tx.status = 'completed';
    // If it was pending deposit, credit the user
    if (tx.type === 'deposit') {
      BSB.currentUser.balance += Math.abs(tx.amount);
      BSB.currentUser.availableBalance += Math.abs(tx.amount);
    }
    BSBComponents.toast('Transaction Approved', `Tx ${txId} approved successfully.`, 'success');
    BSBAdmin.filterTxQueue();
  }
};

BSBAdmin.rejectTx = (txId) => {
  const tx = BSB.transactions.find(x => x.id === txId);
  if (tx) {
    tx.status = 'failed';
    // Revert balance if it was pending deduction transfer
    if (tx.type === 'transfer' || tx.type === 'withdrawal') {
      BSB.currentUser.balance += Math.abs(tx.amount);
      BSB.currentUser.availableBalance += Math.abs(tx.amount);
    }
    BSBComponents.toast('Transaction Rejected', `Tx ${txId} marked as failed.`, 'warning');
    BSBAdmin.filterTxQueue();
  }
};

// ====== 5. CARD MANAGEMENT PAGE ======
BSBAdmin.renderCards = () => {
  return `
    ${BSBComponents.pageHeader({
      title: 'Global Card Index',
      subtitle: 'Audit physical/virtual card networks and lock fraudulent card records.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'Cards Audit' }]
    })}

    <div class="card">
      <div class="card-body p-0">
        <div class="data-table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>Card ID</th>
                <th>Holder / Network</th>
                <th>Card Number</th>
                <th>Current Balance</th>
                <th>Limit</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${BSB.cards.map(card => `
                <tr>
                  <td class="font-bold text-xs">${card.id}</td>
                  <td>
                    <div class="cell-bold">${card.holder}</div>
                    <div class="cell-muted text-xxs">${card.type.toUpperCase()} · ${card.network}</div>
                  </td>
                  <td class="font-semibold text-xs">${card.number}</td>
                  <td class="font-bold">${BSB.formatCurrency(card.balance)}</td>
                  <td>${BSB.formatCurrency(card.limit)}</td>
                  <td>${BSBComponents.badge(card.status, BSB.getStatusBadge(card.status))}</td>
                  <td>
                    <button class="btn btn-secondary btn-xs" onclick="BSBAdmin.toggleCardLock('${card.id}')">
                      ${card.status === 'active' ? 'Block Card' : 'Unlock Card'}
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
};

BSBAdmin.toggleCardLock = (cardId) => {
  const card = BSB.cards.find(x => x.id === cardId);
  if (card) {
    card.status = card.status === 'active' ? 'frozen' : 'active';
    BSBComponents.toast('Security Alert', `Card status modified to ${card.status}`, 'warning');
    BSBApp.renderPage();
  }
};

// ====== 6. LOAN MANAGEMENT PAGE ======
BSBAdmin.renderLoans = () => {
  return `
    ${BSBComponents.pageHeader({
      title: 'Loans Underwriting Queue',
      subtitle: 'Assess claimant credit score risk indexes and approve mortgage/personal applications.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'Loan Underwriting' }]
    })}

    <div class="card">
      <div class="card-body p-0">
        <div class="data-table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>App ID</th>
                <th>User / Claimant</th>
                <th>Loan Product</th>
                <th>Value</th>
                <th>Term Cap</th>
                <th>Date Applied</th>
                <th>Status</th>
                <th>Underwrite</th>
              </tr>
            </thead>
            <tbody>
              ${BSB.loanApplications.map(loan => {
                const actionHtml = loan.status === 'pending' ? `
                  <button class="btn btn-success btn-xs" onclick="BSBAdmin.underwriteLoan('${loan.id}', 'approved')">Approve</button>
                  <button class="btn btn-danger btn-xs" onclick="BSBAdmin.underwriteLoan('${loan.id}', 'rejected')">Reject</button>
                ` : '-';
                return `
                  <tr>
                    <td class="font-bold text-xs">${loan.id}</td>
                    <td>Alexander Mitchell</td>
                    <td>${loan.type}</td>
                    <td class="font-bold">${BSB.formatCurrency(loan.amount)}</td>
                    <td>${loan.term}</td>
                    <td>${BSB.formatDate(loan.appliedDate)}</td>
                    <td>${BSBComponents.badge(loan.status, BSB.getStatusBadge(loan.status))}</td>
                    <td><div class="flex gap-1">${actionHtml}</div></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
};

BSBAdmin.underwriteLoan = (loanId, outcome) => {
  const app = BSB.loanApplications.find(x => x.id === loanId);
  if (app) {
    app.status = outcome;
    if (outcome === 'approved') {
      BSB.currentUser.balance += app.amount;
      BSB.currentUser.availableBalance += app.amount;

      // Add audit log deposit
      BSB.transactions.unshift({
        id: 'TXN-' + Math.floor(10000 + Math.random() * 90000),
        type: 'deposit',
        method: 'Loan Deposit',
        amount: app.amount,
        currency: 'USD',
        status: 'completed',
        description: `Loan payout - App Ref: ${loanId}`,
        reference: 'REF-LN-' + loanId,
        date: new Date().toISOString().slice(0, 19),
        recipient: null
      });
    }

    BSBComponents.toast('Loan Decision Recorded', `Application ${loanId} is ${outcome}`, outcome === 'approved' ? 'success' : 'warning');
    BSBApp.renderPage();
  }
};

// ====== 7. GRANT MANAGEMENT PAGE ======
BSBAdmin.renderGrants = () => {
  return `
    ${BSBComponents.pageHeader({
      title: 'Federal/Corporate Grants Approval Board',
      subtitle: 'Review small business and educational proposals and approve direct payouts.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'Grants Board' }]
    })}

    <div class="card">
      <div class="card-body p-0">
        <div class="data-table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>App ID</th>
                <th>Claimant Entity</th>
                <th>Project Sector</th>
                <th>Grant Value</th>
                <th>Filed Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${BSB.grantApplications.map(g => {
                const actionHtml = g.status === 'pending' ? `
                  <button class="btn btn-success btn-xs" onclick="BSBAdmin.approveGrant('${g.id}')">Approve Payout</button>
                  <button class="btn btn-danger btn-xs" onclick="BSBAdmin.rejectGrant('${g.id}')">Reject claim</button>
                ` : '-';
                return `
                  <tr>
                    <td class="font-bold text-xs">${g.id}</td>
                    <td>${g.name}</td>
                    <td>${g.purpose}</td>
                    <td class="font-bold text-success">${BSB.formatCurrency(g.amount)}</td>
                    <td>${BSB.formatDate(g.date)}</td>
                    <td>${BSBComponents.badge(g.status, BSB.getStatusBadge(g.status))}</td>
                    <td><div class="flex gap-1">${actionHtml}</div></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
};

BSBAdmin.approveGrant = (gId) => {
  const g = BSB.grantApplications.find(x => x.id === gId);
  if (g) {
    g.status = 'approved';
    BSB.currentUser.balance += g.amount;
    BSB.currentUser.availableBalance += g.amount;

    BSB.transactions.unshift({
      id: 'TXN-' + Math.floor(10000 + Math.random() * 90000),
      type: 'deposit',
      method: 'Grant payout',
      amount: g.amount,
      currency: 'USD',
      status: 'completed',
      description: `Grant Disbursed - Ref: ${gId}`,
      reference: 'REF-GRT-' + gId,
      date: new Date().toISOString().slice(0, 19),
      recipient: null
    });

    BSBComponents.toast('Grant Approved', `Payout of $${g.amount} disbursed to claimant.`, 'success');
    BSBApp.renderPage();
  }
};

BSBAdmin.rejectGrant = (gId) => {
  const g = BSB.grantApplications.find(x => x.id === gId);
  if (g) {
    g.status = 'rejected';
    BSBComponents.toast('Grant Rejected', `Grant request ${gId} marked as rejected.`, 'warning');
    BSBApp.renderPage();
  }
};

// ====== 8. TAX REFUND MANAGEMENT PAGE ======
BSBAdmin.renderTaxRefunds = () => {
  return `
    ${BSBComponents.pageHeader({
      title: 'Tax Refund Claims Audit',
      subtitle: 'Review tax year IRS claim audits and process state direct deposits.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'Tax Refunds Control' }]
    })}

    <div class="card">
      <div class="card-body p-0">
        <div class="data-table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>Refund ID</th>
                <th>Filing Year</th>
                <th>Claimant</th>
                <th>Claim Value</th>
                <th>Filing Date</th>
                <th>Status</th>
                <th>Disburse Payout</th>
              </tr>
            </thead>
            <tbody>
              ${BSB.taxRefunds.map(tr => {
                const actionHtml = tr.status === 'processing' ? `
                  <button class="btn btn-success btn-xs" onclick="BSBAdmin.approveTaxRefund('${tr.id}')">Approve Direct Deposit</button>
                  <button class="btn btn-danger btn-xs" onclick="BSBAdmin.rejectTaxRefund('${tr.id}')">Reject claim</button>
                ` : '-';
                return `
                  <tr>
                    <td class="font-bold text-xs">${tr.id}</td>
                    <td>${tr.year}</td>
                    <td>Alexander Mitchell</td>
                    <td class="font-bold text-success">${BSB.formatCurrency(tr.amount)}</td>
                    <td>${BSB.formatDate(tr.filedDate)}</td>
                    <td>${BSBComponents.badge(tr.status, BSB.getStatusBadge(tr.status))}</td>
                    <td><div class="flex gap-1">${actionHtml}</div></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
};

BSBAdmin.approveTaxRefund = (trId) => {
  const tr = BSB.taxRefunds.find(x => x.id === trId);
  if (tr) {
    tr.status = 'completed';
    tr.paidDate = new Date().toISOString().slice(0, 10);
    BSB.currentUser.balance += tr.amount;
    BSB.currentUser.availableBalance += tr.amount;

    BSB.transactions.unshift({
      id: 'TXN-' + Math.floor(10000 + Math.random() * 90000),
      type: 'deposit',
      method: 'IRS Refund',
      amount: tr.amount,
      currency: 'USD',
      status: 'completed',
      description: `IRS Refund Direct Deposit - Ref: ${trId}`,
      reference: 'REF-TAX-' + trId,
      date: new Date().toISOString().slice(0, 19),
      recipient: null
    });

    BSBComponents.toast('Refund Approved', `Direct deposit of $${tr.amount} sent to account.`, 'success');
    BSBApp.renderPage();
  }
};

BSBAdmin.rejectTaxRefund = (trId) => {
  const tr = BSB.taxRefunds.find(x => x.id === trId);
  if (tr) {
    tr.status = 'rejected';
    BSBComponents.toast('Refund Rejected', `Refund claim ${trId} marked as rejected.`, 'warning');
    BSBApp.renderPage();
  }
};

// ====== 9. DEPOSIT/WITHDRAWAL CONTROL PAGE ======
BSBAdmin.renderDeposits = () => {
  return `
    ${BSBComponents.pageHeader({
      title: 'Manual Deposit & Withdrawal Clearance Queue',
      subtitle: 'Authorise or flag manual bank wire operations or large BTC/crypto conversions.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'Clearing queue' }]
    })}

    <div class="card">
      <div class="card-body p-0">
        <div class="data-table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Operation</th>
                <th>Source/Dest</th>
                <th>Value</th>
                <th>Creation Date</th>
                <th>Status</th>
                <th>Approve Operation</th>
              </tr>
            </thead>
            <tbody>
              ${BSB.transactions.filter(t => t.status === 'pending').map(tx => `
                <tr>
                  <td class="font-bold text-xs">${tx.id}</td>
                  <td>${tx.type.toUpperCase()} via ${tx.method}</td>
                  <td class="text-xs">${tx.description}</td>
                  <td class="font-bold ${tx.amount > 0 ? 'text-success' : 'text-danger'}">${tx.amount > 0 ? '+' : ''}${BSB.formatCurrency(tx.amount)}</td>
                  <td class="cell-muted text-xs">${BSB.formatDateTime(tx.date)}</td>
                  <td>${BSBComponents.badge(tx.status, BSB.getStatusBadge(tx.status))}</td>
                  <td>
                    <div class="flex gap-2">
                      <button class="btn btn-success btn-xs" onclick="BSBAdmin.approveTx('${tx.id}')">Clear Payout</button>
                      <button class="btn btn-danger btn-xs" onclick="BSBAdmin.rejectTx('${tx.id}')">Flag fraud</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
};

// ====== 10. CURRENCY MANAGEMENT PAGE ======
BSBAdmin.renderCurrency = () => {
  return `
    ${BSBComponents.pageHeader({
      title: 'Global Currency & FX Rates Index',
      subtitle: 'Configure real-time swap exchange ratios for the multi-currency wallets.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'Currency Settings' }]
    })}

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <!-- List -->
      <div class="col-span-2 card">
        <div class="card-header"><h3>Active Currency Exchange Index</h3></div>
        <div class="card-body p-0">
          <div class="data-table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Index Flag</th>
                  <th>Currency Name</th>
                  <th>Current Sell Rate (vs USD)</th>
                  <th>Edit Rate</th>
                </tr>
              </thead>
              <tbody>
                ${BSB.currencies.map(c => `
                  <tr>
                    <td><span class="text-2xl">${c.flag}</span> <strong>${c.code}</strong></td>
                    <td>${c.name}</td>
                    <td id="rate-cell-${c.code}">1 USD = ${c.rate} ${c.code}</td>
                    <td>
                      <button class="btn btn-secondary btn-xs" onclick="BSBAdmin.openRateForm('${c.code}', ${c.rate})">
                        Modify Rate
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Quick Edit Sidecard -->
      <div class="card">
        <div class="card-header"><h3>Edit Exchange Index</h3></div>
        <div class="card-body">
          <form onsubmit="BSBAdmin.handleRateSave(event)">
            <div class="form-group">
              <label>Target Currency</label>
              <input type="text" id="admin-fx-code" class="w-full bg-secondary" readonly>
            </div>
            <div class="form-group mt-3">
              <label>Exchange Rate (1 USD = ?)</label>
              <input type="number" step="0.0001" id="admin-fx-value" class="w-full" required>
            </div>
            <button type="submit" class="btn btn-primary w-full mt-4">Broadcast New Exchange Rate</button>
          </form>
        </div>
      </div>
    </div>
  `;
};

BSBAdmin.openRateForm = (code, currentRate) => {
  const codeEl = document.getElementById('admin-fx-code');
  const valEl = document.getElementById('admin-fx-value');

  if (codeEl) codeEl.value = code;
  if (valEl) valEl.value = currentRate;
};

BSBAdmin.handleRateSave = (event) => {
  event.preventDefault();
  const code = document.getElementById('admin-fx-code').value;
  const rate = parseFloat(document.getElementById('admin-fx-value').value);

  const curr = BSB.currencies.find(c => c.code === code);
  if (curr) {
    curr.rate = rate;
    BSBComponents.toast('Exchange Rate Updated', `1 USD is now ${rate} ${code}`, 'success');
    BSBApp.renderPage();
  }
};

// ====== 11. LIVE SUPPORT MANAGEMENT PAGE ======
BSBAdmin.renderSupport = () => {
  setTimeout(() => {
    BSBAdmin.renderSupportTicketDetails();
  }, 50);

  const ticketItemsHtml = BSB.supportTickets.map(t => {
    const activeClass = t.id === BSBAdmin.state.activeTicketId ? 'border-primary' : '';
    return `
      <div class="bg-secondary p-3 rounded border border-secondary mb-3 ${activeClass}" style="cursor:pointer; border: 2px solid ${t.id === BSBAdmin.state.activeTicketId ? 'var(--color-primary)' : 'transparent'}" onclick="BSBAdmin.selectSupportTicket('${t.id}')">
        <div class="flex justify-between items-center mb-1">
          <strong class="font-bold text-xs">${t.id}</strong>
          ${BSBComponents.badge(t.status, BSB.getStatusBadge(t.status))}
        </div>
        <div class="text-xs truncate font-bold text-bold">${t.subject}</div>
        <div class="text-xxs text-muted mt-1">Priority: ${t.priority.toUpperCase()}</div>
      </div>
    `;
  }).join('');

  return `
    ${BSBComponents.pageHeader({
      title: 'Live Support Resolution board',
      subtitle: 'Manage client communications and respond to active system tickets.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'Support Queue' }]
    })}

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <!-- Ticket Queue list -->
      <div class="card" style="max-height: 520px; overflow-y: auto">
        <div class="card-header"><h3>Active Ticket Inbox</h3></div>
        <div class="card-body">
          ${ticketItemsHtml}
        </div>
      </div>

      <!-- Ticket Chat thread (Col-span 2) -->
      <div class="col-span-2 card flex flex-col" style="min-height:480px">
        <div class="card-header border-b border-secondary justify-between flex items-center">
          <h3 id="support-active-title">Ticket details</h3>
          <span class="badge badge-info" id="support-active-id">TKT-892</span>
        </div>
        
        <div class="card-body flex-1 overflow-y-auto p-4 flex flex-col gap-3 bg-secondary" id="support-chat-thread" style="background:var(--bg-secondary)">
          <!-- Dynamic logs -->
        </div>

        <div class="card-footer border-t border-secondary p-3">
          <form onsubmit="BSBAdmin.handleSupportResponseSubmit(event)" class="flex gap-2">
            <input type="text" id="support-response-msg" class="w-full text-sm" required placeholder="Type support response message...">
            <button type="submit" class="btn btn-primary px-4">Send Reply</button>
          </form>
        </div>
      </div>

    </div>
  `;
};

BSBAdmin.selectSupportTicket = (ticketId) => {
  BSBAdmin.state.activeTicketId = ticketId;
  BSBApp.renderPage();
};

BSBAdmin.renderSupportTicketDetails = () => {
  const t = BSB.supportTickets.find(x => x.id === BSBAdmin.state.activeTicketId) || BSB.supportTickets[0];
  if (!t) return;

  document.getElementById('support-active-title').textContent = t.subject;
  document.getElementById('support-active-id').textContent = t.id;

  const thread = document.getElementById('support-chat-thread');
  if (thread) {
    thread.innerHTML = `
      <div class="chat-message received">
        <div class="msg-avatar">AM</div>
        <div>
          <div class="msg-bubble">Issue reported: <strong>${t.subject}</strong>. Requesting assistant guidance immediately.</div>
          <div class="msg-time">${t.created}</div>
        </div>
      </div>
      
      ${t.status === 'resolved' ? `
        <div class="chat-message sent">
          <div class="msg-avatar">BS</div>
          <div>
            <div class="msg-bubble">This ticket has been marked as resolved by admin. All issues settled.</div>
            <div class="msg-time">System Message</div>
          </div>
        </div>
      ` : ''}
    `;
  }
};

BSBAdmin.handleSupportResponseSubmit = (event) => {
  event.preventDefault();
  const input = document.getElementById('support-response-msg');
  if (!input) return;

  const msgText = input.value.trim();
  if (!msgText) return;

  const t = BSB.supportTickets.find(x => x.id === BSBAdmin.state.activeTicketId);
  if (t) {
    t.status = 'resolved';
    t.lastReply = 'Just now';

    BSBComponents.toast('Reply Sent', 'Ticket has been marked as resolved.', 'success');
    input.value = '';
    BSBApp.renderPage();
  }
};

// ====== 12. CMS & CONTENT PAGE ======
BSBAdmin.renderCMS = () => {
  return `
    ${BSBComponents.pageHeader({
      title: 'CMS Portal & Content Control',
      subtitle: 'Post announcements, configure FAQs, and modify login welcome banners.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'CMS Configuration' }]
    })}

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      <!-- Notice Board -->
      <div class="card">
        <div class="card-header"><h3>Dashboard Broadcast Alert</h3></div>
        <div class="card-body">
          <form onsubmit="event.preventDefault(); BSBComponents.toast('Announcement Posted', 'Dashboard notice updated globally.', 'success');">
            <div class="form-group">
              <label>Alert Message Banner</label>
              <textarea class="w-full" rows="3" required placeholder="Maintenance warning, corporate notices etc.">Scheduled Database Audit on June 20th, 02:00 UTC. System might experience momentary delays.</textarea>
            </div>
            <div class="form-group mt-3">
              <label>Banner Style Accent</label>
              <select class="w-full">
                <option value="warning">Orange Warning Alert</option>
                <option value="info">Blue Info Alert</option>
                <option value="danger">Red Emergency Alert</option>
              </select>
            </div>
            <button type="submit" class="btn btn-primary w-full mt-4">Save Broadcast Notice</button>
          </form>
        </div>
      </div>

      <!-- FAQ Creator -->
      <div class="card">
        <div class="card-header"><h3>Publish FAQ Article</h3></div>
        <div class="card-body">
          <form onsubmit="BSBAdmin.handleFAQPublish(event)">
            <div class="form-group">
              <label>FAQ Question</label>
              <input type="text" id="cms-faq-q" class="w-full" required placeholder="What is ...?">
            </div>
            <div class="form-group mt-3">
              <label>FAQ Answer Article</label>
              <textarea id="cms-faq-a" class="w-full" rows="4" required placeholder="Provide answers here..."></textarea>
            </div>
            <button type="submit" class="btn btn-primary w-full mt-4">Publish to Help Center</button>
          </form>
        </div>
      </div>

    </div>
  `;
};

BSBAdmin.handleFAQPublish = (event) => {
  event.preventDefault();
  const q = document.getElementById('cms-faq-q').value;
  const a = document.getElementById('cms-faq-a').value;

  BSB.faqs.unshift({ q, a });
  BSBComponents.toast('FAQ Added', 'New article added to the Help Center FAQ library', 'success');
  
  document.getElementById('cms-faq-q').value = '';
  document.getElementById('cms-faq-a').value = '';
};

// ====== 13. SECURITY CENTER PAGE ======
BSBAdmin.renderSecurity = () => {
  return `
    ${BSBComponents.pageHeader({
      title: 'Global Security & Operations Center',
      subtitle: 'Monitor authentication attempts, revoke active sessions, and activate lock nodes.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'Security Center' }]
    })}

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <!-- Metrics -->
      <div class="card">
        <div class="card-header"><h3>Authentication Analytics</h3></div>
        <div class="card-body flex flex-col gap-4">
          <div class="flex justify-between items-center text-xs text-muted pb-2 border-b border-secondary">
            <span>2FA Adoption Rate</span>
            <strong class="text-success text-sm">94.8%</strong>
          </div>
          <div class="flex justify-between items-center text-xs text-muted pb-2 border-b border-secondary">
            <span>Active Client Sessions</span>
            <strong class="text-sm">1,208 nodes</strong>
          </div>
          <div class="flex justify-between items-center text-xs text-muted">
            <span>Failed Auth Attempts (24h)</span>
            <strong class="text-danger text-sm">42 events</strong>
          </div>
        </div>
      </div>

      <!-- Controls -->
      <div class="card card-accent red col-span-2">
        <div class="card-header"><h3>Emergency Security Operations</h3></div>
        <div class="card-body">
          <p class="text-xs text-muted mb-4">In the event of a system compromise or ledger audit discrepancy, you can invoke direct network operations. Proceed with extreme caution.</p>
          <div class="flex gap-4">
            <button class="btn btn-danger flex-1 btn-sm" onclick="BSBAdmin.triggerLockdown()">
              ${BSBComponents.icon('shield', 16)} Force Session Termination
            </button>
            <button class="btn btn-secondary flex-1 btn-sm" onclick="BSBComponents.toast('Clear Logs', 'Security index logs cleared.', 'info')">
              Flush firewall IP blocks
            </button>
          </div>
        </div>
      </div>

    </div>
  `;
};

BSBAdmin.triggerLockdown = () => {
  BSBComponents.toast('Security Lockdown Initiated', 'All active customer sessions have been terminated. Maintenance mode set to online.', 'warning');
};

// ====== 14. BROADCAST NOTIFICATIONS PAGE ======
BSBAdmin.renderNotifications = () => {
  return `
    ${BSBComponents.pageHeader({
      title: 'Push Alerts Broadcast Board',
      subtitle: 'Send direct alerts and messages to all client dashboard bars.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'Notifications Hub' }]
    })}

    <div class="card" style="max-width: 600px">
      <div class="card-header"><h3>Publish System Alert</h3></div>
      <div class="card-body">
        <form onsubmit="BSBAdmin.handleBroadcastSubmit(event)">
          <div class="form-group">
            <label>Notification Title</label>
            <input type="text" id="bc-title" class="w-full" required placeholder="Direct Deposit Complete...">
          </div>
          <div class="form-group mt-3">
            <label>Notification Message</label>
            <textarea id="bc-msg" class="w-full" rows="3" required placeholder="Statement available, maintenance info..."></textarea>
          </div>
          <div class="form-group mt-3">
            <label>Alert Icon Style</label>
            <select id="bc-style" class="w-full">
              <option value="success">Success Checkmark (Green)</option>
              <option value="info">Information Shield (Blue)</option>
              <option value="warning">Warning Alert (Yellow)</option>
            </select>
          </div>
          <button type="submit" class="btn btn-primary w-full mt-4">Send Broadcast</button>
        </form>
      </div>
    </div>
  `;
};

BSBAdmin.handleBroadcastSubmit = (event) => {
  event.preventDefault();
  const title = document.getElementById('bc-title').value;
  const msg = document.getElementById('bc-msg').value;
  const style = document.getElementById('bc-style').value;

  const newNotif = {
    id: BSB.notifications.length + 1,
    type: style,
    title: title,
    message: msg,
    time: 'Just now',
    read: false
  };

  BSB.notifications.unshift(newNotif);
  BSBComponents.toast('Broadcast Sent', 'Direct alert notification sent to all user dashboards.', 'success');

  document.getElementById('bc-title').value = '';
  document.getElementById('bc-msg').value = '';
};

// ====== 15. REPORTS & ANALYTICS PAGE ======
BSBAdmin.renderReports = () => {
  setTimeout(() => {
    const ctx = document.getElementById('admin-reports-chart');
    if (ctx) {
      new Chart(ctx, {
        type: 'line',
        data: {
          labels: BSB.monthlyData.labels,
          datasets: [
            {
              label: 'Gross Deposits volume (USD)',
              data: BSB.monthlyData.income.map(x => x * 10),
              borderColor: '#10b981',
              tension: 0.4
            },
            {
              label: 'Gross Withdrawals volume (USD)',
              data: BSB.monthlyData.expenses.map(x => x * 8),
              borderColor: '#ef4444',
              tension: 0.4
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'top' }
          }
        }
      });
    }
  }, 50);

  return `
    ${BSBComponents.pageHeader({
      title: 'System Reports & Ledger Audit',
      subtitle: 'Compile comprehensive reports on deposit growth, fee indexes and user verification audits.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'Reports Hub' }],
      actions: `
        <button class="btn btn-secondary" onclick="BSBComponents.toast('Download', 'PDF Report Compiled and Downloaded', 'success')">Compile PDF Summary</button>
      `
    })}

    <div class="card">
      <div class="card-header"><h3>Audit Volumes Analytics</h3></div>
      <div class="card-body">
        <div style="position:relative; height:320px">
          <canvas id="admin-reports-chart"></canvas>
        </div>
      </div>
    </div>
  `;
};

// ====== 16. SYSTEM SETTINGS PAGE ======
BSBAdmin.renderSystemSettings = () => {
  return `
    ${BSBComponents.pageHeader({
      title: 'Global Core Settings',
      subtitle: 'Tweak authentication parameters, registration allowances, and server flags.',
      breadcrumb: [{ label: 'Home', href: '#/' }, { label: 'System Settings' }]
    })}

    <div class="card" style="max-width: 600px">
      <div class="card-header"><h3>Settings Controls</h3></div>
      <div class="card-body flex flex-col gap-4">
        ${BSBComponents.settingsItem({ title: 'Maintenance Mode', desc: 'Locks client access and suspends SPA routers', checked: false, id: 'sys-maintenance' })}
        ${BSBComponents.settingsItem({ title: 'New Customer Registrations', desc: 'Permit public user enrollment on landing shell', checked: true, id: 'sys-reg' })}
        ${BSBComponents.settingsItem({ title: 'Manual Review Payout Trigger', desc: 'Require admin clearance for payouts > $10,000', checked: true, id: 'sys-trigger' })}
        
        <div class="border-t border-secondary pt-4 mt-2">
          <button class="btn btn-primary w-full" onclick="BSBComponents.toast('Settings Saved', 'System configuration saved successfully', 'success')">Save Settings Changes</button>
        </div>
      </div>
    </div>
  `;
};

window.BSBAdmin = BSBAdmin;
