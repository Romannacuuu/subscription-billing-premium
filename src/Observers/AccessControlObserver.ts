import { PaymentResult } from '../Models/Payment';
import { IPaymentObserver } from './IPaymentObserver';
import { IUserRepository } from '../Repositories/IUserRepository';
import { ISubscriptionRepository } from '../Repositories/ISubscriptionRepository';
import { DatabaseConnection } from '../Config/DatabaseConnection';

/**
 * Observer - Activa accesos premium y suscripción tras pago exitoso.
 */
export class AccessControlObserver implements IPaymentObserver {
  private db = DatabaseConnection.getInstance();

  constructor(
    private userRepository: IUserRepository,
    private subscriptionRepository: ISubscriptionRepository
  ) {}

  onPaymentSuccess(result: PaymentResult): void {
    const isPremium = result.planType !== 'free';

    this.userRepository.update(result.userId, { isPremium });

    this.subscriptionRepository.update(result.subscriptionId, {
      status: 'active',
    });

    if (isPremium) {
      this.db.getStore().metrics.activeSubscriptions += 1;
    }

    console.log(
      `[ACCESS] Usuario ${result.userId} → Premium: ${isPremium} | Suscripción ${result.subscriptionId} activa`
    );
  }
}
