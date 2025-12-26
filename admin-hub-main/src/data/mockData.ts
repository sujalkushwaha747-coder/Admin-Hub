// Mock data for the admin dashboard - Indian context

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'viewer';
  status: 'active' | 'inactive';
  joinedAt: string;
  avatar?: string;
}

export interface Order {
  id: string;
  customer: string;
  email: string;
  amount: number;
  status: 'pending' | 'completed' | 'cancelled';
  date: string;
  items: number;
}

export interface Activity {
  id: string;
  user: string;
  action: string;
  target: string;
  timestamp: string;
}

export const users: User[] = [
  { id: '1', name: 'Priya Sharma', email: 'priya.sharma@company.in', role: 'admin', status: 'active', joinedAt: '2024-01-15' },
  { id: '2', name: 'Rajesh Kumar', email: 'rajesh.kumar@company.in', role: 'manager', status: 'active', joinedAt: '2024-02-20' },
  { id: '3', name: 'Ananya Patel', email: 'ananya.patel@company.in', role: 'viewer', status: 'active', joinedAt: '2024-03-10' },
  { id: '4', name: 'Vikram Singh', email: 'vikram.singh@company.in', role: 'manager', status: 'inactive', joinedAt: '2024-01-05' },
  { id: '5', name: 'Sneha Gupta', email: 'sneha.gupta@company.in', role: 'viewer', status: 'active', joinedAt: '2024-04-22' },
  { id: '6', name: 'Arjun Reddy', email: 'arjun.reddy@company.in', role: 'viewer', status: 'active', joinedAt: '2024-05-11' },
  { id: '7', name: 'Kavya Nair', email: 'kavya.nair@company.in', role: 'manager', status: 'active', joinedAt: '2024-03-28' },
  { id: '8', name: 'Aditya Verma', email: 'aditya.verma@company.in', role: 'viewer', status: 'inactive', joinedAt: '2024-02-14' },
  { id: '9', name: 'Meera Iyer', email: 'meera.iyer@company.in', role: 'admin', status: 'active', joinedAt: '2024-01-20' },
  { id: '10', name: 'Rohan Deshmukh', email: 'rohan.deshmukh@company.in', role: 'viewer', status: 'active', joinedAt: '2024-06-01' },
];

export const orders: Order[] = [
  { id: 'ORD-001', customer: 'Priya Sharma', email: 'priya@email.in', amount: 24999, status: 'completed', date: '2024-12-20', items: 3 },
  { id: 'ORD-002', customer: 'Rajesh Kumar', email: 'rajesh@email.in', amount: 12450, status: 'pending', date: '2024-12-21', items: 2 },
  { id: 'ORD-003', customer: 'Ananya Patel', email: 'ananya@email.in', amount: 7500, status: 'completed', date: '2024-12-22', items: 1 },
  { id: 'ORD-004', customer: 'Vikram Singh', email: 'vikram@email.in', amount: 38999, status: 'cancelled', date: '2024-12-22', items: 5 },
  { id: 'ORD-005', customer: 'Sneha Gupta', email: 'sneha@email.in', amount: 16500, status: 'pending', date: '2024-12-23', items: 2 },
  { id: 'ORD-006', customer: 'Arjun Reddy', email: 'arjun@email.in', amount: 6799, status: 'completed', date: '2024-12-23', items: 1 },
  { id: 'ORD-007', customer: 'Kavya Nair', email: 'kavya@email.in', amount: 27500, status: 'completed', date: '2024-12-24', items: 4 },
  { id: 'ORD-008', customer: 'Aditya Verma', email: 'aditya@email.in', amount: 49999, status: 'pending', date: '2024-12-24', items: 6 },
];

export const recentActivity: Activity[] = [
  { id: '1', user: 'Priya Sharma', action: 'created', target: 'new order #ORD-008', timestamp: '2 minutes ago' },
  { id: '2', user: 'Rajesh Kumar', action: 'updated', target: 'user profile', timestamp: '15 minutes ago' },
  { id: '3', user: 'System', action: 'processed', target: 'payment for #ORD-007', timestamp: '1 hour ago' },
  { id: '4', user: 'Ananya Patel', action: 'viewed', target: 'analytics dashboard', timestamp: '2 hours ago' },
  { id: '5', user: 'Vikram Singh', action: 'exported', target: 'monthly report', timestamp: '3 hours ago' },
];

export const monthlyPerformance = [
  { month: 'Jan', revenue: 1250000, orders: 145, users: 890 },
  { month: 'Feb', revenue: 1520000, orders: 178, users: 920 },
  { month: 'Mar', revenue: 1890000, orders: 210, users: 1050 },
  { month: 'Apr', revenue: 1640000, orders: 189, users: 1100 },
  { month: 'May', revenue: 2150000, orders: 245, users: 1250 },
  { month: 'Jun', revenue: 2480000, orders: 280, users: 1380 },
  { month: 'Jul', revenue: 2210000, orders: 256, users: 1420 },
  { month: 'Aug', revenue: 2850000, orders: 312, users: 1550 },
  { month: 'Sep', revenue: 3120000, orders: 345, users: 1680 },
  { month: 'Oct', revenue: 2980000, orders: 328, users: 1750 },
  { month: 'Nov', revenue: 3560000, orders: 390, users: 1890 },
  { month: 'Dec', revenue: 4210000, orders: 456, users: 2050 },
];

export const weeklyData = [
  { day: 'Mon', sales: 420000, visitors: 890 },
  { day: 'Tue', sales: 380000, visitors: 756 },
  { day: 'Wed', sales: 510000, visitors: 1020 },
  { day: 'Thu', sales: 460000, visitors: 945 },
  { day: 'Fri', sales: 620000, visitors: 1280 },
  { day: 'Sat', sales: 780000, visitors: 1560 },
  { day: 'Sun', sales: 540000, visitors: 1100 },
];

export const kpiData = {
  totalUsers: 2050,
  totalRevenue: 29860000, // ₹2.98 Crores
  totalOrders: 3334,
  growthRate: 24.5,
  activeUsers: 1850,
  conversionRate: 3.8,
};

// Indian number formatting utilities
export function formatIndianCurrency(amount: number): string {
  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
  return formatter.format(amount);
}

export function formatIndianNumber(num: number): string {
  return new Intl.NumberFormat('en-IN').format(num);
}

export function formatIndianCompact(amount: number): string {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  } else if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} L`;
  } else if (amount >= 1000) {
    return `₹${(amount / 1000).toFixed(1)}K`;
  }
  return `₹${amount}`;
}
