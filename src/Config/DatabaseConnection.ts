import { User } from '../Models/User';
import { Subscription } from '../Models/Subscription';
import { Invoice } from '../Models/Invoice';

export interface InMemoryStore {
  users: Map<string, User>;
  subscriptions: Map<string, Subscription>;
  invoices: Map<string, Invoice>;
  metrics: {
    totalRevenue: number;
    paymentCount: number;
    activeSubscriptions: number;
  };
}

/**
 * Singleton - Garantiza una única instancia de conexión/persistencia en memoria.
 */
export class DatabaseConnection {
  private static instance: DatabaseConnection;
  private store: InMemoryStore;

  private constructor() {
    this.store = {
      users: new Map(),
      subscriptions: new Map(),
      invoices: new Map(),
      metrics: {
        totalRevenue: 0,
        paymentCount: 0,
        activeSubscriptions: 0,
      },
    };
  }

  static getInstance(): DatabaseConnection {
    if (!DatabaseConnection.instance) {
      DatabaseConnection.instance = new DatabaseConnection();
    }
    return DatabaseConnection.instance;
  }

  getStore(): InMemoryStore {
    return this.store;
  }

  reset(): void {
    this.store.users.clear();
    this.store.subscriptions.clear();
    this.store.invoices.clear();
    this.store.metrics = {
      totalRevenue: 0,
      paymentCount: 0,
      activeSubscriptions: 0,
    };
  }
}
