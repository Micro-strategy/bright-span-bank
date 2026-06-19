// ============================================
// BRIGHT SPAN BANK — Mock Data
// ============================================

const BSB = window.BSB || {};

BSB.currentUser = {
  id: 'USR-001',
  firstName: 'Alexander',
  lastName: 'Mitchell',
  email: 'alexander.mitchell@email.com',
  phone: '+1 (555) 234-5678',
  avatar: 'AM',
  role: 'customer', // 'customer' or 'admin'
  accountNumber: '2847 1093 5621',
  accountType: 'Premium Savings',
  currency: 'USD',
  balance: 84592.37,
  availableBalance: 82150.00,
  accountLimit: 100000.00,
  joinDate: '2023-06-15',
  kycLevel: 'advanced',
  twoFactorEnabled: true,
  notificationsEnabled: true,
  country: 'United States',
  address: '142 Wall Street, New York, NY 10005',
};

BSB.monthlyDeposits = 12480.00;
BSB.monthlyExpenses = 7325.50;
BSB.totalTransactionVolume = 458920.75;

BSB.transactions = [
  { id: 'TXN-78291', type: 'deposit', method: 'Bank Transfer', amount: 5200.00, currency: 'USD', status: 'completed', description: 'Salary Deposit - TechCorp Inc.', reference: 'REF-SAL-78291', date: '2026-06-18T14:30:00', recipient: null },
  { id: 'TXN-78290', type: 'withdrawal', method: 'ATM', amount: -350.00, currency: 'USD', status: 'completed', description: 'ATM Withdrawal - Chase ATM Manhattan', reference: 'REF-ATM-78290', date: '2026-06-18T10:15:00', recipient: null },
  { id: 'TXN-78289', type: 'transfer', method: 'Local Transfer', amount: -1200.00, currency: 'USD', status: 'completed', description: 'Rent Payment - Jun 2026', reference: 'REF-TRF-78289', date: '2026-06-17T16:45:00', recipient: 'Sarah Johnson' },
  { id: 'TXN-78288', type: 'deposit', method: 'Crypto', amount: 2840.00, currency: 'USD', status: 'pending', description: 'BTC Conversion Deposit', reference: 'REF-CRY-78288', date: '2026-06-17T09:20:00', recipient: null },
  { id: 'TXN-78287', type: 'transfer', method: 'International', amount: -3500.00, currency: 'USD', status: 'completed', description: 'Wire Transfer to London Office', reference: 'REF-INT-78287', date: '2026-06-16T11:30:00', recipient: 'British Holdings Ltd' },
  { id: 'TXN-78286', type: 'withdrawal', method: 'Bank', amount: -800.00, currency: 'USD', status: 'failed', description: 'Failed Withdrawal - Insufficient Auth', reference: 'REF-WTH-78286', date: '2026-06-16T08:00:00', recipient: null },
  { id: 'TXN-78285', type: 'deposit', method: 'Card', amount: 1500.00, currency: 'USD', status: 'completed', description: 'Card Deposit - Visa ****4521', reference: 'REF-CRD-78285', date: '2026-06-15T15:20:00', recipient: null },
  { id: 'TXN-78284', type: 'transfer', method: 'Local Transfer', amount: -420.00, currency: 'USD', status: 'completed', description: 'Utility Payment - ConEd Electric', reference: 'REF-UTL-78284', date: '2026-06-15T12:10:00', recipient: 'ConEd Electric' },
  { id: 'TXN-78283', type: 'deposit', method: 'Bank Transfer', amount: 8000.00, currency: 'USD', status: 'completed', description: 'Investment Return - Q2 Dividend', reference: 'REF-INV-78283', date: '2026-06-14T09:00:00', recipient: null },
  { id: 'TXN-78282', type: 'transfer', method: 'PayPal', amount: -150.00, currency: 'USD', status: 'pending', description: 'Freelance Payment - Design Work', reference: 'REF-PPL-78282', date: '2026-06-14T07:45:00', recipient: 'Mike Chen' },
  { id: 'TXN-78281', type: 'withdrawal', method: 'International', amount: -2200.00, currency: 'USD', status: 'completed', description: 'International Wire - EUR Account', reference: 'REF-IWR-78281', date: '2026-06-13T14:30:00', recipient: null },
  { id: 'TXN-78280', type: 'deposit', method: 'Manual', amount: 15000.00, currency: 'USD', status: 'completed', description: 'Manual Deposit Approved - Admin', reference: 'REF-MAN-78280', date: '2026-06-12T10:00:00', recipient: null },
];

