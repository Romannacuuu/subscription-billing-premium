import { Request, Response } from 'express';
import { SubscriptionService } from '../Services/SubscriptionService';
import { CreateSubscriptionDto } from '../Models/Subscription';
import { paramId } from '../Utils/paramId';

export class SubscriptionController {
  constructor(private subscriptionService: SubscriptionService) {}

  subscribe = (req: Request, res: Response): void => {
    try {
      const dto: CreateSubscriptionDto = req.body;
      if (!dto.userId || !dto.planType) {
        res.status(400).json({ error: 'userId and planType are required' });
        return;
      }
      const subscription = this.subscriptionService.subscribe(dto);
      res.status(201).json(subscription);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  };

  getById = (req: Request, res: Response): void => {
    const sub = this.subscriptionService.getById(paramId(req.params.id));
    if (!sub) {
      res.status(404).json({ error: 'Subscription not found' });
      return;
    }
    res.json(sub);
  };

  getByUserId = (req: Request, res: Response): void => {
    res.json(this.subscriptionService.getByUserId(paramId(req.params.userId)));
  };

  getAll = (_req: Request, res: Response): void => {
    res.json(this.subscriptionService.getAll());
  };
}
