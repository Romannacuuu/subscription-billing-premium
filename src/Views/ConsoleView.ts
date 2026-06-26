import { AppContainer } from '../container';

/**
 * View (MVC) - Interfaz CLI interactiva para la PoC en consola.
 */
export class ConsoleView {
  constructor(private container: AppContainer) {}

  runDemo(): void {
    const { userService, subscriptionService, paymentService, metricsService } =
      this.container;

    console.log('\n╔══════════════════════════════════════════════════════╗');
    console.log('║  Sistema de Suscripciones y Facturación Premium      ║');
    console.log('║  Prueba de Concepto - Flujo Completo                 ║');
    console.log('╚══════════════════════════════════════════════════════╝\n');

    console.log('─── 1. Registro de usuario ───');
    const user = userService.register({
      name: 'Ana García',
      email: 'ana@example.com',
      notificationPreference: 'email',
    });
    console.log(`✓ Usuario registrado: ${user.name} (${user.id})\n`);

    console.log('─── 2. Planes disponibles (Factory Method) ───');
    metricsService.getPlans().forEach((p: { description: string }) => {
      console.log(`  • ${p.description}`);
    });
    console.log();

    console.log('─── 3. Suscripción a Plan Premium ───');
    const subscription = subscriptionService.subscribe({
      userId: user.id,
      planType: 'premium',
    });
    console.log(
      `✓ Suscripción creada: ${subscription.id} [${subscription.status}]\n`
    );

    console.log('─── 4. Procesamiento de pago (Observer Pattern) ───');
    const payment = paymentService.processPayment({
      userId: user.id,
      subscriptionId: subscription.id,
      planType: 'premium',
      amount: 19.99,
    });
    console.log(`✓ Resultado: ${payment.message}\n`);

    console.log('─── 5. Estado final ───');
    const updatedUser = userService.getById(user.id);
    const updatedSub = subscriptionService.getById(subscription.id);
    const metrics = metricsService.getMetrics();

    console.log(`  Usuario premium: ${updatedUser?.isPremium}`);
    console.log(`  Suscripción: ${updatedSub?.status}`);
    console.log(`  Ingresos totales: $${metrics.totalRevenue}`);
    console.log(`  Pagos procesados: ${metrics.paymentCount}`);
    console.log(`  Suscripciones activas: ${metrics.activeSubscriptions}`);

    console.log('\n✅ PoC completada exitosamente.\n');
  }
}