BSB.cards = [
  { id: 'CRD-001', type: 'physical', network: 'VISA', number: '4521 •••• •••• 7842', holder: 'ALEXANDER MITCHELL', expiry: '09/28', cvv: '***', balance: 42580.00, limit: 50000.00, status: 'active', gradient: 'gradient-1', spending: { thisMonth: 3240, lastMonth: 4100 } },
  { id: 'CRD-002', type: 'virtual', network: 'MASTERCARD', number: '5392 •••• •••• 1035', holder: 'ALEXANDER MITCHELL', expiry: '03/27', cvv: '***', balance: 18750.00, limit: 25000.00, status: 'active', gradient: 'gradient-2', spending: { thisMonth: 1850, lastMonth: 2300 } },
  { id: 'CRD-003', type: 'virtual', network: 'VISA', number: '4716 •••• •••• 3298', holder: 'ALEXANDER MITCHELL', expiry: '12/26', cvv: '***', balance: 5200.00, limit: 10000.00, status: 'frozen', gradient: 'gradient-3', spending: { thisMonth: 0, lastMonth: 920 } },
  { id: 'CRD-004', type: 'physical', network: 'AMEX', number: '3742 •••• •••• 5819', holder: 'ALEXANDER MITCHELL', expiry: '06/29', cvv: '***', balance: 31400.00, limit: 75000.00, status: 'active', gradient: 'gradient-4', spending: { thisMonth: 5670, lastMonth: 4890 } },
];

BSB.beneficiaries = [
  { id: 'BEN-001', name: 'Sarah Johnson', avatar: 'SJ', bank: 'Chase Bank', accountNumber: '****4521', color: '#3b82f6' },
  { id: 'BEN-002', name: 'Mike Chen', avatar: 'MC', bank: 'Bank of America', accountNumber: '****7832', color: '#8b5cf6' },
  { id: 'BEN-003', name: 'Emma Wilson', avatar: 'EW', bank: 'Wells Fargo', accountNumber: '****2198', color: '#06d6a0' },
  { id: 'BEN-004', name: 'James Brown', avatar: 'JB', bank: 'Citibank', accountNumber: '****6745', color: '#f59e0b' },
  { id: 'BEN-005', name: 'Lisa Park', avatar: 'LP', bank: 'TD Bank', accountNumber: '****3901', color: '#ef4444' },
  { id: 'BEN-006', name: 'David Kim', avatar: 'DK', bank: 'Capital One', accountNumber: '****8156', color: '#10b981' },
];

BSB.banks = [
  'Chase Bank', 'Bank of America', 'Wells Fargo', 'Citibank', 'TD Bank',
  'Capital One', 'PNC Financial', 'US Bancorp', 'Truist Financial', 'Goldman Sachs',
  'Morgan Stanley', 'HSBC', 'Barclays', 'Deutsche Bank', 'BNP Paribas'
];

BSB.currencies = [
  { code: 'USD', name: 'US Dollar', symbol: '$', flag: '🇺🇸', rate: 1.0000 },
  { code: 'EUR', name: 'Euro', symbol: '€', flag: '🇪🇺', rate: 0.9234 },
  { code: 'GBP', name: 'British Pound', symbol: '£', flag: '🇬🇧', rate: 0.7891 },
  { code: 'NGN', name: 'Nigerian Naira', symbol: '₦', flag: '🇳🇬', rate: 1520.50 },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', flag: '🇨🇦', rate: 1.3642 },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', flag: '🇦🇺', rate: 1.5478 },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'Fr', flag: '🇨🇭', rate: 0.8821 },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', flag: '🇯🇵', rate: 154.32 },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', flag: '🇨🇳', rate: 7.2480 },
  { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ', flag: '🇦🇪', rate: 3.6725 },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', flag: '🇮🇳', rate: 83.42 },
  { code: 'BRL', name: 'Brazilian Real', symbol: 'R$', flag: '🇧🇷', rate: 4.9721 },
  { code: 'ZAR', name: 'South African Rand', symbol: 'R', flag: '🇿🇦', rate: 18.65 },
  { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$', flag: '🇸🇬', rate: 1.3412 },
  { code: 'HKD', name: 'Hong Kong Dollar', symbol: 'HK$', flag: '🇭🇰', rate: 7.8210 },
];

