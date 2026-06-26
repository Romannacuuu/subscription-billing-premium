import { Request, Response } from 'express';
import { PaymentService } from '../Services/PaymentService';
import { ProcessPaymentDto } from '../Models/Payment';

export class PaymentController {
  constructor(private paymentService: PaymentService) {}

  process = (req: Request, res: Response): void => {
    try {
      const dto: ProcessPaymentDto = req.body;
      if (!dto.userId || !dto.subscriptionId || !dto.planType || dto.amount === undefined) {
        res.status(400).json({
          error: 'userId, subscriptionId, planType and amount are required',
        });
        return;
      }
      const result = this.paymentService.processPayment(dto);
      res.status(result.success ? 200 : 402).json(result);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  };
}
