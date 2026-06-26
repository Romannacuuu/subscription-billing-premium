import {
  Plan,
  FreePlan,
  BasicPlan,
  PremiumPlan,
  EnterprisePlan,
} from '../Models/Plan';

/**
 * Factory Method - Instancia dinámicamente el plan correcto.
 * Liskov: cualquier Plan puede usarse indistintamente.
 */
export class PlanFactory {
  private static planTypes: Record<string, () => Plan> = {
    free: () => new FreePlan(),
    basic: () => new BasicPlan(),
    premium: () => new PremiumPlan(),
    enterprise: () => new EnterprisePlan(),
  };

  static create(planType: string): Plan {
    const creator = PlanFactory.planTypes[planType.toLowerCase()];
    if (!creator) {
      throw new Error(`Plan type "${planType}" not found`);
    }
    return creator();
  }

  static getAvailablePlans(): Plan[] {
    return Object.keys(PlanFactory.planTypes).map((key) =>
      PlanFactory.create(key)
    );
  }
}
