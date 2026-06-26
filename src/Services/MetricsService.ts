import { DatabaseConnection } from '../Config/DatabaseConnection';
import { PlanFactory } from '../Factories/PlanFactory';

export class MetricsService {
  private db = DatabaseConnection.getInstance();

  getMetrics() {
    return { ...this.db.getStore().metrics };
  }

  getPlans() {
    return PlanFactory.getAvailablePlans().map((p) => ({
      type: p.type,
      name: p.name,
      price: p.price,
      durationDays: p.durationDays,
      features: p.features,
      description: p.getDescription(),
    }));
  }
}
