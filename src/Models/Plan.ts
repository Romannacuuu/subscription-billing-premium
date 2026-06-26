export abstract class Plan {
  abstract readonly type: string;
  abstract readonly name: string;
  abstract readonly price: number;
  abstract readonly durationDays: number;
  abstract readonly features: string[];

  getDescription(): string {
    return `${this.name} - $${this.price}/mes - ${this.features.join(', ')}`;
  }
}

export class FreePlan extends Plan {
  readonly type = 'free';
  readonly name = 'Plan Gratuito';
  readonly price = 0;
  readonly durationDays = 30;
  readonly features = ['Acceso básico', 'Soporte por email'];
}

export class BasicPlan extends Plan {
  readonly type = 'basic';
  readonly name = 'Plan Básico';
  readonly price = 9.99;
  readonly durationDays = 30;
  readonly features = ['Acceso estándar', 'Soporte prioritario', 'Sin anuncios'];
}

export class PremiumPlan extends Plan {
  readonly type = 'premium';
  readonly name = 'Plan Premium';
  readonly price = 19.99;
  readonly durationDays = 30;
  readonly features = [
    'Acceso completo',
    'Soporte 24/7',
    'Contenido exclusivo',
    'Descargas offline',
  ];
}

export class EnterprisePlan extends Plan {
  readonly type = 'enterprise';
  readonly name = 'Plan Enterprise';
  readonly price = 49.99;
  readonly durationDays = 30;
  readonly features = [
    'Todo lo de Premium',
    'API access',
    'Multi-usuario',
    'SLA garantizado',
  ];
}
