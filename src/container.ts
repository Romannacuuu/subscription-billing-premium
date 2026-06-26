import { UserRepository } from './Repositories/UserRepository';
import { SubscriptionRepository } from './Repositories/SubscriptionRepository';
import { InvoiceRepository } from './Repositories/InvoiceRepository';
import { UserService } from './Services/UserService';
import { SubscriptionService } from './Services/SubscriptionService';
import { PaymentService } from './Services/PaymentService';
import { MetricsService } from './Services/MetricsService';
import { UserController } from './Controllers/UserController';
import { SubscriptionController } from './Controllers/SubscriptionController';
import { PaymentController } from './Controllers/PaymentController';
import { MetricsController } from './Controllers/MetricsController';
import { EmailNotificationObserver } from './Observers/EmailNotificationObserver';
import { MetricsServiceObserver } from './Observers/MetricsServiceObserver';
import { AccessControlObserver } from './Observers/AccessControlObserver';
import { InvoiceGenerationObserver } from './Observers/InvoiceGenerationObserver';

/**
 * Contenedor IoC - Configura e inyecta todas las dependencias al arrancar.
 */
export class AppContainer {
  readonly userRepository = new UserRepository();
  readonly subscriptionRepository = new SubscriptionRepository();
  readonly invoiceRepository = new InvoiceRepository();

  readonly userService = new UserService(this.userRepository);
  readonly subscriptionService = new SubscriptionService(
    this.subscriptionRepository,
    this.userRepository
  );
  readonly paymentService = new PaymentService(
    this.subscriptionRepository,
    this.userRepository
  );
  readonly metricsService = new MetricsService();

  readonly userController = new UserController(this.userService);
  readonly subscriptionController = new SubscriptionController(
    this.subscriptionService
  );
  readonly paymentController = new PaymentController(this.paymentService);
  readonly metricsController = new MetricsController(
    this.metricsService,
    this.invoiceRepository
  );

  constructor() {
    this.setupObservers();
  }

  private setupObservers(): void {
    this.paymentService.attach(
      new InvoiceGenerationObserver(this.invoiceRepository)
    );
    this.paymentService.attach(
      new EmailNotificationObserver(this.userRepository)
    );
    this.paymentService.attach(new MetricsServiceObserver());
    this.paymentService.attach(
      new AccessControlObserver(this.userRepository, this.subscriptionRepository)
    );
  }
}

export function createContainer(): AppContainer {
  return new AppContainer();
}