BSB.paymentMethods = [
  { id: 'paypal', name: 'PayPal', icon: 'credit-card', color: '#0070ba' },
  { id: 'wire', name: 'Wire Transfer', icon: 'send', color: '#3b82f6' },
  { id: 'crypto', name: 'Cryptocurrency', icon: 'cpu', color: '#f59e0b' },
  { id: 'cashapp', name: 'Cash App', icon: 'dollar-sign', color: '#00d632' },
  { id: 'wise', name: 'Wise', icon: 'globe', color: '#9fe870' },
  { id: 'venmo', name: 'Venmo', icon: 'smartphone', color: '#3d95ce' },
  { id: 'zelle', name: 'Zelle', icon: 'zap', color: '#6d1ed4' },
  { id: 'skrill', name: 'Skrill', icon: 'shield', color: '#862165' },
  { id: 'revolut', name: 'Revolut', icon: 'refresh-cw', color: '#0075eb' },
  { id: 'alipay', name: 'Alipay', icon: 'shopping-bag', color: '#1677ff' },
];

BSB.loanProducts = [
  { id: 'personal', name: 'Personal Loans', icon: 'user', rate: '5.99%', maxAmount: 50000, term: '12-60 months', desc: 'Flexible personal financing for any purpose' },
  { id: 'home', name: 'Home Loans', icon: 'home', rate: '3.49%', maxAmount: 1000000, term: '15-30 years', desc: 'Competitive rates for your dream home' },
  { id: 'auto', name: 'Automobile Loans', icon: 'truck', rate: '4.29%', maxAmount: 100000, term: '24-84 months', desc: 'Drive your perfect vehicle today' },
  { id: 'business', name: 'Business Loans', icon: 'briefcase', rate: '6.49%', maxAmount: 500000, term: '12-120 months', desc: 'Fuel your business growth' },
  { id: 'mortgage', name: 'Joint Mortgage', icon: 'users', rate: '3.99%', maxAmount: 2000000, term: '15-30 years', desc: 'Joint financing for property acquisition' },
  { id: 'overdraft', name: 'Secured Overdraft', icon: 'shield', rate: '8.99%', maxAmount: 25000, term: 'Revolving', desc: 'Safety net linked to your deposits' },
  { id: 'health', name: 'Health Finance', icon: 'heart', rate: '4.99%', maxAmount: 75000, term: '6-48 months', desc: 'Medical expenses covered with care' },
];

BSB.loanApplications = [
  { id: 'LN-4521', type: 'Personal Loans', amount: 25000, rate: '5.99%', term: '36 months', status: 'approved', appliedDate: '2026-05-20', monthlyPayment: 760.55 },
  { id: 'LN-4520', type: 'Home Loans', amount: 450000, rate: '3.49%', term: '30 years', status: 'pending', appliedDate: '2026-06-10', monthlyPayment: 2018.41 },
];

BSB.chatMessages = [
  { id: 1, sender: 'agent', name: 'Support', avatar: 'BS', message: 'Welcome to Bright Span Bank! How can I help you today?', time: '10:00 AM' },
  { id: 2, sender: 'user', name: 'You', avatar: 'AM', message: 'I\'d like to know about international transfer fees.', time: '10:01 AM' },
  { id: 3, sender: 'agent', name: 'Support', avatar: 'BS', message: 'International transfers start at $15 for wire transfers. PayPal and Wise may have lower fees depending on the destination country. Would you like specific rates?', time: '10:02 AM' },
  { id: 4, sender: 'user', name: 'You', avatar: 'AM', message: 'Yes, specifically to the UK in GBP.', time: '10:03 AM' },
  { id: 5, sender: 'agent', name: 'Support', avatar: 'BS', message: 'For USD to GBP transfers: Wire Transfer is $25 + 0.5% fee. Wise offers $4.50 flat + mid-market rate. PayPal charges 3.5% + currency conversion. I\'d recommend Wise for the best value.', time: '10:04 AM' },
];

BSB.supportTickets = [
  { id: 'TKT-892', subject: 'Card declined at POS terminal', status: 'open', priority: 'high', created: '2026-06-18', lastReply: '2 hours ago' },
  { id: 'TKT-891', subject: 'Missing deposit from employer', status: 'in_progress', priority: 'medium', created: '2026-06-16', lastReply: '1 day ago' },
  { id: 'TKT-890', subject: 'Update mailing address', status: 'resolved', priority: 'low', created: '2026-06-10', lastReply: '5 days ago' },
];

