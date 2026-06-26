const API_BASE = import.meta.env.VITE_API_URL || '';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

export interface User {
  id: string;
  name: string;
  email: string;
  notificationPreference: string;
  isPremium: boolean;
  createdAt: string;
}

export interface Plan {
  type: string;
  name: string;
  price: number;
  durationDays: number;
  features: string[];
  description: string;
}

export interface Subscription {
  id: string;
  userId: string;
  planType: string;
  status: string;
  startDate: string;
  endDate: string;
  autoRenew: boolean;
}

export interface PaymentResult {
  success: boolean;
  transactionId: string;
  amount: number;
  message: string;
}

export interface Metrics {
  totalRevenue: number;
  paymentCount: number;
  activeSubscriptions: number;
}

export interface Invoice {
  id: string;
  userId: string;
  subscriptionId: string;
  amount: number;
  currency: string;
  issuedAt: string;
  description: string;
}

export const api = {
  registerUser: (body: { name: string; email: string; notificationPreference?: string }) =>
    request<User>('/api/users', { method: 'POST', body: JSON.stringify(body) }),

  getPlans: () => request<Plan[]>('/api/plans'),

  subscribe: (body: { userId: string; planType: string }) =>
    request<Subscription>('/api/subscriptions', { method: 'POST', body: JSON.stringify(body) }),

  pay: (body: { userId: string; subscriptionId: string; planType: string; amount: number }) =>
    request<PaymentResult>('/api/payments', { method: 'POST', body: JSON.stringify(body) }),

  getMetrics: () => request<Metrics>('/api/metrics'),

  getInvoices: () => request<Invoice[]>('/api/invoices'),
};
