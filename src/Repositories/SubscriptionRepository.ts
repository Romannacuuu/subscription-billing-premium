import { v4 as uuidv4 } from 'uuid';
import { Subscription, CreateSubscriptionDto } from '../Models/Subscription';
import { ISubscriptionRepository } from './ISubscriptionRepository';
import { DatabaseConnection } from '../Config/DatabaseConnection';

export class SubscriptionRepository implements ISubscriptionRepository {
  private db = DatabaseConnection.getInstance();

  create(dto: CreateSubscriptionDto): Subscription {
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 30);

    const subscription: Subscription = {
      id: uuidv4(),
      userId: dto.userId,
      planType: dto.planType,
      status: 'pending',
      startDate,
      endDate,
      autoRenew: dto.autoRenew ?? true,
    };
    this.db.getStore().subscriptions.set(subscription.id, subscription);
    return subscription;
  }

  findById(id: string): Subscription | undefined {
    return this.db.getStore().subscriptions.get(id);
  }

  findByUserId(userId: string): Subscription[] {
    return Array.from(this.db.getStore().subscriptions.values()).filter(
      (s) => s.userId === userId
    );
  }

  findAll(): Subscription[] {
    return Array.from(this.db.getStore().subscriptions.values());
  }

  update(id: string, data: Partial<Subscription>): Subscription | undefined {
    const sub = this.findById(id);
    if (!sub) return undefined;
    const updated = { ...sub, ...data, id: sub.id };
    this.db.getStore().subscriptions.set(id, updated);
    return updated;
  }

  delete(id: string): boolean {
    return this.db.getStore().subscriptions.delete(id);
  }
}
