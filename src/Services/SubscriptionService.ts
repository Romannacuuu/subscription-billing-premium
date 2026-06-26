import { Subscription, CreateSubscriptionDto } from '../Models/Subscription';
import { ISubscriptionRepository } from '../Repositories/ISubscriptionRepository';
import { IUserRepository } from '../Repositories/IUserRepository';
import { PlanFactory } from '../Factories/PlanFactory';

export class SubscriptionService {
  constructor(
    private subscriptionRepository: ISubscriptionRepository,
    private userRepository: IUserRepository
  ) {}

  subscribe(dto: CreateSubscriptionDto): Subscription {
    const user = this.userRepository.findById(dto.userId);
    if (!user) {
      throw new Error(`User ${dto.userId} not found`);
    }

    PlanFactory.create(dto.planType);

    return this.subscriptionRepository.create(dto);
  }

  getById(id: string): Subscription | undefined {
    return this.subscriptionRepository.findById(id);
  }

  getByUserId(userId: string): Subscription[] {
    return this.subscriptionRepository.findByUserId(userId);
  }

  getAll(): Subscription[] {
    return this.subscriptionRepository.findAll();
  }
}
