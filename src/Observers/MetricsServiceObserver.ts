import { PaymentResult } from '../Models/Payment';
import { IPaymentObserver } from './IPaymentObserver';
import { DatabaseConnection } from '../Config/DatabaseConnection';

/**
 * Observer - Actualiza métricas de ingresos tras cada pago.
 */
export class MetricsServiceObserver implements IPaymentObserver {
  private db = DatabaseConnection.getInstance();

  onPaymentSuccess(result: PaymentResult): void {
    const metrics = this.db.getStore().metrics;
    metrics.totalRevenue += result.amount;
    metrics.paymentCount += 1;
    console.log(
      `[METRICS] Ingresos totales: $${metrics.totalRevenue.toFixed(2)} | Pagos: ${metrics.paymentCount}`
    );
  }
}
