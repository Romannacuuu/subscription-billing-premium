import { v4 as uuidv4 } from 'uuid';
import { ProcessPaymentDto, PaymentResult } from '../Models/Payment';
import { IPaymentObserver, IPaymentSubject } from '../Observers/IPaymentObserver';
import { ISubscriptionRepository } from '../Repositories/ISubscriptionRepository';
import { IUserRepository } from '../Repositories/IUserRepository';
import { PlanFactory } from '../Factories/PlanFactory';

/**
 * PaymentService actúa como Subject del patrón Observer.
 */
export class PaymentService implements IPaymentSubject {
  private observers: IPaymentObserver[] = [];

  constructor(
    private subscriptionRepository: ISubscriptionRepository,
    private userRepository: IUserRepository
  ) {}

  attach(observer: IPaymentObserver): void {
    this.observers.push(observer);
  }

  detach(observer: IPaymentObserver): void {
    this.observers = this.observers.filter((o) => o !== observer);
  }

  notify(result: PaymentResult): void {
    for (const observer of this.observers) {
      observer.onPaymentSuccess(result);
    }
  }

  processPayment(dto: ProcessPaymentDto): PaymentResult {
    const user = this.userRepository.findById(dto.userId);
    if (!user) {
      throw new Error(`User ${dto.userId} not found`);
    }

    const subscription = this.subscriptionRepository.findById(dto.subscriptionId);
    if (!subscription) {
      throw new Error(`Subscription ${dto.subscriptionId} not found`);
    }

    if (subscription.userId !== dto.userId) {
      throw new Error('Subscription does not belong to user');
    }

    const plan = PlanFactory.create(dto.planType);
    const expectedAmount = plan.price;

    if (dto.amount < expectedAmount) {
      return {
        success: false,
        transactionId: '',
        amount: dto.amount,
        userId: dto.userId,
        subscriptionId: dto.subscriptionId,
        planType: dto.planType,
        message: `Insufficient amount. Expected $${expectedAmount}`,
      };
    }

    const result: PaymentResult = {
      success: true,
      transactionId: uuidv4(),
      amount: expectedAmount,
      userId: dto.userId,
      subscriptionId: dto.subscriptionId,
      planType: dto.planType,
      message: 'Payment processed successfully',
    };

    console.log(`[PAYMENT] Transacción ${result.transactionId} completada`);
    this.notify(result);

    return result;
  }
}
