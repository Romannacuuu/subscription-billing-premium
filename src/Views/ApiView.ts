import { Express } from 'express';
import { UserController } from '../Controllers/UserController';
import { SubscriptionController } from '../Controllers/SubscriptionController';
import { PaymentController } from '../Controllers/PaymentController';
import { MetricsController } from '../Controllers/MetricsController';
import { AppConfig } from '../Config/AppConfig';

/**
 * View (MVC) - Capa de presentación REST que expone JSON.
 */
export class ApiView {
  constructor(
    private app: Express,
    private userController: UserController,
    private subscriptionController: SubscriptionController,
    private paymentController: PaymentController,
    private metricsController: MetricsController
  ) {}

  registerRoutes(): void {
    const config = AppConfig.getInstance();
    const api = config.apiPrefix;

    this.app.get('/health', (_req, res) => {
      res.json({ status: 'ok', app: config.appName });
    });

    this.app.post(`${api}/users`, this.userController.register);
    this.app.get(`${api}/users`, this.userController.getAll);
    this.app.get(`${api}/users/:id`, this.userController.getById);

    this.app.get(`${api}/plans`, this.metricsController.getPlans);
    this.app.post(`${api}/subscriptions`, this.subscriptionController.subscribe);
    this.app.get(`${api}/subscriptions`, this.subscriptionController.getAll);
    this.app.get(`${api}/subscriptions/:id`, this.subscriptionController.getById);
    this.app.get(
      `${api}/users/:userId/subscriptions`,
      this.subscriptionController.getByUserId
    );

    this.app.post(`${api}/payments`, this.paymentController.process);

    this.app.get(`${api}/metrics`, this.metricsController.getMetrics);
    this.app.get(`${api}/invoices`, this.metricsController.getInvoices);
    this.app.get(
      `${api}/users/:userId/invoices`,
      this.metricsController.getInvoicesByUser
    );
  }
}
