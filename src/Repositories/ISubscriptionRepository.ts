import { Subscription, CreateSubscriptionDto } from '../Models/Subscription';

export interface ISubscriptionRepository {
  create(dto: CreateSubscriptionDto): Subscription;
  findById(id: string): Subscription | undefined;
  findByUserId(userId: string): Subscription[];
  findAll(): Subscription[];
  update(id: string, data: Partial<Subscription>): Subscription | undefined;
  delete(id: string): boolean;
}
