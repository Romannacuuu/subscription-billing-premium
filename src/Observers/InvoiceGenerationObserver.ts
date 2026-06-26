import { PaymentResult } from '../Models/Payment';
import { IPaymentObserver } from '../Observers/IPaymentObserver';
import { IInvoiceRepository } from '../Repositories/IInvoiceRepository';
import { AppConfig } from '../Config/AppConfig';

/**
 * Observer - Genera la factura automáticamente tras pago exitoso.
 */
export class InvoiceGenerationObserver implements IPaymentObserver {
  constructor(private invoiceRepository: IInvoiceRepository) {}

  onPaymentSuccess(result: PaymentResult): void {
    const config = AppConfig.getInstance();
    const invoice = this.invoiceRepository.create({
      userId: result.userId,
      subscriptionId: result.subscriptionId,
      amount: result.amount,
      currency: config.currency,
      issuedAt: new Date(),
      description: `Suscripción ${result.planType} - ${result.transactionId}`,
    });
    console.log(`[INVOICE] Factura ${invoice.id} generada por $${invoice.amount}`);
  }
}