BSB.faqs = [
  { q: 'How do I activate my new card?', a: 'Log in to your account, go to Cards Management, find your new card and click "Activate". You\'ll need to verify with your PIN and 2FA code.' },
  { q: 'What are the daily transfer limits?', a: 'Standard accounts have a $10,000 daily limit. Premium accounts enjoy up to $50,000 daily. You can request a temporary increase through your account manager.' },
  { q: 'How long do international transfers take?', a: 'Wire transfers typically take 2-5 business days. Wise and PayPal transfers are usually completed within 1-2 business days.' },
  { q: 'How do I set up Two-Factor Authentication?', a: 'Go to Settings > Security > Two-Factor Authentication and follow the setup wizard. We support authenticator apps and SMS verification.' },
  { q: 'Can I have multiple currency wallets?', a: 'Yes! Navigate to Currency Swap and you can create wallets in 15+ supported currencies with real-time exchange rates.' },
];

// Admin data
BSB.adminStats = {
  totalUsers: 48293,
  totalDeposits: 12847592.45,
  totalWithdrawals: 8392041.18,
  totalTransactions: 892451,
  totalRevenue: 1247892.67,
  pendingRequests: 342,
  activeLoans: 1847,
  activeGrants: 89,
};

BSB.adminUsers = [
  { id: 'USR-001', name: 'Alexander Mitchell', email: 'alexander.mitchell@email.com', role: 'customer', status: 'active', balance: 84592.37, kyc: 'verified', joined: '2023-06-15', lastLogin: '2026-06-18' },
  { id: 'USR-002', name: 'Maria Santos', email: 'maria.santos@email.com', role: 'customer', status: 'active', balance: 156320.80, kyc: 'verified', joined: '2022-11-03', lastLogin: '2026-06-18' },
  { id: 'USR-003', name: 'Chen Wei', email: 'chen.wei@email.com', role: 'customer', status: 'suspended', balance: 42100.00, kyc: 'pending', joined: '2024-01-20', lastLogin: '2026-06-10' },
  { id: 'USR-004', name: 'Oluwaseun Adeyemi', email: 'oluwaseun.a@email.com', role: 'customer', status: 'active', balance: 8920.50, kyc: 'verified', joined: '2024-08-12', lastLogin: '2026-06-17' },
  { id: 'USR-005', name: 'Sophie Laurent', email: 'sophie.laurent@email.com', role: 'customer', status: 'active', balance: 231450.00, kyc: 'verified', joined: '2021-03-28', lastLogin: '2026-06-18' },
  { id: 'USR-006', name: 'James O\'Brien', email: 'james.obrien@email.com', role: 'customer', status: 'active', balance: 67840.25, kyc: 'basic', joined: '2025-02-14', lastLogin: '2026-06-16' },
  { id: 'USR-007', name: 'Aisha Patel', email: 'aisha.patel@email.com', role: 'customer', status: 'inactive', balance: 1250.00, kyc: 'expired', joined: '2023-09-05', lastLogin: '2026-03-20' },
  { id: 'USR-008', name: 'Roberto Fernandez', email: 'roberto.f@email.com', role: 'customer', status: 'active', balance: 392100.60, kyc: 'verified', joined: '2020-07-19', lastLogin: '2026-06-18' },
];

BSB.adminAuditLogs = [
  { id: 'LOG-001', action: 'User Login', user: 'Alexander Mitchell', ip: '192.168.1.45', location: 'New York, US', timestamp: '2026-06-18T14:30:22', status: 'success' },
  { id: 'LOG-002', action: 'Transfer Approved', user: 'Admin (Sarah K.)', ip: '10.0.0.12', location: 'London, UK', timestamp: '2026-06-18T13:15:00', status: 'success' },
  { id: 'LOG-003', action: 'Failed Login Attempt', user: 'chen.wei@email.com', ip: '203.45.67.89', location: 'Shanghai, CN', timestamp: '2026-06-18T12:45:33', status: 'failed' },
  { id: 'LOG-004', action: 'KYC Document Uploaded', user: 'Oluwaseun Adeyemi', ip: '105.112.34.56', location: 'Lagos, NG', timestamp: '2026-06-18T11:20:00', status: 'success' },
  { id: 'LOG-005', action: 'Password Changed', user: 'Sophie Laurent', ip: '82.123.45.67', location: 'Paris, FR', timestamp: '2026-06-18T10:05:14', status: 'success' },
  { id: 'LOG-006', action: 'Suspicious Activity', user: 'Unknown', ip: '45.67.89.12', location: 'Unknown', timestamp: '2026-06-18T09:30:00', status: 'warning' },
  { id: 'LOG-007', action: 'Card Frozen', user: 'Admin (John D.)', ip: '10.0.0.15', location: 'New York, US', timestamp: '2026-06-17T16:45:00', status: 'success' },
  { id: 'LOG-008', action: 'Loan Application', user: 'Roberto Fernandez', ip: '177.234.56.78', location: 'São Paulo, BR', timestamp: '2026-06-17T14:20:00', status: 'success' },
];

