import { PaymentResult } from '../Models/Payment';
import { IUserRepository } from '../Repositories/IUserRepository';
import { NotificationFactory } from '../Factories/NotificationFactory';
import { IPaymentObserver } from './IPaymentObserver';

/**
 * Observer - Envía factura/notificación al usuario tras pago exitoso.
 */
export class EmailNotificationObserver implements IPaymentObserver {
  constructor(private userRepository: IUserRepository) {}

  onPaymentSuccess(result: PaymentResult): void {
    const user = this.userRepository.findById(result.userId);
    if (!user) return;

    const notifier = NotificationFactory.create(user.notificationPreference);
    notifier.send(
      user.email,
      'Factura de suscripción',
      `Pago de $${result.amount} procesado. Transacción: ${result.transactionId}. Plan: ${result.planType}`
    );
  }
}
