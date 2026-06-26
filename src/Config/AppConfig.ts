/**
 * Singleton - Gestor de configuración general de la aplicación.
 */
export class AppConfig {
  private static instance: AppConfig;
  readonly port: number;
  readonly currency: string;
  readonly appName: string;
  readonly apiPrefix: string;

  private constructor() {
    this.port = parseInt(process.env.PORT || '3000', 10);
    this.currency = process.env.CURRENCY || 'USD';
    this.appName = 'Subscription Billing Premium';
    this.apiPrefix = '/api';
  }

  static getInstance(): AppConfig {
    if (!AppConfig.instance) {
      AppConfig.instance = new AppConfig();
    }
    return AppConfig.instance;
  }
}