BSB.monthlyData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  income: [9500, 11200, 10800, 12400, 11900, 12480, 0, 0, 0, 0, 0, 0],
  expenses: [6200, 7100, 6800, 7500, 6900, 7325, 0, 0, 0, 0, 0, 0],
};

BSB.adminMonthlyRevenue = [82400, 91200, 87600, 96400, 103200, 112800, 98400, 107600, 115200, 121800, 118400, 124789];
BSB.adminMonthlyUsers = [42100, 43200, 43800, 44500, 45200, 46100, 46800, 47200, 47600, 47900, 48100, 48293];

BSB.grantApplications = [
  { id: 'GRT-201', type: 'Individual', name: 'Alexander Mitchell', amount: 10000, purpose: 'Education Fund', status: 'pending', date: '2026-06-15' },
  { id: 'GRT-200', type: 'Company', name: 'TechStart LLC', amount: 50000, purpose: 'Small Business Development', status: 'approved', date: '2026-05-28' },
];

BSB.taxRefunds = [
  { id: 'TAX-301', year: '2025', amount: 3842.00, status: 'processing', filedDate: '2026-04-15', expectedDate: '2026-07-01' },
  { id: 'TAX-300', year: '2024', amount: 2918.50, status: 'completed', filedDate: '2025-04-12', paidDate: '2025-06-28' },
];

BSB.exchangeHistory = [
  { id: 'EXC-101', from: 'USD', to: 'EUR', fromAmount: 5000, toAmount: 4617, rate: 0.9234, date: '2026-06-16T10:30:00', status: 'completed' },
  { id: 'EXC-100', from: 'USD', to: 'GBP', fromAmount: 3000, toAmount: 2367.30, rate: 0.7891, date: '2026-06-12T14:15:00', status: 'completed' },
  { id: 'EXC-099', from: 'EUR', to: 'JPY', fromAmount: 2000, toAmount: 334128, rate: 167.064, date: '2026-06-08T09:45:00', status: 'completed' },
];

BSB.notifications = [
  { id: 1, type: 'success', title: 'Transfer Complete', message: '$1,200 sent to Sarah Johnson', time: '2 min ago', read: false },
  { id: 2, type: 'info', title: 'New Login Detected', message: 'Login from Chrome on Windows', time: '1 hour ago', read: false },
  { id: 3, type: 'warning', title: 'Card Expiring Soon', message: 'Visa ****3298 expires in 6 months', time: '3 hours ago', read: true },
  { id: 4, type: 'success', title: 'Deposit Received', message: '$5,200 salary deposit from TechCorp', time: '5 hours ago', read: true },
];

// Helper functions
BSB.formatCurrency = (amount, currency = 'USD') => {
  const c = BSB.currencies.find(x => x.code === currency) || BSB.currencies[0];
  const abs = Math.abs(amount);
  const formatted = abs.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return (amount < 0 ? '-' : '') + c.symbol + formatted;
};

BSB.formatDate = (dateStr) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

BSB.formatDateTime = (dateStr) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
};

BSB.formatNumber = (num) => {
  if (num >= 1000000) return (num / 1000000).toFixed(2) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
};

BSB.getStatusBadge = (status) => {
  const map = {
    'completed': 'badge-success badge-dot', 'approved': 'badge-success badge-dot',
    'active': 'badge-success badge-dot', 'verified': 'badge-success badge-dot',
    'pending': 'badge-warning badge-dot', 'processing': 'badge-warning badge-dot',
    'in_progress': 'badge-warning badge-dot', 'basic': 'badge-info badge-dot',
    'failed': 'badge-danger badge-dot', 'rejected': 'badge-danger badge-dot',
    'suspended': 'badge-danger badge-dot', 'frozen': 'badge-danger badge-dot',
    'expired': 'badge-neutral badge-dot', 'inactive': 'badge-neutral badge-dot',
    'open': 'badge-primary badge-dot', 'resolved': 'badge-success badge-dot',
    'success': 'badge-success', 'warning': 'badge-warning',
  };
  return map[status] || 'badge-neutral';
};

BSB.getTransactionIcon = (type) => {
  const map = { deposit: 'arrow-down-left', withdrawal: 'arrow-up-right', transfer: 'repeat' };
  return map[type] || 'activity';
};

BSB.getTransactionColor = (type) => {
  const map = { deposit: 'text-success', withdrawal: 'text-danger', transfer: 'text-warning' };
  return map[type] || '';
};

window.BSB = BSB;
